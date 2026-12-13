/* Geometry only. A cubic is [start, handle1, handle2, end] in local {x,y} units.
   Pass each returned polygon to a closed fill. Keep the same pose for cutouts and ink. */
(function(host){
"use strict";
const {sin,PI,hypot,min,max}=Math;
const sat=t=>max(0,min(1,t)), eps=1e-8;

function at([a,b,c,d],u){
  const t=sat(u),s=1-t,aa=s*s*s,bb=3*s*s*t,cc=3*s*t*t,dd=t*t*t;
  return {x:aa*a.x+bb*b.x+cc*c.x+dd*d.x,y:aa*a.y+bb*b.y+cc*c.y+dd*d.y};
}

// First nonzero derivative. Coincident end handles take the incoming tangent.
function normal([a,b,c,d],t){
  const s=1-t;
  let x=s*s*(b.x-a.x)+2*t*s*(c.x-b.x)+t*t*(d.x-c.x);
  let y=s*s*(b.y-a.y)+2*t*s*(c.y-b.y)+t*t*(d.y-c.y);
  if(hypot(x,y)<eps){
    const k=t===1?-1:1;
    x=k*(s*(a.x-2*b.x+c.x)+t*(b.x-2*c.x+d.x));
    y=k*(s*(a.y-2*b.y+c.y)+t*(b.y-2*c.y+d.y));
    if(hypot(x,y)<eps){x=d.x-a.x;y=d.y-a.y}
  }
  const len=hypot(x,y)||1;
  return {x:-y/len,y:x/len};
}

// Offset stays constant while the width tapers. Peak is local to the trimmed
// parameter interval. Split the samples at the peak to preserve its exact width.
function cut(curve,halfWidth,{steps=24,peak=.45,power=1,offset=0,from=0,to=1}={}){
  const lo=sat(from),hi=sat(to),n=max(2,Math.floor(steps));
  if(!(halfWidth>0&&hi>lo&&peak>0&&peak<1&&power>0)||
     ![halfWidth,n,power,offset].every(Number.isFinite))return [];
  if(curve.every(p=>hypot(p.x-curve[0].x,p.y-curve[0].y)<eps))return [];
  const k=max(1,min(n-1,Math.round(n*peak))),poly=new Array(2*n);
  for(let i=0;i<=n;i++){
    const q=i<=k?i/k:(n-i)/(n-k),v=i<=k?peak*q:1-(1-peak)*q;
    const t=i===n?hi:lo+(hi-lo)*v,p=at(curve,t),r=normal(curve,t);
    const w=halfWidth*sin(q*PI*.5)**power;
    poly[i]={x:p.x+r.x*(offset-w),y:p.y+r.y*(offset-w)};
    if(i>0&&i<n)poly[2*n-i]={x:p.x+r.x*(offset+w),y:p.y+r.y*(offset+w)};
  }
  return poly;
}

// Rails run in the same direction. Spacing exponents redistribute the two ends
// independently. Bend is signed sag at midspan. Fade is the last/first width ratio.
function comb(railA,railB,count,halfWidth,opts={}){
  const {spacing=1,endSpacing=spacing,bend=0,fade=1}=opts,n=Math.floor(count);
  if(!(n>0&&halfWidth>0&&spacing>0&&endSpacing>0&&fade>=0)||
     ![n,halfWidth,spacing,endSpacing,bend,fade].every(Number.isFinite))return [];
  const pieces=[];
  for(let i=0;i<n;i++){
    const u=n===1?0:i/(n-1);
    const a=at(railA,n===1 ? .5 : u**spacing);
    const b=at(railB,n===1 ? .5 : u**endSpacing);
    const dx=b.x-a.x,dy=b.y-a.y,len=hypot(dx,dy);
    if(len<eps)continue;
    const bow=4*bend/(3*len);
    const handle=t=>({x:a.x+t*dx-dy*bow,y:a.y+t*dy+dx*bow});
    const piece=cut([a,handle(1/3),handle(2/3),b],halfWidth*(1+(fade-1)*u),opts);
    if(piece.length)pieces.push(piece);
  }
  return pieces;
}

// One cycle per unit u. Projection keeps the rigid root fixed even off the axis.
function warp(point,origin,end,u,amplitude,lag=3.3){
  const x=end.x-origin.x,y=end.y-origin.y,len=hypot(x,y);
  if(len<eps)return {x:point.x,y:point.y};
  const s=sat(((point.x-origin.x)*x+(point.y-origin.y)*y)/(len*len));
  const shift=amplitude*s*s*sin(2*PI*(u%1)-lag*s)/len;
  return {x:point.x-y*shift,y:point.y+x*shift};
}
const api={at,cut,comb,warp};
if(typeof module!=="undefined"&&module.exports)module.exports=api;else host.ShadowCarve=api;
})(globalThis);
