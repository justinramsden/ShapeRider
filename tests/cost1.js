// Build 121: TIME IN TOWN COSTS. Justin, 20 Dec 2026: "spending time in town or paused should cost Now and momentum and upgrades."
// With a panel holding the rider for 70 seconds: the Now drains, momentum eases toward x1 and a bought level loses life. With the
// switch off all three stand still, as in builds 106 to 120.      node tests/cost1.js
const fs=require('fs');const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF}=new Function('require','process',t5+';return{createSim,DEF}')(require,process);
let bad=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)bad++};
const blank=()=>({heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0});
function held(P){const sim=createSim(7,Object.assign({},DEF,P)),r=sim.r;
  for(let i=0;i<120*4;i++){const inp=blank();inp.heavy=i%60<30;sim.step(inp,1/120)}          // a little riding first
  r.score+=6000;r.pace=1.6;r.lv[1]=2;r.life[1]=1;sim.step(blank(),1/120);const a={rate:r.rate,pace:r.pace,life:r.life[1]};
  sim.hold(true,'');for(let i=0;i<120*70;i++)sim.step(blank(),1/120);
  return{a,b:{rate:r.rate,pace:r.pace,life:r.life[1],lv:r.lv[1]},falls:r.falls}}
const on=held({townCosts:true}),off=held({});
ok(on.a.rate>=6000&&on.b.rate===0,'on: the Now drains while held ('+on.a.rate+' to '+on.b.rate+' after 70 s)');
ok(on.b.pace<1.25&&on.b.pace>1.1,'on: momentum eases toward x1 (x1.60 to x'+on.b.pace.toFixed(2)+')');
ok(on.b.life<on.a.life||on.b.lv<2,'on: a bought level goes on wearing (life '+on.a.life.toFixed(2)+' to '+on.b.life.toFixed(2)+', level '+on.b.lv+')');
ok(off.b.rate>=off.a.rate&&off.b.pace>=1.6&&off.b.life===off.a.life,'off: the Now does not drain, and the other two stand still ('+off.b.rate+', x'+off.b.pace.toFixed(2)+', life '+off.b.life.toFixed(2)+')');
ok(on.falls===0&&off.falls===0,'nobody falls');
console.log(bad?bad+' FAILED':'all passed');process.exit(bad?1:0);
