// Build 106: THE SPEAKERS WAIT FOR CALM, from the real page (Tune 'Speakers wait for calm', on by default). A scripted thumb rides in
// two ways: 'busy' (heavy down the slopes and a hop every 0.7 seconds) and 'coast' (heavy down the slopes, nothing else). Checks:
//   - the opening is on screen at the start of a fresh save, and is not queued again when the page is loaded a second time;
//   - a boss's first warning is a panel, shown only after 1.5 seconds of doing nothing, and is remembered in the save;
//   - a rumour is not shown to a busy rider (unless it has waited 40 seconds), and comes to a coasting one after 2.5 quiet seconds;
//   - the Wayfarer's musing is not shown to a busy rider at all, and comes to a coasting one after 6 quiet seconds;
//   - a second warning of a boss already met is a banner, not a panel, and the boss is let through.
// Takes about two to four minutes (the game's own calm stretches are waited for). node tests/playTalk.js
const {chromium}=require('playwright'),path=require('path');(async()=>{const b=await chromium.launch(),ctx=await b.newContext({viewport:{width:844,height:390},deviceScaleFactor:1,hasTouch:true});
const file='file://'+path.join(path.dirname(path.resolve(process.argv[1])),'..','index.html');
const p=await ctx.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
let bad=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)bad++};
await p.goto(file);await p.waitForTimeout(800);
ok(await p.evaluate(()=>!!(noteUp&&noteUp.key==='o1'&&!tipEl.hidden)),'fresh save: the opening is on screen');
await p.locator('#tip').tap();await p.waitForTimeout(300);
ok(await p.evaluate(()=>SAVE.told.o1===1),'and is remembered once read');
await p.evaluate(()=>{begin();tutorial=true;talkStops=false;window.tRide='coast';   // build 123: this checks the older rule (speakers wait for calm on the open Line), which 'Speakers wait for a stop' now overrides
  window.tSeen=[];let was=null,id=0,hopT=0,heldWas=false,heldStill=null;for(const k in sim.towns)sim.D.rumoured[k]=1;   // no rumours of the game's own: only this test's lines are in play
  
  setInterval(()=>{const r=sim.r,D=sim.D,pc=sim.pieces[r.pi],now=performance.now();D.lastInput=r.time;shopT=now;                    // never at rest, and no shop: only the speakers are under test
    if(!window.letBoss)D.bossClock=0;                                                                                              // build 122: nor is one ever due by the boss's own clock, which would keep the other speakers waiting for it
    if(D.warned===1)D.warnT=r.time;else if(!D.warned&&!window.letBoss){D.warned=1;D.warnT=r.time}                                   // no boss of the game's own choosing
    if(noteHold&&!heldWas)heldStill=r.time-D.actT;heldWas=noteHold;   // build 110: the quiet seconds are read when the game DECIDES to speak (the hold begins), which is where the rule applies. They used to be read when the panel appeared, a second or two of already-laid ground later, and a hop on that ground made the check fail about one run in four
    if(noteUp!==was){was=noteUp;if(noteUp&&noteUp.kind!=='shop')tSeen.push({key:noteUp.key,still:+(heldStill==null?r.time-D.actT:heldStill).toFixed(2),atPanel:+(r.time-D.actT).toFixed(2),I:+D.I.toFixed(2),waited:Math.round(now-(noteUp.t0||now)),mode:window.tRide,phase:sim.pace().phase})}
    if(noteUp&&noteUp.kind!=='shop'&&!tipEl.hidden)noteAck();
    if(r.on&&!pc.curve){const t=pc.tracks[r.ti],want=sim.tS(t,r.x)>0.08&&!D.textHold;if(want&&!touches.has('h'))tdown('h',112,190);if(!want&&touches.has('h'))tup('h')}
    if(window.tRide==='busy'&&r.on&&now-hopT>700){hopT=now;const k='a'+(++id);tdown(k,560,150);setTimeout(()=>tup(k),120)}},8)});
