// THE NAMED TOWNS (builds 89 and 90) with scripted riders. For every town in the sim's table, each rider is held at a shop stop (as the
// page does) with every town set to that one, and stays in it for 25 seconds. Reported per town and rider: towns entered, pieces of town
// ground ridden, the slowest and fastest speed from the third piece on (clear of the wall), town coins taken, the share of time in the air (a rider left alone must stay on the ground), falls and bumps, whether the track
// changed on screen, and what the next course fork after the town led to (it must be that town's own course).
// A crashed rider may crawl up a town's rise (the engine's floor is about 40 px/s, for about two seconds); a rider left alone must keep 150.
// Build 92: a visit lays at most 12 coins (the rider left alone stays 100 seconds to reach that limit), one at a time in the first three
// towns passed and in threes after.
// node tests/town1.js [town]
const fs=require('fs');const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF,lcg,bots}=new Function('require','process',t5+';return{createSim,DEF,lcg,bots}')(require,process);
const S0=createSim(1,DEF),only=process.argv[2];let bad=0;
for(const tk of Object.keys(S0.towns)){if(only&&only!==tk)continue;const want=S0.towns[tk].course;
 for(const botName of['skilled','random','clumsy','idle']){let towns=0,pcs=0,vmin=1e9,vmax=0,coins=0,cTot=0,falls=0,changed=0,next=[],tales=0,len=0,air=0,inside=0,b0=0,bumps=0,laidMax=0,ones=0,threes=0,odd=0;const STAY=botName==='idle'?100:25;const SEEDS=[7,42,1234];
  for(const seed of SEEDS){const sim=createSim(seed,Object.assign({},DEF,{audit:true,town:tk})),r=sim.r,D=sim.D,st={rnd:lcg(seed*977+botName.length),hold:0,useL1:seed%2===0};
    let stop=null,last=-40,seen=new Set(),f0=0,lastFork=null;if(seed===42)D.towns=5;   // one of the three games starts as if five towns were already passed, so its towns hang threes
    for(let i=0;i<120*(botName==='idle'?620:330);i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};bots[botName](sim,st,inp);if(botName==='idle')D.lastInput=r.time;sim.step(inp,1/120);
      const pa=sim.pace(),pc=sim.pieces[r.pi],inT=pc.townK===tk&&pc.feat==='idle';
      if(!stop&&!D.course&&!D.courseAhead&&!(D.forkP&&D.forkP.fork.course)&&r.time-last>70&&(pa.phase==='relax'||pa.phase==='fade')&&r.on&&!pa.take&&!r.ult){stop={t0:r.time,in:0};sim.hold(true,'guard');f0=r.falls;b0=r.bumps}
      if(stop){if(inT){if(!stop.in){stop.in=r.time;towns++}
          if(!seen.has(pc)){seen.add(pc);pcs++;cTot+=pc.coins.length;len=pc.x1-pc.x0}if(!r.on)air+=1/120;inside+=1/120;if(seen.size>=3){vmin=Math.min(vmin,r.speed);vmax=Math.max(vmax,r.speed)}}
        if((stop.in&&r.time-stop.in>STAY)||r.time-stop.t0>STAY+35){let laid=0;for(const q of seen){coins+=q.coins.filter(c=>c.got).length;laid+=q.coins.length;if(q.coins.length===1)ones++;else if(q.coins.length===3)threes++;else if(q.coins.length)odd++}laidMax=Math.max(laidMax,laid);falls+=r.falls-f0;bumps+=r.bumps-b0;sim.hold(false);last=r.time;stop=null;seen=new Set()}}
      if(D.forkP&&D.forkP!==lastFork){lastFork=D.forkP;if(D.forkP.fork.course&&towns)next.push(sim.courses[D.forkP.fork.ck].id)}}
    tales+=sim.told.filter(t=>t.key==='town_'+tk).length;changed+=sim.audit()}
  const own=next.filter(k=>k===want).length,ok=!falls&&!changed&&towns&&vmin>=38&&(botName!=='idle'||vmin>=150)&&own&&tales===SEEDS.length&&(botName!=='idle'||(coins===0&&air/Math.max(1,inside)<0.02&&laidMax>=10))&&laidMax<=12&&!odd&&ones&&threes;if(!ok)bad++;
  console.log((ok?'ok  ':'BAD ')+tk.padEnd(12),botName.padEnd(8),'towns',towns,'pieces',pcs,'len',len|0,'| speed',vmin|0,'to',vmax|0,'| coins taken',coins,'of',cTot,'| most laid in one visit',laidMax,'(singles',ones,'threes',threes+')','| in the air',Math.round(100*air/Math.max(1,inside))+'%','| falls',falls,'bumps',bumps,'| changed',changed,'| forks after: own course',own,'other',next.length-own,'| tale once',tales===SEEDS.length)}}
if(bad){console.log('FAIL',bad);process.exitCode=1}
