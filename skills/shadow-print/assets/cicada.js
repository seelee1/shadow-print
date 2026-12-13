// 调频蝉 · 俯视。角度为弧度，时间 u 是一次振翅的进度。左右各用一个局部坐标系。
// 储存不变的刀版，可动的振膜、波形、刻度由同一时刻重新取样。
(()=>{
"use strict";
const dies=new Map();
function die(d){
 if(typeof d!=="string")return d;
 if(!dies.has(d))dies.set(d,new Path2D(d));
 return dies.get(d);
}
const {sin,cos,PI,abs,pow,max,min}=Math,tau=2*PI;
const dark="#100c23",ink="#21163d",edge="#574392",violet="#8c75e9",peri="#b0acff",
      lime="#d4ff43",sour="#98c62e",mint="#adf5df",ice="#f3ffde",red="#ff614b",rub="#871b50";
const ramp=(a,b,t)=>{let k=max(0,min(1,(t-a)/(b-a)));return k*k*(3-2*k)};
const bar=(a,b,c,d,t)=>ramp(a,b,t)*(1-ramp(c,d,t));
const fore="M-10 -18C48 -73 174 -164 291 -213C409 -264 533 -305 632 -284L647 -277C650 -242 640 -184 613 -153L611 -161Q586 -104 517 -73L521 -82C456 -37 341 -10 262 -3Q141 21 36 12L7 24Z";
const hind="M4 -17C166 -46 375 -41 463 70L472 92Q452 208 338 253L341 245Q300 272 247 263L250 260Q211 267 169 248Q133 249 109 223Q62 211 36 166C13 141 -17 94 -15 7Z";
const visor="M-97 -160L-76 -234Q-39 -269 0 -269Q39 -269 76 -234L97 -160L69 -119L-69 -119Z";
const plate="M0 -164L75 -147L99 -106L96 -57L109 -30L93 38L80 80L0 121L-80 80L-93 38L-109 -30L-96 -57L-99 -106L-75 -147Z";
const belly="M-82 35Q-113 196 -35 303L-9 334L0 363L9 334L35 303Q113 196 82 35Z";
const pupil="M49 -187Q50 -235 78 -248C121 -254 116 -181 86 -166Q68 -165 49 -187Z";
window.InkCicada=function(g,u,opt={}){
 u-=Math.floor(u);
 const layer=opt.layer??3,mono=layer===0,cut=layer>=2,lit=layer>=3;
 const t=tau*u,load=bar(.12,.38,.38,.58,u),hit=bar(.44,.58,.58,.87,u);
 const buzz=sin(t*24)*bar(.45,.56,.60,.76,u);
 const tilt=7*sin(t)-5*hit+7*load+1.8*buzz,home=417+tilt;
 const pitch=ramp(.38,.58,u);
 const tone=bar(.32,.48,.60,.73,u);
 const tips={heart:{x:800,y:home-3}};
 const at=(x,y,a,fn,sx=1,sy=sx)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(sx,sy);fn();g.restore()};
 function draw(d,f,s,w=1,rule="nonzero"){
  const p=die(d);
  if(f){g.fillStyle=f;g.fill(p,rule)}
  if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke(p)}
  return p
 }
 function circ(x,y,r,f,s,w=1){let p=new Path2D();p.arc(x,y,r,0,tau);draw(p,f,s,w)}
 function arc(x,y,r,a,b,s,w=1){let p=new Path2D();p.arc(x,y,r,a,b);draw(p,null,s,w)}
 function grad(x,y,X,Y,...cols){
  const p=g.createLinearGradient(x,y,X,Y);
  cols.forEach((c,i)=>p.addColorStop(i/(cols.length-1),c));
  return p
 }
 function line(x,y,X,Y,s,w=1){let p=new Path2D();p.moveTo(x,y);p.lineTo(X,Y);draw(p,null,s,w)}
 function glint(x,y,r,color){
  at(x,y,0,()=>draw("M0 -1Q.15 -.16 .85 0Q.12 .2 0 1Q-.14 .23 -.85 0Q-.13 -.18 0 -1Z",color),r)
 }
 function pin(x,y,k,hot=false){
  circ(x,y,k,dark,mono?null:peri,2);
  if(mono||!cut)return;
  circ(x,y,k*.73,edge,hot?lime:mint,k*.12);
  arc(x,y,k*.53,-2.1,.4,dark,k*.17);
  circ(x,y,k*.3,hot?red:ice)
 }
 // 翅骨围出五线谱。挖孔在填色和裁剪时共用同一条路径，透出真实后层。
 function wingMold(){
  if(dies.has("punched"))return dies.get("punched");
  const p=new Path2D(fore);
  for(let i=0;i<9;i++){
   const k=i/8,x=194+33*i,y=-124-14*i+7*k*k,h=18+12*sin(k*PI);
   p.moveTo(x-9,y);p.quadraticCurveTo(x+3,y-h,x+21,y-h-5);
   p.quadraticCurveTo(x+13,y-2,x-9,y);p.closePath()
  }
  dies.set("punched",p);return p
 }
 function front(){
  const shell=cut?wingMold():die(fore);
  draw(shell,mono?dark:grad(270,-252,351,20,ink,dark,edge),mono?null:mint,3.2,"evenodd");
  if(mono)return;
  g.save();g.clip(shell,"evenodd");
  draw("M-9 -12C181 -186 452 -313 653 -287L610 -231C423 -240 238 -127 72 -42Z",grad(0,0,610,-300,sour,lime,ice,lime));
  draw("M55 -56C288 -224 512 -293 619 -277L551 -263L563 -258Q283 -205 55 -56Z",ice);
  draw("M75 -35C224 -137 435 -238 654 -267L627 -221C496 -232 360 -174 247 -127L262 -141Q121 -50 75 -35Z",dark);
  draw("M17 -25Q218 -113 341 -145C491 -190 579 -227 647 -277Q591 -194 505 -145L527 -147Q435 -101 287 -79Q201 -54 17 -25Z",violet);
  draw("M-17 17Q235 -72 373 -115C459 -141 568 -210 642 -264Q620 -127 462 -79Q286 -25 -17 17Z",ink);
  draw("M70 10C236 -6 430 -134 615 -183Q571 -110 465 -74L471 -83Q325 -6 70 10Z",grad(240,-57,610,-129,edge,violet,mint));
  draw("M27 0C281 -115 560 -110 644 -271C569 -72 246 -115 27 0Z",mint);
  draw("M45 12Q360 -19 621 -163L603 -141L651 -188L624 -119L558 -92L280 6L80 33Z",dark);
  draw("M102 5C227 3 398 -37 523 -99L502 -82Q418 -23 211 -8Z",lime);
  draw("M516 -81Q590 -136 615 -170L608 -147L555 -78Z",ice);
  draw("M35 -17L146 -99L113 -63L202 -100L135 -52L168 -60L84 -25Z",lime);
  draw("M6 6L137 -40L94 -16L173 -29L63 5Z",ice);
  if(cut){
   // 后缘条窗。外边受翼廓裁剪，内边以错长断口分隔。
   for(let j=0;j<9;j++){
    const v=j/9,a=194+v*348,b=-24-59*v-47*v*v;
    const h=25+77*v,dx=62-14*v;
    const p=new Path2D();p.moveTo(a,b);
    p.quadraticCurveTo(a+39,b-10-h*.39,a+dx,b-h);
    p.quadraticCurveTo(a+42,b-7-h*.24,a+18,b-8);
    p.lineTo(a+24,b-5);p.closePath();draw(p,dark)
   }
   draw("M83 -20C307 -86 468 -58 627 -201M48 -13C193 -76 497 -69 633 -238",null,ice,1.8);
   draw("M81 -42Q169 -119 264 -165M269 -169L286 -179M301 -186Q410 -238 520 -250",null,ink,2);
   draw("M499 -241L559 -271L601 -269L577 -255Z",red);
   for(let j=0;j<7;j++)line(537+6*j,-252-j*.9,544+6*j,-264-j*.6,dark,2.8);
   // 由上翼的弦列导出主声道，两侧形成相反的尖钩。
   draw("M61 -18C220 -126 431 -211 598 -249C490 -156 298 -117 61 -18Z",dark,ice,1.6);
   for(let j=0;j<5;j++){
    const p=new Path2D(),h=j-2;
    p.moveTo(78,-27);p.bezierCurveTo(241,-112+8*h,419,-181+8*h,593,-246);
    draw(p,null,h?edge:violet,1.35)
   }
   if(lit){
    // 纵向幅度由击发波包络控制。每一根短棒都有尖头和厚根。
    const axis=v=>({x:104+471*v,y:-40-205*v+6*sin(v*PI)});
    for(let j=0;j<61;j++){
     const v=j/60,{x,y}=axis(v),en=pow(sin(v*PI),.66);
     const impulse=pow(max(0,1-abs(v-pitch)*6),2)*tone;
     const w=1.5+en*1.4+impulse*2;
     const h=1+en*(2+17*pow(.5+.5*sin(27*v-t*2+.9*cos(v*37)),3)+12*impulse);
     const f=impulse>.03?ice:j%13===1?red:j%5===0?mint:lime;
     at(x,y,-.41,()=>draw("M-.8 -1L1 -.71L.74 1L-.88 .53Z",f),w,h)
    }
    const p=axis(pitch);
    if(tone>0)glint(p.x,p.y,22*tone,ice)
   }
   draw("M577 -244L607 -275L629 -272L621 -247L595 -220Z",dark,mint,2);
   draw("M600 -257L620 -272L612 -247L591 -231Z",red);
   for(let j=0;j<3;j++)circ(573+j*7,-212-j*4,2+j*.7,ice)
  }
  g.restore();
  if(lit){glint(639,-273,8+17*hit,ice)}
 }
 function back(){
  draw(hind,mono?dark:grad(39,24,370,131,dark,edge,ink),mono?null:violet,3.4);
  if(mono)return;
  g.save();g.clip(die(hind));
  draw("M12 -34Q395 -69 473 76C270 -23 132 91 12 -34Z",peri);
  draw("M53 -6C181 75 337 2 444 78L392 67Q282 47 259 65Q178 104 53 -6Z",mint);
  draw("M11 2Q152 54 202 124L184 88Q234 143 336 149Q409 151 471 87C432 222 244 254 108 114L126 143Q74 120 11 2Z",dark);
  draw("M31 80C138 218 302 257 446 129Q323 280 151 238L152 249L69 225Z",violet);
  draw("M5 54C89 154 171 242 282 247L255 233Q340 247 417 189Q383 249 224 271L79 247Z",ink);
  draw("M10 35C138 195 286 70 454 90C272 86 136 229 10 35Z",lime);
  draw("M91 190Q252 328 452 141Q348 287 197 258L213 258Q94 247 91 190Z",mint);
  draw("M318 246Q430 206 474 67L480 159L382 239Z",lime);
  if(cut){
   // 翅基深色切面构成节拍舌，与长翼的声道呼应。
   draw("M43 0Q208 -69 381 18Q254 -7 197 14Q69 28 43 0Z",ink);
   draw("M73 -2Q163 -44 310 -1L269 -3Q155 -32 73 -2Z",mint);
   draw("M57 1Q135 24 235 2Q153 34 89 15Z",violet);
   draw("M145 24Q279 -3 377 17L331 13Q405 17 449 60Q362 1 213 23Z",dark);
   draw("M178 31Q331 6 414 54L334 31Q409 43 451 77Q311 24 178 31Z",edge);
   draw("M235 40Q330 39 399 68Q298 48 217 49Z",ice);
   draw("M293 18Q357 4 396 36Q340 13 293 18Z",lime);
   draw("M128 -7L178 -12L208 -6L153 -1Z",red);
   if(lit)for(let i=0;i<9;i++){
    const q=87+17*i,p=3+3*sin(i*.58),h=3.2+1.2*cos(i*.8-3*t);
    circ(q,p,h,i%4?mint:lime)
   }
   // 围绕同一铰点展开扇骨。每片的两边错开，让墨底也能成形。
   for(let i=0;i<8;i++){
    const a=.079+i*.162,r=451-i*28+sin(i*.8)*10,x=r*cos(a),y=r*sin(a);
    const p=new Path2D();
    p.moveTo(13,9);p.bezierCurveTo(99,79,112+x*.56,53+y*.67,x,y);
    p.bezierCurveTo(88+x*.6,80+y*.72,77,80,13,9);p.closePath();
    draw(p,dark,mint,1.6);
    const h=x-15-i%3*4,k=y-6;
    circ(h,k,5,dark,peri,2);circ(h,k,2.4,i%3?lime:red)
   }
   draw("M73 149Q150 228 213 230L202 234Q137 233 73 149Z",red);
   for(let i=0;i<5;i++){
    const p=new Path2D();p.moveTo(40,22+i*7);p.quadraticCurveTo(240,255+i*12,440,113+i*5);draw(p,null,i===1?lime:violet,i===1?2.8:1.2)
   }
   draw("M38 51Q137 161 251 180Q158 181 74 108L95 113Z",mint);
   if(lit)for(let i=0;i<12;i++){
    const k=i/12,x=151+19*i,y=158+62*sin(PI*.91*k);
    at(x,y,.58-k*1.2,()=>draw("M0 -7L3 -4L2 8L-2 4Z",i%3?ice:red),1,.9+.5*cos(t*4-.8*i))
   }
  }
  g.restore()
 }
 function leg(x,y,a,l,knee,claw,wide,arm=false){
  at(x,y,a,()=>{
   draw("M-13 -10L35 -13L77 -5L104 -11L110 -4L96 5L23 13L-8 9Z",mono?dark:ink,mono?null:violet,2);
   if(!mono)draw("M10 -7L57 -11L96 -4L65 -2L32 6Z",mint);
   if(cut)draw("M61 7L91 -1L98 0L76 6Z",red);
   if(arm){
    draw("M24 -11Q60 -32 91 -13L84 -13L93 -4L47 -9Z",mono?dark:violet);
    if(cut)draw("M39 -11Q80 -26 90 -12L63 -15Z",lime)
   }
   at(100,-2,knee,()=>{
    draw("M-6 -4L20 -13L80 -8L96 -2L74 8L69 5L38 12L5 9Z",mono?dark:edge,mono?null:mint,2);
    if(!mono)draw("M9 -1L41 -10L84 -4L29 4L35 1Z",dark);
    if(arm){
     draw("M6 10L33 9L74 -4Q62 25 37 31L46 21Q31 30 14 26L24 21Z",mono?dark:ink,mono?null:peri,2);
     if(cut)draw("M16 14L65 1L50 13L45 10L39 20Z",lime)
    }
    if(cut)draw("M43 4L81 -2L73 5Z",lime);
    at(88,-2,claw,()=>{
     draw("M-6 -5L24 -6Q51 0 63 15Q39 5 21 4L35 13Q16 10 3 4Z",dark,mono?null:mint,1.75);
     if(arm){
      draw("M5 -6Q37 -25 76 4Q46 -4 32 1L47 8Q30 3 12 7Z",mono?dark:violet);
      if(!mono)draw("M8 -5Q45 -20 73 2Q27 -12 8 -5Z",ice)
     }
     if(cut)draw("M10 -3L22 -6L42 2L29 2Z",lime)
    });
    pin(88,-2,7)
   },1,wide);
   pin(99,-2,11,true)
  },l)
 }
 function tail(){
  draw(belly,mono?dark:ink,mono?null:peri,3);
  if(mono)return;
  g.save();g.clip(die(belly));
  draw("M-23 96L0 303L23 96L18 294L0 350L-18 294Z",red);
  for(let i=5;i>=0;i--){
   const y=70+i*40,s=1-i*i*.023;
   at(0,y,0,()=>{
    draw("M-99 -18L-64 -14L0 9L64 -14L99 -18L73 25L0 53L-73 25Z",grad(0,-9,0,53,edge,dark,ink),dark,5);
    draw("M-83 1L-64 1L0 34L64 1L83 1L68 16L0 44L-68 16Z",i===0||i===4?lime:mint);
    if(cut)for(const sign of [-1,1]){
     at(0,0,0,()=>{
      draw("M10 23L37 1L70 -6L66 -1L43 4L46 7Z",violet);
      draw("M37 15L73 3L52 15L55 12Z",dark);
      draw("M0 14L17 7L4 22L0 22Z",dark)
     },sign,1)
    }
    if(lit){
     const pulse=max(0,1-abs(i-6*(1-ramp(.12,.38,u))))*bar(.12,.21,.38,.44,u);
     at(0,19,0,()=>{
      draw("M0 -8L5 0L0 8L-5 0Z",red);
      if(pulse>0)glint(0,0,10*pulse,ice)
     },1+.24*sin(t*2+i))
    }
   },s,1)
  }
  draw("M-15 300L0 323L15 300L0 357Z",lime);
  g.restore()
 }
 function head(){
  draw(visor,mono?dark:edge,mono?null:mint,3);
  for(const sign of [-1,1])at(0,0,0,()=>{
   at(31,-246,.04*sin(t*2)+.09*load,()=>{
    draw("M-4 0Q8 -26 36 -31L86 -59L88 -57L40 -22Q14 -17 3 6Z",mono?dark:lime);
    draw("M71 -53L120 -68L155 -67Q119 -64 76 -45Z",mono?dark:mint);
    if(lit)glint(119,-66,6,red)
   });
   draw(pupil,mono?dark:rub,mono?null:lime,3);
   if(mono)return;
   draw("M0 -263Q38 -261 56 -236L40 -195L62 -174L19 -180L0 -152Z",ink);
   draw("M0 -263Q29 -257 50 -238L26 -235L40 -228L0 -224Z",lime);
   draw("M0 -200L27 -225L24 -190L42 -175L5 -180Z",mint);
   draw("M56 -193Q58 -240 83 -244C113 -242 102 -185 72 -175Z",grad(66,-233,100,-195,ice,red,red,rub));
   if(cut){
    draw("M4 -240L22 -235L5 -232ZM3 -254L29 -246L4 -249Z",ink);
    draw("M24 -202L9 -190L1 -172L25 -181L33 -171L48 -169Z",dark);
    draw("M41 -196L46 -211L54 -185L58 -192L76 -171Z",lime);
    at(79,-211,.28,()=>{
     draw("M0 -26Q23 -12 0 26Q-23 12 0 -26Z",dark);
     draw("M0 -18Q9 -8 0 16Q-9 8 0 -18Z",lime);
     if(lit)glint(-5,-11,9,ice)
    });
    for(let i=0;i<5;i++)circ(93-i*i*.71,-202+i*5,1.4,ice)
   }
  },sign,1);
  if(mono)return;
  draw("M-47 -231L-15 -207L0 -181L15 -207L47 -231L0 -218Z",dark);
  if(cut){
   draw("M0 -221L9 -211L0 -200L-9 -211Z",red);
   circ(0,-211,3,ice);circ(-14,-217,3,red);circ(14,-217,3,red)
  }
 }
 function thorax(){
  draw(plate,mono?dark:grad(-75,-60,75,60,edge,dark,ink),mono?null:mint,3);
  if(mono)return;
  for(const sign of [-1,1])at(0,0,0,()=>{
   draw("M0 -154L75 -145L89 -121L69 -121L76 -112L35 -107L0 -84Z",lime);
   draw("M0 -150L44 -138L68 -138L41 -130L55 -125L18 -119L0 -99Z",ink);
   draw("M0 -150L21 -139L4 -139L32 -128L7 -127L0 -118Z",ice);
   draw("M11 -94L71 -111L92 -89L79 -58L47 -72L76 -85Z",violet);
   draw("M72 -35L103 -16L93 32L52 86L22 87L70 40Z",mint);
   draw("M2 108L50 58L91 51L71 74Z",lime);
   if(!cut)return;
   draw("M75 -106L91 -95L88 -75L81 -78L80 -89L63 -89Z",dark);
   draw("M0 -93L19 -111L64 -113L42 -104L64 -101L21 -94L7 -85Z",mint);
   for(let i=0;i<3;i++)at(14+17*i,-76-3*i,-.3,()=>draw("M0 0L11 0L4 4L-6 3Z",red));
   pin(80,-49,14);pin(83,37,13);
   pin(60,-130,5,true)
  },sign,1);
  at(0,-3,0,()=>{
   circ(0,0,81,dark,lime,3.4);circ(0,0,67,ink,edge,3);
   if(!cut){circ(0,0,48,edge,mint,3);circ(0,0,22,red);return}
   at(0,0,t*.25+load*.45,()=>{
    for(let i=0;i<48;i++){
     g.rotate(tau/48);line(0,-77,0,i%3?-71:-67,i%3?peri:ice,i%3?2:3.5)
    }
    for(let j=0;j<4;j++){
     g.rotate(PI/2);arc(0,0,59,.11,1.21,lime,5.4);
     arc(0,0,52,.43,1.56,mint,1.5);
     draw("M57 6L70 16L55 14Z",lime)
    }
   });
   const r=36+4*load+3*hit+.9*buzz;
   circ(0,0,r+10,dark,peri,2);
   circ(0,0,r,red,rub,5);
   if(lit)at(0,0,0,()=>{
    circ(0,0,31,dark);
    for(let i=-3;i<=3;i++){
     const h=4+(18-abs(i)*4)*(1+.25*sin(t*4+i*1.7));
     line(i*7,-h,i*7,h,i===0?ice:i%2?lime:mint,4)
    }
    glint(23,-23,10+12*load,ice)
   },r/36)
  })
 }
 // 世界坐标与前翼复用同一根轴、同一角度。收翼时略向后翻折。
 g.save();g.lineJoin="round";g.lineCap="round";g.translate(800,home);
 const foreAngle=.53*load-.051*hit+.014*sin(t*2)+.018*buzz;
 const aftAngle=.32*bar(.16,.41,.41,.64,u)-.116*hit+.027*sin(t*2-.42)+.013*buzz;
 for(const sign of [-1,1])at(0,0,0,()=>{
  leg(68,-134,-.4+load*.13,1.1,-.91+.24*hit+.065*sin(2*t),.84-.26*load,1,true);
  leg(65,-22,.63,.81,1.36,-.93,1);
  leg(49,74,.92,1.3,.91+.085*sin(t),-.80,1);
  at(72,54,aftAngle,back,1-.09*load,1-.25*load)
 },sign,1);
 tail();
 for(const sign of [-1,1])at(0,0,0,()=>{
  const a=foreAngle,sx=1-.09*load,sy=1-.31*load;
  at(81,-20,a,front,sx,sy);
  tips[sign===1?"right":"left"]={x:800+sign*(81+639*sx*cos(a)+273*sy*sin(a)),y:home-20+639*sx*sin(a)-273*sy*cos(a)}
 },sign,1);
 head();thorax();g.restore();
 return tips
};
})();

