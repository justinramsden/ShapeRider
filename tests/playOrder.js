// Build 104: WHEN TOWNS AND COURSE FORKS COME, from the real page, on a fresh save. Plays whole games with a scripted thumb (heavy down
// the slopes, a hop now and then for coins; every shop left after 2.5 seconds; story lines read at once) and prints, per game, a
// timeline: each stop (town or plain shop) and, for each course fork, how long after leaving the town it was dealt, reached (the foot
// of the climb) and decided, which course it led to and whether the low road was taken. Then a summary over the games.
// Times are game seconds. Games run side by side, each in its own browser. It writes no pictures.
// node tests/playOrder.js [minutes=9] [games=3] [low|top] [old]
//   low (default): the rider goes underneath at every course fork, so rides every course offered.  top: stays on top, so skips them all.
//   old: the three build 104 Tune switches are turned off first (towns dearest first, one owed course, slow fork), for a before/after.
const {chromium}=require('playwright'),path=require('path');
const A=process.argv.slice(2),MIN=+A[0]||9,GAMES=+A[1]||3,LOW=!A.includes('top'),OLD=A.includes('old');
const file='file://'+path.join(path.dirname(path.resolve(process.argv[1])),'..','index.html');
async function game(n){const b=await chromium.launch(),p=await b.newPage({viewport:{width:844,height:390},hasTouch:true});
  const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.goto(file);await p.waitForTimeout(700);await p.locator('#tip').tap();await p.waitForTimeout(300);
  await p.evaluate(([LOW,OLD])=>{begin();
    if(OLD){P.townDear=true;P.courseOne=true;P.forkSlow=true}   // build 117: 'Towns in price order', 'Courses wait in line' and 'Quick course fork' left the Tune panel, so the old rules are set directly
    const L=window.LOG=[],S={shop:0,left:-1,leftTown:'',fork:null,foot:false,cn:0,id:0,hop:0};
    const say=(k,o)=>L.push(Object.assign({k,t:+sim.r.time.toFixed(1)},o));
    setInterval(()=>{const r=sim.r,D=sim.D,pc=sim.pieces[r.pi]||{},now=performance.now(),shopUp=!!(noteUp&&noteUp.kind==='shop'&&!tipEl.hidden);
      if(noteUp&&noteUp.kind!=='shop'&&!tipEl.hidden)noteAck();                                    // a story line is read at once
      if(shopUp){if(!S.shop){S.shop=now;say('stop',{town:shopTown||'',coins:r.coins})}
        else if(now-S.shop>2500){const tk=shopTown;shopClose();S.shop=0;S.left=r.time;S.leftTown=tk;say('left',{town:tk,owed:(D.courseQ||[D.courseTown]).filter(k=>k>=0).map(k=>sim.courses[k].id)})}return}
      S.shop=0;D.lastInput=r.time;
      const f=D.forkP&&D.forkP.fork.course?D.forkP:null,ah=D.courseAhead;
      if(f&&f!==S.fork){S.fork=f;S.foot=false;say('fork',{course:sim.courses[f.fork.ck].id,after:S.left<0?null:+(r.time-S.left).toFixed(1),from:S.leftTown})}
      if(S.fork&&!S.foot&&ah&&r.x>=ah.x0){S.foot=true;say('foot',{after:S.left<0?null:+(r.time-S.left).toFixed(1)})}
      if(S.fork&&!D.forkP){say('chose',{road:D.route,course:D.course?D.course.id:'',after:S.left<0?null:+(r.time-S.left).toFixed(1)});S.fork=null}
      if(D.courseN>S.cn){S.cn=D.courseN;say('rode',{course:D.courseRes.id,score:D.courseRes.score})}
      const courseAhead=!D.course&&(ah||f);
      if(r.on&&!pc.curve){const t=pc.tracks[r.ti],want=sim.tS(t,r.x)>0.08;if(want&&!touches.has('h'))tdown('h',112,190);if(!want&&touches.has('h'))tup('h');
        if(LOW&&courseAhead&&r.side>0)queue.push({d:1,id:'f'+(++S.id),chain:'D',side:'L'});       // underneath, and stay there until the road is chosen
        else if(!courseAhead&&r.side<0)queue.push({d:3,id:'f'+(++S.id),chain:'U',side:'L'});
        else if(!courseAhead&&!D.course&&now-S.hop>1700&&sim.tS(t,r.x)<0.02){S.hop=now;const k='a'+(++S.id);tdown(k,620,190);setTimeout(()=>tup(k),90)}}},8)},[LOW,OLD]);
  await p.waitForTimeout(MIN*60000);
  const out=await p.evaluate(()=>({log:window.LOG,t:+sim.r.time.toFixed(0),coins:sim.r.coins,falls:sim.r.falls,rest:sim.D.rest}));await b.close();return{n,errs,...out}}
(async()=>{const res=await Promise.all(Array.from({length:GAMES},(_,i)=>game(i+1)));let errs=[];const gaps=[],feet=[],again=[],lost=[];
  console.log((OLD?'OLD rules (the three switches off)':'build 104 rules')+', rider '+(LOW?'takes the low road':'stays on top')+', '+MIN+' minutes, '+GAMES+' games');
  for(const g of res){errs=errs.concat(g.errs);console.log('\ngame '+g.n+': '+g.t+' game seconds, coins '+g.coins+', falls '+g.falls);
    let lastChose=null,owedNow=new Set();const stops=[];
    for(const e of g.log){const T=String(e.t).padStart(6)+'s  ';
      if(e.k==='stop'){stops.push(e.town||'-');console.log(T+'STOP   '+(e.town||'plain shop')+'  (coins '+e.coins+')')}
      else if(e.k==='left'){console.log(T+'left   '+(e.town||'plain shop')+(e.owed.length?'  owed: '+e.owed.join(', '):''));for(const c of owedNow)if(!e.owed.includes(c))lost.push(c);owedNow=new Set(e.owed);lastChose=null}
      else if(e.k==='fork'){console.log(T+'fork   to '+e.course+(e.after!=null?'  dealt '+e.after+' s after leaving '+(e.from||'the shop'):''));if(lastChose!=null)again.push(+(e.t-lastChose).toFixed(1));else if(e.after!=null)gaps.push(e.after)}
      else if(e.k==='foot'){console.log(T+'foot   of the climb'+(e.after!=null?'  '+e.after+' s after leaving':''));if(lastChose==null&&e.after!=null)feet.push(e.after)}
      else if(e.k==='chose'){console.log(T+'chose  the '+e.road+' road'+(e.course?'  -> rides '+e.course:''));lastChose=e.course?null:e.t;if(e.course)owedNow.delete(e.course)}
      else if(e.k==='rode')console.log(T+'rode   '+e.course+'  score '+e.score)}
    console.log('   stops: '+stops.join(' '))}
  const st=a=>a.length?'n '+a.length+'  median '+a.slice().sort((x,y)=>x-y)[a.length>>1]+'  least '+Math.min(...a)+'  most '+Math.max(...a):'none';
  console.log('\nfirst fork after a town, dealt (s after leaving):   '+st(gaps));
  console.log('first fork after a town, foot of climb (s after):   '+st(feet));
  console.log('fork offered again after the high road (s between): '+st(again));
  console.log('owed courses dropped for a later town\'s:            '+lost.length+(lost.length?' ('+lost.join(', ')+')':''));
  console.log('errors',JSON.stringify(errs.slice(0,5)))})();
