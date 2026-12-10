// THE COURSE with scripted riders. It reports, for each rider: courses offered at a fork, begun and finished; the course scores; the
// average speed inside; falls and hits inside; and a fingerprint of the course's ground. The fingerprint must be the same for every
// rider and every seed: the course is the same ground every time. node tests/course1.js
const fs=require('fs');const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF,lcg,bots}=new Function('require','process',t5+';return{createSim,DEF,lcg,bots}')(require,process);
const prints={};let bad=0;   // build 78: three courses; each must be the same ground every time
for(const botName of['skilled','random','clumsy','idle']){const scores=[];let offered=0,begun=0,done=0,falls=0,hits=0,v=0,n=0,changed=0;
  for(const seed of[7,42,1234,99]){const sim=createSim(seed,Object.assign({},DEF,{audit:true})),r=sim.r,D=sim.D,st={rnd:lcg(seed*977+botName.length),hold:0,useL1:seed%2===0};
    const seenF=new Set();let was=null,f0=0,h0=0,res=0;
    for(let i=0;i<120*600;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};bots[botName](sim,st,inp);if(botName!=='random')bots.lowRoad(sim,inp);if(botName==='idle')D.lastInput=r.time;sim.step(inp,1/120);
      if(D.forkP&&D.forkP.fork.course&&!seenF.has(D.forkP)){seenF.add(D.forkP);offered++}
      const c=D.course;if(c&&!was){begun++;f0=r.falls;h0=r.hits}
      if(c&&c.t0&&c.state==='run'){v+=r.speed;n++}
      if(D.courseN>res){res=D.courseN;done++;scores.push(D.courseRes.id[0]+D.courseRes.score);falls+=r.falls-f0;hits+=r.hits-h0;
        const ps=sim.pieces.filter(p=>p.course&&p.course<=40&&p.i>=was.i0),t0=ps[0].tracks[0];let h='';for(const p of ps.slice(0,10)){const t=p.tracks[p.main||0];h+=p.feat[0]+Math.round(t.x1-t.x0)+':'+Math.round((t.y[t.n]-t.y[0])*10)+' '}(prints[D.courseRes.id]=prints[D.courseRes.id]||new Set()).add(h)}
      if(c&&!was)was={i0:sim.pieces.length};if(!c)was=null}
    changed+=sim.audit()}
  scores.sort();if(falls||changed)bad++;
  console.log(botName.padEnd(8),'offered',offered,'begun',begun,'finished',done,'| scores',scores.join(' ')||'-','| avg speed inside',n?(v/n|0):'-','| falls inside',falls,'hits inside',hits,'| track changed on screen',changed)}
const ids=Object.keys(prints),worst=Math.max(0,...ids.map(k=>prints[k].size));
console.log(worst<=1?'each course ground was the same every time ('+ids.map(k=>k+' '+prints[k].size).join(', ')+' fingerprint)':'FAIL: a course had '+worst+' different grounds');
if(bad||worst>1||ids.length<3)process.exitCode=1;
