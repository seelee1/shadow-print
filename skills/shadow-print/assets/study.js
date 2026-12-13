/* Original example. Replace actor(), dial() and target() to change the subject.
   Only the clock supplies an event. Drawing a frame never commits a game action. */
(()=>{
"use strict";
const $=id=>document.getElementById(id),ctx=$("view").getContext("2d");
const {offset:off,angle,solve,phrase,smooth:S,sat,nib,drawRibbon,shards}=ShadowPrint;
const W=1200,H=520,rad=Math.PI/180,tau=2*Math.PI;
const K="#100f29",paper="#fff7cf",gold="#ffc459",rose="#fd576c",red="#b92a5b",teal="#63ecdf",plum="#503464";
let mono=false,bones=false,layer="all",result="open",time=532,raf=0,origin=0,poster=true;
const paths=new Map();
function path(d,fill,stroke,width=1){
 let p=paths.get(d);if(!p){p=new Path2D(d);paths.set(d,p)}
 if(fill){ctx.fillStyle=fill;ctx.fill(p,"evenodd")}
 if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke(p)}
}
function dye(d,c){if(!mono)path(d,c)}
function etch(d,c=paper,w=2){if(!mono)path(d,null,c,w)}
function local(p,a,f,k=1){
 ctx.save();ctx.translate(p.x,p.y);ctx.rotate(a*rad);ctx.scale(k,k);f();ctx.restore();
}
function at(x,y,a,f,k=1){local({x,y},a,f,k)}
function disk(x,y,r,fill,stroke,w=1,start=0,end=tau){
 ctx.beginPath();ctx.arc(x,y,r,start,end);
 if(fill){ctx.fillStyle=fill;ctx.fill()}
 if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=w;ctx.stroke()}
}
function line(a,b,c,w=1){
 ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke()
}
function glow(x,y,r,hue){
 const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,hue);g.addColorStop(1,hue.slice(0,7)+"00");
 ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)
}
function grad(x,y,c1,c2){
 const g=ctx.createLinearGradient(0,0,x,y);g.addColorStop(0,c1);g.addColorStop(1,c2);return g
}
function star(x,y,r,angle=0,color=paper){
 at(x,y,angle,()=>path("M0 -10 Q1 -1 8 0 Q1 1 0 10 Q-1 1 -8 0 Q-1 -1 0 -10Z",color),r/10)
}
function pin(x,y,r=1){
 at(x,y,0,()=>{
 disk(0,0,8,K);path("M-5 -3L0 -6 5 -3 5 3 0 6 -5 3Z",null,paper,1.5);disk(0,0,2,mono?paper:gold)
 },r)
}
// Absolute art angles keep the wrist independent of torso rotation.
// Feet stay planted, so knees are solved after the root shifts.
function rig(t){
 const f=phrase(t),{prep:p,action:a,bow,lag,settle}=f;
 const hip={x:252-16*p+28*a,y:312+18*p+8*a+6*settle};
 const body=-3-10*p+15*a+3*bow;
 const shoulder=off(hip,-9,-78,body),neck=off(hip,0,-102,body);
 const elbow=off(shoulder,66,0,38+17*p-25*a-7*bow);
 const wrist=off(elbow,66,0,-36-15*p+13*a-12*bow);
 const tilt=-12+20*p-8*a-24*bow+9*settle;
 const light=off(wrist,49,0,tilt);
 const rear=off(hip,-18,-70,body),crook=off(rear,57,0,141-10*p+6*a);
 const palm=off(crook,58,0,137+23*a-8*p);
 const legs=[-1,1].map(side=>{
  const root=off(hip,side*13,0),goal={x:side<0?173:338,y:441};
  return {root,goal,...solve(root,goal,83,86)};
 });
 return {f,body,hip,shoulder,neck,elbow,wrist,tilt,light,rear,crook,palm,legs};
}
function leg({root,joint,end},near){
 local(root,angle(root,joint),()=>{
  path("M-10 -13 L69 -15 89 -10 94 4 77 14 30 12 -10 19Z",K);
  dye("M1 -10L65 -11 80 -6 43 -3 27 5 0 8Z",near?plum:"#31254b");
  etch("M55 -7L63 -7M68 -7L72 -7",gold,2)
 });
 local(joint,angle(joint,end),()=>{
  path("M-9 -8L10 -17 43 -14 78 -10 93 -13 96 13 57 11 31 16 -8 11Z",K);
  dye("M10 -12L36 -9 24 7 0 6Z",near?rose:red);
  dye("M40 -8L78 -6 76 1 29 9Z",near?plum:"#282142");
  etch("M45 -6L68 -4M36 -7L31 5",gold,2);
  if(mono)path("M29 8L36 -10 40 -10 32 7Z",paper)
 });
 local(end,0,()=>{
  path("M-14 -20L11 -19 15 -5 29 2 42 4 48 12 47 19 -17 19 -17 9Z",K);
  dye("M-10 -14L8 -16 12 -5 -10 2Z",near?red:plum);
  dye("M-13 12L41 10 45 15 -13 15Z",gold);etch("M12 -4L7 2M18 -1L14 5M24 2L21 6");
  pin(-3,0,.66)
 });pin(joint.x,joint.y,.96)
}
function cape(r){
 const {lag,prep,settle}=r.f;
 local(r.neck,24+10*lag+3*prep-7*settle,()=>{
  path("M4 3C-67 -4 -66 83 -158 54 Q-196 42 -217 63Q-184 51 -154 93C-129 129 -83 72 -20 92L17 55Z M-165 72L-140 81 -149 84Z M-134 85L-122 84 -129 92Z",K);
  dye("M-10 9C-72 22 -67 84 -153 61L-130 77Q-85 88 -68 76L-107 96Q-60 75 -27 86L-12 57Z",grad(-93,80,rose,red));
  dye("M-166 59Q-186 51 -201 59L-173 61 -151 73Z",gold);
  etch("M-137 69Q-86 86 -59 45 M-92 88Q-66 80 -42 86",gold,2);
  path("M-89 60L-67 50 -82 64ZM-61 46L-51 33 -54 43Z",paper)
 })
}
function head(r){
 const {prep,action,lag,settle}=r.f;
 local(r.neck,4+6*prep-7*action,()=>{
  at(-35,-71,12+16*lag-11*settle,()=>{
   path("M7 4Q-36 -57 -82 -16Q-108 7 -136 -9Q-124 12 -92 11Q-128 39 -149 16Q-133 59 -74 35Q-38 13 -21 30L-31 17Q-19 11 0 22Z",K);
   dye("M-3 7Q-32 -43 -83 -10L-58 -15Q-84 18 -113 26Q-67 22 -48 0Z","#723b74");
   etch("M-64 -14Q-35 -23 -14 -4",rose,4);path("M-80 18L-53 4 -70 18Z",paper)
  });
  path("M-38 -72Q-20 -108 19 -94Q49 -86 53 -46L45 -42 46 -34 55 -23 48 -20 46 -13 41 -10 39 -5 12 -6 9 10 -16 15 -25 -7 -52 5 -46 -16 -65 -6Q-45 -32 -55 -50Z",K);
  path("M-12 -62L24 -74 43 -50 41 -34 50 -24 44 -23 41 -17 38 -10 22 -11 -6 -31 -17 -26Z",paper);
  path("M-44 -58Q-12 -102 29 -80Q49 -74 65 -40L40 -53 40 -45 27 -53 30 -38 14 -56 9 -34 1 -41 -8 -16 -17 -26 -40 -2Z",K);
  dye("M-43 -52Q-12 -93 24 -81L3 -76 28 -70 -5 -69 -37 -33Z","#653d77");
  dye("M-27 -46L1 -70 -13 -38 -17 -43 -36 -17Z",rose);
  path("M11 -37L24 -37 42 -41 36 -35Q35 -26 27 -27L22 -29Z",K);
  path("M23 -34L33 -37 29 -30 26 -30Z",paper);path("M27 -36L33 -36 30 -30 28 -30ZM36 -17L45 -18 39 -15Z",K);
  etch("M10 -43L30 -45",K,2);
  // The crescents in the hair, wrist and lock share an opening angle.
  at(-34,-72,-34,()=>{
   path("M13 -27A30 30 0 1 0 26 16Q-17 8 13 -27Z",K);
   path("M3 -20A24 24 0 1 0 16 17Q-14 8 3 -20Z",mono?paper:gold);
   star(7,0,12,0,mono?paper:rose)
  });pin(-10,-25);
  at(-11,-20,15*lag-16*settle,()=>{
   path("M0 -4L9 12 0 33 -8 12Z",K);path("M0 2L5 12 0 24 -4 12Z",mono?paper:teal)
  });
  pin(-1,3,.76)
 })
}
function coat(r){
 local(r.hip,r.body,()=>{
  path("M-11 -109L-53 -117 -34 -79 -40 -55 -28 -24 -83 30 -52 27 -70 48 -22 34 -5 46 17 33 55 41 39 2 27 -24 43 -64 26 -89 39 -114 9 -99Z",K);
  dye("M-7 -97L-42 -108 -22 -78 -30 -49 -15 -24 21 -28 38 -63 24 -84 32 -106 12 -94Z",grad(21,-104,red,rose));
  dye("M-27 -16L21 -22 44 31 14 19 8 -4 -20 31 -57 40 -38 19 -62 22Z",grad(45,18,rose,red));
  dye("M-28 -23L24 -29 27 -19 -32 -10Z",gold);
  path("M13 -90L-11 -68 12 -47 32 -73Z",K);
  star(12,-69,12,4,mono?paper:gold);
  etch("M-35 -103L-12 -86M-24 -14L-44 15 -30 11 -43 27 -20 16 M27 4L36 23");pin(0,-17,1.15)
 })
}
function arms(r,front){
 const a=front?r.shoulder:r.rear,b=front?r.elbow:r.crook,c=front?r.wrist:r.palm;
 local(a,angle(a,b),()=>{
  path("M-8 -17L18 -26 42 -15 69 -22 76 15 45 10 6 27 -14 13Z",K);
  dye("M-6 -11L17 -20 44 -9 65 -14 62 9 44 4 9 19 -8 8Z",front?grad(14,26,rose,red):plum);
  path("M15 -15L27 -2 21 13 12 16 5 2Z",K);
  star(16,1,10,10,mono?paper:gold);etch("M42 -10L47 4M48 -10L53 4",gold,2)
 });
 local(b,angle(b,c),()=>{
  const k=(front?66:58)/66;ctx.scale(k,1);
  path("M-9 -10L37 -14 57 -22 61 -10 84 -7 88 1 76 9 51 9 35 15 -9 11Z",K);
  dye("M5 -6L37 -10 50 -15 48 6 28 10 10 5Z",front?plum:red);
  dye("M39 -11L55 -16 55 7 43 6Z",gold);
  path("M17 -3L21 -4 19 3 15 3ZM24 -4L28 -5 26 2 22 2ZM31 -5L35 -6 33 1 29 1Z",paper)
 });
 pin(a.x,a.y,1.09);pin(b.x,b.y);
 if(front){
  local(c,r.tilt,()=>{
   path("M0 -9L20 -13Q39 -36 73 -38L50 -12 33 1 51 11 72 38Q38 36 16 12L0 9Z",K);
   dye("M8 -4Q23 -23 58 -32L30 -7 21 2 47 21 60 31Q18 18 8 5Z",gold);
   if(mono)path("M19 -5L51 -27 35 -13 24 4Z",paper);
   etch("M24 -11L9 1 26 10");disk(49,0,10,K,gold,2);star(49,0,8,0,mono?paper:teal)
  })
 }else{
  local(c,angle(b,c),()=>{
   path("M3 -7L25 -9 37 -18 40 -14 27 -4 47 -8 46 -4 31 1 43 1 39 5 20 9 0 8Z",K);
   path("M11 -3L25 -6 20 1 12 4Z",paper)
  })
 }
 pin(c.x,c.y,.85)
}
function actor(r){
 cape(r);leg(r.legs[0],false);leg(r.legs[1],true);arms(r,false);coat(r);head(r);arms(r,true)
}
function guides(r){
 function chain(points){
   for(let i=1;i<points.length;i++)line(points[i-1],points[i],"#00ffd7",2.5);
   for(const p of points)disk(p.x,p.y,5,"#14ffd8",K,2);
 }
 for(const l of r.legs)chain([l.root,l.joint,l.end]);
 chain([r.hip,r.neck]);chain([r.shoulder,r.elbow,r.wrist,r.light]);chain([r.rear,r.crook,r.palm]);
 local(r.light,0,()=>path("M-15 0H15 M0 -15V15",null,paper,2))
}
function sky(t){
 const g=ctx.createLinearGradient(0,0,0,H);
 g.addColorStop(0,"#231737");g.addColorStop(.46,"#7d3e64");g.addColorStop(.76,"#f79968");g.addColorStop(1,"#ffd287");
 ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 glow(262,282,320,"#ffc586ed");glow(970,288,245,"#ce627988");
 for(let i=1;i<=92;i++){
  let x=(i*643)%1200,y=(i*i*171)%327;
  if(i%11===0)star(x,y,4);else disk(x,y,i%2+.45,"#fee4af9d")
 }
 path("M0 361L86 298 80 327 121 315 246 382 362 339 420 381 544 301 645 358 766 307 925 347 1086 285 1200 364 V504H0Z","#72355275");
 for(let i=0;i<8;i++){
  at(34+i*171,445,0,()=>{
   path("M-64 0V-54H-46V-108L-33 -130 -23 -113 -15 -87H13V-65H23V-143L38 -191 47 -141V-104H55V-78H86V0Z","#55305299");
   path("M35 -129H39V-114H35Z M-35 -98H-32V-92H-35Z","#ffba70")
  },.6+(i*13%7)*.065)
 }
 path("M0 352L76 413H143L183 448H332L407 414H537L583 385H708L746 412H888L936 382H1048L1200 316V465H0Z","#35213e");
 path("M0 434H1200V520H0Z","#311e38");path("M0 460H1200V520H0Z",K);
 path("M0 439H1200M0 460H1200",null,"#cd805b",2);
 for(let x=0;x<W;x+=80)at(x,475,0,()=>path("M0 0L4 -5 8 0 4 5Z M16 -1H72V1H16Z","#815052"));
 path("M0 0H119L48 52 29 129 0 189ZM1200 0H1092L1157 50 1178 138 1200 160Z",K);
 path("M2 160L21 112 26 55 81 4M1195 129L1173 45 1115 0",null,gold,2)
}
const lock={x:995,y:244};
function dest(t){
 return result==="ward"?off(lock,-60,0):lock;
}
function target(t){
 const pos=result==="miss"?off(lock,0,120*S(383,584,t)):lock;
 const age=t-600,o=result==="open"?S(0,172,age)*(1-S(425,690,age)):0;
 local(pos,0,()=>{
  glow(0,0,109,"#fe966780");
  for(const s of [-1,1])at(s*o*49,0,s*o*32,()=>{
   ctx.scale(s,1);path("M0 -92L48 -36 53 -11 68 0 50 16 44 43 0 92Z",K,gold,2);
   path("M5 -73L37 -30 41 -23 11 -42ZM7 74L39 22 10 35Z",red);
   path("M10 -56L28 -32 M10 55L24 34",null,paper,2);
   disk(0,0,39,null,gold,5,-1.5,1.5);disk(0,0,30,null,rose,2,-1.54,1.54)
  });
  star(0,0,22+9*o,90*o,o?paper:gold);
  if(result==="ward")disk(0,0,60,null,teal,5,2.04,4.24);
  if(result==="open"&&age>=0)star(0,0,39*o,45,teal)
 })
}
function dial(t){
 const enter=S(135,473,t),exit=S(676,1002,t);
 if(enter<=0||exit>=1)return;
 const phase=enter*(1-exit);
 ctx.save();
 ctx.globalAlpha=phase;
 const fade=ctx.createLinearGradient(0,0,1200,0);
 fade.addColorStop(0,"#1b102b18");fade.addColorStop(.28,"#1a092618");fade.addColorStop(.49,"#160e2eac");fade.addColorStop(1,"#2414336a");
 ctx.fillStyle=fade;ctx.fillRect(0,0,W,H);
 at(641+26*enter,214,-24+29*enter+15*exit,()=>{
  glow(0,0,271,"#ff8259c9");
  for(let i=0;i<40;i++)at(0,0,i*9,()=>path(i%4?"M154 0L239 1 175 2Z":"M178 -1L314 0 179 2Z","#ffc06f87"));
  disk(0,0,167,K,gold,2);
  disk(0,0,155,null,"#c24166",9);
  disk(0,0,146,null,"#faad61",1.6);
  for(let i=0;i<72;i++)at(0,0,t*.02+i*5,()=>path(i%3===0?"M143 -2L161 -1 157 1 143 1Z":"M148 -1H155V1H148Z",paper));
  // Offset roots, delayed hand-cut petals, then the occluding eclipse disc.
  for(let i=0;i<12;i++){
   const lift=S(189+i*12,406+i*12,t),fold=S(625+i*8,828+i*8,t);
   at(0,0,i*30+t*.018,()=>{
    at(76,0,-67+67*lift+45*fold,()=>{
     path("M-12 -7Q34 -54 129 -13Q93 -15 81 3L66 1Q44 32 -5 19Z",K,gold,2);
     path("M-1 -7Q37 -43 111 -17L84 -14 55 -13 71 -9 40 4 2 12Z",grad(89,0,red,rose));
     path("M16 -12Q48 -34 95 -18Q53 -21 37 -10L46 -8 18 3Z",gold);
     path("M22 12L62 -2 44 11 51 5Z",paper);disk(5,0,4,paper)
    },.5+.5*lift)
   })
  }
  disk(0,0,95,"#281637",gold,2);disk(0,0,85,null,paper,2);
  for(let i=0;i<24;i++)at(0,0,i*15-.04*t,()=>path("M70 -3L82 0 71 3 75 0Z",i%2?rose:gold));
  disk(0,0,65,grad(-24,65,gold,rose),paper,2);
  const cover=-40+42*S(266,620,t)+31*exit;
  disk(cover,-12,58,K,gold,1);
  star(0,0,36,t*.07,rose);star(0,0,21,0,paper);
  for(let i=0;i<4;i++)at(0,0,i*90+6,()=>{disk(180,0,6,K,gold,2);star(209,0,11)});
 },.64+.36*enter-.11*exit);
 ctx.restore()
}
function trail(r,t){
 const a=r.light,b=dest(t),{travel:u,age}=r.f;
 if(t<320){const s=S(80,320,t);if(s>0)glow(a.x,a.y,14+s*44,"#ffc548c1");star(a.x,a.y,s*22,0);return}
 const tip=u*(.68+.32*u),bend=-77;
 const tail=S(0,193,age);
 if(tail<1){
  const colors=[K,teal,paper,gold];
  drawRibbon(ctx,a,b,tip,bend,13,colors,tail);
  drawRibbon(ctx,a,b,tip,bend+36,2.6,[K,teal,paper],tail);
  for(let i=1;i<=6;i++){
   const v=tip-i*.055;if(v<tail)break;
   const p=nib(a,b,v,bend-31);star(p.x,p.y,10-i,t*.18+i*11,i%2?paper:teal)
  }
 }
 const p=nib(a,b,tip,bend);
 if(age<0){
  glow(p.x,p.y,64,"#5bf9ffc2");star(p.x,p.y,34,t*.38,teal);star(p.x,p.y,25,0)
 }else if(age<412){
  const v=age/412,f=1-v;
  local(b,0,()=>{
   ctx.globalAlpha*=f;
   if(result==="miss"){
    for(const s of [-1,1])at(24*v,0,s*20,()=>path("M0 0L45 -2 75 0 41 2Z",gold));
    return
   }
   if(result==="ward"){
    ctx.scale(.56,1);disk(0,0,32+55*v,null,teal,9*f);disk(0,0,52+64*v,null,paper,2)
   }else{
    glow(0,0,148*f,"#ffbe4ddd");star(0,0,98*f,-12,rose);star(0,0,81*f,25,paper);
    disk(0,0,31+110*v,null,gold,5*f)
   }
   for(const [i,z] of shards(age,412,16,165,4).entries()){
    at(z.x,z.y,z.angle,()=>path("M-26 0L8 -5 17 0 2 4Z",i%3?paper:result==="ward"?teal:rose),z.scale)
   }
  })
 }
}
function draw(){
 const r=rig(time),solo=layer==="actor";
 ctx.setTransform(2,0,0,2,0,0);
 ctx.lineJoin="round";ctx.lineCap="round";
 if(layer==="all")sky(time);else{
  ctx.fillStyle=solo?"#ffedc6":K;ctx.fillRect(0,0,W,H)
 }
 if(layer==="back"||layer==="all")dial(time);
 if(layer==="all")target(time);
 if(layer==="all"||solo){
  ctx.save();
  if(solo)ctx.translate(335,0);
  actor(r);
  if(bones)guides(r);
  ctx.restore()
 }
 if(layer==="all"||layer==="front")trail(r,time);
 $("seek").value=time;$("ms").textContent=time+" ms";
 $("phase").textContent=time<320?"蓄势":time<600?"送光":time<780?"结果":"回稳";
 $("play").textContent=raf?"Ⅱ 暂停":poster||time===1320?"▶ 试演":"▶ 继续";
 $("notes").textContent=({
  all:"发饰、腕端和锁芯重复月牙与星芒。观察袖口抬起时，月轮里的光心怎样带出第一笔。",
  actor:"切换墨影，检查月轮和侧脸之间的空隙。开启关节标记，前后拖动滑杆观察两只脚。",
  back:"星盘的十二片刻纹依次舒展，中央暗盘另走一条弧。点「送光」查看展开时的轮廓。",
  front:"笔触从月轮光心出发。点「结果」，切换解锁、封闭、错过，检查接触图形。"
 })[layer];
}
function stop(){cancelAnimationFrame(raf);raf=0}
function frame(now){
 time=Math.min(1320,Math.max(0,Math.round((now-origin)/2)));
 raf=time<1320?requestAnimationFrame(frame):0;draw()
}
function jump(t){stop();time=t;poster=false;draw()}
$("play").onclick=()=>{
 if(raf){stop();draw();return}
 if(poster||time>=1320)time=0;
 poster=false;origin=performance.now()-2*time;raf=requestAnimationFrame(frame);draw()
};
$("seek").oninput=e=>jump(+e.target.value);
for(const b of $("marks").children)b.onclick=()=>jump(+b.dataset.at);
function group(id,select){
 const buttons=[...$(id).children];
 buttons.forEach(b=>b.onclick=()=>{
  stop();select(b.dataset.key);buttons.forEach(k=>k.setAttribute("aria-pressed",k===b));draw()
 });
 buttons[0].click()
}
group("layers",v=>{layer=v});
group("outcomes",v=>{result=v});
$("mono").onclick=()=>{stop();mono=!mono;$("mono").setAttribute("aria-pressed",mono);draw()};
$("bones").onclick=()=>{stop();bones=!bones;$("bones").setAttribute("aria-pressed",bones);draw()};
window.printStudy={rig,jump};
})();
