// Build 122: bosses take their turn, towns come further apart, and more hazards are dealt. Each has a Tune switch (P.bossTurn,
// P.farTowns, P.moreHaz). This rides whole sittings headless (tests/sitting/sitting.js, which stands in for the page) with the three on
// and with the three off, and checks what each one promises. The sittings are seeded, so the counts repeat from run to run.
//   node tests/turn1.js [minutes=16]
'use strict';
const {run}=require('./sitting/sitting.js');
const MIN=+process.argv[2]||16,HZ=['thicket','web','crawler','nail','spikes','hole'];
let bad=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)bad++};
const med=a=>{const s=a.slice().sort((x,y)=>x-y);return s.length?s[s.length>>1]:NaN};
function sitting(seed,P){
  let forkInTurn=0,stopInTurn=0,np=0,wasHold=false;
  const each=sim=>{const D=sim.D;
    for(;np<sim.pieces.length;np++)if(sim.pieces[np].feat==='fork'&&D.bossTurn)forkInTurn++;        // a fork laid while a boss had its turn
    const hold=!!(D.textHold&&D.stop&&D.stop.bar);if(hold&&!wasHold&&D.bossTurn)stopInTurn++;wasHold=hold};   // a stop begun while a boss had its turn
  const d=run('skilled_courses',seed,MIN,{P,each});
  const all=d.events.filter(e=>e.k==='shop'),ped=all.filter(e=>e.town==='pedlar').length,shops=all.filter(e=>P.midPedlar===false||e.town!=='pedlar').map(e=>e.t),gaps=shops.slice(1).map((t,i)=>(t-shops[i])/60),boss=d.events.filter(e=>e.k==='boss_start').map(e=>e.t/60);
  return{d,gaps,boss,ped,haz:HZ.reduce((a,k)=>a+(d.dealt[k]||0),0),forkInTurn,stopInTurn}}
for(const seed of[1,2]){
  const on=sitting(seed,{}),off=sitting(seed,{bossTurn:false,farTowns:false,moreHaz:false,midPedlar:false});
  console.log(`seed ${seed}, ${MIN} minutes. on: bosses at ${on.boss.map(t=>t.toFixed(1)).join(' ')||'none'}; towns ${on.gaps.length+1}, ${med(on.gaps).toFixed(1)} min apart, the Pedlar ${on.ped} times between; hazards ${on.haz}. off: bosses at ${off.boss.map(t=>t.toFixed(1)).join(' ')||'none'}; stops ${off.gaps.length+1}, ${med(off.gaps).toFixed(1)} min apart; hazards ${off.haz}`);
  ok(on.boss.length>=2,'bosses take their turn: at least two in '+MIN+' minutes ('+on.boss.length+')');
  ok(on.boss[0]<5,'the first boss comes inside five minutes ('+(on.boss[0]||NaN).toFixed(1)+')');
  ok(on.boss.length>off.boss.length,'more bosses than with the switch off ('+on.boss.length+' against '+off.boss.length+')');
  ok(on.forkInTurn===0,'no fork is laid while a boss has its turn ('+on.forkInTurn+')');
  ok(on.stopInTurn===0,'no stop is begun while a boss has its turn ('+on.stopInTurn+')');
  ok(med(on.gaps)>=3.5,'towns further apart: towns at least three and a half minutes apart, median ('+med(on.gaps).toFixed(1)+')');
  ok(on.ped>=1,'a Pedlar between towns (build 123): the Pedlar is met between them ('+on.ped+' times)');
  ok(on.d.events.filter(e=>e.k==='hold'&&e.for!=='shop'&&e.for!=='o1').length===0,'speakers wait for a stop (build 123): the rider is held for nothing but a stop');
  ok(med(off.gaps)<=3,'with the switch off, stops as close as before ('+med(off.gaps).toFixed(1)+')');
  ok(on.haz>=1.25*off.haz,'more hazards: at least a quarter more than with the switch off ('+on.haz+' against '+off.haz+')');
  ok(on.d.final.falls===0&&off.d.final.falls===0,'falls 0 ('+on.d.final.falls+', '+off.d.final.falls+')');
}
console.log(bad?bad+' FAILED':'all passed');process.exit(bad?1:0);
