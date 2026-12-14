// Build 87: at a fork whose second road crosses the one being ridden, riding on top takes the road that is above after the crossing and
// riding underneath takes the one below; and taking the course's road always starts the course, even when coasting (no touches).
// Build 114 (Justin: "when another track enters from below you should have to jump to switch to the upper track"): a road that comes up
// from below no longer lifts a rider on top onto itself. They keep their own road, which is the low one from there on; a jump over the
// crossing comes down on the upper road. With P.forkLift it is as build 87 made it.
// And because staying put now keeps the low road, which is the course's, a fork that leads to a course is no longer dealt as a road
// from below (the trials here still force one, to test the crossing itself): see the last check.
const fs=require('fs'),path=require('path');const h=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const src=h.split('//SIM-START')[1].split('//SIM-END')[0];const createSim=new Function(src+';return createSim')();
const DEF={g:1400,heavy:1.9,float:0.45,pop:620,spin:7,rail:1,challenge:1,vmin:50,look:1700};
let bad=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)bad++};
const idle=()=>({heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0});
function trial(type,side,seed,o){o=o||{};const sim=createSim(seed,Object.assign({},DEF,o.P||{})),r=sim.r,D=sim.D;let jumped=false;D.forkType=type;D.courseT=-1e9;D.active=99;
  let res=null,saw=null,crossSide=null,pieceOn=null;
  for(let i=0;i<120*240&&!res;i++){D.active=Math.max(D.active,99);if(!saw){D.lastInput=r.time;if(r.time>8)D.force='fork'}else{D.force='';if(D.lastInput>r.time-0.01)D.lastInput=r.time-0.01}   // touching until the course fork is dealt, then nobody touches: coasting
    const p=sim.pieces[r.pi];
    if(p.fork&&p.fork.course&&!saw){saw=p}
    if(saw&&p===saw&&r.on){if(r.side!==side&&r.x<saw.fork.cx-40){r.side=side}}                        // put the rider on the chosen side of the road before the crossing
    if(saw&&p===saw&&r.x>=saw.fork.cx-5&&crossSide===null)crossSide=r.on?r.side:'air';
    const inp=idle();if(o.jump&&saw&&p===saw&&r.on&&!jumped&&r.x>=saw.fork.cx-0.3*r.v){inp.jump=true;jumped=true}sim.step(inp,1/120);
    if(saw&&!D.forkP&&D.route)res={route:D.route,course:!!D.course,crossSide,on:r.on,falls:r.falls,fails:r.fails||0}}
  return res}
for(const type of[1,2])for(const side of[1,-1])for(const seed of[3,7]){const q=trial(type,side,seed);
  if(!q){ok(false,'type '+type+' side '+side+' seed '+seed+': no course fork reached');continue}
  const want=side>0&&type===1?'high':'low';
  ok(q.route===want,'type '+type+' ('+(type===1?'road arrives from above':'road arrives from below')+'), riding '+(side>0?'on top':'underneath')+' (at crossing: '+q.crossSide+'): took the '+q.route+' road');
  ok(!q.falls,'  no fall through the crossing');if(q.route==='low')ok(q.course,'  coasting, the low road started the course')}
for(const seed of[3,7,11]){
  const j=trial(2,1,seed,{jump:true});ok(j&&j.route==='high'&&j.crossSide==='air'&&!j.falls&&!j.course,'road arrives from below, a jump over the crossing: came down on the upper road'+(j?' (took the '+j.route+' road, at the crossing: '+j.crossSide+')':' (no fork)'));
  const l=trial(2,1,seed,{P:{forkLift:true}});ok(l&&l.route==='high'&&!l.course,'switch off (build 113): riding on top is lifted onto the upper road'+(l?' ('+l.route+')':''))}
{let n=0,below=0,seen=new Set();for(const seed of[3,7,11,13]){const sim=createSim(seed,Object.assign({},DEF)),r=sim.r,D=sim.D;D.courseT=-1e9;D.active=99;
    for(let i=0;i<120*600;i++){D.active=Math.max(D.active,99);D.lastInput=r.time;sim.step(idle(),1/120);const f=D.forkP;if(f&&f.fork.course&&!seen.has(f)){seen.add(f);n++;if(f.fork.type===2)below++}}}
  ok(n>=6&&below===0,'course forks as the game deals them: '+n+' seen, '+below+' with the road from below')}
console.log(bad?bad+' FAILED':'all passed');process.exit(bad?1:0);
