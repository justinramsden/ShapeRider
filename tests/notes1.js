// Build 116: the music note pad (Menu > Notes). On the real page (needs Playwright):
//   the pad opens from the Menu with the built notes written out; 'hear the hook' plays the bass alone and 'hear it all' the whole band, with
//   the world held still; a changed note is the note that is heard; a bar of the wrong length is refused by line number and nothing changes;
//   'done' closes it and stops the audition; the notes are kept on the device, come back after a reload, and 'reset' puts the built ones back;
//   the text box takes typing (the page does not swallow the touch or the keys). It cannot say how any of it sounds.
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const cx=await b.newContext({viewport:{width:844,height:390},hasTouch:true});const p=await cx.newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
const url='file://'+path.join(path.dirname(path.resolve(process.argv[1])),'..','index.html');
const boot=async()=>{await p.goto(url);await p.waitForTimeout(800);await p.locator('#tip').tap().catch(()=>{});await p.waitForTimeout(300);
  await p.evaluate(()=>{begin();auStart();window.__n=[];const t0=tone;window.tone=function(dest,o){__n.push({v:dest===AU.mg?'mg':dest===AU.gt?'gt':dest===AU.gl?'gl':'sg',f:o.f,nz:o.noise?1:0,len:o.len,w:o.wave});return t0(dest,o)}})};
const take=async ms=>{await p.evaluate(()=>{__n=[]});await p.waitForTimeout(ms);return p.evaluate(()=>__n)};
const press=sel=>p.evaluate(sel=>{const e=document.querySelector(sel);if(!e)return false;e.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}));return true},sel);
const fails=[],ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails.push(m)};
const near=(f,g)=>Math.abs(1200*Math.log2(f/g))<8;
await boot();
// open the pad
await p.evaluate(()=>panelOpen('menu'));ok(await press('#tip button[data-m="wp"]'),'the Menu has a Notes button');await p.waitForTimeout(100);
const t0=await p.evaluate(()=>{const ta=tipEl.querySelector('textarea');return ta?{v:ta.value,top:tipEl.getBoundingClientRect().top,h:tipEl.getBoundingClientRect().height,kind:noteUp&&noteUp.kind}:null});
ok(!!t0&&t0.kind==='notes','the pad opens');ok(t0&&/^key E\ntempo 144\nhook\n/.test(t0.v)&&t0.v.split('\n').length===20,'it shows the built notes: key, tempo, 8 hook bars, 8 lead bars ('+(t0&&t0.v.split('\n').length)+' lines)');
ok(t0&&t0.top<20&&t0.top+t0.h<=390,'it sits at the top of the screen and fits (top '+(t0&&Math.round(t0.top))+', height '+(t0&&Math.round(t0.h))+')');
let n=await take(1500);ok(n.length===0,'it is quiet to write in: the game\'s music waits ('+n.length+' notes)');
// hear the hook: bass alone
await press('#tip button[data-w="hook"]');n=await take(3600);
const bass=n.filter(x=>x.v==='mg'&&!x.nz&&x.f<400),drums=n.filter(x=>x.nz&&x.len<0.3&&x.v==='mg'),gt=n.filter(x=>x.v==='gt'),gl=n.filter(x=>x.v==='gl');
ok(bass.length>=8,'hear the hook: the bass plays ('+bass.length+' notes)');const chord=gt.filter(x=>!bass.some(y=>near(x.f,y.f))),snare=n.filter(x=>x.nz&&x.f<3000);
ok(chord.length===0&&gl.length===0&&snare.length===0,'hear the hook: no chords, lead or snare ('+chord.length+', '+gl.length+', '+snare.length+')');
// hear it all
await press('#tip button[data-w="all"]');n=await take(3600);
ok(n.filter(x=>x.v==='gt').length>0&&n.filter(x=>x.v==='gl').length>0,'hear it all: rhythm and lead play ('+n.filter(x=>x.v==='gt').length+', '+n.filter(x=>x.v==='gl').length+')');
await press('#tip button[data-w="stop"]');await p.waitForTimeout(500);n=await take(1500);ok(n.length===0,'stop: silence ('+n.length+' notes)');
// type: the touch and the keys reach the box
await p.locator('#tip textarea').tap();await p.waitForTimeout(100);const foc=await p.evaluate(()=>document.activeElement&&document.activeElement.tagName);ok(foc==='TEXTAREA','a touch on the box puts the cursor in it ('+foc+')');
await p.keyboard.press('End');await p.keyboard.type(' ');const typed=await p.evaluate(()=>tipEl.querySelector('textarea').value.length);ok(typed===t0.v.length+1,'keys go to the box, not the game');
// a tune of one's own: one bar, one note, a new key and tempo
const mine='key A\ntempo 120\nhook\n5 - - 5 - - 5 - - 5 - -\nlead\n17 - - . - - 17 - - . - -';
await p.evaluate(v=>{const ta=tipEl.querySelector('textarea');ta.value=v;ta.dispatchEvent(new Event('input'))},mine);
await press('#tip button[data-w="hook"]');n=await take(3000);const want=261.63*Math.pow(2,(9+5)/12-2);const b2=n.filter(x=>x.v==='mg'&&x.w==='triangle'&&x.len<1.4);
ok(b2.length>=4&&b2.every(x=>near(x.f,want)||near(x.f,want/2)||near(x.f,want*2)),'a typed hook is what is heard ('+b2.length+' notes, all the typed note in the typed key)');
const st=await p.evaluate(()=>({bpm:WM.bpm,key:MUSIC.key,hb:WM.hook.length,ls:localStorage.getItem('shapeRider.music')}));ok(st.bpm===120&&st.key===9&&st.hb===1&&st.ls===mine,'tempo, key and length are taken and kept on the device');
// a wrong bar is refused and nothing changes
await p.evaluate(v=>{const ta=tipEl.querySelector('textarea');ta.value=v;ta.dispatchEvent(new Event('input'))},'hook\n0 - - 0 - - 0 - - 0 -');
await press('#tip button[data-w="all"]');await p.waitForTimeout(150);const bad=await p.evaluate(()=>({msg:tipEl.firstChild.textContent,hb:WM.hook[0][0],aud:WM.aud,ls:localStorage.getItem('shapeRider.music')}));
ok(/line 2/.test(bad.msg)&&bad.hb===5&&bad.aud===0&&bad.ls===mine,'a bar of 11 steps is refused by line ("'+bad.msg+'"); the tune stays as it was');
for(const[v,why]of[['hook\n0 - - x - - 0 - - 0 - -','a wrong word'],['tempo 20\nhook\n0 - - 0 - - 0 - - 0 - -','a tempo out of range'],['0 - - 0 - - 0 - - 0 - -','bars before hook'],['lead\n0 - - 0 - - 0 - - 0 - -','no hook']]){
  const r=await p.evaluate(v=>wParse(v),v);ok(typeof r==='string',why+' is refused ("'+r+'")')}
