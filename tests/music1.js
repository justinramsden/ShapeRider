// Build 115: the weight music (Tune 'Music on the weight clock'). On the real page (needs Playwright):
//   on the Line the band plays; in the air it stops and only a hanging note and the stroke notes are made; a landing is the first beat
//   of a bar, at once; a collision takes the drums away for a bar; each switch does what it says; with the main switch off no note of
//   the new music is made and the older music plays; nothing throws. It cannot say how any of it sounds.
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const p=await b.newPage({viewport:{width:844,height:390},hasTouch:true});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+path.join(path.dirname(path.resolve(process.argv[1])),'..','index.html'));await p.waitForTimeout(800);await p.locator('#tip').tap().catch(()=>{});await p.waitForTimeout(300);
await p.evaluate(()=>{begin();auStart();window.__n=[];window.__jump=true;const t0=tone;let id=0,last=-9;
  window.tone=function(dest,o){__n.push({t:o.t,at:AU.ctx.currentTime,v:dest===AU.mg?'mg':dest===AU.gt?'gt':dest===AU.gl?'gl':'sg',f:o.f,nz:o.noise?1:0,len:o.len,w:o.wave,out:WM.out?1:0,p:(WM.step+11)%12,air:sim.r.on?0:1});return t0(dest,o)};
  sim.pace=()=>({phase:'build',next:null});                                    // hold the band at one size, so the counts mean something
  setInterval(()=>{const r=sim.r;sim.D.lastInput=r.time;if(typeof noteUp!=='undefined'&&noteUp&&!tipEl.hidden){const g=tipEl.querySelector('button.go');(g||tipEl).dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}));return}
    if(__jump&&r.on&&r.time-last>1.4){last=r.time;const k='a'+(++id);tdown(k,660,200);setTimeout(()=>tmove(k,660,240),140);setTimeout(()=>tmove(k,700,240),230);setTimeout(()=>tup(k),330)}},15)});
const take=async ms=>{await p.evaluate(()=>{__n=[]});await p.waitForTimeout(ms);return p.evaluate(()=>__n)};
const set=(id,v)=>p.evaluate(([id,v])=>{const e=document.getElementById(id);e.checked=v;e.dispatchEvent(new Event('change'))},[id,v]);
const fails=[],ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails.push(m)};
const band=n=>n.filter(x=>x.v==='mg'||x.v==='gt'),strokes=n=>n.filter(x=>x.v==='gl'&&Math.abs(x.len-0.17)<1e-6),hang=x=>x.v==='mg'&&x.len===1.5;
// A. as it comes
let n=await take(22000);let outs=0,firsts=[],prev=0;for(const x of n){if(x.v==='sg'||x.v==='gl')continue;if(x.out&&!prev)outs++;if(!x.out&&prev)firsts.push(x);prev=x.out}
ok(n.filter(x=>x.v==='gt').length>20,'on the Line the band plays: '+n.filter(x=>x.v==='gt').length+' notes of the driven guitar and bass in 22 s');
ok(outs>=5,'the band stopped for the air '+outs+' times');
ok(band(n).filter(x=>x.out&&!hang(x)).length===0,'while it is stopped, no band note is made except the one that hangs ('+band(n).filter(x=>x.out&&hang(x)).length+' hanging notes)');
ok(firsts.length>=5&&firsts.every(x=>x.p===0&&x.t-x.at<0.03),'every landing is the first beat of a bar, within 30 ms ('+firsts.length+' landings, latest '+Math.round(Math.max(...firsts.map(x=>x.t-x.at))*1000)+' ms)');
ok(strokes(n).length>=outs&&strokes(n).every(x=>x.air),'strokes in the air play notes: '+strokes(n).length);
const shout=n=>n.filter(x=>x.v==='mg'&&x.w==='square').length;ok(shout(n)>0,'the band answers a clean landing: '+shout(n)+' shouted notes');
// B. strokes off, answers off
await set('c_mx_answer',false);
await set('c_mx_stroke',false);n=await take(7000);ok(strokes(n).length===0,"'Trick strokes play notes' off: none");ok(shout(n)===0,"'The band answers a landing' off: none");await set('c_mx_stroke',true);await set('c_mx_answer',true);
// C. a collision takes the drums away for a bar
await p.evaluate(()=>{__jump=false});await p.waitForTimeout(1500);n=await take(2500);const drums=n=>n.filter(x=>x.v==='mg'&&x.nz&&!x.out).length;const before=drums(n);
await p.evaluate(()=>{sim.r.hits++});await p.waitForTimeout(250);n=await take(1100);const during=drums(n);await p.waitForTimeout(900);n=await take(2500);
ok(before>4&&during===0&&drums(n)>4,'a collision: drums '+before+' before, '+during+' in the bar after it, '+drums(n)+' once it has passed');await p.evaluate(()=>{__jump=true});
// D. the main switch
await set('c_mx_weight',false);await p.waitForTimeout(600);const s0=await p.evaluate(()=>AU.step);n=await take(7000);const s1=await p.evaluate(()=>AU.step);
ok(n.filter(x=>x.v==='gt'||x.v==='gl').length===0&&n.filter(x=>x.v==='mg').length>20&&s1>s0,"'Music on the weight clock' off: no note of it, and the older music plays ("+n.filter(x=>x.v==='mg').length+' notes)');
await p.evaluate(()=>resetDefaults());await p.waitForTimeout(300);n=await take(5000);
ok(await p.evaluate(()=>MOD.mxWeight&&MOD.mxStroke&&MOD.mxAnswer&&document.getElementById('c_mx_weight').checked)&&n.filter(x=>x.v==='gt').length>5,'reset to defaults brings it back');
// E. sound off means silence from it too
await p.evaluate(()=>{MOD.musicOn=false});n=await take(3000);ok(n.filter(x=>x.v!=='sg').length===0,'music off: no music note is made');
console.log(fails.length?'FAILED '+fails.length:'all passed','| errors',JSON.stringify(errs));await b.close();process.exit(fails.length||errs.length?1:0)})().catch(e=>{console.log('FAILED',e.message);process.exit(1)});
