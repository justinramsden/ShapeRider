// THE DIRECTOR FOLLOWS EFFORT (build 107), with scripted riders in the sim alone. node tests/effort1.js
// Justin: "the game gets more and more interesting and difficult the more active the player currently is. It must react quickly to the
// players current state of effort... if things are very tense for too long it should down shift temporarily... Likewise if the player
// is not doing much for too long it should offer a little more interest and challenge."
// One rider changes pace: 90 seconds riding as the skilled rider, 75 seconds COASTING (thumb resting on the screen, dodging what must
// be dodged, no tricks, no heavy), then 45 seconds skilled again. Checked on five seeds:
//   1. effort is higher active than coasting, is under 0.2 within 10 seconds of coasting, and is back over 0.3 within 8 seconds
//      of riding again (middle seed);
//   2. the world follows: engagement is lower while coasting, and while active the rider is lifted and laid harder ground than the
//      same rider with the switch off (build 108 made the calm side mild, so what a coaster is laid is only reported);
//   3. no offer comes in the first 90 seconds; one comes during the coast, 20 to 75 seconds in (a takeover stops the count, and a
//      long fork already laid can hold an offer back, so 4 seeds of 5), and makes the gathering richer;
//   4. with each Tune switch off, its part is gone: engagement is attention again, no offers, no long breaths;
//   5. a long skilled ride takes long breaths: each is a relax of 9 to 12 seconds (build 108; 14 to 18 in build 107), not within a minute
//      of the last, and the ride is less intense during it than before it;
//   6. a rider who never touches the screen gets no offers and no breaths; nobody falls;
//   7. the Wayfarer speaks of the Now once, when the count first passes 1,200, and not when the count is shown per minute.
const fs=require('fs');const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF,lcg,bots}=new Function('require','process',t5+';return{createSim,DEF,lcg,bots}')(require,process);
let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('   FAILED:',m)}};
const mean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:NaN,med=a=>a.slice().sort((x,y)=>x-y)[a.length>>1],f2=x=>x.toFixed(2);
const blank=()=>({heavy:false,holdMs:0,flat:false,hang:false,rheld:false,emits:[],jump:false,drag:0,ult:0,rush:false,up:0});
// the coaster: the skilled rider's eyes and reflexes on the ground, and nothing else. A thumb rests on the screen, so attention stays up.
function coast(sim,st,inp){const r=sim.r;if(r.on)bots.skilled(sim,st,inp);else{st.air=false;st.lootJump=null}
  inp.heavy=false;inp.holdMs=0;st.holdMs=0;inp.rush=false;inp.up=0;inp.ult=0;inp.flat=false;inp.emits=inp.emits.filter(e=>e.side==='L');inp.rheld=true}
function paced(seed,P){const sim=createSim(seed,Object.assign({},DEF,P)),r=sim.r,D=sim.D,st={rnd:lcg(seed*7+1),hold:0};
  const HZ=['thicket','crawler','nail','spikes','hole'],cnt=()=>{let h=0,f=D.count.flow||0,n=0;for(const k in D.count){n+=D.count[k];if(HZ.includes(k))h+=D.count[k]}return{h,f,n}};let c0=null;
  const o={eA:[],eC:[],gA:[],gC:[],vC:[],dA:[],uA:[],hz:0,flow:0,cards:0,diff:0,inviteAt:[],lowIn:NaN,backIn:NaN,invA:0,rich:0,upMax:0};let inv=0,eng=-1;
  for(let i=0;i<120*210;i++){const t=i/120,mode=t<90?'a':t<165?'c':'a2',inp=blank();(mode==='c'?coast:bots.skilled)(sim,st,inp);sim.step(inp,1/120);
    if(i===120*90-1)o.invA=D.inviteN;
    if(i===120*100)c0=cnt();if(i===120*165){const c=cnt();o.hz=c.h-c0.h;o.flow=c.f-c0.f;o.cards=c.n-c0.n}
    if(mode==='c'&&isNaN(o.lowIn)&&D.eff<0.2)o.lowIn=t-90;
    if(mode==='a2'&&isNaN(o.backIn)&&D.eff>0.3)o.backIn=t-165;
    if(D.eng!==eng){eng=D.eng;if(Math.abs(D.eng-D.attn)>0.02)o.diff++}if(D.up>o.upMax)o.upMax=D.up;     // engagement is set when ground is laid
    if(D.inviteN>inv){inv=D.inviteN;o.inviteAt.push(t);o.rich=D.bonusT-r.time}
    if(i%120===0&&!D.rest&&!D.course){if(t>30&&t<90){o.eA.push(D.eff);o.gA.push(D.eng);o.dA.push(D.d);o.uA.push(D.up)}if(t>100&&t<165){o.eC.push(D.eff);o.gC.push(D.eng);o.vC.push(D.vt)}}}
  o.falls=r.falls;o.offers=D.inviteN;return o}
