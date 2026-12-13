/* Curve joining a moving attachment to a fixed landing point. Units may be ms
   or normalized phase, consistently. Velocities are position per time unit. */
(function(host){
"use strict";
const pt=(x,y)=>({x,y}),shift=(p,v,s)=>pt(p.x+s*v.x,p.y+s*v.y);
function bridge(anchor,release,contact,goal,opts={}){
  const D=contact-release,dt=opts.step??D/128;
  if(!Number.isFinite(D)||!Number.isFinite(dt)||D<=0||dt<=0)throw RangeError("Expected a positive duration and sampling step");
  const pos=t=>{const p=anchor(t);return pt(p.x,p.y)};
  const a=pos(release),z=pt(goal.x,goal.y);
  const velocity=opts.departure||(()=>{
    const b=pos(release-dt),c=pos(release-2*dt);
    return pt((3*a.x-4*b.x+c.x)/(2*dt),(3*a.y-4*b.y+c.y)/(2*dt))
  })();
  const arrive=opts.arrival||pt(0,0);
  const curve=[a,shift(a,velocity,D/3),shift(z,arrive,-D/3),z];
  if(!curve.every(v=>Number.isFinite(v.x)&&Number.isFinite(v.y)))throw RangeError("Nonfinite trajectory");
  function sample(t){
    const u=Math.max(0,Math.min(1,(t-release)/D)),v=1-u;
    const value=k=>v*v*v*a[k]+3*v*v*u*curve[1][k]+3*v*u*u*curve[2][k]+u*u*u*z[k];
    const point=t<release?pos(t):pt(value('x'),value('y'));
    return {point,u,age:t-contact,phase:t<release?'attached':t<contact?'flight':'landed'};
  }
  return {curve,release,contact,sample};
}
const api={bridge};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
else host.ShadowRelay=api;
})(globalThis);
