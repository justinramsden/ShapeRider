// THE SEVEN (build 124), the boss that takes the Ark's place. Scripted riders meet it and the rules are checked:
//   a rider who does nothing in the air is shot; one who traces a stroke between shots is not;
//   coming down on the runner leaves a bead, touching the bead knocks the Seven down, and down it throws the rider from its ramp;
//   five knockdowns end it (three with the sword, which is not worn by it); left standing 75 seconds it sends the missile, which
//   always lands and leaves the rider at minimum speed and momentum x1; the round of bosses is Knot, Mirror, Seven (the Ark by switch).
// node tests/seven1.js
'use strict';
const fs=require('fs');const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF,lcg,bots}=new Function('require','process',t5+';return{createSim,DEF,lcg,bots}')(require,process);
let bad=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)bad++};
// ride to the Seven, then fight it in one of three ways: 'plain' (rides and hops, never a stroke), 'dance' (a stroke in every jump,
// a different one each time, and never goes for the runner), 'fight' (dances, and jumps to come down on the runner)
function meet(seed,how,sword){const sim=createSim(seed,Object.assign({},DEF)),r=sim.r,D=sim.D,st={rnd:lcg(seed*13+7),hold:0,useL1:false};
  const o={met:false,shot:0,dodged:0,stomps:0,beads:0,downs:0,ramps:0,won:false,missile:false,secs:0,hp0:0,falls:0,msgs:{},swordAfter:null,paceAfter:null,vAfter:null,nextBoss:''};
  if(sword){r.sword=2;r.own.sword=1}let e=null,ev0=0,hopT=0,id=0,hadBead=false,wasDown=0,t0=0,strokeDone=false,lastMsg='';
  for(let i=0;i<120*400;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};D.courseT=1e9;D.lastInput=r.time;
    if(!D.enc&&!o.met&&r.time>20){D.nextBoss='seven';D.warned=2}
    if(!D.enc){if(o.met)break;bots.skilled(sim,st,inp)}
    else{if(!o.met){o.met=true;e=D.enc;o.hp0=e.hp0;ev0=sim.evLog.length;t0=r.time;r.own.shield=0}
      const pc=sim.pieces[r.pi]||{},q=e.run;
      if(r.on&&!pc.curve){const t=pc.tracks[r.ti];inp.heavy=sim.tS(t,r.x)>0.08;inp.holdMs=200;
        if(how==='fight'&&q&&!e.down){const c=r.v-q.v,tt=(q.x-r.x)/Math.max(50,c);if(tt>0.30&&tt<0.36){inp.jump=true;inp.heavy=false;strokeDone=false}}
        else if(!e.down&&r.time-hopT>1.6&&!(how==='fight'&&q&&(q.x-r.x)<r.v*1.2)){hopT=r.time;inp.jump=true;inp.heavy=false;strokeDone=false}}
      else if(!r.on&&how!=='plain'&&!strokeDone&&r.air>0.08){strokeDone=true;id++;const d=id%4;inp.emits.push({d,id:'s'+id,chain:'RDLU'[d],side:'R'})}
      if(e.bead&&!hadBead)o.beads++;hadBead=!!e.bead;if(e.down&&!wasDown)o.downs++;if(e.launched&&wasDown!==2&&e.down){o.ramps++;wasDown=2}else if(!e.down)wasDown=0;else if(wasDown!==2)wasDown=1;
      if(e.mis&&e.mis.hit&&!o.missile){o.missile=true;o.paceAfter=r.pace;o.vAfter=Math.min(r.v,r.vx)}}
    sim.step(inp,1/120);if(!isFinite(r.x+r.y+r.v+r.score+r.pace))throw new Error('NaN seed '+seed);
    if(r.msgT>1.85&&r.msg!==lastMsg){o.msgs[r.msg]=(o.msgs[r.msg]||0)+1}lastMsg=r.msgT>1.85?r.msg:'';}
  for(const v of sim.evLog)if(v.feat==='dodged')o.dodged++;o.shot=o.msgs.SHOT||0;o.stomps=o.msgs.STOMP||0;o.won=r.bossWins>0;o.secs=+(r.time-t0).toFixed(1);o.falls=r.falls;o.swordAfter=r.sword;o.nextBoss=D.nextBoss;return o}
const seeds=[7,42,1234,99];
{const a=seeds.map(s=>meet(s,'plain'));console.log('plain: '+a.map(o=>`shot ${o.shot}, missile ${o.missile}, v after ${Math.round(o.vAfter)}, pace after x${(o.paceAfter||0).toFixed(2)}, ${o.secs}s`).join(' | '));
  ok(a.every(o=>o.met),'the Seven is met');ok(a.every(o=>o.shot>=5),'a rider who traces nothing is shot, again and again (least '+Math.min(...a.map(o=>o.shot))+')');
  ok(a.every(o=>o.missile&&o.paceAfter===1&&o.vAfter<=DEF.vmin*1.2+1e-6),'left standing, it sends the missile: it lands, momentum is x1 and speed is the least there is');
  ok(a.every(o=>!o.won),'and it is not beaten');ok(a.every(o=>o.nextBoss==='knot'),'after the Seven the Knot is next');ok(a.every(o=>o.falls===0),'falls 0')}
{const a=seeds.map(s=>meet(s,'dance'));console.log('dance: '+a.map(o=>`shot ${o.shot}, dodged ${o.dodged}`).join(' | '));
  const sh=a.reduce((n,o)=>n+o.shot,0),dg=a.reduce((n,o)=>n+o.dodged,0);ok(dg>=4*sh&&dg>=20,'a rider who traces a new stroke in every jump is seldom shot ('+dg+' shots dodged, '+sh+' landed)')}
{const a=seeds.map(s=>meet(s,'fight'));console.log('fight: '+a.map(o=>`stomps ${o.stomps}, beads ${o.beads}, knockdowns ${o.downs} of ${o.hp0}, ramps ${o.ramps}, won ${o.won}, ${o.secs}s`).join(' | '));
  const st=a.reduce((n,o)=>n+o.stomps,0),bd=a.reduce((n,o)=>n+o.beads,0),dn=a.reduce((n,o)=>n+o.downs,0),rp=a.reduce((n,o)=>n+o.ramps,0);
  ok(a.every(o=>o.hp0===5),'without the sword it takes five knockdowns');ok(st>=6,'the script comes down on the runner ('+st+' stomps)');ok(bd===st,'every stomp leaves a bead ('+bd+')');
  ok(dn>=0.7*bd,'and the bead, touched as the bounce comes down, knocks the Seven down ('+dn+' of '+bd+')');ok(rp>=0.6*dn,'down, it throws the rider from its ramp ('+rp+' of '+dn+')');
  ok(a.some(o=>o.won),'the script beats it at least once ('+a.filter(o=>o.won).length+' of '+a.length+')');ok(a.every(o=>o.falls===0),'falls 0')}
{const a=seeds.slice(0,2).map(s=>meet(s,'fight',true));ok(a.every(o=>o.hp0===3),'with the sword, three knockdowns')}
{const sim=createSim(7,Object.assign({},DEF,{arkOld:true}));ok(typeof sim.bossLine('seven',false)==='string'&&sim.cards.seven&&sim.cards.ark,'the Seven and the Ark are both in the deck; the Tune switch chooses which follows the Mirror')}
console.log(bad?bad+' FAILED':'all passed');process.exit(bad?1:0);
