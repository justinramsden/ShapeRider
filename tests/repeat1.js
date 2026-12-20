// Build 120: THE REPEAT RULE BY JUMPS. Justin, 19 Dec 2026: "can we remember two back, so you need to master at least 3 linked combo
// tricks to score perfect points fast." A jump's combo is its shapes in the order traced. The same combo as the last jump pays a quarter
// for its shapes, the same as the jump before that pays half, anything else pays in full. Checks, on the simulation alone:
//   one combo over and over; two in turn; three in turn; the same shapes in another order; one shape traced twice in a jump; a jump
//   with no shape in between; and with the switch off, the rule of builds 45 to 119 (the last six shapes).      node tests/repeat1.js
const fs=require('fs');const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF}=new Function('require','process',t5+';return{createSim,DEF}')(require,process);
let bad=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)bad++};
const blank=()=>({heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0});
// a ride of jumps: each entry is the chains traced in that jump, in order (right thumb). Returns each landing's shapes, cut and item worths.
function ride(P,jumps){
  for(let seed=3;seed<60;seed++){
    const sim=createSim(seed,Object.assign({},DEF,P)),r=sim.r,out=[];let id=0,k=0,done=false,good=true;
    for(let i=0;i<120*240&&k<jumps.length&&good;i++){const inp=blank();
      if(r.on&&!done)inp.jump=true;
      if(!r.on&&!done&&r.vy<-150&&r.air>0.05){done=true;for(const ch of jumps[k]){id++;for(let j=0;j<ch.length;j++)inp.emits.push({d:'RDLU'.indexOf(ch[j]),id:'t'+id,chain:ch.slice(0,j+1),side:'R'})}}
      const n0=r.airs,f0=r.falls;sim.step(inp,1/120);
      if(done&&r.airs>n0){const L=r.lastLand;if(L.grade||L.shapes.join()!==jumps[k].join()){good=false;break}
        out.push({shapes:L.shapes.join(),rep:L.rep,items:(r.combo&&r.combo.items||[]).filter(q=>q.k==='shape').map(q=>q.v),pts:L.pts,recent:r.recent.join(),mem:(r.jumps||[]).join(' | ')});k++;done=false}
      else if(done&&r.on&&r.airs===n0){done=false}                         // came down without a paid landing (too short a hop): try the same jump again
      if(r.falls>f0)good=false}
    if(good&&k===jumps.length)return out}
  return null}
const reps=o=>o?o.map(q=>q.rep).join(' '):'(no clean ride found)';
const ON={repeatJumps:true},A=['DR'],B=['DRU'],C=['RDL'];
{const o=ride(ON,[A,A,A,A]);ok(o&&reps(o)==='1 0.25 0.25 0.25','one combo over and over pays in full once, then a quarter: '+reps(o));
  ok(o&&o[0].items[0]===240&&o[1].items[0]===60,'and the banner\'s worth for the shape follows: '+(o?o[0].items[0]+' then '+o[1].items[0]:'?'))}
{const o=ride(ON,[A,B,A,B,A]);ok(o&&reps(o)==='1 1 0.5 0.5 0.5','two combos in turn pay in full once each, then half: '+reps(o))}
{const o=ride(ON,[A,B,C,A,B,C,A]);ok(o&&reps(o)==='1 1 1 1 1 1 1','three combos in turn always pay in full: '+reps(o))}
{const o=ride(ON,[['DR','DRU'],['DRU','DR'],['DR','DRU']]);ok(o&&reps(o)==='1 1 0.5','the same shapes in another order are another combo: '+reps(o))}
{const o=ride(ON,[['DR','DR']]);ok(o&&o[0].rep===1&&o[0].items.slice().sort((a,b)=>b-a).join()==='240,120','one shape twice in a jump: the second is worth half ('+(o?o[0].items.join():'?')+')')}
{const o=ride(ON,[A,[],A]);ok(o&&reps(o)==='1 1 0.25','a jump with no shape in it is not remembered, so the same combo after it is still a repeat: '+reps(o))}
{const o=ride(ON,[A,B]);ok(o&&o[1].recent==='','the older memory of shapes is left alone by thumb jumps ('+(o?JSON.stringify(o[1].recent):'?')+')')}
{const o=ride({},[A,A,A]);ok(o&&reps(o)==='1 1 1'&&o[2].recent==='DR,DR,DR'&&o[0].pts>o[1].pts&&o[1].pts>o[2].pts,'switch off: the rule of builds 45 to 119, shape by shape among the last six ('+(o?o.map(q=>q.pts).join(' > ')+', remembered '+o[2].recent:'?')+')')}
console.log(bad?bad+' FAILED':'all passed');process.exit(bad?1:0);