// done closes; the game's music now plays the typed tune
await p.evaluate(v=>{const ta=tipEl.querySelector('textarea');ta.value=v;ta.dispatchEvent(new Event('input'))},'hook\n0 0 0');await press('#tip button[data-w="go"]');await p.waitForTimeout(150);
ok(await p.evaluate(()=>!!noteUp&&noteUp.kind==='notes'&&/line 2/.test(tipEl.firstChild.textContent)),'done with a line that cannot be read stays open and names the line');
await p.evaluate(v=>{const ta=tipEl.querySelector('textarea');ta.value=v;ta.dispatchEvent(new Event('input'))},mine);
await press('#tip button[data-w="go"]');await p.waitForTimeout(200);const cl=await p.evaluate(()=>({up:!!noteUp,hid:tipEl.hidden,aud:WM.aud,top:tipEl.style.top}));ok(!cl.up&&cl.hid&&cl.aud===0&&cl.top==='','done takes the notes as typed and closes the pad');
await p.evaluate(()=>{sim.pace=()=>({phase:'build',next:null});setInterval(()=>{sim.D.lastInput=sim.r.time;if(noteUp&&!tipEl.hidden){const g=tipEl.querySelector('button.go');(g||tipEl).dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}))}},15)});
n=await take(6000);const b3=n.filter(x=>x.v==='mg'&&x.w==='triangle'&&x.len<1.4);ok(b3.length>=4&&b3.every(x=>near(x.f,want*2)||near(x.f,want)||near(x.f,want/2)),'in play the band plays the typed hook ('+b3.length+' bass notes)');
// kept across a reload (same build), and Copy settings says so
await boot();const k=await p.evaluate(()=>({bpm:WM.bpm,key:MUSIC.key,hb:WM.hook.length,h0:WM.hook[0][0]}));ok(k.bpm===120&&k.key===9&&k.hb===1&&k.h0===5,'the tune comes back after the page is opened again');
await p.evaluate(()=>panelOpen('menu'));await press('#tip button[data-m="wp"]');await p.waitForTimeout(100);ok(await p.evaluate(v=>tipEl.querySelector('textarea').value===v,mine),'and the pad shows it as typed');
// reset
await press('#tip button[data-w="reset"]');await p.waitForTimeout(100);const rs=await p.evaluate(()=>({v:tipEl.querySelector('textarea').value,bpm:WM.bpm,key:MUSIC.key,hb:WM.hook.length,ls:localStorage.getItem('shapeRider.music')}));
ok(rs.v===t0.v&&rs.bpm===144&&rs.key===4&&rs.hb===8&&rs.ls===null,'reset puts the built notes back and forgets the kept ones');
// a new build clears kept notes
await p.evaluate(v=>{localStorage.setItem('shapeRider.music',v);localStorage.setItem('shapeRider.build','1')},mine);await boot();ok(await p.evaluate(()=>WM.bpm===144&&localStorage.getItem('shapeRider.music')===null),'a new build starts from the built notes');
// small phone
await p.setViewportSize({width:568,height:320});await p.evaluate(()=>panelOpen('menu'));await press('#tip button[data-m="wp"]');await p.waitForTimeout(150);const sm=await p.evaluate(()=>{const q=tipEl.getBoundingClientRect();return{l:q.left,r:q.right,t:q.top,b:q.bottom}});
ok(sm.l>=0&&sm.r<=568&&sm.t>=0&&sm.b<=320,'it fits a 568 x 320 screen ('+[sm.l,sm.t,sm.r,sm.b].map(Math.round)+')');await p.screenshot({path:'notes-small.png'});
await p.setViewportSize({width:844,height:390});await p.waitForTimeout(100);await p.screenshot({path:'notes.png'});
console.log(fails.length?'FAILED: '+fails.length:'all passed','| errors',JSON.stringify(errs));await b.close();process.exit(fails.length||errs.length?1:0)})();
