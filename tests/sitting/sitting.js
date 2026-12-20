// ONE SITTING of Shape Rider, headless. Reads the simulation out of index.html (never writes to the repo), drives it with one of the
// scripted riders from tests/test5.js, and stands in for the page where the page, not the sim, decides things:
//   the opening, speakers and musings (noteTick / tip), the shop's timing and stock (shopTick / shopRoll), the best Now (r.best),
//   which courses are ridden or gold (courseRoll). Those rules are copied from index.html build 114, lines 2082 to 2264 and 2897 to 2910.
//   Build 122 brought two of them up to date with the page: the clock to the next stop (P.farTowns: 150 seconds, not running inside a
//   course) and the boss's turn (no stop begun while sim.D.bossTurn). PAGE_DEF is the page's defaults as of build 122.
// usage: node sitting.js <rider> <seed> [minutes=60] [outfile]
'use strict';
const fs=require('fs'),path=require('path');
const REPO=path.resolve(__dirname,'..','..');
const html=fs.readFileSync(path.join(REPO,'index.html'),'utf8');
const BUILD=+(/const BUILD=(\d+)/.exec(html)||[])[1];
const src=html.split('//SIM-START')[1].split('//SIM-END')[0];
const createSim=new Function(src+';return createSim')();
const PACKS=new Function(html.split('//PACK-START')[1].split('//PACK-END')[0]+';return SHAPE_PACKS')();
// the scripted riders, exactly as the tests load them (test5.js up to its own run())
const t5=fs.readFileSync(path.join(REPO,'tests/test5.js'),'utf8').split('function run(')[0];
const fakeProc={env:{},argv:['node',path.join(REPO,'tests/test5.js')]};
const {lcg,bots}=new Function('require','process',t5+';return{createSim,DEF,lcg,bots}')(require,fakeProc);
// the page's own defaults (index.html line 2002), not the tests' shorter list
const PAGE_DEF={g:1400,heavy:1.9,float:0.45,pop:620,hold:1,spin:7,rail:1,challenge:1,cycle:1,vmin:50,look:1700,wear:6,repeatJumps:false,townCosts:true,townHigh:true,bossTurn:true,farTowns:true,moreHaz:true,midPedlar:true};   // as the page of build 122 (townHigh is set beside BUILD)
const STORY_N=9;                                   // the page has nine musings
const BELTS=[['WHITE',0],['YELLOW',5e3],['ORANGE',15e3],['GREEN',35e3],['BLUE',7e4],['PURPLE',12e4],['BROWN',18e4],['BLACK',25e4],['BLACK II',6e5],['BLACK III',12e5],['BLACK IV',2e6],['BLACK V',3e6]];

// RIDERS. bot: which test5 bot presses the thumbs. touch: 'none' never touches anything (not even the opening);
// 'hold' keeps a thumb on the glass and does nothing else (the tests' way of keeping the idle rider out of the automatic pause).
// low: go underneath at a course fork (bots.lowRoad) and jump from a swing's lip (bots.lips), as the course tests do.
const RIDERS={
  idle:           {bot:'idle',   touch:'none'},
  passenger:      {bot:'idle',   touch:'hold'},
  clumsy:         {bot:'clumsy'},
  clumsy_courses: {bot:'clumsy', low:true},
  random:         {bot:'random'},
  skilled:        {bot:'skilled'},
  skilled_courses:{bot:'skilled',low:true},
  thumb:          {bot:'thumb',low:true,read:0,shop:2.5,buy:false},   // the scripted thumb of tests/playOrder.js, for checking this harness against the real page
};
// tests/playOrder.js drives the real page with this thumb: heavy down the slopes, a hop now and then, under at a course fork.
bots.thumb=function(sim,st,inp){const r=sim.r,D=sim.D,pc=sim.pieces[r.pi]||{};D.lastInput=r.time;
  const f=D.forkP&&D.forkP.fork.course?D.forkP:null,ahead=!D.course&&(D.courseAhead||f);
  if(r.on&&!pc.curve){const t=pc.tracks[r.ti],sl=sim.tS(t,r.x),want=sl>0.08;st.hm=want?(st.hm||0)+1000/120:0;inp.heavy=want;inp.holdMs=st.hm;
    if(ahead&&r.side>0)inp.emits.push({d:1,id:'f'+(st.id=(st.id||0)+1),chain:'D',side:'L'});
    else if(!ahead&&r.side<0)inp.emits.push({d:3,id:'f'+(st.id=(st.id||0)+1),chain:'U',side:'L'});
    else if(!ahead&&!D.course&&r.time-(st.hop||-9)>1.7&&sl<0.02){st.hop=r.time;inp.jump=true}}
  else{inp.heavy=!!st.hm&&r.on;inp.holdMs=st.hm||0}};
