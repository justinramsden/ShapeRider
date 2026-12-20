// Build 122, on the real page (needs Playwright): the page's clock to the next stop.
//   Longer between towns (Tune, P.farTowns): a stop is owed after 150 seconds, not 100; the clock does not run inside a course.
//   Bosses take their turn: no stop is queued, and none is begun, while a boss has its turn (sim.D.bossTurn).
// The rules are asked directly (shopTick, noteTick) with the clock set by hand, so this takes half a minute, not ten.
// node tests/far1.js
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const p=await b.newPage({viewport:{width:712,height:375},hasTouch:true});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+path.join(path.dirname(path.resolve(process.argv[1])),'..','index.html'));await p.waitForTimeout(700);await p.locator('#tip').tap().catch(()=>{});await p.waitForTimeout(300);
await p.evaluate(()=>{begin();tutorial=false;shopT=performance.now();setInterval(()=>{sim.D.lastInput=sim.r.time;if(performance.now()-shopT>90000&&!window.done)shopT=performance.now()},50)});
let ready=false;for(let i=0;i<1200&&!ready;i++){ready=await p.evaluate(()=>started&&sim.r.time>25.5&&!noteUp&&!noteHold&&!sim.D.course&&!sim.D.enc);if(!ready)await p.waitForTimeout(50)}
const o=await p.evaluate(()=>{const o={},D=sim.D,ago=ms=>{shopT=performance.now()-ms},clear=()=>{const i=notes.findIndex(n=>n.kind==='shop');if(i>=0)notes.splice(i,1);shopQueued=false};
  window.done=1;sim.r.coins=Math.max(sim.r.coins,900);o.can=shopCan();o.def=P.farTowns===true&&P.bossTurn===true&&P.moreHaz===true;clear();D.bossTurn=false;
  P.farTowns=true;ago(120000);shopTick();o.far120=shopQueued;clear();
  ago(151000);shopTick();o.far151=shopQueued;clear();
  P.farTowns=false;ago(120000);shopTick();o.near120=shopQueued;clear();
  P.farTowns=true;{const c=D.course;D.course={state:'out'};ago(151000);shopTick();o.inCourse=shopQueued;o.held=performance.now()-shopT<50;D.course=c;clear()}
  P.farTowns=false;{const c=D.course;D.course={state:'out'};ago(60000);shopTick();o.heldOff=performance.now()-shopT<50;D.course=c;clear()}
  P.farTowns=true;ago(151000);D.bossTurn=true;shopTick();o.turnQ=shopQueued;clear();
  notes.length=0;notes.push({key:'shop',kind:'shop',text:'',btn:null});shopQueued=true;D.rest=true;noteT=-1e9;
  D.bossTurn=true;noteTick();o.turnHold=noteHold;D.bossTurn=false;noteTick();o.freeHold=noteHold;return o});
const fails=[],ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails.push(m)};
ok(ready,'the game is under way, 25 seconds in');
ok(o.def,'the three switches of build 122 are on by default');ok(o.can,'the rider can afford something (set by the test)');
ok(o.far120===false,'longer between towns: 120 seconds after a stop, none is owed');
ok(o.far151===true,'151 seconds after, one is');
ok(o.near120===true,'with the switch off, 120 seconds is enough');
ok(o.inCourse===false&&o.held===true,'inside a course the clock is held at nought, and no stop is owed');
ok(o.heldOff===false,'with the switch off, the clock runs through a course as before');
ok(o.turnQ===false,'no stop is queued while a boss has its turn');
ok(o.turnHold===false,'and a stop already waiting is not begun while a boss has its turn');
ok(o.freeHold===true,'the turn over, the same stop is begun');
ok(errs.length===0,'no page errors'+(errs.length?': '+errs.slice(0,2).join(' | '):''));
console.log(fails.length?fails.length+' FAILED':'all passed');await b.close();process.exit(fails.length?1:0)})();
