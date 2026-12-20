// Build 89: pictures of Long Bowl and the Pendulum from the real page, and a check for page errors. Every town is set to Long Bowl,
// the first shop is called early, and the Pendulum is started directly (the scripted thumb cannot choose a road).
// node tests/playTown.js   -> t_wall.png t_shop.png t_bowl.png p_bottom.png p_air.png p_end.png, and a line of facts
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:712,height:297},deviceScaleFactor:2,hasTouch:true});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+require('path').join(require('path').dirname(require('path').resolve(process.argv[1])),'..','index.html'));await p.waitForTimeout(800);await p.locator('#tip').tap();await p.waitForTimeout(300);
await p.evaluate(()=>{begin();P.town='longbowl';tutorial=true;window.tMode='town';let id=0;
  setInterval(()=>{const r=sim.r;if(window.tMode!=='rest')sim.D.lastInput=r.time;if(noteUp&&noteUp.kind==='story'&&!tipEl.hidden&&performance.now()-(window.ackT||0)>1500){window.ackT=performance.now();noteAck()}   // build 123: a speaker is heard at the stop before the stall; the test taps him away
    const pc=sim.pieces[r.pi];if(r.time>8&&window.tMode==='town'&&!window.asked){window.asked=1;shopT=-1e9}
    if(r.on&&!pc.curve){const t=pc.tracks[r.ti];const want=sim.tS(t,r.x)>0.08&&window.tMode!=='rest';if(want&&!touches.has('h'))tdown('h',112,190);if(!want&&touches.has('h'))tup('h');
      const w=pc.swing;if(w&&w.xc-r.x<Math.max(26,r.v*0.03)&&w.xc-r.x>-30&&!window.jt){window.jt=1;tup('h');const k='a'+(++id);tdown(k,560,150);setTimeout(()=>{tup(k);window.jt=0},120)}}},8)});
const shot=async n=>{await p.screenshot({path:n+'.png'});console.log(n,errs.slice(0,2),await p.evaluate(()=>JSON.stringify({t:+sim.r.time.toFixed(1),x:sim.r.x|0,rest:sim.D.rest,hold:sim.D.textHold,townK:sim.D.townK,note:noteUp&&noteUp.kind,notes:notes.map(n=>n.kind),shopQ:shopQueued,can:shopCan()})))};
const until=async(fn,ms)=>{for(let i=0;i<ms/40;i++){if(await p.evaluate(fn))return true;await p.waitForTimeout(40)}return false};
const out={};
out.wall=await until(()=>{const w=sim.ents.find(e=>e.kind==='townwall');return!!(w&&w.x-sim.r.x<330&&w.x>sim.r.x)},90000);await shot('t_wall');
out.shop=await until(()=>!!(noteUp&&noteUp.kind==='shop'&&!tipEl.hidden),40000);await p.waitForTimeout(900);await shot('t_shop');
out.line=await p.evaluate(()=>tipEl.querySelector('.npc span')?tipEl.querySelector('.npc span').textContent:'');
out.music=await p.evaluate(()=>AU.sec+' / town '+townNow());
await p.evaluate(()=>{window.tMode='rest'});await p.locator('#tip button.go').tap();
await until(()=>{const pc=sim.pieces[sim.r.pi];return!!(pc.bowl&&sim.r.x>pc.bowl.xb-260&&sim.r.x<pc.bowl.xb-200)},20000);await shot('t_bowl');
out.bowlPieces=await p.evaluate(()=>sim.pieces.filter(q=>q.bowl).length);
await p.waitForTimeout(1500);out.owed=await p.evaluate(()=>sim.D.courseQ.join());out.found=await p.evaluate(()=>JSON.stringify(SAVE.towns));
await p.evaluate(()=>{window.tMode='course';notes.length=0;if(noteUp)noteAck();tutorial=false;const D=sim.D;D.lastInput=sim.r.time});
await until(()=>{const D=sim.D,r=sim.r,pa=sim.pace();if(D.course)return true;if(!D.rest&&r.on&&!D.forkP&&!D.enc&&pa.phase!=='pause'&&!sim.pieces[r.pi].townK){const k=sim.courses.findIndex(c=>c.id==='pendulum');D.course={state:'gate',k,id:'pendulum',T:45,rs:sim.courses[k].seed,n:0,x0:null,xEnd:null,t0:0,s0:0,score:0,landing:false};return true}return false},30000);
out.begun=await until(()=>!!(sim.D.course&&sim.D.course.t0),30000);await p.waitForTimeout(400);await shot('p_gate');
let n=0;await until(()=>{const pc=sim.pieces[sim.r.pi];return!!(pc.swing&&pc.course>2&&sim.r.on&&sim.r.x>pc.swing.xb+150&&sim.r.x<pc.swing.xb+230)},30000);await shot('p_bottom');
await until(()=>{const pc=sim.pieces[sim.r.pi];return!!(pc.swing&&!sim.r.on&&sim.r.x>pc.swing.xc+160)},30000);await shot('p_air');
await until(()=>{const pc=sim.pieces[sim.r.pi];return!!(pc.swing&&sim.r.on&&sim.r.x>pc.swing.xc+1900)},30000);await shot('p_wall');
out.done=await until(()=>!!(courseShow),70000);await p.waitForTimeout(500);await shot('p_end');
out.score=await p.evaluate(()=>courseShow&&courseShow.sc);out.swings=await p.evaluate(()=>swingN);
console.log(JSON.stringify(out),'errors',errs);await b.close()})()