console.log('A RIDER WHO CHANGES PACE: 90 s active, 75 s coasting, 45 s active');
{const sum=(A,k)=>A.reduce((x,o)=>x+o[k],0),S=[7,42,1234,99,5],R=S.map(s=>paced(s,{})),Off=S.map(s=>paced(s,{effortOff:1,lullOff:1})),m=k=>mean(R.map(o=>mean(o[k])));
  for(const o of R)console.log('  effort active',f2(mean(o.eA)),'coasting',f2(mean(o.eC)),'| under 0.2 after',o.lowIn.toFixed(1)+' s of coasting','| back over 0.3 in',o.backIn.toFixed(1)+' s','| engagement',f2(mean(o.gA)),'then',f2(mean(o.gC)),'| offers at',o.inviteAt.map(t=>(t-90).toFixed(0)+' s').join(', ')||'none','| falls',o.falls);
  console.log('  all five: effort',f2(m('eA')),'active,',f2(m('eC')),'coasting | engagement',f2(m('gA')),'then',f2(m('gC')),'| ground laid for the coaster: hazards',sum(R,'hz'),'plain flow',sum(R,'flow'),'of',sum(R,'cards'),'(with the switch off: hazards',sum(Off,'hz'),'plain flow',sum(Off,'flow'),'of',sum(Off,'cards')+')');
  ok(R.every(o=>o.falls===0)&&Off.every(o=>o.falls===0),'nobody falls');
  ok(m('eA')>m('eC')+0.15,'effort is higher active than coasting');ok(R.every(o=>mean(o.eC)<0.25),'effort is low while coasting');
  ok(med(R.map(o=>o.lowIn))<=10,'coasting, effort is under 0.2 within 10 seconds (middle seed '+med(R.map(o=>o.lowIn)).toFixed(1)+')');
  ok(med(R.map(o=>o.backIn))<=8,'riding again, effort is back over 0.3 within 8 seconds (middle seed '+med(R.map(o=>o.backIn)).toFixed(1)+')');
  ok(R.every(o=>mean(o.gA)>mean(o.gC))&&m('gA')>m('gC')+0.1,'engagement is lower while coasting');
  console.log('  while active: lift',f2(m('uA')),'| difficulty of the ground laid',f2(m('dA')),'(with the switch off:',f2(mean(Off.map(o=>mean(o.dA))))+')');
  ok(m('uA')>0.15&&m('dA')>mean(Off.map(o=>mean(o.dA))),'an active rider is lifted, and is laid harder ground than with the switch off (build 108: the calm side is mild by design, so the ground laid for a coaster is only reported)');
  ok(R.every(o=>o.invA===0),'no offer in the first 90 seconds, active');
  ok(R.filter(o=>o.inviteAt.some(t=>t>=110&&t<=165)).length>=4&&R.every(o=>o.offers>=1),'an offer comes 20 to 75 seconds into the coast (at least 4 seeds of 5; a long fork or a takeover already laid can hold one back), and to every seed in the end');
  ok(R.every(o=>o.inviteAt.every((t,i,a)=>!i||t-a[i-1]>=45)),'offers are at least 45 seconds apart');
  ok(R.every(o=>o.rich>13),'an offer makes the gathering richer for 14 seconds');
  console.log('EACH TUNE SWITCH OFF');
  console.log('  "follows effort" off: times engagement differed from attention',Off.map(o=>o.diff).join(' '),'(on:',R.map(o=>o.diff).join(' ')+') | most lift',f2(Math.max(...Off.map(o=>o.upMax))),'(on:',f2(Math.max(...R.map(o=>o.upMax)))+') | offers with the lull switch off',Off.map(o=>o.offers).join(' '));
  ok(Off.every(o=>o.diff===0&&o.upMax===0),'with "Director follows effort" off, engagement is attention and nothing is lifted');ok(R.every(o=>o.diff>20)&&Math.max(...R.map(o=>o.upMax))>0.3,'and on, it differs');ok(Off.every(o=>o.offers===0),'with "Offers more after a lull" off, no offers')}
