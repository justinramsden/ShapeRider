// LONG BOWL (build 89) with scripted riders. Each rider is held at a shop stop (as the page does) with every town set to Long Bowl, and
// stays in the town for 25 seconds. Reported: towns entered, bowls ridden, the slowest and fastest speed from the third bowl on (clear of the wall), town coins taken,
// falls and hits inside, whether the track changed on screen, and what the next course fork after the town led to (it must be the
// Pendulum). node tests/town1.js
const fs=require('fs');const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF,lcg,bots}=new Function('require','process',t5+';return{createSim,DEF,lcg,bots}')(require,process);
let bad=0;
for(const botName of['skilled','random','clumsy','idle']){let towns=0,bowls=0,vmin=1e9,vmax=0,coins=0,cTot=0,falls=0,hits=0,changed=0,next=[],tales=0;
  for(const seed of[7,42,1234,99]){const sim=createSim(seed,Object.assign({},DEF,{audit:true,town:'longbowl'})),r=sim.r,D=sim.D,st={rnd:lcg(seed*977+botName.length),hold:0,useL1:seed%2===0};
    let stop=null,last=-40,seen=new Set(),f0=0,h0=0,lastFork=null;
    for(let i=0;i<120*420;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};bots[botName](sim,st,inp);if(botName==='idle')D.lastInput=r.time;sim.step(inp,1/120);
      const pa=sim.pace(),pc=sim.pieces[r.pi];
      if(!stop&&!D.course&&r.time-last>70&&(pa.phase==='relax'||pa.phase==='fade')&&r.on&&!pa.take&&!r.ult){stop={t0:r.time,in:0};sim.hold(true,'guard');f0=r.falls;h0=r.hits}
      if(stop){if(pc.bowl){if(!stop.in){stop.in=r.time;towns++;}
          if(!seen.has(pc)){seen.add(pc);bowls++;cTot+=pc.coins.length}if(seen.size>=3){vmin=Math.min(vmin,r.speed);vmax=Math.max(vmax,r.speed)}}
        if((stop.in&&r.time-stop.in>25)||r.time-stop.t0>60){for(const q of seen)coins+=q.coins.filter(c=>c.got).length;falls+=r.falls-f0;hits+=r.hits-h0;sim.hold(false);last=r.time;stop=null;seen=new Set()}}
      if(D.forkP&&D.forkP!==lastFork){lastFork=D.forkP;if(D.forkP.fork.course)next.push(sim.courses[D.forkP.fork.ck].id)}}
    tales+=sim.told.filter(t=>t.key==='town_longbowl').length;changed+=sim.audit()}
  const pend=next.filter(k=>k==='pendulum').length;if(falls||changed||!towns||vmin<45||!pend||tales!==4)bad++;
  console.log(botName.padEnd(8),'towns',towns,'bowls',bowls,'| speed from the third bowl on',vmin|0,'to',vmax|0,'| town coins taken',coins,'of',cTot,'| falls',falls,'hits',hits,'| track changed on screen',changed,'| course forks after: pendulum',pend,'other',next.length-pend,'| the tale told once per game:',tales===4)}
if(bad){console.log('FAIL');process.exitCode=1}
