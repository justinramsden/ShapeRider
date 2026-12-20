// THE TUNE PANEL (build 117). Justin, 19 Dec 2026: "remove any tuning options that I don't likely need anymore". Thirty-six options left the
// panel in build 117 with the game fixed at what they were set to (docs/game-design.md 19.9), and the weight music's three went with
// the weight music. Checks, on the real page (needs Playwright):
//   1. the panel holds exactly the controls listed here, so one added or lost is noticed;
//   2. every control the code names is on the panel (naming a missing one stops the page while it loads);
//   3. each control, changed, is named by Copy settings, and Reset to defaults puts every one back;
//   4. everything taken off the panel is fixed at the value it had: the older music's seven trials on, the chosen background, the
//      Director's five, the town rules, momentum's three, the shapes, the floating sword and the button size.
// node tests/tune1.js
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const p=await b.newPage({viewport:{width:844,height:390},hasTouch:true});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
const file=path.join(path.dirname(path.resolve(process.argv[1])),'..','index.html');
await p.goto('file://'+file);await p.waitForTimeout(700);await p.locator('#tip').tap().catch(()=>{});await p.waitForTimeout(300);await p.evaluate(()=>begin());
const fails=[],ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails.push(m)};
const CHECKS=['c_card','c_dir','c_tut','c_snd','c_mus','c_scene','c_fclock','c_tgate','c_quiet','c_pedlar','c_wclock','c_fresh','c_fjump','c_fpath','c_tmark','c_beads','c_rep','c_tcost','c_bturn','c_far','c_haz','c_mid','c_tstop','c_ark','c_mirror','c_lowg','c_rod'];
const SELECTS=['c_bg','c_bcam','c_town','c_wheavy','s_lay'];
const SLIDERS=['s_challenge','s_wear','s_field','s_m_music','s_m_sfx','s_m_tempo','s_m_bright','s_m_soft','s_m_echo','s_cycle','s_g','s_heavy','s_pop','s_hold','s_spin','s_float','s_rail'];
const BUTTONS=['b_restart','b_wipe','b_defaults','b_copy','b_bench','b_place'];
const same=(a,b)=>a.slice().sort().join()===b.slice().sort().join();
// 1. what is on the panel
const have=await p.evaluate(()=>{const q=s=>[...document.querySelectorAll('#tune '+s)].map(e=>e.id);return{c:q('input[type=checkbox]'),s:q('select'),r:q('input[type=range]'),b:q('button')}});
ok(same(have.c,CHECKS),'the panel has the '+CHECKS.length+' switches listed'+(same(have.c,CHECKS)?'':': it has '+have.c.join(' ')));
ok(same(have.s,SELECTS),'and the '+SELECTS.length+' choices'+(same(have.s,SELECTS)?'':': it has '+have.s.join(' ')));
ok(same(have.r,SLIDERS),'and the '+SLIDERS.length+' sliders'+(same(have.r,SLIDERS)?'':': it has '+have.r.join(' ')));
ok(same(have.b,BUTTONS),'and the '+BUTTONS.length+' buttons'+(same(have.b,BUTTONS)?'':': it has '+have.b.join(' ')));
// 2. every control the code names
const src=fs.readFileSync(file,'utf8'),named=[...new Set([...src.matchAll(/getElementById\('([A-Za-z0-9_]+)'\)/g)].map(m=>m[1]).concat([...src.matchAll(/'(c_[a-z_]+)'/g)].map(m=>m[1])))];
const missing=await p.evaluate(ids=>ids.filter(i=>!document.getElementById(i)),named);
ok(missing.length===0,'every one of the '+named.length+' elements the code names is on the page'+(missing.length?': missing '+missing.join(' '):''));
// 3. changed, each is named by Copy settings; Reset to defaults puts all of them back
const start=await p.evaluate(()=>settingsChanged());ok(start.length===0,'a new opening has every setting at its default'+(start.length?': '+start.join(', '):''));
const silent=[];let n=0;
for(const id of CHECKS){const d=await p.evaluate(id=>{const a=settingsChanged().length;document.getElementById(id).click();return settingsChanged().length-a},id);n++;if(d!==1)silent.push(id+' ('+d+')')}
for(const id of SELECTS){const d=await p.evaluate(id=>{const a=settingsChanged().length,e=document.getElementById(id);e.selectedIndex=1;e.dispatchEvent(new Event('change'));return settingsChanged().length-a},id);n++;if(d!==1)silent.push(id+' ('+d+')')}
for(const id of SLIDERS){const d=await p.evaluate(id=>{const a=settingsChanged().length,e=document.getElementById(id);e.value=+e.value>=+e.max?e.min:e.max;e.dispatchEvent(new Event('input'));return settingsChanged().length-a},id);n++;if(d!==1)silent.push(id+' ('+d+')')}
ok(silent.length===0,'each of the '+n+' controls, changed, adds one line to Copy settings'+(silent.length?': not so for '+silent.join(', '):''));
const all=await p.evaluate(()=>settingsChanged().length);ok(all===n,'with all of them changed, Copy settings names '+all+' of '+n);
const back=await p.evaluate(([C,S])=>{resetDefaults();const off=[];for(const id of C){const e=document.getElementById(id);if(e.checked!==e.defaultChecked)off.push(id)}for(const id of S)if(document.getElementById(id).selectedIndex!==0)off.push(id);return{left:settingsChanged(),off}},[CHECKS,SELECTS]);
ok(back.left.length===0&&back.off.length===0,'Reset to defaults puts every one back'+(back.left.length||back.off.length?': left '+back.left.concat(back.off).join(', '):''));
{const fp=await p.evaluate(()=>{const e=document.getElementById('c_fpath'),a=forkPath;e.click();const b=forkPath;e.click();return[a,b,forkPath]});
  ok(fp[0]===true&&fp[1]===false&&fp[2]===true,'"Dotted path at a fork" starts on, and the switch turns the path off and on again')}