console.log('A LONG SKILLED RIDE: 8 minutes, five seeds');
{let n=0,nOff=0,falls=0;const before=[],during=[],gaps=[],kinds={};
  for(const off of[0,1])for(const seed of[1,2,3,4,5]){const sim=createSim(seed,Object.assign({},DEF,off?{tenseOff:1}:{})),r=sim.r,D=sim.D,st={rnd:lcg(seed*7+1),hold:0},I=[];let bn=0,last=-99,open=null;
    for(let i=0;i<120*480;i++){const inp=blank();bots.skilled(sim,st,inp);sim.step(inp,1/120);I.push(D.I);
      if(D.breathN>bn){bn=D.breathN;ok(D.phEnd-D.ph0>=9&&D.phEnd-D.ph0<=12.5,'a long breath is a relax of 9 to 12 seconds (build 108; it was 14 to 18) ('+(D.phEnd-D.ph0).toFixed(1)+')');ok(D.phase==='relax','and it is a relax');kinds[D.rk]=(kinds[D.rk]||0)+1;
        if(last>0)gaps.push(r.time-last);last=r.time;open={i,lead:D.tp-r.time}}
      if(open&&i===open.i+Math.round(120*(open.lead+9))){const a=open.i+Math.round(120*(open.lead+2));before.push(mean(I.slice(Math.max(0,open.i-120*20),open.i)));during.push(mean(I.slice(a,i)));open=null}}
    if(off)nOff+=bn;else n+=bn;falls+=r.falls}
  console.log('  long breaths',n,'in 40 minutes (switch off:',nOff+') | intensity in the 20 s before',f2(mean(before)),'and during',f2(mean(during)),'| soonest repeat',gaps.length?Math.min(...gaps).toFixed(0)+' s':'-','| kinds of relax',JSON.stringify(kinds),'| falls',falls);
  ok(n>=3,'a long skilled ride takes long breaths');ok(nOff===0,'none with "Eases off after long tension" off');ok(falls===0,'nobody falls');
  ok(mean(during)<mean(before)-0.1,'the ride is less intense during a long breath than before it');ok(gaps.every(g=>g>=60),'never two within a minute')}
console.log('A RIDER WHO NEVER TOUCHES THE SCREEN, AND THE NOW');
{const sim=createSim(3,Object.assign({},DEF)),D=sim.D;for(let i=0;i<120*180;i++)sim.step(blank(),1/120);
  console.log('  idle: effort',f2(D.eff),'offers',D.inviteN,'breaths',D.breathN,'falls',sim.r.falls);ok(D.eff<0.05&&D.inviteN===0&&D.breathN===0&&sim.r.falls===0,'an idle rider gets no offers and no breaths');
  for(const w of[0,2]){const sim=createSim(1,Object.assign({},DEF,{rateWord:w})),r=sim.r,st={rnd:lcg(8),hold:0};let at=NaN,rateThen=0;
    for(let i=0;i<120*300;i++){const inp=blank();bots.skilled(sim,st,inp);sim.step(inp,1/120);if(isNaN(at)&&sim.told.some(t=>t.key==='now')){at=r.time;rateThen=r.rate}}
    const k=sim.told.filter(t=>t.key==='now');console.log('  count shown as',w?'/min':'NOW',': the Wayfarer on the Now',k.length?'at '+at.toFixed(0)+' s, count '+Math.round(rateThen):'never',k.length?'| "'+k[0].text+'"':'');
    ok(w?k.length===0:k.length===1&&k[0].who==='wayfarer'&&rateThen>=1200,w?'no line about the Now when the count is per minute':'the Wayfarer speaks of the Now once, when it first passes 1,200')}}
console.log(bad?bad+' FAILED':'all passed');process.exit(bad?1:0);
