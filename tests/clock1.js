// Build 110: THE WEIGHT CLOCK. One clock, r.wt, runs on the hero's weight: stopped in the air, steady on the Line, quicker while heavy
// on the Line. A course's moment, the recharge of the powers and the wear of bought levels count on it; nothing else does.
// Checks: the three rates and nothing in between; the clock of build 109 with the switch off; recharges and wear wait in the air; a
// course lasts exactly its T on the clock, never less than half its T in real seconds and never more than three times; a rider who
// uses heavy still outscores one who does not; each clock has its own medal marks.   node tests/clock1.js
const fs=require('fs');const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF,lcg,bots}=new Function('require','process',t5+';return{createSim,DEF,lcg,bots}')(require,process);
let bad=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)bad++};
const blank=()=>({heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0});
// 1. the rates
for(const[nm,P,on,hv]of[['weight clock',{},4/3,2],['heavy no faster',{clockHeavy:1},4/3,4/3],['switch off',{clockReal:true},1,1]]){
  const sim=createSim(5,Object.assign({},DEF,P)),r=sim.r,st={rnd:lcg(31),hold:0,useL1:false};let want=0,air=0,airMoved=0,heavy=0,plain=0,err=0,low=0;
  for(let i=0;i<120*120;i++){const inp=blank();bots.skilled(sim,st,inp);const a=!r.on,h=r.state===3,w=r.wt,gz=sim.gAt(r.x)/DEF.g;if(gz<0.99)low++;sim.step(inp,1/120);const d=r.wt-w,e=(P.clockReal?1:a?0:(h?hv:on)*gz)/120;
    want+=e;err=Math.max(err,Math.abs(d-e));if(a){air++;airMoved+=d}else if(h)heavy++;else plain++}
  ok(err<1e-9&&air>600&&heavy>600&&plain>600,nm+': every step ran at the rate for its state (air '+(air/144|0)+'%, heavy '+(heavy/144|0)+'%, plain '+(plain/144|0)+'%; clock '+r.wt.toFixed(1)+' in 120 s)');
  if(!P.clockReal)ok(airMoved===0,nm+': the clock did not move in the air');else ok(Math.abs(r.wt-120)<1e-6,nm+': the clock is the seconds of build 109')}
// 1b. low gravity slows it by the same share
{const sim=createSim(8,Object.assign({},DEF)),r=sim.r;for(let i=0;i<600;i++)sim.step(blank(),1/120);sim.zones.push({x0:r.x+200,x1:r.x+9000,g:0.45,power:1,name:'LOW GRAVITY',tint:'#1b8a9e'});let n=0,err=0,least=1;for(let i=0;i<120*60&&n<600;i++){const inp=blank(),gz=sim.gAt(r.x)/DEF.g,on=r.on,w=r.wt;sim.D.lastInput=r.time;sim.step(inp,1/120);if(gz<0.99&&on){n++;least=Math.min(least,gz);err=Math.max(err,Math.abs(r.wt-w-gz*(4/3)/120))}}
  ok(n>=600&&err<1e-9&&least<0.5,'in a low gravity zone the clock runs slower by the same share ('+n+' steps, gravity down to '+least.toFixed(2)+')')}
// 2. recharges and wear wait in the air, and run with weight on the Line
{const sim=createSim(6,Object.assign({},DEF)),r=sim.r,st={rnd:lcg(37),hold:0,useL1:false};r.lv=[0,3,3,3];let airStep=0,airLost=0,sum=0,w=0,n=0;
  for(let i=0;i<120*90;i++){const inp=blank();bots.skilled(sim,st,inp);inp.ult=0;inp.rush=false;inp.up=0;if(r.ultCd<=0){r.ultCd=5;r.rushCd=20}const a=!r.on,u=r.ultCd,q=r.rushCd,l=r.life[1],w0=r.wt;sim.step(inp,1/120);
    if(r.life[1]>l||r.rushCd>q||r.rush>0||(r.ultCd<=0&&u>0.1)||sim.D.away)continue;   // not the steps where a level dropped, a chest lit RUSH (its recharge waits while it burns), a chest rested the powers, or the game was left alone (wear waits then, as before)
    const du=u-r.ultCd,dq=q-r.rushCd,dl=l-r.life[1],dw=r.wt-w0;if(a){airStep++;airLost+=du+dq+dl}sum+=Math.abs(du-dw)+Math.abs(dq-dw)+Math.abs(dl-dw/360);w+=dw;n++}
  ok(airStep>600&&airLost===0,'in the air nothing recharges and nothing wears ('+airStep+' steps)');
  ok(sum<1e-6&&w>30,'on the Line the FLOW and RUSH recharges and the wear all count the weight clock ('+w.toFixed(1)+' of it in '+(n/120).toFixed(0)+' s)')}
