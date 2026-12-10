// THE NAIL'S LANDING (build 96). A skilled scripted rider jumps every nail it meets. For each jump over a nail: how far past the nail it
// came down, whether that was still on the nail's own clear run-out, what kind of ground it came down on if not, the slope there
// (below zero is uphill), and whether anything hit or bumped the rider in the second after landing. Justin's report: jumping a nail at
// a normal speed often ended in or just before a spike, or on a rise that cost speed. node tests/nail1.js
const fs=require('fs');const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF,lcg,bots}=new Function('require','process',t5+';return{createSim,DEF,lcg,bots}')(require,process);
let n=0,own=0,up=0,hurt=0,near=0;const dist=[],on={},run=[];
for(const seed of[7,42,1234,99,2024,31,555,808]){const sim=createSim(seed,Object.assign({},DEF)),r=sim.r,D=sim.D,st={rnd:lcg(seed*13+7),hold:0,useL1:false};let cur=null,watch=null;
  for(let i=0;i<120*600;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};D.courseT=1e9;bots.skilled(sim,st,inp);inp.up=0;const on0=r.on;sim.step(inp,1/120);const pc=sim.pieces[r.pi];
    if(!cur&&!r.on&&pc.feat==='nail'){const o=pc.tracks[0].obs.find(o=>o.nail);if(o&&r.x<o.x&&o.x-r.x<400)cur={o,pc}}
    if(cur&&r.on&&!on0){if(r.x>cur.o.x){n++;const d=r.x-cur.o.x,t=pc.tracks[r.ti],sl=sim.tS(t,r.x);dist.push(d);run.push(cur.pc.x1-cur.o.x);
        if(pc===cur.pc)own++;else on[pc.feat]=(on[pc.feat]||0)+1;if(sl<-0.06)up++;
        let nb=1e9;for(const q of sim.pieces.slice(r.pi,r.pi+3))for(const tt of q.tracks)for(const ob of(tt.obs||[]))if(!ob.nail&&ob.x>r.x-20&&ob.x-r.x<nb)nb=ob.x-r.x;if(nb<260)near++;
        watch={t:r.time,h:r.hits,b:r.bumps}}cur=null}
    if(watch&&r.time-watch.t>1){if(r.hits>watch.h||r.bumps>watch.b)hurt++;watch=null}}}
dist.sort((a,b)=>a-b);run.sort((a,b)=>a-b);const pct=v=>Math.round(100*v/Math.max(1,n))+'%';
console.log('nails jumped',n,'| came down',dist[0]|0,'to',dist[dist.length-1]|0,'px past the nail, median',dist[n>>1]|0,'| clear run-out after the nail',run[0]|0,'to',run[run.length-1]|0,'px');
console.log('landed on the nail\'s own run-out',pct(own),'| elsewhere:',JSON.stringify(on),'| landed on a rise',pct(up),'| an obstacle within 260 px of the landing',pct(near),'| hit or bumped within a second',pct(hurt));
