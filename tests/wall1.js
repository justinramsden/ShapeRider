// the town wall with scripted riders: every rest stop before a shop, how the wall was passed (over, under, through) and how long it took.
// 'stuck' must be 0: a wall that is never passed would hold the shop back for good.
// node tests/wall1.js            the riders as they are (they do not know to jump it, so mostly 'through')
// node tests/wall1.js over 50    each rider also charges a jump and lets go 50 px short of the wall
// The random rider often happens to be on the underside, which shows the 'under' route.
const fs=require('fs');const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF,lcg,bots}=new Function('require','process',t5+';return{createSim,DEF,lcg,bots}')(require,process);
for(const botName of['skilled','random','clumsy','idle']){const out={},times=[];let falls=0,hits=0,stops=0,stuck=0;
 for(const seed of[7,42,1234,99]){const sim=createSim(seed,Object.assign({},DEF,{audit:true})),r=sim.r,D=sim.D,st={rnd:lcg(seed*977+botName.length),hold:0,useL1:seed%2===0};
  let stop=null,last=-40;
  for(let i=0;i<120*400;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};bots[botName](sim,st,inp);{const w=sim.ents.find(e=>e.kind==='townwall'&&!e.met&&!e.wait);if(w&&process.argv[2]){const gap=w.x-r.x;inp.jump=false;inp.emits=[];{inp.heavy=gap>+process.argv[3];inp.holdMs=inp.heavy?400:0;if(gap<=+process.argv[3]&&r.on)inp.jump=true}}}const m0=r.msg;sim.step(inp,1/120);
    const pa=sim.pace();
    if(!stop&&!sim.D.course&&!sim.D.courseAhead&&!(sim.D.forkP&&sim.D.forkP.fork.course)&&r.time-last>45&&(pa.phase==='relax'||pa.phase==='fade')&&r.on&&!pa.take&&!r.ult){stop={t0:r.time,w:null};sim.hold(true,'guard');stops++}
    if(stop){const w=sim.ents.find(e=>e.kind==='townwall'&&!e.counted);if(w&&!stop.w){stop.w=w;stop.tw=null}
      if(stop.w&&!stop.w.wait&&stop.tw==null)stop.tw=r.time;
      if(stop.w&&stop.w.met&&!stop.w.counted){stop.w.counted=1;const how=stop.w.open?'through':stop.w.rode?'over, across the top':r.msg.startsWith('OVER')?'over':r.msg==='UNDER'?'under':'passed('+r.msg+')';out[how]=(out[how]||0)+1;times.push(r.time-stop.tw);stop.pass=r.time}
      const pc=sim.pieces[r.pi];
      if(stop.pass&&r.time-stop.pass>3&&pc.ready){sim.hold(false);last=r.time;stop=null}
      else if(r.time-stop.t0>40){stuck++;sim.hold(false);last=r.time;stop=null}}}
  falls+=r.falls;hits+=r.hits}
 times.sort((a,b)=>a-b);console.log(botName.padEnd(8),'stops',stops,JSON.stringify(out),'stuck',stuck,'| seconds from rolling to passed: median',(times[times.length>>1]||0).toFixed(1),'max',(times[times.length-1]||0).toFixed(1),'| falls',falls,'hits',hits)}
