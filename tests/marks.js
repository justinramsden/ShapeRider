// Build 82: medal marks from play. For each course, a skilled scripted rider rides it three ways, several times each:
//   none  - no powers at all (for reference)
//   flow  - FLOW fired at every main jump      -> the SILVER mark
//   mega  - MEGA fired at every main jump      -> the GOLD mark
// Cooldowns and trick-point costs are ignored, so these are what the powers can give at most; the small hops in between get no power.
// A "main jump" is a takeoff the rider leaves upward faster than MAINV (px/s). Usage: node tests/marks.js [runs per mode, default 4]
const fs=require('fs');const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF,lcg,bots}=new Function('require','process',t5+';return{createSim,DEF,lcg,bots}')(require,process);
const N=+(process.argv[2]||4),MAINV=+(process.env.MAINV||300);
function ride(k,mode,seed){const sim=createSim(seed,Object.assign({},DEF)),r=sim.r,D=sim.D,st={rnd:lcg(seed*13+7),hold:0,useL1:false};let res=null,inC=false,jumps=0,air=0,airs=[];
  for(let i=0;i<120*900&&!res;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};
    if(!D.course){D.courseK=k;if(D.courseRes&&D.courseRes.k===k)res=D.courseRes}
    inC=!!(D.course&&D.course.t0);
    r.tp=mode==='none'?0:1e7;                                   // no powers, or powers always affordable
    bots.skilled(sim,st,inp);bots.lowRoad(sim,inp);bots.lips(sim,inp);inp.ult=0;
    if(inC&&mode!=='none'&&!r.on&&!r.ult&&st.t>0.04&&st.t<0.1&&r.vy<-MAINV){r.ultCd=0;r.ultLock=0;inp.ult=mode==='flow'?1:2;jumps++}
    if(inC){if(!r.on)air+=1/120;else if(air>0){airs.push(air);air=0}}
    sim.step(inp,1/120)}
  return{score:res?res.score:null,jumps,long:airs.filter(a=>a>0.8).length,falls:r.falls}}
const out=[];
const NC=createSim(1,DEF).courses.length;   // build 89: every course in the list, the towns' courses too
for(let k=0;k<NC;k++){const row={};for(const mode of['none','flow','mega']){const sc=[];let j=0,lg=0;for(let s=0;s<N;s++){const q=ride(k,mode,100+s*17+k);if(q.score!=null)sc.push(q.score);j+=q.jumps;lg+=q.long}
    sc.sort((a,b)=>a-b);row[mode]={med:sc[sc.length>>1],min:sc[0],max:sc[sc.length-1],n:sc.length,jumps:(j/N).toFixed(1),long:(lg/N).toFixed(1)}}
  out.push([k,row]);const c=createSim(1,DEF).courses[k];
  console.log(c.id.padEnd(9),'none',JSON.stringify(row.none),'| flow',JSON.stringify(row.flow),'| mega',JSON.stringify(row.mega))
  const up=v=>Math.ceil(v/500)*500,sv=up(row.flow.max),gd=up(row.mega.max);console.log('  suggested medals:['+up(sv/2)+','+sv+','+gd+']  (bronze half of silver; silver best FLOW run; gold best MEGA run)')}
