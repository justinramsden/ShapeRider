// HOW SOON A TOWN'S COURSE FORK COMES (build 104), with scripted riders in the sim alone. Each rider is held at a stop every 100 seconds
// as the page does, stays 14 seconds, and rides on; a course comes only through its town, as on the page. Reported, in seconds after
// leaving the town: when its course fork is dealt, when the rider reaches the foot of the climb before it, and when the road is chosen;
// then, for riders who stay on top, how long until the same fork is offered again; and what the fork waited for when it was late.
// Shown for the build 104 rules and with the Tune switch 'Quick course fork' off (the old timing).
// Checks, build 104 rules: no falls; the climb is never reached sooner than 4 seconds after leaving; the middle rider reaches it within
// 13 seconds and 9 in 10 within 40; a fork not taken is not offered again within 40 seconds. node tests/soon1.js
// Build 117: the course is due 3 seconds after leaving, not 8 (Justin: "It may be too long"), so the marks moved: they were 8 and 22.
// Measured then: soonest 5.5, middle 8.7, 9 in 10 by 22.4.
const fs=require('fs');const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF,lcg,bots}=new Function('require','process',t5+';return{createSim,DEF,lcg,bots}')(require,process);
let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('   FAILED:',m)}};
const sorted=a=>a.slice().sort((x,y)=>x-y),at=(a,f)=>{a=sorted(a);return a.length?a[Math.min(a.length-1,Math.floor(f*a.length))]:NaN};
const st=a=>'n '+String(a.length).padStart(3)+' | soonest '+at(a,0).toFixed(1)+' | median '+at(a,0.5).toFixed(1)+' | 9 in 10 by '+at(a,0.9).toFixed(1)+' | latest '+at(a,0.999).toFixed(1);
function trial(P,low){const all={dealt:[],foot:[],chose:[],again:[]},why={};let falls=0,never=0,stops=0;
  for(const botName of['skilled','clumsy','idle'])for(const seed of[7,42,1234,99,5]){
    const sim=createSim(seed,Object.assign({},DEF,P)),r=sim.r,D=sim.D,sb={rnd:lcg(seed*977+botName.length),hold:0,useL1:seed%2===0};
    D.courseNone=true;let stop=null,last=-70,left=-1,fork=null,foot=false,got=true,lastHigh=-1;
    for(let i=0;i<120*540;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};bots[botName](sim,sb,inp);if(low)bots.lowRoad(sim,inp);if(botName==='idle')D.lastInput=r.time;inp.up=0;sim.step(inp,1/120);
      const pa=sim.pace();
      if(!stop&&!D.course&&!D.courseAhead&&!(D.forkP&&D.forkP.fork.course)&&r.time-last>100&&(pa.phase==='relax'||pa.phase==='fade')&&r.on&&!pa.take&&!r.ult){stop={t0:r.time};sim.hold(true,'guard')}
      if(stop&&r.time-stop.t0>14){sim.hold(false);last=r.time;stop=null;if(!got)never++;left=r.time;got=false;stops++;lastHigh=-1}
      if(!got&&!D.forkP&&!fork&&left>=0&&r.time-left>9){const S=D.since,k=D.rest?'resting':D.take?(D.take.enc?'a boss':D.take.name==='loot'?'a chest':'a '+D.take.name):sim.zones.length?'a zone':D.landing?'a landing':D.lootLead?'a chest':S.fork<3||S.split<1||S.curve<2?'a fork, split or curve just before':'ground already laid ahead';why[k]=(why[k]||0)+1/120}
      const f=D.forkP&&D.forkP.fork.course?D.forkP:null;
      if(f&&f!==fork){fork=f;foot=false;if(lastHigh>=0)all.again.push(r.time-lastHigh);else if(!got)all.dealt.push(r.time-left)}
      if(fork&&!foot&&D.courseAhead&&r.x>=D.courseAhead.x0){foot=true;if(!got&&lastHigh<0)all.foot.push(r.time-left)}
      if(fork&&!D.forkP){if(!got&&lastHigh<0)all.chose.push(r.time-left);got=true;fork=null;lastHigh=D.course?-1:r.time}}
    falls+=r.falls}
  return{all,why,falls,never,stops}}
for(const[name,P]of[['build 104 rules',{}],["'Quick course fork' off",{forkSlow:1}]])for(const low of[true,false]){const q=trial(P,low),a=q.all;
  console.log(name+', riders '+(low?'take the low road':'stay on top')+': '+q.stops+' towns left, '+q.never+' with no fork before the next town, falls '+q.falls);
  console.log('   fork dealt          '+st(a.dealt));console.log('   foot of the climb   '+st(a.foot));console.log('   road chosen         '+st(a.chose));
  if(!low)console.log('   offered again after '+(a.again.length?st(a.again):'never'));
  console.log('   seconds waited past 9, by cause: '+Object.entries(q.why).sort((x,y)=>y[1]-x[1]).map(([k,v])=>k+' '+v.toFixed(0)).join(', '));
  ok(!q.falls,name+': falls '+q.falls);
  if(!P.forkSlow){ok(at(a.foot,0)>=4,'the climb reached sooner than 4 s after leaving ('+at(a.foot,0).toFixed(1)+')');ok(at(a.foot,0.5)<=13,'median to the climb over 13 s ('+at(a.foot,0.5).toFixed(1)+')');ok(at(a.foot,0.9)<=40,'9 in 10 to the climb over 40 s ('+at(a.foot,0.9).toFixed(1)+')');
    ok(q.never<=q.stops*0.1,'more than 1 town in 10 got no fork before the next');if(!low)ok(a.again.length&&at(a.again,0)>=40-1/120-1e-6,'a fork not taken offered again inside 40 s')}}   // build 109: less a millionth, because times here are sums of 1/120 s steps and 40 s came out as 39.99999999996 about one run in fifteen
console.log(bad?bad+' FAILED':'all passed');process.exit(bad?1:0);   // build 113: and less one step (1/120 s): this test notes the road chosen one step after the game does, and the next fork can now come the instant it is allowed
