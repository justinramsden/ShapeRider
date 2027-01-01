// THE KNOT CAN BE CAUGHT (build 128). Met by a rider already at full speed, it used to keep its distance for the whole minute, because
// it is measured against the speed the rider had when it appeared. A rider who only holds that speed must now come under it.
// node tests/knot1.js
'use strict';
const fs=require('fs');const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF,lcg,bots}=new Function('require','process',t5+';return{createSim,DEF,lcg,bots}')(require,process);
let bad=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)bad++};
function meet(seed,pace){const sim=createSim(seed,Object.assign({},DEF)),r=sim.r,D=sim.D,st={rnd:lcg(seed*13+7),hold:0,useL1:false};let e=null,t0=0,under=-1,minGap=1e9,v0=0;
  for(let i=0;i<120*200;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};D.courseT=1e9;D.lastInput=r.time;r.pace=pace;
    if(!D.enc&&!e&&r.time>25){D.nextBoss='knot';D.warned=2}
    bots.skilled(sim,st,inp);
    if(D.enc&&!e){e=D.enc;t0=r.time;v0=e.v0}
    if(e){if(!D.enc)break;if(r.on&&r.v>v0)r.v=v0;minGap=Math.min(minGap,e.gap);if(under<0&&e.gap<55)under=r.time-t0;if(e.dead)break}   // never faster than when it appeared
    sim.step(inp,1/120)}
  if(process.env.DBG)console.log('t',e.t,'gap',e.gap,'speed',Math.round(r.speed),'v',Math.round(r.v),'idle',D.idle,'dead',e.dead,'time',r.time-t0);
  return{met:!!e,under:+under.toFixed(1),minGap:Math.round(minGap),v0:Math.round(v0),falls:r.falls}}
const a=[[7,1],[42,1.5],[1234,1.9],[99,1.9]].map(([s,p])=>Object.assign(meet(s,p),{p}));
console.log(a.map(o=>`x${o.p}: v0 ${o.v0}, under it after ${o.under}s, nearest ${o.minGap}`).join(' | '));
ok(a.every(o=>o.met),'the Knot is met');ok(a.every(o=>o.under>0&&o.under<40),'a rider who never rides faster than when it appeared still comes under it inside 40 seconds');ok(a.every(o=>o.falls===0),'falls 0');
console.log(bad?bad+' FAILED':'all passed');process.exit(bad?1:0);