// 3. courses
function ride(k,P,seed,mode){const sim=createSim(seed,Object.assign({},DEF,P)),r=sim.r,D=sim.D,st={rnd:lcg(seed*13+7),hold:0,useL1:false};let res=null,was=false,dur=0,wd=0,w0=0;
  for(let i=0;i<120*900&&!res;i++){const inp=blank();
    if(!D.course){D.courseK=k;if(D.courseRes&&D.courseRes.k===k)res=D.courseRes}
    const inC=!!(D.course&&D.course.t0);if(inC&&!was){r.tp=sim.price(2);r.ultCd=0;w0=r.wt}was=inC;if(!inC)r.tp=0;
    if(mode==='idle'){D.lastInput=r.time;bots.lowRoad(sim,inp)}else{bots.skilled(sim,st,inp);bots.lowRoad(sim,inp);bots.lips(sim,inp)}inp.ult=0;inp.up=0;r.lv=[0,1,1,1];
    if(mode==='noheavy'&&inC){inp.heavy=false;inp.holdMs=0}
    const main=mode!=='idle'&&inC&&!r.on&&!r.ult&&st.t>0.04&&st.t<0.1&&r.vy<-300;if(main&&r.ultCd<=0&&r.ultLock<=0)inp.ult=r.tp>=sim.price(2)?2:1;
    sim.step(inp,1/120);const c=D.course;if(c&&c.t0&&c.state==='run'){dur=r.time-c.t0;wd=r.wt-w0}}
  return{score:res?res.score:0,dur,wd,done:!!res}}
{const CS=createSim(1,DEF).courses,S=[1,2];let wErr=0,least=9,most=0,sk=0,T=0,hv=0,nh=0,idleMost=0,idleLeast=9,fin=0,off=0,rows=[];
  CS.forEach((co,k)=>{let d=0;for(const s of S){const a=ride(k,{},s),b=ride(k,{},s,'noheavy'),c=ride(k,{},s,'idle'),o=ride(k,{clockReal:true},s);fin+=a.done&&b.done&&c.done&&o.done?1:0;
      wErr=Math.max(wErr,Math.abs(a.wd-co.T),Math.abs(b.wd-co.T),Math.abs(c.wd-co.T));for(const q of[a,b,c]){least=Math.min(least,q.dur/co.T);most=Math.max(most,q.dur/co.T)}
      idleMost=Math.max(idleMost,c.dur/co.T);idleLeast=Math.min(idleLeast,c.dur/co.T);off=Math.max(off,Math.abs(o.dur-co.T));sk+=a.dur;T+=co.T;hv+=a.score;nh+=b.score;d+=a.dur/S.length}rows.push(co.id+' '+co.T+'>'+d.toFixed(0))});
  console.log('     real seconds for the scripted rider, course by course: '+rows.join(', '));
  ok(fin===CS.length*S.length,'every course was finished by every rider');
  ok(wErr<0.03,'a course lasts its T on the weight clock, whoever rides it (worst '+wErr.toFixed(3)+')');
  ok(least>=0.5-0.01,'no course is shorter than half its T in real seconds (least '+least.toFixed(2)+' of T)');
  ok(most<=3,'no course runs past three times its T (most '+most.toFixed(2)+' of T)');
  ok(sk/T>1.05,'the rider who jumps gets more real seconds than T ('+(sk/T).toFixed(2)+' of T on average)');
  ok(idleLeast>=0.74,'a rider who never touches the screen gets three quarters of T or a little more ('+idleLeast.toFixed(2)+' to '+idleMost.toFixed(2)+' of T)');
  ok(hv>nh*1.2,'heavy pays: the rider who uses it scores '+(hv/nh).toFixed(2)+' times the one who does not');
  ok(off<0.02,'switch off: every course lasts its T in real seconds')}
// 4. each clock has its own marks
{const a=createSim(1,Object.assign({},DEF)).courses,b=createSim(1,Object.assign({},DEF,{clockReal:true})).courses;
  ok(a.every(c=>c.medals.length===3&&c.medals[0]<c.medals[1]&&c.medals[1]<c.medals[2])&&a.some((c,i)=>c.medals[2]!==b[i].medals[2]),'the weight clock has its own medal marks');
  ok(b.find(c=>c.id==='leap').medals[2]===7000,'switch off: the marks of build 109 (The First Leap gold 7,000, set by Justin)')}
console.log(bad?bad+' FAILED':'all passed');process.exit(bad?1:0);
