/* Small 2D cutout toolkit. y down, clockwise degrees, milliseconds, logical drawing units.
   Browser: window.ShadowPrint. Node: require('./ink.js'). Pure samplers support seek/replay. */
(function (host) {
"use strict";
const rad = Math.PI/180;
const sat = x => Math.min(1,Math.max(0,x));
function smooth(a,b,t){
  const u = b===a ? +(t>=a) : sat((t-a)/(b-a));
  return u*u*(3-2*u);
}
function offset(p,x,y,deg=0){
  const c=Math.cos(deg*rad),s=Math.sin(deg*rad);
  return {x:p.x+c*x-s*y,y:p.y+s*x+c*y};
}
function angle(a,b){return Math.atan2(b.y-a.y,b.x-a.x)/rad}
// Return the reachable end as well as the bend. A planted foot requires reachable=true.
// If the goal coincides with the root, fallback defines the axis of the folded chain.
function solve(root,goal,l1,l2,side=1,fallback=90){
  if(!(l1>0&&l2>0)) throw RangeError("Positive bone lengths required");
  const dx=goal.x-root.x,dy=goal.y-root.y,d=Math.hypot(dx,dy);
  const nx=d>1e-8?dx/d:Math.cos(fallback*rad),ny=d>1e-8?dy/d:Math.sin(fallback*rad);
  const r=Math.min(l1+l2,Math.max(Math.abs(l1-l2),d));
  const along=r<1e-8?0:(r*r+l1*l1-l2*l2)/(2*r);
  const across=(side<0?-1:1)*Math.sqrt(Math.max(0,l1*l1-along*along));
  return {joint:{x:root.x+nx*along+ny*across,y:root.y+ny*along-nx*across},
          end:{x:root.x+r*nx,y:root.y+r*ny}, reachable:Math.abs(r-d)<1e-6};
}
// [drive start, extension, hold ms, recovery ms]. Values can be replaced per gesture.
const beats={snap:[.18,.79,34,212],sweep:[.26,.86,49,255],hold:[.18,.91,62,260],press:[.39,.96,71,285]};
function phrase(t,release=320,contact=600,beat=beats.sweep){
  if(!(release>0&&contact>release))throw RangeError("Expected 0 < release < contact");
  const [a,b,hold,returnMs]=beat,span=contact-release;
  const drive=smooth(release+span*a,release+span*b,t);
  const lift=contact+hold,end=lift+returnMs,back=smooth(lift,end,t);
  return {prep:smooth(0,release,t)*(1-drive),action:drive*(1-back),
    bow:4*drive*(1-drive),lag:smooth(release+span*.52,contact+.15*hold,t)*(1-smooth(lift+60,end+65,t)),
    settle:Math.sin(Math.PI*back),travel:sat((t-release)/span),age:t-contact,back};
}
// Fixed chord normal. The quadratic bow is in world y, independent of the normal.
// v parameterizes the visible portion, so both ends always taper while the tip travels.
function nib(a,b,t,bend=0){
  return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t+4*bend*t*(1-t)};
}
function strips(a,b,progress,bend,w,tail=0,steps=20){
  const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),p=sat(progress),q=sat(tail);
  if(d<1e-5||p<=q||w<=0)return [];
  const n=Math.max(3,Math.floor(steps));
  return [[1.5,0],[1,0],[.28,-.48],[.10,2]].map(([h,shift])=>{
    const points=[];
    for(const side of [-1,1])for(let i=0;i<=n;i++){
      const v=side===-1?i/n:1-i/n;
      const center=nib(a,b,q+(p-q)*v,bend);
      const distance=w*Math.sin(Math.PI*v)*(shift+side*h*(.5+v));
      points.push({x:center.x-dy/d*distance,y:center.y+dx/d*distance});
    }
    return points;
  });
}
function drawRibbon(ctx,a,b,progress,bend,width,colors,tail=0){
  ctx.save();
  strips(a,b,progress,bend,width,tail).forEach((pts,index)=>{
    if(!colors[index])return;
    ctx.beginPath();ctx.moveTo(pts[0].x,pts[0].y);
    for(let i=1;i<pts.length;i++)ctx.lineTo(pts[i].x,pts[i].y);
    ctx.closePath();ctx.fillStyle=colors[index];ctx.fill();
  });
  ctx.restore();
}
// Deterministic shards. Re-evaluate at age, never advance by frame count.
function shards(age,life,count,radius,seed=1){
  if(age<0||age>=life)return [];
  const t=age/life,travel=1-(1-t)**3;
  const rnd=i=>{const k=Math.sin(seed*7.91+i*39.397)*15731.73;return k-Math.floor(k)};
  return Array.from({length:count},(_,i)=>{
    const theta=(i+.64*rnd(i))/count*2*Math.PI;
    const distance=radius*(.38+.62*rnd(i+83))*travel;
    return {x:distance*Math.cos(theta),y:distance*Math.sin(theta)+.14*radius*t*t,
      angle:theta/rad,scale:(1-t)*(.38+rnd(i+37)),alpha:1-t*t};
  });
}
const api={sat,smooth,offset,angle,solve,beats,phrase,nib,strips,drawRibbon,shards};
if(typeof module!=="undefined"&&module.exports)module.exports=api;else host.ShadowPrint=api;
})(globalThis);
