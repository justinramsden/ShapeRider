// thickets, webs and creatures with scripted riders: how each one was passed
const fs=require('fs');const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF,lcg,bots}=new Function('require','process',t5+';return{createSim,DEF,lcg,bots}')(require,process);
for(const [botName,sword] of [['skilled',0],['skilled',1],['random',0],['clumsy',0]]){const W={},K={};let falls=0,hits=0;
  for(const seed of[7,42,1234]){const sim=createSim(seed,Object.assign({},DEF,{audit:true})),r=sim.r,D=sim.D,st={rnd:lcg(seed*977+botName.length),hold:0,useL1:seed%2===0};const seen=new Set();
    for(let i=0;i<120*300;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};if(sword){r.own.sword=1;r.sword=3}bots[botName](sim,st,inp);sim.step(inp,1/120);
      for(let k=Math.max(0,r.pi-2);k<r.pi;k++){const p=sim.pieces[k];if(seen.has(p))continue;seen.add(p);
        }
      for(const e of sim.ents)if(!e.counted&&(e.kind==='thicket'||e.kind==='web')&&(e.state||e.x<r.x-200)){e.counted=1;const how=e.kind+' '+(e.state===2?(e.kind==='web'?'burned':'sliced'):e.state===1?(e.kind==='web'?'torn':'pushed through'):'passed');W[how]=(W[how]||0)+1}
      for(const e of sim.ents)if(!e.counted&&e.kind==='crawler'&&e.x<r.x-200){e.counted=1;{const how=e.dead===2?'stomped':e.dead===1?'cut/smashed':e.hitDone?'hit you':'passed';K[how]=(K[how]||0)+1}}}
    falls+=r.falls;hits+=r.hits}
  console.log(botName.padEnd(8),sword?'sword':'     ','| thickets and webs',JSON.stringify(W),'| crawlers',JSON.stringify(K),'| hits',hits,'falls',falls)}