const until=async(fn,ms,arg)=>{for(let i=0;i<ms/50;i++){if(await p.evaluate(fn,arg))return true;await p.waitForTimeout(50)}return false};
const got=k=>p.evaluate(k=>window.tSeen.find(s=>s.key===k)||null,k),say=s=>s?'after '+s.still+' quiet seconds, intensity '+s.I+', in '+s.phase+', waited '+(s.waited/1000).toFixed(0)+' s':'(not shown)';
// a boss's first warning
await p.evaluate(()=>{sim.D.warned=1;sim.D.warnT=sim.r.time;sim.told.push({key:'heraldT',who:'herald',boss:'knot',text:'Rider! (test) The Line has knotted itself ahead.'})});
await until(k=>window.tSeen.some(s=>s.key===k),70000,'s_heraldT');let s=await got('s_heraldT');
ok(s&&(s.still>=1.45||s.waited>6000),'coasting: a boss\'s first warning is a panel, '+say(s));   // build 110: a warning that has waited 6 seconds may come without the quiet seconds (the game's rule since build 106; this check had 40)
ok(await p.evaluate(()=>SAVE.told.boss_knot===1),'and the save remembers that the Knot has been announced');
await p.evaluate(()=>{sim.D.warned=1;noteT=-1e9});
// a rumour, to a busy rider and then a coasting one
await p.evaluate(()=>{window.tRide='busy'});await p.waitForTimeout(1500);
await p.evaluate(()=>{sim.told.push({key:'rumour_test',who:'herald',text:'Rider! (test) I have heard of a town.'})});await p.waitForTimeout(20000);
s=await got('s_rumour_test');ok(!s||s.still>=2.45,'busy for 20 seconds: the rumour '+(s?'came only in a lull, '+say(s):'waits'));
await p.evaluate(()=>{window.tRide='coast'});await until(k=>window.tSeen.some(s=>s.key===k),70000,'s_rumour_test');s=await got('s_rumour_test');
ok(s&&(s.still>=2.45||s.waited>40000),'coasting: the rumour comes '+say(s));
// the Wayfarer's musing
await p.evaluate(()=>{window.tRide='busy'});await p.waitForTimeout(1500);await p.evaluate(()=>{noteT=-1e9;storyT=-1e9});await p.waitForTimeout(25000);
s=await got('w0');ok(!s,'busy for 25 seconds: the musing is not said'+(s?' (it was, '+say(s)+')':''));
ok(await p.evaluate(()=>notes.some(n=>n.key==='w0')),'it is waiting');
await p.evaluate(()=>{window.tRide='coast';noteT=-1e9});await until(k=>window.tSeen.some(s=>s.key===k),240000,'w0');   // build 110: up to four minutes (it was 90 seconds). Since build 107 a coasting rider is offered kickers after a lull, and six seconds without leaving the ground can take a while to come
s=await got('w0');
ok(s&&s.still>=5.95&&s.I<0.4,'coasting: the musing comes '+say(s));
ok(await p.evaluate(()=>SAVE.story===1),'and the save knows which musing is next');
// a second warning of the same boss
await p.evaluate(()=>{window.letBoss=1;const D=sim.D;D.warned=1;D.warnT=sim.r.time;window.n0=tSeen.length;sim.told.push({key:'heraldT2',who:'herald',boss:'knot',text:'It is back. (test)'})});await p.waitForTimeout(300);
const rep=await p.evaluate(()=>({panel:tSeen.length>window.n0||notes.some(n=>n.key==='s_heraldT2'),warned:sim.D.warned,msg:sim.r.msg}));
ok(!rep.panel&&rep.warned===2&&rep.msg==='THE KNOT AHEAD','a boss met before: no panel, the banner "'+rep.msg+'", and the boss is let through');
// a second visit to the page. Build 112: the game starts from the beginning every time it is opened, so nothing is written and the opening is said again
ok(await p.evaluate(()=>localStorage.getItem('shapeRider.v1')===null),'nothing was written to the phone');
await p.evaluate(()=>{document.getElementById('c_fresh').click();saveT=0});await p.waitForTimeout(500);      // 'Start from the beginning' off: this sitting is kept, as build 111 kept every one
ok(await p.evaluate(()=>keepSave&&!!localStorage.getItem('shapeRider.v1')),'switch off: the sitting is written down');
const p2=await ctx.newPage();p2.on('pageerror',e=>errs.push(e.message));await p2.goto(file);await p2.waitForTimeout(800);
ok(await p2.evaluate(()=>!keepSave&&SAVE.life===0&&!SAVE.told.boss_knot&&!SAVE.story&&(!tipEl.hidden||notes.some(n=>n.key==='o1'))),'second visit: from the beginning, and the opening is said again');
ok(await p2.evaluate(()=>{document.getElementById('c_fresh').click();return keepSave&&SAVE.told.o1===1&&SAVE.told.boss_knot===1&&SAVE.story>=1}),'switch off there: what was kept is read (the opening heard, the Knot announced, the next musing known)');
console.log('panels shown:',JSON.stringify(await p.evaluate(()=>window.tSeen.map(s=>s.key+' ('+s.mode+')'))));
console.log('errors',JSON.stringify(errs));if(errs.length)bad++;console.log(bad?'FAIL '+bad:'all passed');if(bad)process.exitCode=1;await b.close()})()
