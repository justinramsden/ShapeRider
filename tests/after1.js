// AFTER A COURSE (build 97). The result card covers the middle of the screen for 6 seconds from the moment a course ends. Justin: no
// hazard should come until a second after it has gone. For every course a scripted rider finishes, this reports how long after the
// result the rider reached the first hazard of any kind (a piece of spikes, thicket, web, crawler, nail or hole, or any obstacle
// standing on the Line), and counts hits and bumps in those first 7 seconds. node tests/after1.js
const fs=require('fs');const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF,lcg,bots}=new Function('require','process',t5+';return{createSim,DEF,lcg,bots}')(require,process);
const HAZ=/spikes|thicket|web|crawler|nail|hole/;let bad=0;
for(const botName of['skilled','clumsy']){const first=[];let n=0,early=0,hurt=0;
  for(const seed of[7,42,1234,99,2024,31]){const sim=createSim(seed,Object.assign({},DEF)),r=sim.r,D=sim.D,st={rnd:lcg(seed*13+7),hold:0,useL1:false};let seenN=0,w=null;
    for(let i=0;i<120*900;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};bots[botName](sim,st,inp);bots.lowRoad(sim,inp);inp.up=0;sim.step(inp,1/120);
      if(D.courseN!==seenN){seenN=D.courseN;w={t:r.time,h:r.hits,b:r.bumps,done:false};n++}
      if(w){const pc=sim.pieces[r.pi],el=r.time-w.t,haz=HAZ.test(pc.feat)||pc.tracks.some(t=>(t.obs||[]).some(o=>Math.abs(o.x-r.x)<200));
        if(haz&&!w.done){w.done=true;first.push(el);if(el<7)early++}
        if(el>=7){if(r.hits>w.h||r.bumps>w.b)hurt++;if(!w.done)first.push(99);w=null}}}}
  first.sort((a,b)=>a-b);if(early)bad++;const f=v=>v>=99?'more than 7':v.toFixed(1);
  console.log(botName.padEnd(8),'courses finished',n,'| first hazard reached after',first.length?f(first[0]):'-','s at the soonest, median',first.length?f(first[first.length>>1]):'-','s | reached one inside 7 s:',early,'of',n,'| hit or bumped inside 7 s:',hurt)}
if(bad){console.log('FAIL');process.exitCode=1}
