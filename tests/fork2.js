// Build 87: at a fork whose second road crosses the one being ridden, riding on top takes the road that is above after the crossing and
// riding underneath takes the one below; and taking the course's road always starts the course, even when coasting (no touches).
const fs=require('fs'),path=require('path');const h=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const src=h.split('//SIM-START')[1].split('//SIM-END')[0];const createSim=new Function(src+';return createSim')();
const DEF={g:1400,heavy:1.9,float:0.45,pop:620,spin:7,rail:1,challenge:1,vmin:50,look:1700};
let bad=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)bad++};
const idle=()=>({heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0});
function trial(type,side,seed){const sim=createSim(seed,Object.assign({},DEF)),r=sim.r,D=sim.D;D.forkType=type;D.courseT=-1e9;D.active=99;
  let res=null,saw=null,crossSide=null,pieceOn=null;
  for(let i=0;i<120*240&&!res;i++){D.active=Math.max(D.active,99);if(!saw){D.lastInput=r.time;if(r.time>8)D.force='fork'}else{D.force='';if(D.lastInput>r.time-0.01)D.lastInput=r.time-0.01}   // touching until the course fork is dealt, then nobody touches: coasting
    const p=sim.pieces[r.pi];
    if(p.fork&&p.fork.course&&!saw){saw=p}
    if(saw&&p===saw&&r.on){if(r.side!==side&&r.x<saw.fork.cx-40){r.side=side}}                        // put the rider on the chosen side of the road before the crossing
    if(saw&&p===saw&&r.x>=saw.fork.cx-5&&crossSide===null)crossSide=r.on?r.side:'air';
    sim.step(idle(),1/120);
    if(saw&&!D.forkP&&D.route)res={route:D.route,course:!!D.course,crossSide,on:r.on,falls:r.falls,fails:r.fails||0}}
  return res}
for(const type of[1,2])for(const side of[1,-1])for(const seed of[3,7]){const q=trial(type,side,seed);
  if(!q){ok(false,'type '+type+' side '+side+' seed '+seed+': no course fork reached');continue}
  const want=side>0?'high':'low';
  ok(q.route===want,'type '+type+' ('+(type===1?'road arrives from above':'road arrives from below')+'), riding '+(side>0?'on top':'underneath')+' (at crossing: '+q.crossSide+'): took the '+q.route+' road');
  ok(!q.falls,'  no fall through the crossing');if(q.route==='low')ok(q.course,'  coasting, the low road started the course')}
console.log(bad?bad+' FAILED':'all passed');process.exit(bad?1:0);
