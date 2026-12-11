// Build 101: every town's name, shop header, keeper and after-shop line, from the real page. For each town (forced with "Next town")
// and one plain shop: a picture as the wall comes into view (town_name_<key>.png) and one with the shop open (keeper_<key>.png). For
// First Bead (unridden) and The Decree (a saved best) also a picture after 'ride on' (after_<key>.png), and a check that the line
// hands over to the course's own title on the climb to the fork. Writes pictures where it is run.
// node tests/playKeep.js [town ...]       ('plain' for a plain shop)
const {chromium}=require('playwright'),path=require('path');(async()=>{const b=await chromium.launch();
const file='file://'+path.join(path.dirname(path.resolve(process.argv[1])),'..','index.html');
const keys=process.argv.slice(2).length?process.argv.slice(2):['firstbead','decree','longbowl','stair','metronome','remembering','hush','thinplace','lull','plain'];
const AFTER={firstbead:null,decree:0.85};   // town -> saved best as a share of gold (null: never ridden)
let bad=0;
for(const tk of keys){const p=await b.newPage({viewport:{width:844,height:390},deviceScaleFactor:2,hasTouch:true});
  const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.goto(file);await p.waitForTimeout(700);await p.locator('#tip').tap();await p.waitForTimeout(300);
  await p.evaluate(([tk,share])=>{begin();tutorial=true;
    if(tk==='plain'){for(const c of sim.courses)SAVE.courses[c.id]={best:c.medals[2],ghost:[]};courseRoll()}       // every course beaten: no town is open, so a plain shop
    else{P.town=tk;if(share!=null){const c=sim.courses.find(q=>q.town===tk);SAVE.courses[c.id]={best:Math.round(c.medals[2]*share),ghost:[]}}}
    setInterval(()=>{const r=sim.r,pc=sim.pieces[r.pi];if(noteUp&&noteUp.kind!=='shop'&&!tipEl.hidden)noteAck();   // a story line is read at once, so the game is never left held
      if(!(noteUp&&noteUp.kind==='shop'))sim.D.lastInput=r.time;if(r.time>8&&!window.asked){window.asked=1;shopT=-1e9}
      if(r.on&&!pc.curve){const t=pc.tracks[r.ti],want=sim.tS(t,r.x)>0.08&&!sim.D.textHold;if(want&&!touches.has('h'))tdown('h',112,190);if(!want&&touches.has('h'))tup('h')}},8)},[tk,AFTER[tk]]);
  const until=async(fn,ms)=>{for(let i=0;i<ms/40;i++){if(await p.evaluate(fn))return true;await p.waitForTimeout(40)}return false};
  const sawName=await until(()=>!!(townTag&&performance.now()-townTag.t>500&&!townTag.out),120000);
  if(sawName)await p.screenshot({path:'town_name_'+tk+'.png'});
  const shop=await until(()=>!!(noteUp&&noteUp.kind==='shop'&&!tipEl.hidden),120000);
  await p.waitForTimeout(1200);await p.screenshot({path:'keeper_'+tk+'.png'});
  const info=await p.evaluate(()=>({who:noteUp&&noteUp.who,name:(tipEl.querySelector('.npc em')||{}).textContent,line:(tipEl.querySelector('.npc span')||{}).textContent,
    head:tipEl.querySelector('.th')?tipEl.querySelector('.th').textContent:'(none)',tag:!!townTag}));
  let after='';
  if(tk in AFTER){await p.locator('#tip button.go').tap();
    const on=await until(()=>!!(townLine&&!townLine.out&&performance.now()-townLine.t>700),5000);if(on)await p.screenshot({path:'after_'+tk+'.png'});
    const hand=await until(()=>{const D=sim.D,ah=D.courseAhead;return!!(ah&&sim.r.x>ah.x0-700)},150000);
    await p.waitForTimeout(600);const st=await p.evaluate(()=>({gone:!townLine||!!townLine.out,k:sim.D.courseAhead&&sim.courses[sim.D.courseAhead.k].town}));
    after=' | after-shop line '+(on?'shown':'NOT SHOWN')+', climb reached '+hand+', line handed over '+st.gone+', course is this town\'s '+(st.k===tk);
    if(!on||!hand||!st.gone||st.k!==tk)bad++}
  const plain=tk==='plain';if(!shop||(plain?(sawName||info.head!=='(none)'||info.who!=='pedlar'):(!sawName||info.head==='(none)'||info.who!=='k_'+tk))||errs.length)bad++;
  console.log(tk.padEnd(12),'name at wall',sawName,'| shop',shop,'|',info.name,'"'+info.line+'"','| header "'+info.head+'"'+after,'| errors',JSON.stringify(errs.slice(0,2)));await p.close()}
console.log(bad?'FAIL '+bad:'all passed');if(bad)process.exitCode=1;await b.close()})()
