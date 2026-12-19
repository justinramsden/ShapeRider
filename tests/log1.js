// THE TESTER'S LOG (build 117). Justin, 19 Dec 2026: "I played many times before I closed and reopened and reset the game many times. If the
// following report contains only stuff about the most recent playthrough it does not reflect my actual experience." Each run now leaves a
// line that outlives closing the game, and Copy settings copies them all. Checks, on the real page (needs Playwright):
//   1. nothing is logged before the first touch; the first touch opens a run;
//   2. the run's line keeps up with the ride by itself (time, coins, the best Now, the most momentum);
//   3. Restart and Reset progress each end the run with their reason and open the next;
//   4. after the page is closed and opened again the lines are still there, the last marked closed, and the game itself has started
//      from the beginning: nothing of the last opening is in what it carries;
//   5. only the last 40 are kept, and a damaged store does no harm;
//   6. Copy settings copies the report and every line.
// node tests/log1.js
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const ctx=await b.newContext({viewport:{width:844,height:390},hasTouch:true});const p=await ctx.newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
const url='file://'+path.join(path.dirname(path.resolve(process.argv[1])),'..','index.html');
const fails=[],ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails.push(m)};
const stored=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('shapeRider.log')||'[]'));
const touch=async()=>{await p.locator('#tip').tap().catch(()=>{});await p.waitForTimeout(300);await p.evaluate(()=>{begin();tutorial=false;let id=0,last=-9;
  setInterval(()=>{const r=sim.r;sim.D.lastInput=r.time;if(noteUp&&!tipEl.hidden&&noteUp.kind!=='menu'){const g=tipEl.querySelector('button.go');(g||tipEl).dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}));return}
    if(r.on&&r.time-last>1.4){last=r.time;const k='a'+(++id);tdown(k,660,200);setTimeout(()=>tmove(k,660,240),140);setTimeout(()=>tmove(k,700,240),230);setTimeout(()=>tup(k),330)}},15)})};
// 1. before and at the first touch
await p.goto(url);await p.waitForTimeout(700);
ok((await stored()).length===0&&await p.evaluate(()=>LOG.length===0&&logRun===null),'nothing is logged before the first touch');
await touch();let L=await stored();
ok(L.length===1&&L[0].how==='opened'&&L[0].end===''&&L[0].b===await p.evaluate(()=>BUILD)&&L[0].v==='844x390'&&Math.abs(L[0].at-Date.now())<20000,'the first touch opens a run: '+JSON.stringify(L[0]||null).slice(0,90));
// 2. it keeps up by itself
await p.waitForTimeout(14000);L=await stored();const now=await p.evaluate(()=>({t:sim.r.time,coins:sim.r.coins,best:SAVE.best,mo:moTop,score:sim.r.score}));
ok(L[0].s>=8&&L[0].s<=now.t+1&&L[0].m>=0.1,'after 14 s of riding the stored line says '+L[0].s+' s and '+L[0].m+' minutes played, written without being asked');
ok(L[0].sc>0&&L[0].sc<=now.score&&L[0].co<=now.coins,'style '+L[0].sc+' and coins '+L[0].co+' follow the ride ('+now.score+', '+now.coins+' now)');
const pk=await p.evaluate(()=>({b:logRun.best,m:logRun.mo}));ok(pk.b===now.best&&pk.b>0&&Math.abs(pk.m-now.mo)<0.011,'the best Now ('+pk.b+') and the most momentum (x'+(+pk.m).toFixed(2)+') are the peaks, not the last look');
// 3. Restart, then Reset progress
await p.evaluate(()=>document.getElementById('b_restart').click());await p.waitForTimeout(600);L=await stored();
ok(L.length===2&&L[0].end==='restart'&&L[0].s>=12&&L[1].how==='restarted'&&L[1].end===''&&L[1].s<=2&&L[1].sc===0,'Restart ends the run ('+L[0].end+', '+L[0].s+' s) and opens the next ('+(L[1]&&L[1].how)+')');
await p.waitForTimeout(2500);await p.evaluate(()=>{const w=document.getElementById('b_wipe');w.click();w.click()});await p.waitForTimeout(600);L=await stored();
ok(L.length===3&&L[1].end==='reset progress'&&L[2].how==='progress reset'&&L[2].end==='','Reset progress ends the run ('+L[1].end+') and opens the next ('+(L[2]&&L[2].how)+'), and the log is not wiped');
// 4. closed and opened again
await p.waitForTimeout(6500);await p.reload();await p.waitForTimeout(700);
const re=await p.evaluate(()=>({n:LOG.length,ends:LOG.map(e=>e.end).join(),s:LOG[2]&&LOG[2].s,run:logRun,fresh:SAVE.life===0&&SAVE.best===0&&SAVE.mins===0&&!Object.keys(SAVE.courses).length&&!Object.keys(SAVE.towns).length&&sim.r.score===0&&sim.r.time<3,started}));
ok(re.n===3&&re.ends==='restart,reset progress,closed'&&re.s>=5&&re.run===null,'opened again: the three lines are there and the last is marked closed, at '+re.s+' s');
ok(re.fresh&&!re.started,'and the game has started from the beginning: no points, no best, no minutes, no courses, no towns');
await touch();L=await stored();ok(L.length===4&&L[3].how==='opened'&&L[3].end==='','the next first touch opens a fourth run');
// 5. forty kept; a damaged store
await p.evaluate(()=>{logRun=null;const a=[];for(let i=0;i<45;i++)a.push({b:1,at:1e12+i*6e4,how:'opened',v:'1x1',s:i,m:0,best:0,mo:1,sc:0,co:0,f:0,h:0,bw:0,bn:0,tn:0,cr:0,gd:0,belt:'WHITE',x:1,in:'riding',end:'closed'});localStorage.setItem('shapeRider.log',JSON.stringify(a))});
await p.reload();await p.waitForTimeout(700);let c=await p.evaluate(()=>({n:LOG.length,first:LOG[0].s}));ok(c.n===40&&c.first===5,'of 45 stored lines the last 40 are read');
await touch();c=await p.evaluate(()=>({n:LOG.length,first:LOG[0].s,last:LOG[LOG.length-1].how+' '+LOG[LOG.length-1].b,st:JSON.parse(localStorage.getItem('shapeRider.log')).length}));
ok(c.n===40&&c.st===40&&c.first===6&&c.last==='opened '+await p.evaluate(()=>BUILD),'a new run pushes the oldest out: still 40, in the page and in the store');
await p.evaluate(()=>{logRun=null;localStorage.setItem('shapeRider.log','{not a list')});await p.reload();await p.waitForTimeout(700);const d0=await p.evaluate(()=>LOG.length);await touch();
ok(d0===0&&(await stored()).length===1,'a damaged store is read as empty and written over');
// 6. Copy settings
await p.evaluate(()=>{window.__clip=null;Object.defineProperty(navigator,'clipboard',{value:{writeText:t=>{__clip=t;return Promise.resolve()}},configurable:true});document.getElementById('b_copy').click()});await p.waitForTimeout(300);
const clip=await p.evaluate(()=>__clip)||'',ln=clip.split('\n');
ok(ln.length===3&&/^build \d+, view /.test(ln[0])&&/^log, newest last \(1 run, the last 40 are kept\):$/.test(ln[1])&&/, build \d+, opened, view 844x390, .* still open, riding, at x\d\.\d\d$/.test(ln[2]),'Copy settings copies the report, then the log: '+(ln[2]||'').slice(0,150));
console.log((fails.length?fails.length+' FAILED':'all passed')+' | errors',JSON.stringify(errs));await b.close();process.exit(fails.length||errs.length?1:0)})();
