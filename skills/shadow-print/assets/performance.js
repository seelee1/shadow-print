// Two ways to let body markings leave the surface. All geometry is in 1600×900.
// Draw each pose from absolute phase. The underlying plate, path and pin checks use the same sample.
(()=>{
"use strict";
const {sin,cos,PI,max,min,pow,abs}=Math,tau=2*PI;
const {cut,at,comb}=ShadowCarve,{smooth:S}=ShadowPrint;
const pt=(x,y)=>({x,y}),fade=(u,a,b,c,d)=>S(a,b,u)*(1-S(c,d,u));
const noise=j=>{const x=sin(j*234.18+3.52)*10234.9;return x-Math.floor(x)};
const night='#151127',paper='#f9f3e1',jet='#231423',red='#d1371e',pale='#fbe7b4',brass='#ac6227';
const lime='#d4ff43',ice='#efffdf',mint='#76fada',lilac='#9574ea',coral='#ff624b';
const runners=[InkStag,InkCicada],marks=[['tip'],['left','right']];
const targets=[pt(1394,488),pt(800,76)];
const release=[.46,.48],contact=.71;
const probe=document.createElement('canvas').getContext('2d');
probe.canvas.width=probe.canvas.height=1;
const sample=(i,u)=>runners[i](probe,u,{layer:0});
const flights=runners.map((draw,i)=>marks[i].map((key,j)=>
 ShadowRelay.bridge(t=>sample(i,t)[key],release[i],contact,targets[i],
  {step:.0002,arrival:i?pt((j?-1:1)*3570,-135):pt(-1440,3490)})));
function render(g,i,u,opt={}){
 const layer=opt.layer??4,show=layer===4,trace=!!opt.path;
 const cycle=u*tau,goal=targets[i],age=u-contact;
 const bloom=fade(u,contact,.788,.88,.994),spark=fade(u,.31,release[i],.71,.741);
 const depth=i&&layer!==0;
 const alpha=(a,f)=>{if(a<=0)return;g.save();g.globalAlpha*=min(1,a);f();g.restore()};
 const local=(p,a,k,f)=>{g.save();g.translate(p.x,p.y);g.rotate(a);g.scale(k,k);f();g.restore()};
 function draw(p,f,s,w=1){
  if(typeof p==="string")p=new Path2D(p);
  if(f){g.fillStyle=f;g.fill(p)}
  if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke(p)}
 }
 function disc(x,y,r,f,s,w){if(r<=0)return;const p=new Path2D();p.arc(x,y,r,0,tau);draw(p,f,s,w)}
 function piece(a,f){
  if(a.length<3)return;const p=new Path2D();p.moveTo(a[0].x,a[0].y);
  for(let k=1;k<a.length;k++)p.lineTo(a[k].x,a[k].y);
  p.closePath();draw(p,f)
 }
 const star=(p,r,f,a=0)=>local(p,a,r/10,()=>draw("M0 -10Q1 -1 9 0Q1 1 0 10Q-1 1 -9 0Q-1 -1 0 -10Z",f));
 function flower(q,r,ang,color){
  if(r<=.01)return;
  local(q,ang,r/42,()=>{
   for(let j=0;j<5;j++){
    g.rotate(tau/5);
    draw("M0 3C-23 -19 -19 -35 -5 -43L0 -36L5 -45Q27 -26 0 3Z",j%2?color:red);
    draw("M0 -4Q-7 -21 -4 -33Q-2 -14 0 -4Z",pale)
   }
   disc(0,0,9,jet);star(pt(0,0),6,pale)
  })
 }
 // Cut paper and fractional parallax. Keep the ground stationary at the hooves.
 function valley(){
  const x=344+13*sin(cycle);
  disc(x,284,171,'#efdaba');disc(x,284,155,'#f0bc86');
  disc(x,284,178,null,'#bd893d',1.7);
  draw("M0 494L0 336 59 302 73 305 166 213 204 251 233 251 316 308 348 300 497 387 594 362 865 597 1130 461 1324 389 1366 408 1487 313 1521 345 1600 262V655Z","#f1dfc5");
  draw("M0 595V430L59 391 90 407 206 321 281 367 328 353 442 435 667 547 947 643 1208 526 1258 534 1357 477 1397 513 1600 380V649Z","#ebd0ad");
  for(let j=0;j<17;j++){
   const y=164+511*noise(j),x=1660*noise(j+44)-24+40*sin(cycle+j),w=46+210*noise(j+8);
   const arc=[pt(x-w,y),pt(x-w*.12,y-4),pt(x,y-22),pt(x+w*.42,y)];
   piece(cut(arc,1.9+j%5,{peak:.71}),j%2?paper:"#fef7d7");
   piece(cut(arc,1.2,{from:.32,to:.87,offset:9}),brass)
  }
  draw("M0 484L79 442 149 487 175 482 284 562 432 594 529 652 674 657 708 685 855 640 938 665 1275 543 1353 581 1491 478 1534 486 1600 434V900H0Z","#dbb392");
  draw("M0 512Q148 632 277 621L208 610Q387 603 570 708L1094 711Q1312 638 1387 584L1361 610 1600 470V900H0Z","#efddbe");
  draw("M0 639Q180 680 369 748Q722 768 1033 748Q1235 747 1600 639V900H0Z",paper);
  // The receiving plum branch stays legible before the bloom.
  draw("M1640 800L1522 715 1420 693 1479 687 1398 632 1353 551 1394 488 1366 552 1399 609 1488 666 1462 587 1470 493 1478 579 1518 669 1609 700Z",jet);
  draw("M1473 583L1514 562 1560 496 1523 561 1600 533 1597 542 1473 592Z M1393 619L1305 611 1274 568 1311 602 1396 608Z",jet);
  draw("M1424 638L1529 697 1590 712 M1491 619L1471 580 1476 532",null,brass,3);
  for(const [x,y] of [[1470,493],[1560,496],[1274,568],[1323,609],[1519,561]]){
   disc(x,y,6,red);flower(pt(x,y),bloom*S(.722,.793,u-.035*noise(x))*(19+7*sin(x)),x,brass)
  }
  draw("M-10 788L118 768 196 785 573 785 752 785 1074 779 1281 755 1434 706 1514 733 1601 722 1601 909H-10Z",jet);
  draw("M0 813L80 798 277 808 135 809 386 840 53 807Z M720 830Q1267 750 1401 766L1324 775 1611 749V798L1522 761 917 816Z","#9f3427");
  draw("M78 791Q697 808 1153 777 M1032 812Q1342 759 1487 748",null,"#ecab55",3);
  for(let j=0;j<37;j++){
   const p=pt(1640*noise(j+65),800+100*noise(j+29));
   local(p,j*.67,.25+.58*noise(j),()=>draw('M-2 0Q-7 -10 4 -19L5 -12L8 -16Q13 -7 -2 0Z',j%3?red:pale))
  }
 }
 function resonance(){
  const charge=fade(u,.12,.39,.54,.79);
  // Aperture and oscillograph live behind the moving cutouts.
  for(let j=0;j<6;j++){
   const r=168+65*j-54*charge;
   disc(800,431,r,null,j%2?'#42316c':'#302556',j===3?4:1.8)
  }
  for(let j=0;j<120;j++){
   const a=j*PI/60;
   const unit=pt(cos(a),sin(a)),r=366+24*charge+5*cos(j*7+cycle);
   const v=11+j%5*2+21*pow(sin(cycle*3+6*a),4);
   local(pt(800+unit.x*r,431+unit.y*r),a,1,()=>{
    g.fillStyle=j%10?'#593e8b':'#ad8bb4';g.fillRect(0,-1,v,2)
   })
  }
  for(let j=0;j<=84;j++){
   const x=44+18*j,y=804+7*cos(j*.28+cycle);
   const wave=sin(.39*j+cycle*4)**4;
   const h=4+(16+21*charge+66*bloom)*wave*(.8+.2*cos(j*.2));
   g.fillStyle=j%7===0?coral:bloom>.45?mint:'#7353a2';g.fillRect(x-3,y-h,6,h*1.2);
   g.fillStyle='#462c64';g.fillRect(x-4,y+25,8,3);
  }
  for(const dir of [-1,1]){
   const root=dir===1?90:1510;
   for(let j=0;j<12;j++){
    const p=pt(root+dir*32*j,675+24*sin(cycle+j*.34)+6*j);
    local(p,dir===1?.26:-.26,.85,()=>draw("M-10 0L0 -12 10 0 0 -5Z",j%3?'#573c81':'#b3a2ef'))
   }
  }
 }
 function arrive(){
  if(age<0)return;
  const p=age/.238,run=1-pow(1-min(1,p),3);
  if(!i)flower(goal,64*bloom,u*4,brass);
  else{
    const a=[pt(0,76),pt(410,65),pt(1100,65),pt(1600,76)];
    alpha(bloom,()=>{
     for(const r of [1,-1]){
      const wav=comb(a,a.map(o=>pt(o.x,o.y+r*44)),83,5,{bend:4*r,peak:.45});
      wav.forEach((polygon,j)=>{
       const start=polygon[0],s=.15+.85*pow(sin(j*.32+u*26),4)*(.7+.3*cos(1.63*j));
       const k=min(1.01,(.22+run)*s);
       piece(polygon.map(p=>pt(p.x,start.y+k*(p.y-start.y))),j%7?lilac:mint);
      })
     }
     piece(cut(a,3),lime)
    })
  }
  if(p>=1)return;
  alpha(1-pow(p,1.5),()=>{
   for(let j=0;j<28;j++){
    const a=j*2.4,b=22+(46+132*noise(j))*run;
    const q=pt(goal.x+cos(a)*b*(i?2:1),goal.y+sin(a)*b*(i?.35:1)+74*run*run);
    local(q,a+p*3,(1-p)*(.65+noise(j+9)),()=>draw(i?"M-8 0L9 -6 16 2 4 4Z":"M-14 0Q-2 -9 12 -3L8 0 14 1Q2 8 -14 0Z",i?(j%2?lime:coral):(j%3?red:brass)))
   }
   for(let k=0;k<2;k++)disc(goal.x,goal.y,21+run*(i?28+23*k:87+38*k),null,i?mint:brass,2+4*(1-run));
   star(goal,66*(1-run),ice,.12)
  })
 }
 g.save();g.lineCap='round';g.lineJoin='round';
 g.fillStyle=depth?night:paper;g.fillRect(0,0,1600,900);
 if(show&&!trace){if(i)resonance();else valley()}
 const pins=trace?sample(i,u):runners[i](g,u,{layer:min(3,layer)});
 if(show){
  if(!i&&!trace)for(let j=0;j<26;j++){
   const p=pt(30+1480*noise(j+245)+31*sin(cycle+j),120+682*noise(j+794)+28*cos(cycle+j*7));
   local(p,cycle*2+j,.17+.66*noise(8+j),()=>draw("M-10 0Q0 -10 12 -4L8 -1 14 -2Q-2 7 -10 0Z",j%2?brass:red))
  }
  flights[i].forEach((f,j)=>{
   const node=f.sample(u),path=f.curve,tail=S(.713,.86,u);
   if(trace){
    const p=new Path2D();p.moveTo(path[0].x,path[0].y);p.bezierCurveTo(...path.slice(1).flatMap(x=>[x.x,x.y]));
    g.setLineDash([9,10]);draw(p,null,i?lilac:brass,2);g.setLineDash([]);
    const start=approach[i][j][0];const q=new Path2D();q.moveTo(start.x,start.y);
    for(let n=1;n<=60;n++){let v=approach[i][j][n];q.lineTo(v.x,v.y)}
    draw(q,null,i?mint:jet,4)
   }
   const from=tail,to=node.u;
   if(to>from){
    const m=S(0,.19,to);const rows=[[17,0,i?night:jet],[11,0,i?lime:red],[3,-5,ice],[1.8,22,i?mint:brass]];
    for(const [w,o,col] of rows)piece(cut(path,w*m,{from:!i&&o!==0?max(.23,from):from,to,offset:o*m,peak:.73,steps:48}),col)
   }
   const pos=node.point;
   if(age<0){
    const r=17*spark;
    if(!i)flower(pos,r*1.25,cycle*3,pale);
    else if(r>0){disc(pos.x,pos.y,r,night,lime,2);star(pos,24*spark,ice,cycle)}
   }
  });
  disc(goal.x,goal.y,9,i?mint:jet);disc(goal.x,goal.y,5,i?coral:red);
  if(age>=0){
   arrive();
   // A brief alternate print. The contact symbol outlives it.
   if(opt.strike&&age<.0125&&!trace){
    alpha(.79,()=>{g.fillStyle=i?'#24184c':jet;g.fillRect(0,0,1600,900)});
    local(goal,i?0:-.93,1,()=>{
     draw('M-1650 14L-155 -24 -410 -73 7 -11 1140 -24 144 25 430 74 0 14Z',i?lime:pale);
     for(let j=0;j<18;j++){
      g.rotate(tau/18);const len=(j%3?144:324)+98*noise(j);
      piece([pt(6,0),pt(56,-8),pt(len,1),pt(80,4)],j%2?ice:i?mint:red)
     }
    })
   }
  }
 }
 if(opt.pins||trace){
  for(const p of [...marks[i].map(k=>pins[k]),pins.heart,...(show?[goal]:[])]){
   disc(p.x,p.y,13,null,depth?jet:paper,7);disc(p.x,p.y,13,null,depth?ice:jet,3);
   local(p,0,1,()=>draw('M-22 0H22 M0 -22V22',null,depth?mint:red,2))
  }
 }
 g.restore();return pins
}
const approach=runners.map((r,i)=>marks[i].map(key=>Array.from({length:61},(_,k)=>sample(i,release[i]*k/60)[key])));
window.ShadowAtlas={render,release,contact,flights,sample,targets};
})();
