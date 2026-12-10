// THE PENDULUM (build 89) with scripted riders. For each rider: the score, the number of swings ridden, how many of them were left
// through the air (and for how long), the speed at the bottom of the bowl (slowest, median, fastest), hits and falls inside, and whether
// every swing was the same ground. A swing with no air, a stall at the bottom or different ground would each be a fault.
// node tests/swing1.js
const fs=require('fs');const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF,lcg,bots}=new Function('require','process',t5+';return{createSim,DEF,lcg,bots}')(require,process);
const K=createSim(1,DEF).courses.findIndex(c=>c.id==='pendulum');let bad=0;
for(const botName of['skilled','random','clumsy','idle'])for(const mode of botName==='skilled'?['none','flow','mega']:['none']){
  const sc=[],vb=[],airs=[],vl=[],hts=[];let late=0,same=0,swings=0,flown=0,hits=0,falls=0,shapes=new Set(),len=0,rough=0;
  for(const seed of[7,42,1234]){const sim=createSim(seed,Object.assign({},DEF)),r=sim.r,D=sim.D,st={rnd:lcg(seed*13+7),hold:0,useL1:false};let res=null,f0=0,h0=0,seen=new Set(),lipSeen=new Set(),off=null,lastOn=null,air=0,top=0,b0=0,was=null;
    for(let i=0;i<120*900&&!res;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};
      if(!D.course){D.courseK=K;if(D.courseRes&&D.courseRes.k===K)res=D.courseRes}
      const inC=!!(D.course&&D.course.t0&&D.course.state==='run');if(inC&&!was){f0=r.falls;h0=r.hits;b0=r.bumps}was=inC||was;
      r.tp=mode==='none'?0:1e7;bots[botName](sim,st,inp);bots.lowRoad(sim,inp);if(botName==='skilled')bots.lips(sim,inp);if(botName==='idle')D.lastInput=r.time;if(botName==='skilled'){inp.ult=0;
        if(inC&&mode!=='none'&&!r.on&&!r.ult&&st.t>0.04&&st.t<0.1&&r.vy<-300){r.ultCd=0;r.ultLock=0;inp.ult=mode==='flow'?1:2}}
      const pc=sim.pieces[r.pi];
      if(inC&&pc.swing){if(!seen.has(pc)&&r.x>=pc.swing.xb){seen.add(pc);swings++;vb.push(r.speed);const t=pc.tracks[0];shapes.add(Math.round(t.x1-t.x0)+':'+Math.round((t.y[t.n]-t.y[0])));len=t.x1-t.x0}}
      if(inC&&pc.swing&&r.on&&!lipSeen.has(pc)&&r.x>=pc.swing.xc-20){lipSeen.add(pc);vl.push(r.speed)}
      if(inC){if(!r.on){if(!air)off=lastOn;air+=1/120;top=Math.min(top,r.y-sim.groundY(r.x))}else{if(air>0){if(air>0.35){flown++;airs.push(air);hts.push(-top);if(off&&off.swing&&pc.swing){const nx=sim.pieces[off.i+1];if(pc.i>off.i+1||(pc.i===off.i+1&&r.x>pc.swing.xb))late++;else if(pc.i===off.i)same++}}air=0;top=0}lastOn=pc}}
      sim.step(inp,1/120)}
    if(res){sc.push(res.score);falls+=r.falls-f0;hits+=r.hits-h0;rough+=r.bumps-b0}}
  vb.sort((a,b)=>a-b);vl.sort((a,b)=>a-b);hts.sort((a,b)=>a-b);airs.sort((a,b)=>a-b);const m=a=>a.length?a[a.length>>1]:0;
  if(falls||shapes.size>2||vb[0]<150)bad++;
  console.log((botName+' '+mode).padEnd(13),'scores',sc.join(' '),'| swings',swings,'flown',flown,'air median',m(airs).toFixed(2),'max',(airs[airs.length-1]||0).toFixed(2),'| bottom speed',vb[0]|0,m(vb)|0,vb[vb.length-1]|0,'| lip speed',vl[0]|0,m(vl)|0,vl[vl.length-1]|0,'| height median',m(hts)|0,'| landed on the far wall',same,'past the next bottom',late,'| hits',hits,'bumps',rough,'falls',falls,'| swing length',len|0,'shapes',shapes.size)}
if(bad){console.log('FAIL');process.exitCode=1}