// 4. what left the panel is fixed where it was
const fx=await p.evaluate(()=>({keys:Object.keys(MOD).join(),mx:['mxIdle','mxTown','mxFill','mxDrive','mxBar','mxBowl','mxPend'].every(k=>MOD[k]===true&&MOD0[k]===true),
  field:fieldGentle===true&&fieldGrow===true&&fieldRings==='off'&&fieldMarks==='none'&&fieldByLoc===false&&fieldPar===0.15,
  dir:!P.effortOff&&!P.eff107&&!P.longPlain&&!P.tenseOff&&!P.lullOff,
  towns:!P.townCoins&&!P.townDear&&!P.courseOne&&!P.forkSlow&&!P.threes&&showTName===true&&showTHead===true&&showTLine===true&&keepersOn===true&&shieldAlways===true&&!P.shieldDear&&!P.rateWord,
  mo:!P.moBrake&&!P.moFlat&&!P.leadFixed&&seeFar===true,thumbs:!P.shapes6&&swordFloat===true&&pwSize===1.3}));
ok(fx.keys==='on,musicOn,music,sfx,tempo,bright,soft,echo,lift,mxIdle,mxTown,mxFill,mxDrive,mxBar,mxBowl,mxPend'&&fx.mx,'the older music keeps its seven trials, all on, and has no others ('+fx.keys+')');
ok(fx.field,'the background is the chosen one: gentle, growing with tricks, no rings, no marks, slow lines, the same everywhere');
ok(fx.dir,'the Director follows effort, with the livelier calm, shorter plain runs, the breath after tension and the offer after a lull');
ok(fx.towns,'towns open by score in price order (the higher marks are a switch on the panel), courses wait in line with the quick fork, names, headers, lines and keepers shown, shields in stock at 200 and 500, the count is the Now');
ok(fx.mo,'momentum is not braked, opens faster ground, and hazards are given room and sight at speed');
ok(fx.thumbs,'the ten shapes, the floating sword and torch, and the large buttons');
console.log((fails.length?fails.length+' FAILED':'all passed')+' | errors',JSON.stringify(errs));await b.close();process.exit(fails.length||errs.length?1:0)})();
