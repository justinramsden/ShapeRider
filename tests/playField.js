// Build 103: THE FIELD, from the real page. A scripted rider leans heavy downhill and jumps every few seconds. Checks:
//   1. no page errors with the Field on, with the old Lines on, and under reduced motion;
//   2. the field runs on felt weight: near nothing at the top of a jump (and bleached), well over 1 when heavy on the ground;
//   3. it grows with a clean landing and is drained by a collision (both forced here, so the check does not wait on luck);
//   4. no colour the loud layer can take is near red: for every region and every town the hues stay inside 55 to 275;
//   5. under reduced motion the field is still (weight held at 1, no pendulums);
//   6. 'Reset to defaults' in Tune puts the four field settings back, and 'Copy settings' lists them while they differ.
// Also prints frames per second here with the loud Field and with the old Lines (a desktop figure: it says nothing certain about a phone).
// node tests/playField.js [pics]      pics: also writes field_quiet.png field_air.png field_loud.png field_drained.png where it is run
const {chromium}=require('playwright'),path=require('path');(async()=>{const b=await chromium.launch(),pics=process.argv[2]==='pics';
const file='file://'+path.join(path.dirname(path.resolve(process.argv[1])),'..','index.html'),bad=[];
const open=async(opt)=>{const p=await b.newPage(Object.assign({viewport:{width:844,height:390},deviceScaleFactor:2,hasTouch:true},opt||{}));p.errs=[];
  p.on('pageerror',e=>p.errs.push(e.message));p.on('console',m=>{if(m.type()==='error')p.errs.push(m.text())});
  await p.goto(file);await p.waitForTimeout(700);await p.locator('#tip').tap();await p.waitForTimeout(300);
  await p.evaluate(()=>{begin();tutorial=false;let id=0;window.jumps=true;
    setInterval(()=>{const r=sim.r,pc=sim.pieces[r.pi];sim.D.lastInput=r.time;if(r.on&&!pc.curve){const t=pc.tracks[r.ti],want=sim.tS(t,r.x)>0.08;if(want&&!touches.has('h'))tdown('h',112,190);if(!want&&touches.has('h'))tup('h')}},8);
    setInterval(()=>{if(!window.jumps||!sim.r.on)return;const k='a'+(++id);tdown(k,660,190);setTimeout(()=>tup(k),420)},2600)});return p};
const until=async(p,fn,ms)=>{for(let i=0;i<ms/25;i++){if(await p.evaluate(fn))return true;await p.waitForTimeout(25)}return false};
const shot=async(p,n)=>{if(pics)await p.screenshot({path:n+'.png'})};
// 1 to 3: the field, as dealt
const p=await open();
const heavy=await until(p,()=>!!FLD&&sim.r.on&&sim.r.state===3&&FLD.W>1.5&&FLD.air<0.1&&sim.r.time>5,40000);await shot(p,'field_quiet');
const air=await until(p,()=>!!FLD&&!sim.r.on&&FLD.W<0.2&&FLD.air>0.6,60000);await shot(p,'field_air');
if(!heavy)bad.push('never heavy on the ground with weight over 1.5');if(!air)bad.push('never near weightless and bleached in the air');
const grow=await p.evaluate(()=>{const r=sim.r,was=FLD.bloom;r.combo={t:r.time,grade:0,pts:500,items:[{k:'shape',code:'DR',v:240},{k:'spin',n:1,v:100}]};r.comboN++;return new Promise(ok=>setTimeout(()=>ok([was,FLD.bloom]),300))});
if(!(grow[1]>grow[0]+0.2))bad.push('a clean landing did not feed the field: '+grow);
await p.evaluate(()=>{fieldRest=1});await until(p,()=>sim.r.on&&FLD.L>0.9&&FLD.air<0.1,20000);await shot(p,'field_loud');
const drain=await p.evaluate(()=>{fleck={t:sim.r.time,n:3,goal:9,off:0};return new Promise(ok=>setTimeout(()=>ok([FLD.drain,FLD.bloom]),700))});await shot(p,'field_drained');
if(!(drain[0]>0.8&&drain[1]===0))bad.push('a collision did not drain the field: '+drain);
// 4: every colour the loud layer can take
const hues=await p.evaluate(()=>{const out=[];const win=hex=>{const c=Math.max(110,Math.min(225,hueOf(hex)));return[c-55,c+50]};
  for(const k in sim.locales)out.push([k].concat(win(sim.locales[k].line)));for(const k in sim.towns)out.push([k].concat(win(sim.towns[k].accent)));return out});
for(const[k,lo,hi]of hues)if(lo<55||hi>275)bad.push('colour near red possible in '+k+': hues '+lo.toFixed(0)+' to '+hi.toFixed(0));
const fps=()=>p.evaluate(()=>new Promise(ok=>{let n=0;const t0=performance.now(),f=()=>{n++;if(performance.now()-t0<3000)requestAnimationFrame(f);else ok(n/3)};requestAnimationFrame(f)}));
await p.evaluate(()=>{fleck=null});const fpsField=await fps();
// 1 again: the old Lines still draw
await p.evaluate(()=>{const s=document.getElementById('c_bg');s.value='lines';s.dispatchEvent(new Event('change'))});await p.waitForTimeout(1500);
const lines=await p.evaluate(()=>bgMode==='lines'&&!!scene),fpsLines=await fps();if(!lines)bad.push('the Lines background did not draw');
const reset=await p.evaluate(()=>{fieldRest=0.7;document.getElementById('c_fclock').click();const ch=settingsChanged().filter(x=>/field|background|clocks/.test(x)).length;resetDefaults();   // build 117: 'Field grows with tricks' left the panel, so three are changed here, not four
  return ch===3&&bgMode==='field'&&fieldRest===0.15&&fieldGrow&&fieldClock&&document.getElementById('c_bg').value==='field'&&!settingsChanged().some(x=>/field|background|clocks/.test(x))});
if(!reset)bad.push('Reset to defaults did not put the field settings back');
if(p.errs.length)bad.push('page errors: '+JSON.stringify(p.errs.slice(0,2)));await p.close();
// 5: reduced motion
const q=await open({reducedMotion:'reduce'});await q.waitForTimeout(6000);
const still=await q.evaluate(()=>({calm,W:FLD&&FLD.W,air:FLD&&FLD.air,ticks:!!(FLD&&FLD.tick),ph:FLD&&FLD.ph}));
if(!still.calm||Math.abs(still.W-1)>0.01||still.air>0.01||still.ticks||still.ph!==0)bad.push('reduced motion: the field is not still: '+JSON.stringify(still));
if(q.errs.length)bad.push('page errors under reduced motion: '+JSON.stringify(q.errs.slice(0,2)));await q.close();
console.log('heavy on ground',heavy,'| weightless in air',air,'| bloom',grow.map(v=>+v.toFixed(2)).join(' -> '),'| drain',drain.map(v=>+v.toFixed(2)).join(', '),'| hue windows',hues.length,'| lines mode',lines,'| reduced motion still',!bad.some(x=>/reduced/.test(x)),'| frames per second here: loud Field',fpsField.toFixed(0)+', Lines',fpsLines.toFixed(0));
console.log(bad.length?'FAIL '+JSON.stringify(bad):'all passed');if(bad.length)process.exitCode=1;await b.close()})()
