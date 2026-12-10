const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:712,height:297},deviceScaleFactor:2,hasTouch:true});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+require('path').join(require('path').dirname(require('path').resolve(process.argv[1])),'..','index.html'));await p.waitForTimeout(800);await p.locator('#tip').tap();await p.waitForTimeout(300);
await p.evaluate(()=>{begin();shopForce=['up1','up2','up3','yo','lowg'];let id=0;
  setInterval(()=>{const r=sim.r;sim.D.lastInput=r.time;if(r.time>20&&r.time<22)r.coins=Math.max(r.coins,200);const pc=sim.pieces[r.pi];
    if(r.on){if(!pc.curve){const t=pc.tracks[r.ti];const want=sim.tS(t,r.x)>0.08;if(want&&!touches.has('h'))tdown('h',112,190);if(!want&&touches.has('h'))tup('h');
      if((t.lip||pc.gap)&&t.x1-r.x<40&&r.v>400){tup('h');tdown('a'+(++id),560,150);setTimeout(()=>tup('a'+id),120)}}}},15)});
const lay=()=>p.evaluate(()=>[...document.querySelectorAll('#tip button')].map(b=>(b.dataset.buy||'go')+'@'+Math.round(b.getBoundingClientRect().left)+','+Math.round(b.getBoundingClientRect().top)+(b.className==='no'?'(no)':'')).join(' '));
for(let i=0;i<2500;i++){const q=await p.evaluate(()=>noteUp&&!tipEl.hidden?noteUp.kind:'');if(q==='shop')break;if(q)await p.locator('#tip').tap();await p.waitForTimeout(60)}   // build 98: a speaker (the Herald's rumour of a town, say) may come first; tap it away as a player would
console.log('open  ',await lay());
await p.locator('#tip button[data-buy="up2"]').tap();await p.waitForTimeout(700);await p.screenshot({path:'x_shop.png'});
console.log('MEGA  ',await lay(),'|',await p.evaluate(()=>tipEl.querySelector('.npc span').textContent+' | lv '+sim.r.lv.slice(1)+' coins '+sim.r.coins));
await p.locator('#tip button[data-buy="yo"],#tip button[data-buy="lowg"]').first().tap();await p.waitForTimeout(600);
console.log('item  ',await lay(),'|',await p.evaluate(()=>tipEl.querySelector('.npc span').textContent+' | own '+Object.keys(sim.r.own)+' coins '+sim.r.coins));
await p.waitForTimeout(12000);console.log('still open after 12 s untouched:',await p.evaluate(()=>!!(noteUp&&noteUp.kind==='shop')));
await p.locator('#tip button.go').tap();await p.waitForTimeout(300);console.log('closed',await p.evaluate(()=>tipEl.hidden),'errors',errs);await b.close()})()
