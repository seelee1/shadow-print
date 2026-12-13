// Run with node scripts/check-carve.cjs from the skill directory. No dependencies.
"use strict";
const assert=require("node:assert/strict");
const {at,cut,comb,warp}=require("../assets/carve.js");
const pt=(x,y)=>({x,y});
const near=(v,w)=>assert.ok(Math.abs(v-w)<1e-7,`${v} != ${w}`);
const same=(v,w)=>{near(v.x,w.x);near(v.y,w.y)};
const line=[0,40,80,120].map(x=>pt(x,0));
const arch=[pt(0,0),pt(0,60),pt(60,60),pt(60,0)];
same(at(arch,.5),pt(30,45));

// A changing normal follows both vertical tangents and the horizontal crown.
const curved=cut(arch,4,{steps:10,peak:.5,offset:2});
assert.equal(curved.length,20);
same(curved[0],pt(-2,0));same(curved[10],pt(62,0));
same(curved[5],pt(30,43));same(curved[15],pt(30,51));
const trimmed=cut(line,5,{steps:8,from:.25,to:.75,peak:.34,power:2,offset:-3});
same(trimmed[0],pt(30,-3));same(trimmed[8],pt(90,-3));
same(trimmed[3],pt(50.4,-8));same(trimmed[13],pt(50.4,2));
assert.deepEqual(cut(line,1,{from:.6,to:.6}),[]);
assert.deepEqual(cut(line,0),[]);
assert.deepEqual(cut([line[0],line[0],line[0],line[0]],1),[]);
const flat=cut([line[0],line[0],line[3],line[3]],2,{offset:4});
same(flat[0],pt(0,4));same(flat[24],pt(120,4));

// With vertical strokes, a positive bow pulls left on the canvas.
const lower=line.map(p=>pt(p.x,60));
const row=comb(line,lower,3,6,{bend:8,spacing:2,endSpacing:1,fade:.5,peak:.5});
assert.equal(row.length,3);
same(row[1][0],pt(30,0));same(row[1][24],pt(60,60));
same(row[0][12],pt(-2,30));same(row[0][36],pt(-14,30));
same(row[2][12],pt(115,30));same(row[2][36],pt(109,30));
same(comb(line,lower,1,5,{spacing:3})[0][0],pt(60,0));
assert.deepEqual(comb(line,line,4,4),[]);

// Rigid region, quadratic envelope, seam and predictable phase lag.
const a=line[0],b=line[3];
same(warp(pt(-7,10),a,b,.1,30),pt(-7,10));
same(warp(pt(60,5),a,b,.25,20,0),pt(60,10));
same(warp(b,a,b,.5,20,Math.PI/2),pt(120,20));
same(warp(b,a,b,0,20),warp(b,a,b,1,20));
same(warp(b,a,a,.25,10),b);

// Turning the whole drawing must rotate the cuts and deformation together.
const rotate=p=>pt(17-p.y,5+p.x);
const turned=cut(arch.map(rotate),4,{steps:10,peak:.5,offset:2});
curved.forEach((p,i)=>same(turned[i],rotate(p)));
same(warp(rotate(b),rotate(a),rotate(b),.3,11),rotate(warp(b,a,b,.3,11)));
console.log("ShadowCarve geometry OK");
