// Build 116: a rumour of a town waits for a calm moment before the Herald says it. If the rider has earned the town by then, it is no longer
// news and is dropped. On the real page (needs Playwright): a rumour whose mark is already met is never shown; one whose mark is not met is.
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:844,height:390},hasTouch:true});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+path.join(path.dirname(path.resolve(process.argv[1])),'..','index.html'));await p.waitForTimeout(800);await p.locator('#tip').tap().catch(()=>{});await p.waitForTimeout(300);
const fails=[],ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails.push(m)};
const run=(need,tag)=>p.evaluate(([need,tag])=>new Promise(res=>{begin();talkStops=false;sim.D.rateTop=5000;sim.D.rumT=1e9;let seen=false,n=0;
  sim.told.push({key:'rumour_'+tag,who:'herald',need,text:'Rider! I have heard of a town called '+tag+'.'});
  const iv=setInterval(()=>{if(noteUp&&noteUp.key==='s_rumour_'+tag)seen=true;
    if(noteUp&&!tipEl.hidden){const g=tipEl.querySelector('button.go');(g||tipEl).dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}))}
    if(++n>600||seen||(n>60&&!notes.some(q=>q.key==='s_rumour_'+tag)&&!noteUp)){clearInterval(iv);res({seen,waiting:notes.some(q=>q.key==='s_rumour_'+tag),n})}},25)}),[need,tag]);
const a=await run(4000,'Met');ok(!a.seen&&!a.waiting,'a rumour whose mark (4,000) is already met (best 5,000) is dropped, not shown');
const c=await run(9000,'Unmet');ok(c.seen,'a rumour whose mark (9,000) is not met is shown');
console.log(fails.length?'FAILED: '+fails.length:'all passed','| errors',JSON.stringify(errs));await b.close();process.exit(fails.length||errs.length?1:0)})();
