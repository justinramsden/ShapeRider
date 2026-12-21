// THE DRAGON (build 125), the boss that follows the Mirror. Scripted riders meet it and the rules are checked:
//   it lays a ramp and a bed of fire past it; a jump off the ramp clears the fire;
//   a landing with a shape it has not seen is a blow; the same shape again is not; no trick is no blow;
//   the rounds want one, two, then three new shapes; three blows and it falls, and its back throws the rider;
//   riding in the fire is a collision and no answer; left unbeaten it flies off; the round of bosses is Knot, Mirror, dragon.
// node tests/dragon1.js
'use strict';
const fs=require('fs');const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF,lcg,bots}=new Function('require','process',t5+';return{createSim,DEF,lcg,bots}')(require,process);
let bad=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)bad++};
const SHP=['DRU','RDL','DR','DL','RU','LU'];
// how: 'plain' jumps the ramp and traces nothing; 'same' lands the same one shape every time; 'new' lands as many unseen shapes as
// are wanted; 'burn' is 'new' with the fire made too long to clear
function meet(seed,how,sword,pace){const sim=createSim(seed,Object.assign({},DEF)),r=sim.r,D=sim.D,st={rnd:lcg(seed*13+7),hold:0,useL1:false};
  const o={met:false,blows:0,needs:[],ramps:0,burnt:0,won:false,flew:false,thrown:false,secs:0,falls:0,hits0:0,hits:0,msgs:{},land:[],fire:[],nextBoss:'',swordAfter:null};
  if(sword){r.sword=2;r.own.sword=1}let e=null,t0=0,lastMsg='',plan=null,pi=0,ps=0,wait=0,id=0,hp=3,seenRamp=null,jumped=false;
  for(let i=0;i<120*400;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};D.courseT=1e9;D.lastInput=r.time;if(pace)r.pace=pace;
    if(!D.enc&&!o.met&&r.time>20){D.nextBoss='dragon';D.warned=2}
    if(!D.enc){if(o.met)break;bots.skilled(sim,st,inp)}
    else{if(!o.met){o.met=true;e=D.enc;t0=r.time;r.own.shield=0;o.hits0=r.hits}
      const pc=sim.pieces[r.pi]||{};
      if(e.ramp&&e.ramp!==seenRamp){seenRamp=e.ramp;o.ramps++;o.needs.push(e.need);jumped=false;plan=null}
      if(how==='burn'&&e.ramp)e.fx1=e.fx0+6000;
      if(r.on&&!pc.curve){const t=pc.tracks[r.ti];inp.heavy=sim.tS(t,r.x)>0.08;inp.holdMs=e.ramp&&!jumped&&r.x>e.lip-r.v*0.3?200:0;
        if(e.ramp&&!jumped&&r.x>e.lip-Math.max(30,r.v*0.06)&&r.x<e.lip+10){inp.jump=true;inp.heavy=false;jumped=true;o.fire.push(Math.round(e.fx1-e.fx0));
          if(how==='same')plan=['DR'];else if(how==='new'||how==='burn'){plan=SHP.filter(c=>e.known.indexOf(c)<0).slice(0,e.need)}else plan=null;pi=0;ps=0;wait=10}}
      else if(!r.on&&plan&&pi<plan.length){if(--wait<=0){const c=plan[pi];if(ps===0)id++;inp.emits.push({d:'RDLU'.indexOf(c[ps]),id:'d'+id,chain:c.slice(0,ps+1),side:'R'});ps++;wait=6;if(ps>=c.length){pi++;ps=0;wait=9}}}
      if(e.hp<hp){o.blows+=1;hp=e.hp}if(e.launched)o.thrown=true}
    sim.step(inp,1/120);if(!isFinite(r.x+r.y+r.v+r.score+r.pace))throw new Error('NaN seed '+seed);
    if(r.msgT>1.85&&r.msg!==lastMsg){o.msgs[r.msg]=(o.msgs[r.msg]||0)+1}lastMsg=r.msgT>1.85?r.msg:'';}
  o.won=r.bossWins>0;o.flew=!!o.msgs['IT FLEW OFF'];o.burnt=o.msgs.BURNT||0;o.secs=+(r.time-t0).toFixed(1);o.falls=r.falls;o.hits=r.hits-o.hits0;o.nextBoss=D.nextBoss;o.land=e?e.landD:[];o.swordAfter=r.sword;return o}