const READ_S=4,SHOP_S=6;                           // seconds a speaker's panel is left up before the tap, and a stall before 'ride on'
const PACE_MARKS=[1.10,1.25,1.35,1.4,1.5];

function run(riderName,seed,minutes,opts){opts=opts||{};
  const RD=RIDERS[riderName];if(!RD)throw new Error('no rider '+riderName);
  const READ=RD.read!=null?RD.read:READ_S,STAY=RD.shop!=null?RD.shop:SHOP_S,BUYS=RD.buy!==false;
  // true chance, made repeatable: the sim and the stall call Math.random; give it a seeded stream so a sitting can be run again
  const mr=lcg((seed*7919+riderName.length*104729+13)>>>0);const realRandom=Math.random;Math.random=mr;
  const P=Object.assign({},PAGE_DEF,opts.P||{}),sim=createSim(seed,P,PACKS),r=sim.r,D=sim.D;
  const st={rnd:lcg(seed*977+RD.bot.length),hold:0,useL1:seed%2===0};
  const TOWN_NEED={stair:1000,metronome:2000,remembering:3000,hush:4500,thinplace:6000,lull:8000};   // sim line TOWN_NEED, copied to report when a gate is first met
  // ---- the page's state ----
  const notes=[],tipped={},SAVE={best:0,life:0,courses:{},told:{}};
  const talkStops=opts.talkStops!==false;let stopSaid=false,stopHalf=false;         // build 123: the page's 'Speakers wait for a stop' and 'A Pedlar between towns'
  let noteUp=null,noteHold=false,noteT=-1e9,shopQueued=false,shopT=-1e9,shopN=0,shopStock=[],shopFear=false,shopTown='',started=false;
  let storyI=0,storyT=0,storyGap=150,courseSeen=0,upAt=0,shopLeft=[];
  const isRumour=nt=>!!nt&&typeof nt.key==='string'&&nt.key.indexOf('s_rumour_')===0;
  const now=()=>r.time*1000;
  const NPC={wayfarer:1,herald:1,pedlar:1};
  function tip(key,text,kind,who,once){if(tipped[key])return;once=once||key;if(SAVE.told[once]&&key[0]!=='w')return;tipped[key]=1;
    const nt={key,text,kind:kind||'tip',who:who||'wayfarer',once};
    if(who!=='herald'||isRumour(nt))notes.push(nt);else if(noteHold&&notes[0]&&notes[0].kind==='shop')notes.splice(1,0,nt);else notes.unshift(nt)}
  const courseBest=id=>(SAVE.courses[id]||{}).best||0;
  function courseRoll(){D.courseGold={};sim.courses.forEach(c=>{if(courseBest(c.id)>=c.medals[2])D.courseGold[c.id]=1});
    D.courseRidden={};sim.courses.forEach(c=>{if(SAVE.courses[c.id])D.courseRidden[c.id]=1});D.courseNone=true}
  const shopCan=()=>sim.shop().some(o=>!o.lock&&r.coins>=o.price);
  function shopRoll(){const all=sim.shop(),ok=k=>all.some(o=>o.key===k&&!o.lock);
    const ups=[];for(let q=0;q<3;q++){const i=1+(shopN+q)%3;if(ok('up'+i))ups.push('up'+i)}const up=ups[0]||'',up2=ups[1]||'';
    const un=all.filter(o=>o.kind==='unlock'&&!o.lock).map(o=>o.key),unk=un.length?un[shopN%un.length]:'';
    const cand=[['shield',1],['torch',0.6],[up,0.85],[up2,0.45],['sword',0.4],[unk,0.35]].filter(c=>c[0]&&ok(c[0]));
    const pick=cand.filter(c=>Math.random()<c[1]).map(c=>c[0]);
    if(ok('torch')&&!D.torchSeen&&(D.shops||0)>=1&&pick.indexOf('torch')<0)pick.push('torch');
    for(const k of[up,'torch','sword',unk,'shield']){if(pick.length>=2)break;if(k&&ok(k)&&pick.indexOf(k)<0)pick.push(k)}
    while(pick.length>4)pick.splice(pick.indexOf(unk)>=0?pick.indexOf(unk):pick.length-1,1);
    const pr=k=>{const o=all.find(q=>q.key===k&&!q.lock);return o?o.price:1e9};
    if(!pick.some(k=>r.coins>=pr(k))){const can=all.filter(o=>!o.lock&&r.coins>=o.price).sort((a,b)=>a.price-b.price)[0];if(!can)return false;
      if(pick.length>=4)pick.splice(pick.indexOf(pick.reduce((m,k)=>pr(k)>pr(m)?k:m,pick[0])),1);pick.push(can.key)}
    const order=['up1','up2','up3','torch','shield','sword'];shopStock=pick.sort((a,b)=>(order.indexOf(a)+1||9)-(order.indexOf(b)+1||9));
    D.shops=(D.shops||0)+1;if(pick.indexOf('torch')>=0)D.torchSeen=true;shopN++;return true}
  function noteAck(){if(!noteUp)return;if(noteUp.who==='herald'&&!isRumour(noteUp)&&D.warned===1)D.warned=2;noteUp=null;noteT=now();
      if(!(notes[0]&&(notes[0].kind==='open'||(talkStops&&stopSaid&&noteHold&&notes[0].kind==='shop')))){noteHold=false;sim.hold(false)}}
  function shopClose(){shopT=now();shopQueued=false;stopSaid=false;stopHalf=!!(P.midPedlar&&P.farTowns&&noteUp&&!noteUp.ped&&shopTown);if(shopFear){sim.fearDone();shopFear=false}shopTown='';noteAck()}
  // ---- what is written down ----
  const ev=[],E=(k,o)=>ev.push(Object.assign({t:+r.time.toFixed(2),k},o||{}));
  const first={},seenFirst=(cat,name)=>{const key=cat+':'+name;if(first[key]==null){first[key]=+r.time.toFixed(1);E('new',{cat,name})}};
  const mins=[],locT={},landT={},featT={},phT={};
  let M=null;const newMin=()=>({n:0,nowMax:0,paceSum:0,paceMax:1,pa:PACE_MARKS.map(()=>0),vSum:0,vMax:0,air:0,held:0,rest:0,away:0,course:0,boss:0,play:0,effSum:0,skillSum:0,ISum:0});
  M=newMin();
  let earned=0,spent=0,earnedCourse=0,earnedTown=0,prevCoins=r.coins,prevScore=0,prevPace=1,prevHits=0,prevBumps=0,prevFalls=0,prevSpeed=r.speed,crashes=0,roughs=0,slips=0,shieldsUsed=0;
  let prevWears=0,prevLoots=0,prevOpenTop=0,prevTowns=0,prevBossN=0,prevBossWins=0,prevCourseN=0,wasCourse=null,forkSeen=null,prevLv=r.lv.slice(),prevOwn={},curBoss=null,lastMsg='',recov=[];
  let legTop=0,prevLeg=0;const gateFirst={};const paceH=new Uint32Array(400),paceHo=new Uint32Array(400),vH=new Uint32Array(300),vHo=new Uint32Array(300);
  const vHist=new Float64Array(120);let vi=0;         // the last second of speed, for 'speed before the setback'
  const N=Math.round(120*60*minutes);
  const t0=process.hrtime.bigint();
  courseRoll();tip('o1','(opening)','open','wayfarer');
  for(let i=0;i<N;i++){
    const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};
    // ---- the rider's thumbs ----
    if(RD.touch!=='none'){bots[RD.bot](sim,st,inp);if(RD.touch==='hold')D.lastInput=r.time;
      if(RD.low&&RD.bot!=='thumb'){bots.lowRoad(sim,inp);bots.lips(sim,inp);
        // the skilled rider comes back on top by itself; the others would stay underneath for good, so they are brought up once no course fork is ahead
        if(RD.bot!=='skilled'&&r.on&&r.side<0&&!D.courseAhead&&!(D.forkP&&D.forkP.fork.course)&&!(sim.pieces[r.pi]||{}).curve)inp.emits.push({d:3,id:'up',chain:'',side:'L'})}}
    inp.up=0;                                          // the page has no button for an upgrade outside a stall (its chip is never shown): levels are bought at the stall only
    // ---- the page, every other step (it runs once a frame, 60 a second) ----
    if(i%2===0){
      r.best=SAVE.best;const rate=Math.round(r.rate);if(rate>SAVE.best)SAVE.best=rate;
      if(started&&!noteUp&&!notes.length&&r.time-storyT>storyGap){storyT=r.time;storyGap=360+Math.random()*120;tip('w'+storyI,'(musing '+(storyI%STORY_N)+')','story','wayfarer');storyI++}
      if(P.farTowns&&D.course&&shopT<now())shopT=now();                 // build 122: the page's clock to the next stop does not run inside a course
      if(started&&r.time>25&&!shopQueued&&!(noteUp&&noteUp.kind==='shop')&&now()-shopT>(P.farTowns?(P.midPedlar?75000:150000):100000)&&!D.bossTurn&&shopCan()){shopQueued=true;notes.push({key:'shop',kind:'shop',text:'',ped:!!(P.midPedlar&&P.farTowns&&stopHalf)})}
      // noteTick
      for(const t of sim.told.splice(0)){const once=t.boss?'boss_'+t.boss:null;
        if(t.boss&&(talkStops||SAVE.told[once])){if(D.warned===1)D.warned=2;E('banner',{boss:t.boss});continue}
        tip('s_'+t.key,t.text,'story',NPC[t.who]?t.who:'wayfarer',once)}
      D.panel=!!noteUp;
      if(!noteUp){
        if(!notes.length){if(noteHold){noteHold=false;sim.hold(false)}}
        else if(!noteHold){
          if(!(D.course||D.courseAhead||(D.forkP&&D.forkP.fork.course)||D.enc||(D.bossTurn&&!(notes[0].who==='herald'&&!isRumour(notes[0])))||(talkStops&&!notes.some(n=>n.kind==='shop'||n.kind==='open')))){
            if(talkStops){const i=notes.findIndex(n=>n.kind==='shop'||n.kind==='open');if(i>0)notes.unshift(notes.splice(i,1)[0])}
            if(notes.length>1&&notes[0].kind==='story'&&(notes[0].who!=='herald'||isRumour(notes[0]))){const j=notes.findIndex(n=>n.kind==='shop');if(j>0)notes.unshift(notes.splice(j,1)[0]);else if(notes[0].key[0]==='w')notes.push(notes.shift())}
            const pa=sim.pace(),nw=now(),nt=notes[0];if(!nt.t0)nt.t0=nw;
            const talk=nt.kind!=='shop'&&nt.kind!=='open',muse=talk&&nt.key[0]==='w',warn=nt.who==='herald'&&!isRumour(nt),still=r.time-D.actT,waited=nw-nt.t0;
            const calm=D.rest||((pa.phase==='relax'||pa.phase==='pause'||pa.phase==='fade')&&r.on&&!pa.take&&!r.ult&&!r.loot&&!D.enc&&
              (muse?D.I<0.4&&still>=6:talk?(D.I<0.5&&still>=(warn?1.5:2.5))||(waited>(warn?6000:40000)&&D.I<0.65):D.I<0.65||(waited>90000&&D.I<0.8)));
            if(calm&&(nt.kind==='open'||nw-noteT>(muse?60000:12000)||(D.rest&&nt.kind!=='shop'&&!muse))){noteHold=true;if(nt.kind==='shop')D.pedlarNext=!!nt.ped;sim.hold(true,nt.kind==='shop'?'guard':'');E('hold',{for:nt.kind==='shop'?'shop':nt.key,waited:+(waited/1000).toFixed(1)})}}}
        else{const pc=sim.pieces[r.pi],sp=D.stop;
          if(!(pc.ph!=='pause'||(sp&&sp.bar&&!pc.ready)||((D.gate||r.time-(D.guardT||-9)<0.5)&&notes[0].kind==='shop'))){
            if(talkStops&&notes[0].kind==='shop'&&!stopSaid){stopSaid=true;const nb=D.nextBoss;
              if(nb&&!SAVE.told['boss_'+nb]&&!D.enc)notes.unshift({key:'s_heraldS_'+nb,text:'(herald at a stop)',kind:'story',who:'herald',once:'boss_'+nb,atStop:1});
              else{const j=notes.findIndex(n=>n.kind!=='shop'&&n.kind!=='open');if(j>0)notes.unshift(notes.splice(j,1)[0])}}
            noteUp=notes.shift();
            if(noteUp.who==='herald'&&!isRumour(noteUp)&&!noteUp.atStop&&(D.enc||!D.warned)){E('dropped',{key:noteUp.key});noteUp=null}
            else if(noteUp.kind==='shop'){
              if(!shopCan()||!shopRoll()){E('shop_none',{coins:r.coins});noteUp=null;shopQueued=false}
              else{shopTown=(sim.pieces[r.pi]&&sim.pieces[r.pi].townK)||D.townK||'';shopFear=!!r.fear;upAt=r.time;shopLeft=shopStock.slice();
                E('shop',{town:shopTown||'pedlar',stock:shopStock.slice(),coins:r.coins,fear:shopFear?1:0,now:Math.round(r.rate),best:SAVE.best});seenFirst('stop',shopTown||'pedlar')}}
            else{if(noteUp.once)SAVE.told[noteUp.once]=1;upAt=r.time;{const o={key:noteUp.key,who:noteUp.who};if(isRumour(noteUp)){const tk=noteUp.key.slice(9);o.gateAlreadyMet=gateFirst[tk]!=null?1:0;o.bestNow=SAVE.best;o.need=TOWN_NEED[tk]}E('line',o)}seenFirst('line',noteUp.key.replace(/^s_herald\d+$/,'s_herald'))}}}}
      // ---- the rider's taps on a panel ----
      if(noteUp&&RD.touch!=='none'){
        if(noteUp.kind==='shop'){D.lastInput=r.time;
          // buys whatever it can afford, cheapest first, one thing every half second; rides on after SHOP_S seconds
          if(BUYS&&r.time-upAt>1&&Math.round((r.time-upAt)*60)%30===0){const all=sim.shop();const can=shopLeft.map(k=>all.find(o=>o.key===k&&!o.lock)).filter(o=>o&&r.coins>=o.price).sort((a,b)=>a.price-b.price)[0];
            if(can){inp.buy=can.key;E('buy',{key:can.key,price:can.price,coins:r.coins,town:shopTown||'pedlar'});shopLeft.splice(shopLeft.indexOf(can.key),1);seenFirst('bought',can.key)}}
          if(r.time-upAt>STAY){const tk=shopTown||'pedlar';shopClose();E('left',{town:tk,owed:D.courseQ.map(k=>sim.courses[k].id)})}}
        else if(r.time-upAt>(noteUp.kind==='open'?Math.min(1,READ):READ)){D.lastInput=r.time;if(noteUp.kind==='open')started=true;noteAck()}}
      if(D.courseRes&&D.courseN!==courseSeen){courseSeen=D.courseN;const q=D.courseRes,co=sim.courses[q.k],was=courseBest(q.id);
        if(q.score>was)SAVE.courses[q.id]={best:q.score};else if(!SAVE.courses[q.id])SAVE.courses[q.id]={best:0};
        let m=-1;co.medals.forEach((v,j)=>{if(q.score>=v)m=j});E('course_end',{id:q.id,score:q.score,medal:['none','bronze','silver','gold'][m+1],marks:co.medals.slice(),T:co.T,pace:+r.pace.toFixed(3),lv:r.lv.slice(1)});courseRoll()}
    }
    // ---- one step of the game ----
    const paceB=r.pace,hadMsgT=r.msgT;
    sim.step(inp,1/120);if(opts.each)opts.each(sim,i);          // opts.each: a measuring script may look, or hold a value, after every step
    if(!isFinite(r.x+r.y+r.v+r.score+r.pace))throw new Error('NaN at step '+i);
    // ---- measurements ----
    const pc=sim.pieces[r.pi]||{},inCourse=!!(D.course&&D.course.state!=='out');
    M.n++;if(r.rate>M.nowMax)M.nowMax=r.rate;M.paceSum+=r.pace;if(r.pace>M.paceMax)M.paceMax=r.pace;for(let j=0;j<PACE_MARKS.length;j++)if(r.pace>=PACE_MARKS[j])M.pa[j]++;
    M.vSum+=r.speed;if(r.speed>M.vMax)M.vMax=r.speed;if(!r.on)M.air++;if(D.textHold)M.held++;if(D.rest)M.rest++;if(D.away)M.away++;if(inCourse)M.course++;if(D.enc)M.boss++;if(!D.rest&&!D.idle)M.play++;
    M.effSum+=D.eff;M.skillSum+=D.skill;M.ISum+=D.I;
    const lc=inCourse?'course':pc.loc||'?',ld=inCourse?'(course)':D.rest||pc.ph==='pause'?'(resting)':pc.land||'(none)';
    locT[lc]=(locT[lc]||0)+1;landT[ld]=(landT[ld]||0)+1;featT[pc.feat||'?']=(featT[pc.feat||'?']||0)+1;phT[pc.ph||'?']=(phT[pc.ph||'?']||0)+1;
    if(i%12===0){seenFirst('region',lc);if(ld[0]!=='(')seenFirst('land',ld);seenFirst('card',pc.feat||'?');if(pc.townK&&pc.feat==='idle')seenFirst('townground',pc.townK)}
    // coins
    {const d=r.coins-prevCoins;if(d>0){earned+=d;if(inCourse)earnedCourse+=d;else if(pc.townK)earnedTown+=d}else if(d<0)spent-=d;prevCoins=r.coins}
    // setbacks: the counters the sim keeps, and what momentum was lost in this step
    {const dh=r.hits-prevHits,db=r.bumps-prevBumps,df=r.falls-prevFalls,msg=r.msgT>hadMsgT?r.msg:'';
      let kind='';if(df>0)kind='fall';else if(dh>0)kind='hit';else if(db>0)kind='bump';else if(msg==='crash'){kind='crash';crashes++}else if(msg==='rough'||msg==='hard landing'){kind='rough';roughs++}else if(msg==='slipped'){kind='slip';slips++}
      if(!kind&&msg==='SHIELD'){shieldsUsed++;E('shield_used',{pace:+r.pace.toFixed(3)})}
      if(kind){let v0=0;for(let j=0;j<120;j++)if(vHist[j]>v0)v0=vHist[j];
        E('setback',{kind,pace0:+paceB.toFixed(3),pace1:+r.pace.toFixed(3),v0:Math.round(v0),v1:Math.round(r.speed),now:Math.round(r.rate),coins:r.coins,feat:pc.feat||'',inCourse:inCourse?1:0,boss:D.enc?1:0});
        recov.push({kind,t:r.time,v0,done:false,idx:ev.length-1,low:1e9})}
      prevHits=r.hits;prevBumps=r.bumps;prevFalls=r.falls}
    // the speed just after a setback is the lowest in the quarter second that follows it; then, how long until 90% of the speed before is back (30 s at most)
    for(const q of recov)if(!q.done){const dt2=r.time-q.t;if(dt2<=0.25){if(r.speed<q.low){q.low=r.speed;ev[q.idx].v1=Math.round(r.speed)}}else if(r.speed>=0.9*q.v0||dt2>30){q.done=true;ev[q.idx].back=+dt2.toFixed(2)}}
    while(recov.length&&recov[0].done)recov.shift();
    vHist[vi]=r.speed;vi=(vi+1)%120;
    // towns, gates
    if(D.legRate>legTop)legTop=D.legRate;
    {const pb=Math.min(399,Math.floor((r.pace-1)*100+1e-9)),vb=Math.min(299,Math.floor(r.speed/10));paceH[pb]++;vH[vb]++;if(!D.rest&&!inCourse){paceHo[pb]++;vHo[vb]++}}
    if(i%12===0){for(const k of['longkick','loop','lowg','yo'])if(D.count[k])seenFirst('dealt',k)}
    for(const k in TOWN_NEED)if(gateFirst[k]==null&&D.legRate>=TOWN_NEED[k]){gateFirst[k]=+r.time.toFixed(1);E('gate_met',{town:k,need:TOWN_NEED[k]})}
    if(D.openTop>prevOpenTop){E('opens',{need:D.openTop});prevOpenTop=D.openTop}
    if(D.towns>prevTowns){prevTowns=D.towns;const tk=D.townLog[D.townLog.length-1];E('stop_dealt',{town:tk||'pedlar',n:D.towns,leg:Math.round(prevLeg),now:Math.round(r.rate)});seenFirst('town',tk||'pedlar')}
    prevLeg=D.legRate;
    // courses
    {const f=D.forkP&&D.forkP.fork.course?D.forkP:null;if(f&&f!==forkSeen){forkSeen=f;E('course_fork',{id:sim.courses[f.fork.ck].id});seenFirst('course_offered',sim.courses[f.fork.ck].id)}
      if(D.course&&D.course!==wasCourse){E('course_start',{id:D.course.id});seenFirst('course',D.course.id)}wasCourse=D.course;
      if(forkSeen&&!D.forkP){E('road',{route:D.route,course:D.course?D.course.id:''});forkSeen=null}}
    // bosses
    if(D.bossN>prevBossN){prevBossN=D.bossN;curBoss={name:D.enc?D.enc.name:'?',t:r.time,wins:r.bossWins};E('boss_start',{name:curBoss.name,pace:+r.pace.toFixed(3),sword:r.sword});seenFirst('boss',curBoss.name)}
    if(curBoss&&!D.enc){E('boss_end',{name:curBoss.name,won:r.bossWins>curBoss.wins?1:0,secs:+(r.time-curBoss.t).toFixed(1)});curBoss=null}
    // levels, items, chests
    for(const j of[1,2,3])if(r.lv[j]!==prevLv[j]){E(r.lv[j]>prevLv[j]?'level_up':'level_worn',{p:sim.PNAME[j],lv:r.lv[j]});prevLv[j]=r.lv[j]}
    for(const k of['shield','torch','sword','yo','lowg']){const v=+(r.own[k]||0);if(v!==(prevOwn[k]||0)){E('own',{key:k,was:prevOwn[k]||0,is:v});if(v>0)seenFirst('item',k);prevOwn[k]=v}}
    if(r.loots>prevLoots){prevLoots=r.loots;if(r.loot)E('chest',{kind:r.loot.kind,rar:r.loot.rar});seenFirst('chest','rarity'+(r.loot?r.loot.rar:'?'))}
    if(sim.zones.length&&r.x>=sim.zones[0].x0&&r.x<sim.zones[0].x1)seenFirst('zone',sim.zones[0].name||'zone');
    {const g=r.score-prevScore;if(g>0)SAVE.life+=g;prevScore=r.score}
    // ---- the end of each simulated minute ----
    if((i+1)%7200===0){const n=M.n;let b=0;while(b+1<BELTS.length&&SAVE.life>=BELTS[b+1][1])b++;
      mins.push({min:(i+1)/7200,now:Math.round(r.rate),nowMax:Math.round(M.nowMax),best:SAVE.best,score:Math.round(r.score),tp:Math.round(r.tp),coins:r.coins,earned,spent,
        pace:+r.pace.toFixed(3),paceMean:+(M.paceSum/n).toFixed(3),paceMax:+M.paceMax.toFixed(3),pa:M.pa.map(x=>+(x/n).toFixed(4)),v:Math.round(M.vSum/n),vMax:Math.round(M.vMax),air:+(M.air/n).toFixed(3),
        held:+(M.held/n).toFixed(3),rest:+(M.rest/n).toFixed(3),away:+(M.away/n).toFixed(3),course:+(M.course/n).toFixed(3),boss:+(M.boss/n).toFixed(3),play:+(M.play/n).toFixed(3),
        eff:+(M.effSum/n).toFixed(3),skill:+(M.skillSum/n).toFixed(3),I:+(M.ISum/n).toFixed(3),lv:r.lv.slice(1),life:r.life.slice(1).map(x=>+x.toFixed(2)),shield:+(r.own.shield||0),torch:+(r.own.torch||0),sword:r.sword,yo:r.own.yo?1:0,lowg:r.own.lowg?1:0,
        hits:r.hits,bumps:r.bumps,falls:r.falls,crashes,roughs,slips,shieldsUsed,kills:r.kills,airs:r.airs,ults:r.ults,rushes:r.rushes,loots:r.loots,towns:D.towns,courses:D.courseN,bossN:D.bossN,bossWins:r.bossWins,belt:BELTS[b][0],dist:Math.round(r.x),legRate:Math.round(D.legRate)});
      M=newMin()}
  }
  const wall=Number(process.hrtime.bigint()-t0)/1e9;Math.random=realRandom;
  const sec=o=>{const q={};for(const k in o)q[k]=+(o[k]/120).toFixed(1);return q};
  return{build:BUILD,rider:riderName,seed,minutes,wallSeconds:+wall.toFixed(2),useL1:st.useL1,mins,events:ev,first,gateFirst,legTop:Math.round(legTop),
    paceHist:Array.from(paceH),paceHistOpen:Array.from(paceHo),speedHist:Array.from(vH),speedHistOpen:Array.from(vHo),secondsByRegion:sec(locT),secondsByLand:sec(landT),secondsByCard:sec(featT),secondsByPhase:sec(phT),dealt:D.count,townLog:D.townLog.slice(),townSeen:D.townSeen,courseBest:SAVE.courses,
    final:{score:Math.round(r.score),belt:SAVE.life,best:SAVE.best,coins:r.coins,earned,spent,earnedCourse,earnedTown,hits:r.hits,bumps:r.bumps,falls:r.falls,crashes,roughs,slips,shieldsUsed,kills:r.kills,lv:r.lv.slice(1),wears:r.wears,ups:r.ups,
      ults:r.ults,rushes:r.rushes,loots:r.loots,towns:D.towns,courses:D.courseN,bossN:D.bossN,bossWins:r.bossWins,pieces:sim.pieces.length,dist:Math.round(r.x),breaths:D.breathN,offers:D.inviteN,storyHeard:storyI,notesWaiting:notes.length,started}}}
module.exports={run,RIDERS,PACE_MARKS,BUILD};
if(require.main===module){const[rider,seed,mins,out]=process.argv.slice(2);const res=run(rider,+seed,+(mins||60));
  if(out)fs.writeFileSync(out,JSON.stringify(res));
  const f=res.final;console.log(`${rider} seed ${seed} ${res.minutes} min in ${res.wallSeconds}s | score ${f.score} best Now ${f.best} coins ${f.coins} (+${f.earned} -${f.spent}) | hits ${f.hits} bumps ${f.bumps} falls ${f.falls} | towns ${f.towns} courses ${f.courses} bosses ${f.bossN}/${f.bossWins} | lv ${f.lv.join('/')}`)}
