// MEDAL MARKS FROM PLAY (build 82, reworked in build 93). For each course a skilled scripted rider rides it several ways, several times:
//   none   no powers at all (for reference)
//   play   THE RULES AS A PLAYER HAS THEM, powers at level 1: FLOW is free but recharges; MEGA costs trick points and shares the
//          recharge. The rider arrives with one MEGA's worth of trick points banked, and at every main jump fires MEGA if it can,
//          else FLOW if it can. GOLD = 1.35 times the best of these runs, to the nearest 500 (build 99; it was 1.9 in build 93, which
//          proved too high: Justin's play of build 95 put a good run at about 1.4 times the scripted rider, and he set The First
//          Leap's gold at 7,000). SILVER = three quarters of gold. BRONZE = half of silver.
//   flowp  the same, FLOW only (for reference)
//   top    'play' with every power bought to its top level: what buying upgrades is worth inside a course (build 93: they count there)
//   flow / mega   a power at EVERY main jump, recharge and price ignored: the old silver and gold marks (builds 82 to 92). Gold set
//          this way asked for something no player can do, which is why most golds were out of reach.
// A "main jump" is a takeoff the rider leaves upward faster than MAINV (px/s). Usage: node tests/marks.js [runs per mode, default 4]
const fs=require('fs');const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF,lcg,bots}=new Function('require','process',t5+';return{createSim,DEF,lcg,bots}')(require,process);
const N=+(process.argv[2]||4),MAINV=+(process.env.MAINV||300),ONLY=process.argv[3];
function ride(k,mode,seed){const sim=createSim(seed,Object.assign({},DEF)),r=sim.r,D=sim.D,st={rnd:lcg(seed*13+7),hold:0,useL1:false};let res=null,inC=false,was=false,megas=0,flows=0;
  const free=mode==='flow'||mode==='mega',real=mode==='play'||mode==='flowp'||mode==='top';
  for(let i=0;i<120*900&&!res;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};
    if(!D.course){D.courseK=k;if(D.courseRes&&D.courseRes.k===k)res=D.courseRes}
    inC=!!(D.course&&D.course.t0);
    if(mode==='none')r.tp=0;if(free)r.tp=1e7;if(mode==='top')r.lv=[0,sim.MAXLV,sim.MAXLV,sim.MAXLV];
    if(real&&inC&&!was){r.tp=sim.price(2);r.ultCd=0}was=inC;if(real&&!inC)r.tp=0;                  // arrive with one MEGA banked and the powers rested
    bots.skilled(sim,st,inp);bots.lowRoad(sim,inp);bots.lips(sim,inp);inp.ult=0;inp.up=0;if(mode!=='top')r.lv=[0,1,1,1];   // the scripted rider buys upgrades when it can: not here, levels are set by the mode
    const main=inC&&!r.on&&!r.ult&&st.t>0.04&&st.t<0.1&&r.vy<-MAINV;
    if(main&&free){r.ultCd=0;r.ultLock=0;inp.ult=mode==='flow'?1:2}
    if(main&&real&&r.ultCd<=0&&r.ultLock<=0){if(mode!=='flowp'&&r.tp>=sim.price(2)){inp.ult=2;megas++}else{inp.ult=1;flows++}}
    sim.step(inp,1/120)}
  return{score:res?res.score:null,megas,flows}}
const NC=createSim(1,DEF).courses.length,up=v=>Math.ceil(v/500)*500;
for(let k=0;k<NC;k++){const c=createSim(1,DEF).courses[k];if(ONLY&&ONLY!==c.id)continue;const row={};
  for(const mode of['none','flowp','play','top','flow','mega']){const sc=[];let mg=0,fl=0;for(let s=0;s<N;s++){const q=ride(k,mode,100+s*17+k);if(q.score!=null)sc.push(q.score);mg+=q.megas;fl+=q.flows}
    sc.sort((a,b)=>a-b);row[mode]={med:sc[sc.length>>1],max:sc[sc.length-1],n:sc.length,megas:+(mg/N).toFixed(1),flows:+(fl/N).toFixed(1)}}
  const near=v=>Math.round(v/500)*500,gd=near(1.35*row.play.max),sv=near(0.75*gd);
  console.log(c.id.padEnd(9),'T',String(c.T).padStart(2),'| none',row.none.max,'| flow only',row.flowp.med,row.flowp.max,'('+row.flowp.flows+' flows) | play',row.play.med,row.play.max,'('+row.play.megas+' megas, '+row.play.flows+' flows) | top levels',row.top.med,row.top.max,'| every-jump flow',row.flow.max,'mega',row.mega.max,'| now',JSON.stringify(c.medals),'-> suggested ['+near(sv/2)+','+sv+','+gd+']  (top levels are worth +'+Math.round(100*(row.top.max/row.play.max-1))+'%)')}
