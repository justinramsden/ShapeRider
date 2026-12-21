// WHAT COMES DURING A BOSS FIGHT (build 98). Justin: the Ark arrived as he rolled into a town, and for the whole fight the Line dealt
// ordinary high-level hazards. A boss decides what ground comes while it is on stage (the Ark asks for jumps and bowls only). This
// rides to each boss in turn with a skilled scripted rider and lists every kind of piece dealt while the boss was on stage, counting
// hazards, chests and town walls among them, and whether the boss still held the dealer at the end. node tests/boss5.js
const fs=require('fs');const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF,lcg,bots}=new Function('require','process',t5+';return{createSim,DEF,lcg,bots}')(require,process);
const HAZ=/spikes|thicket|web|crawler|nail|hole/;let bad=0;
for(const boss of['ark','dragon','knot','mirror']){let fights=0,haz=0,loot=0,lost=0,town=0;const kinds={};
  for(const seed of[7,42,1234,99,2024,31,555,808]){const sim=createSim(seed,Object.assign({},DEF)),r=sim.r,D=sim.D,st={rnd:lcg(seed*13+7),hold:0,useL1:false};let on=false,n0=0,stop=null,last=0;
    for(let i=0;i<120*420;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};D.courseT=1e9;if(!D.enc&&!on&&r.time>20){D.nextBoss=boss;D.warned=2}
      bots.skilled(sim,st,inp);inp.up=0;sim.step(inp,1/120);const pa=sim.pace();
      // the page's shop timing, as closely as a test can follow it: it never begins a stop with a boss on stage
      if(!stop&&!D.enc&&!D.course&&r.time-last>45&&(pa.phase==='relax'||pa.phase==='fade')&&r.on&&!pa.take&&!r.ult){stop={t0:r.time};sim.hold(true,'guard')}
      if(stop&&r.time-stop.t0>14){sim.hold(false);last=r.time;stop=null}
      if(D.enc&&!on){on=true;fights++;n0=sim.pieces.length;if(D.gate||D.textHold||(stop&&r.time-stop.t0<14))town++}
      if(on&&!D.enc){on=false;for(const p of sim.pieces.slice(n0)){kinds[p.feat]=(kinds[p.feat]||0)+1;if(HAZ.test(p.feat)||p.tracks.some(t=>(t.obs||[]).length))haz++;if(p.loot)loot++}break}
      if(on&&D.enc&&!D.enc.dead&&!D.take&&!D.rest)lost++}}
  if(haz||loot||lost||town)bad++;
  console.log(boss.padEnd(7),'fights',fights,'| pieces dealt during them:',JSON.stringify(kinds),'| hazards',haz,'chests',loot,'| moments the boss had lost the dealer',lost,'| fights begun at a town',town)}
if(bad){console.log('FAIL');process.exitCode=1}
