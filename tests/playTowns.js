// Build 90: one picture of every named town's ground from the real page (shop panel hidden for the picture), the line its keeper
// greets with there, which music the town plays, and any page errors. Writes town_<key>.png beside where it is run.
// node tests/playTowns.js [town ...]
const {chromium}=require('playwright'),path=require('path');(async()=>{const b=await chromium.launch();
const file='file://'+path.join(path.dirname(path.resolve(process.argv[1])),'..','index.html');let keys=process.argv.slice(2);
for(let n=0;n<(keys.length||99);n++){const p=await b.newPage({viewport:{width:712,height:297},deviceScaleFactor:2,hasTouch:true});
  const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.goto(file);await p.waitForTimeout(700);await p.locator('#tip').tap();await p.waitForTimeout(300);
  if(!keys.length)keys=await p.evaluate(()=>Object.keys(sim.towns));const tk=keys[n];if(!tk){await p.close();break}
  await p.evaluate(tk=>{begin();P.town=tk;tutorial=true;
    setInterval(()=>{const r=sim.r,pc=sim.pieces[r.pi];if(noteUp&&noteUp.kind==='story'&&!tipEl.hidden&&performance.now()-(window.ackT||0)>1500){window.ackT=performance.now();noteAck()}   // build 123: a speaker is heard at the stop before the stall; the test taps him away
      if(!(noteUp&&noteUp.kind==='shop'))sim.D.lastInput=r.time;if(r.time>8&&!window.asked){window.asked=1;shopT=-1e9}
      if(r.on&&!pc.curve){const t=pc.tracks[r.ti],want=sim.tS(t,r.x)>0.08&&!sim.D.textHold;if(want&&!touches.has('h'))tdown('h',112,190);if(!want&&touches.has('h'))tup('h')}},8)},tk);
  const until=async(fn,ms)=>{for(let i=0;i<ms/40;i++){if(await p.evaluate(fn))return true;await p.waitForTimeout(40)}return false};
  const shop=await until(()=>!!(noteUp&&noteUp.kind==='shop'&&!tipEl.hidden),120000);
  await until(()=>{const pc=sim.pieces[sim.r.pi],nx=sim.pieces[sim.r.pi+1];return!!(pc.feat==='idle'&&pc.townK&&nx&&nx.feat==='idle'&&nx.townK&&sim.r.x-pc.x0<120)},15000);
  const line=await p.evaluate(()=>tipEl.querySelector('.npc span')?tipEl.querySelector('.npc span').textContent:'');
  await p.evaluate(()=>{tipEl.style.visibility='hidden'});await p.waitForTimeout(60);await p.screenshot({path:'town_'+tk+'.png'});
  const info=await p.evaluate(()=>({sec:AU.sec,town:townNow(),mus:JSON.stringify((sim.towns[townNow()]||{}).mus),wall:(sim.ents.find(e=>e.kind==='townwall')||{}).acc||'(wall gone)'}));
  await p.waitForTimeout(4000);const errs2=errs.slice(0,2);
  console.log(tk.padEnd(12),'shop',shop,'| music',info.sec,info.mus,'| "'+line+'"','| errors',JSON.stringify(errs2));await p.close()}
await b.close()})()