const seeds=[7,42,1234,99];
{const a=seeds.map(s=>meet(s,'plain'));console.log('plain: '+a.map(o=>`ramps ${o.ramps}, blows ${o.blows}, burnt ${o.burnt}, flew ${o.flew}, ${o.secs}s, landed at ${o.land.join(' ')} fire lengths`).join(' | '));
  ok(a.every(o=>o.met&&o.ramps>=4),'the dragon is met and lays its ramp again and again (least '+Math.min(...a.map(o=>o.ramps))+')');
  ok(a.every(o=>o.blows===0&&!o.won),'a jump with no shape in it never hurts it');ok(a.every(o=>o.flew),'left unbeaten, it flies off');
  const b=a.reduce((n,o)=>n+o.burnt,0),rp=a.reduce((n,o)=>n+o.ramps,0);ok(b<=rp*0.1,'a plain jump off the ramp clears the fire ('+b+' burnt in '+rp+' ramps)');
  ok(a.every(o=>o.nextBoss==='knot'),'after the dragon the Knot is next');ok(a.every(o=>o.falls===0),'falls 0')}
{const a=seeds.map(s=>meet(s,'same'));console.log('same:  '+a.map(o=>`ramps ${o.ramps}, blows ${o.blows}, NOTHING NEW ${o.msgs['NOTHING NEW']||0}`).join(' | '));
  ok(a.every(o=>o.blows===1&&!o.won),'the same shape every time lands one blow and never another');ok(a.every(o=>(o.msgs['NOTHING NEW']||0)>=3),'and it says so')}
{const a=seeds.map(s=>meet(s,'new'));console.log('new:   '+a.map(o=>`ramps ${o.ramps}, wanted ${o.needs.join(',')}, fire ${o.fire.join(',')}, blows ${o.blows}, won ${o.won}, thrown ${o.thrown}, burnt ${o.burnt}, ${o.secs}s`).join(' | '));
  ok(a.every(o=>o.won&&o.blows===3),'new shapes every time: three blows and it is beaten ('+a.filter(o=>o.won).length+' of '+a.length+')');
  ok(a.every(o=>o.needs.filter((n,i)=>!i||n!==o.needs[i-1]).join().indexOf('1,2,3')===0),'the rounds want one, two, then three new shapes');
  ok(a.every(o=>o.thrown),'fallen, its back throws the rider');ok(a.every(o=>o.falls===0),'falls 0')}
{const a=[1.5,2.0].map(p=>meet(42,'new',false,p));console.log('fast:  '+a.map(o=>`burnt ${o.burnt}, won ${o.won}, ramps ${o.ramps}, landed at ${o.land.join(' ')}`).join(' | '));ok(a.every(o=>o.won),'at momentum x1.5 and x2 it is still cleared and beaten')}
{const a=seeds.slice(0,2).map(s=>meet(s,'burn'));console.log('burn:  '+a.map(o=>`burnt ${o.burnt}, hits ${o.hits}, blows ${o.blows}`).join(' | '));ok(a.every(o=>o.burnt>=2&&o.hits>=2&&o.blows===0),'landing in the fire is a collision and no answer')}
{const a=seeds.slice(0,2).map(s=>meet(s,'new',true));ok(a.every(o=>o.won&&o.blows===2&&o.swordAfter===0),'with the sword two answers end it, and the sword is worn by them')}
{const sim=createSim(7,Object.assign({},DEF,{arkOld:true}));ok(typeof sim.bossLine('dragon',false)==='string'&&sim.cards.dragon&&sim.cards.ark&&!sim.cards.seven,'the dragon and the Ark are in the deck and the Seven is not')}
console.log(bad?bad+' FAILED':'all passed');process.exit(bad?1:0);
