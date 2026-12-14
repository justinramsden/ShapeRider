// Build 112: MORE SHAPES AND THE MIRROR. The six shapes were quarter turns and half turns; build 112 adds the two half turns that curl the
// other way (Cup, Fold), the whole turn (a half turn carried one stroke further: Orbit, Halo), and a bonus when the two thumbs trace each
// other's mirror in one flight. Checks: every old trace reads as it did; the new ones are read and pay by their length; a circle is one
// trick, not two; with the switches off the game reads and pays as build 111 did.   node tests/shape1.js
const fs=require('fs');const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF}=new Function('require','process',t5+';return{createSim,DEF}')(require,process);
let bad=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)bad++};
const blank=()=>({heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0});
// one flight: jump, trace the chains given (right thumb, then left), land, and report what the landing counted
function flight(P,right,left){
  for(let seed=3;seed<40;seed++){
    const sim=createSim(seed,Object.assign({},DEF,P)),r=sim.r;let id=0,done=false,msgs=[];
    for(let i=0;i<120*40;i++){const inp=blank();
      if(r.on&&!done)inp.jump=true;
      if(!r.on&&!done&&r.vy<-150&&r.air>0.05){done=true;for(const[ch,side]of[[right,'R'],[left,'L']]){if(!ch)continue;id++;for(let k=0;k<ch.length;k++)inp.emits.push({d:'RDLU'.indexOf(ch[k]),id:'t'+id,chain:ch.slice(0,k+1),side})}}
      const n0=r.airs;sim.step(inp,1/120);if(r.msg&&msgs[msgs.length-1]!==r.msg)msgs.push(r.msg);
      if(done&&r.airs>n0){const L=r.lastLand;if(L.grade)break;return{shapes:L.shapes.join(),pts:L.pts,air:L.air,msgs:msgs.join('|'),recent:r.recent.join()}}}
  }
  return{shapes:'(no clean landing)',pts:0,msgs:'',recent:''}}
const base=flight({},'','').pts;
// 1. the six read as they did, whichever switch is set
for(const P of[{},{shapes6:true}])for(const[ch,want]of[['DR','DR'],['DL','DL'],['RU','RU'],['LU','LU'],['DRU','DRU'],['RDL','RDL'],['DRD','DR'],['RUL','RU'],['UR',''],['RD','']]){
  const f=flight(P,ch,'');ok(f.shapes===want,(P.shapes6?'six shapes: ':'')+ch+' reads as '+(want||'nothing')+(f.shapes===want?'':' (got '+f.shapes+')'))}
// 2. the new ones
for(const[ch,want]of[['DLU','DLU'],['LDR','LDR'],['DRUL','DRUL'],['DLUR','DLUR'],['RDLU','RDLU'],['LDRU','LDRU'],['DRULD','DRUL'],['LD','']]){
  const f=flight({},ch,'');ok(f.shapes===want,ch+' reads as '+(want||'nothing')+(f.shapes===want?'':' (got '+f.shapes+')'))}
for(const[ch,want]of[['DLU','DL'],['LDR',''],['DRUL','DRU'],['RDLU','RDL'],['LDRU','']]){
  const f=flight({shapes6:true},ch,'');ok(f.shapes===want,'six shapes: '+ch+' reads as '+(want||'nothing')+(f.shapes===want?'':' (got '+f.shapes+')'))}
// 3. pay by length: a quarter 240, a half 540, a circle 960 the first time, and a circle is one trick
{const q=flight({},'DR',''),h=flight({},'DRU',''),c=flight({},'DRUL',''),c6=flight({shapes6:true},'DRUL',''),near=(a,b)=>Math.abs(a-b)<=45;      // air time differs a little between flights: 30 points a second
  ok(near(q.pts-base,290)&&near(h.pts-base,590)&&near(c.pts-base,960),'a quarter turn pays 240, a half 540, a circle 960; the first two leave half a spin as well, 50 (got '+(q.pts-base)+', '+(h.pts-base)+', '+(c.pts-base)+')');
  ok(c.recent==='DRUL','a circle is remembered as one trick ('+c.recent+')');
  ok(near(c6.pts-base,540),'six shapes: a circle traced pays as its half turn ('+(c6.pts-base)+')')}
// 4. the mirror
{const two=flight({},'DR','DR'),m=flight({},'DR','DL'),m3=flight({},'DRU','DLU'),mo=flight({mirrorOff:true},'DR','DL'),mc=flight({},'RDLU','LDRU');
  ok(/2 HANDS  \+150/.test(two.msgs)&&!/MIRROR/.test(two.msgs),'the same shape with both thumbs is 2 HANDS +150, no mirror ('+two.msgs+')');
  ok(/MIRROR  \+400/.test(m.msgs)&&m.pts-two.pts>200&&m.pts-two.pts<300,'Scoop and Hook together is a MIRROR, +400 in all ('+m.msgs+', '+(m.pts-two.pts)+' more)');
  ok(/MIRROR  \+400/.test(m3.msgs),'Bowl and Cup mirror each other ('+m3.msgs+')');
  ok(/MIRROR  \+400/.test(mc.msgs),'so do the two Halos ('+mc.msgs+')');
  ok(/2 HANDS  \+150/.test(mo.msgs)&&!/MIRROR/.test(mo.msgs),'switch off: 2 HANDS only ('+mo.msgs+')')}
console.log(bad?'FAIL '+bad:'all passed');if(bad)process.exitCode=1;
