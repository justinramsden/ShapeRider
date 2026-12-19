// THE MUSIC IS THE OLDER MUSIC AGAIN, AND IT DOES NOT FOLLOW THE JUMPS (build 117). Justin, 19 Dec 2026, of the weight music of build 115:
// "the music is jarring and hard to follow when its effected by big air jumps"; and of the note pad of build 116: "lets abandon ideas of
// generating music within the game. The previous music was pretty good most of the time, set the defaults back to the earlier build".
// Both were taken out whole. Checks, on the real page (needs Playwright):
//   1. nothing of either is left: no weight music, no note pad, no Notes on the menu, no box to type in;
//   2. the sound settings an opening starts with are those of build 114, to the letter;
//   3. riding with a jump every second and a half, the music is made in the air as it is on the Line, and its count of steps neither
//      stops nor starts again when the rider leaves the Line or lands: as many steps a second in the air as on the ground.
// It cannot say how any of it sounds. node tests/sound1.js
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const p=await b.newPage({viewport:{width:844,height:390},hasTouch:true});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+path.join(path.dirname(path.resolve(process.argv[1])),'..','index.html'));await p.waitForTimeout(800);await p.locator('#tip').tap().catch(()=>{});await p.waitForTimeout(300);
const fails=[],ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails.push(m)};
// 1. gone
const left=await p.evaluate(()=>['WM','wTick','wStroke','wChord','auDrive','wpDraw','wpTap','wpTake','wText','wParse','wApply','WTEXT0'].filter(n=>(0,eval)('typeof '+n)!=='undefined'));
ok(left.length===0,'no part of the weight music or the note pad is left in the page'+(left.length?': '+left.join(' '):''));
await p.evaluate(()=>{begin();tutorial=false;document.getElementById('b_menu').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}))});await p.waitForTimeout(300);
const menu=await p.evaluate(()=>({up:!!(noteUp&&noteUp.kind==='menu'),b:[...tipEl.querySelectorAll('button')].map(q=>q.textContent),ta:document.querySelectorAll('textarea').length}));
ok(menu.up&&menu.b.length===4&&!menu.b.some(t=>/note/i.test(t))&&menu.ta===0,'the menu is Sounds, Music, Story and ride on, with no Notes and nowhere to type: '+menu.b.join(' | '));
await p.evaluate(()=>{const g=[...tipEl.querySelectorAll('button')].find(q=>/ride on/.test(q.textContent));g.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}))});await p.waitForTimeout(200);
// 2. the defaults of build 114
const mod=await p.evaluate(()=>JSON.stringify(MOD0));
ok(mod==='{"on":true,"musicOn":true,"music":0.5,"sfx":0.7,"tempo":1,"bright":0.8,"soft":0,"echo":0.25,"lift":0.3,"mxIdle":true,"mxTown":true,"mxFill":true,"mxDrive":true,"mxBar":true,"mxBowl":true,"mxPend":true}','the sound settings an opening starts with are those of build 114');
// 3. the music does not follow the jumps
await p.evaluate(()=>{auStart();window.__n=[];window.__s=[];const t0=tone;let id=0,last=-9;
  window.tone=function(dest,o){if(dest===AU.mg)__n.push({at:AU.ctx.currentTime,air:sim.r.on?0:1});return t0(dest,o)};
  sim.pace=()=>({phase:'build',next:null});                                    // hold the band at one size, so the counts mean something
  setInterval(()=>{const r=sim.r;sim.D.lastInput=r.time;__s.push([AU.ctx.currentTime,AU.step,r.on?0:1]);
    if(typeof noteUp!=='undefined'&&noteUp&&!tipEl.hidden){const g=tipEl.querySelector('button.go');(g||tipEl).dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}));return}
    if(r.on&&r.time-last>1.5){last=r.time;const k='a'+(++id);tdown(k,660,200);setTimeout(()=>tup(k),140)}},15)});
await p.waitForTimeout(3000);await p.evaluate(()=>{__n=[];__s=[]});await p.waitForTimeout(30000);
const q=await p.evaluate(()=>({n:__n,s:__s,want:MUSIC.bpm*MOD.tempo*4/60,sec:AU.sec}));
const T=[0,0],S=[0,0];let backward=0,flights=0;for(let i=1;i<q.s.length;i++){const a=q.s[i-1],c=q.s[i];if(c[1]<a[1])backward++;if(c[2]&&!a[2])flights++;if(a[2]===c[2]&&c[0]-a[0]<0.2){T[a[2]]+=c[0]-a[0];S[a[2]]+=c[1]-a[1]}}
const rg=S[0]/T[0],ra=S[1]/T[1],ng=q.n.filter(x=>!x.air).length/T[0],na=q.n.filter(x=>x.air).length/T[1];
ok(flights>=8&&T[1]>4,'the rider left the Line '+flights+' times in 30 s and was in the air for '+T[1].toFixed(1)+' s of it');
ok(backward===0,'the count of steps never went back or began again');
ok(Math.abs(rg-q.want)<q.want*0.15&&Math.abs(ra-q.want)<q.want*0.15,'steps a second: '+rg.toFixed(2)+' on the Line, '+ra.toFixed(2)+' in the air, written as '+q.want.toFixed(2));
ok(ng>2&&na>ng*0.6&&na<ng*1.6,'notes a second: '+ng.toFixed(1)+' on the Line, '+na.toFixed(1)+' in the air (the '+q.sec+' part)');
console.log((fails.length?fails.length+' FAILED':'all passed')+' | errors',JSON.stringify(errs));await b.close();process.exit(fails.length||errs.length?1:0)})();
