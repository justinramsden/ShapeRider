// Reads out/*.json (one per sitting) and writes: tables.md (every table the report uses), summary.json, and three CSVs:
// per_minute.csv (one row per rider, seed and minute), events.csv (every logged event), sittings.csv (one row per sitting).
// node analyze.js [outdir=out]
'use strict';
const fs=require('fs'),path=require('path');
const dir=path.join(process.cwd(),process.argv[2]||'out');
const ORDER=['idle','passenger','clumsy','clumsy_courses','random','skilled','skilled_courses'];
const NAME={idle:'idle (never touches)',passenger:'passenger (thumb down, does nothing)',clumsy:'clumsy',clumsy_courses:'clumsy, takes courses',random:'random',skilled:'skilled (stays on top)',skilled_courses:'skilled, takes courses'};
const runs={};for(const f of fs.readdirSync(dir)){if(!/\.json$/.test(f))continue;const d=JSON.parse(fs.readFileSync(path.join(dir,f),'utf8'));(runs[d.rider]=runs[d.rider]||[]).push(d)}
for(const k in runs)runs[k].sort((a,b)=>a.seed-b.seed);
const riders=ORDER.filter(k=>runs[k]);
const srt=a=>a.slice().sort((x,y)=>x-y),med=a=>{if(!a.length)return NaN;const s=srt(a),n=s.length;return n%2?s[n>>1]:(s[n/2-1]+s[n/2])/2};
const lo=a=>Math.min(...a),hi=a=>Math.max(...a),sum=a=>a.reduce((x,y)=>x+y,0),mean=a=>a.length?sum(a)/a.length:NaN;
const f0=v=>isFinite(v)?Math.round(v).toLocaleString('en-US'):'-',f1=v=>isFinite(v)?v.toFixed(1):'-',f2=v=>isFinite(v)?v.toFixed(2):'-',pc=v=>isFinite(v)?(100*v).toFixed(v<0.0995&&v>0?1:0)+'%':'-';
const mr=(a,f)=>{f=f||f0;if(!a.length)return'-';return f(med(a))+' ('+f(lo(a))+' to '+f(hi(a))+')'};      // median (least to most)
const out=[];const P=s=>out.push(s);
const table=(head,rows)=>{P('| '+head.join(' | ')+' |');P('|'+head.map(()=>'---').join('|')+'|');for(const r of rows)P('| '+r.join(' | ')+' |');P('')};
const histQ=(h,q,scale,off)=>{const n=sum(h);let c=0;for(let i=0;i<h.length;i++){c+=h[i];if(c>=q*n)return off+(i+0.5)*scale}return NaN};
const histAbove=(h,i0)=>{const n=sum(h);let c=0;for(let i=i0;i<h.length;i++)c+=h[i];return n?c/n:NaN};
const WIN=[[1,5],[6,10],[11,20],[21,30],[31,45],[46,60]];
const MARKS=[1.10,1.25,1.35,1.4,1.5];
const summary={};
const evs=(d,k)=>d.events.filter(e=>e.k===k);
const TOWN_ORDER=['firstbead','decree','longbowl','stair','metronome','remembering','hush','thinplace','lull'];
const TOWN_NAME={firstbead:'First Bead',decree:'The Decree',longbowl:'Long Bowl',stair:'Stair',metronome:'Metronome',remembering:'Remembering',hush:'Hush',thinplace:'Thin Place',lull:'Lull',pedlar:'the Pedlar (no town)'};
const NEED={firstbead:0,decree:0,longbowl:0,stair:1000,metronome:2000,remembering:3000,hush:4500,thinplace:6000,lull:8000};
const COURSE_OF={firstbead:'leap',decree:'afternoon',longbowl:'pendulum',stair:'fall',metronome:'heart',remembering:'thoughts',hush:'breath',thinplace:'miss',lull:'hour'};
const CNAME={leap:'The First Leap',afternoon:'The Long Afternoon',pendulum:'The Pendulum',fall:'The Long Fall',heart:'Heartbeat',thoughts:'Second Thoughts',breath:'A Held Breath',miss:'A Near Miss',hour:'The Quiet Hour'};
const minutesOf=d=>d.mins.length;
const shEv=d=>d.events.filter(e=>e.k==='own'&&e.key==='shield'&&e.is<e.was);const shSpent=(d,t)=>shEv(d).filter(e=>t==null||e.t<=t).reduce((a,e)=>a+(e.was-e.is),0);
function shWhere(d){const o={gate:0,boss:0,other:0};let g=false,b=false;for(const e of d.events){if(e.k==='stop_dealt')g=true;else if(e.k==='shop')g=false;else if(e.k==='boss_start')b=true;else if(e.k==='boss_end')b=false;else if(e.k==='own'&&e.key==='shield'&&e.is<e.was)o[g?'gate':b?'boss':'other']+=e.was-e.is}return o}
function gateStops(d){const o={stops:0,hit:0,shield:0,clean:0};let g=false,t='';for(const e of d.events){if(e.k==='stop_dealt'){g=true;t='';o.stops++}else if(e.k==='shop'){if(g){if(t==='hit')o.hit++;else if(t==='shield')o.shield++;else o.clean++}g=false}else if(g&&e.k==='setback'&&e.kind==='hit')t='hit';else if(g&&e.k==='own'&&e.key==='shield'&&e.is<e.was&&!t)t='shield'}return o}

P('# Tables from '+Object.values(runs).reduce((n,a)=>n+a.length,0)+' sittings (build '+(Object.values(runs)[0][0].build)+')');P('');
P('Every cell that shows three numbers is: median (least to most) across the sittings of that rider.');P('');
// ---------- 0. the runs ----------
P('## 0. The runs');P('');
table(['Rider','Sittings','Seeds','Simulated minutes each','Seconds to run one, median (range)'],riders.map(k=>[NAME[k],runs[k].length,runs[k].map(d=>d.seed).join(' '),minutesOf(runs[k][0]),mr(runs[k].map(d=>d.wallSeconds),f1)]));
// ---------- time budget ----------
P('## 0b. Where the sitting goes (share of all simulated time)');P('');
table(['Rider','Held by a panel or stall','Resting (held or no touch for 3 s)','Inside a course','A boss on stage','In the air'],riders.map(k=>{const R=runs[k],sh=key=>R.map(d=>mean(d.mins.map(m=>m[key])));return[NAME[k],mr(sh('held'),pc),mr(sh('rest'),pc),mr(sh('course'),pc),mr(sh('boss'),pc),mr(sh('air'),pc)]}));
// ---------- 1. Now, points, momentum, speed ----------
P('## 1. The Now, points a minute, momentum, speed');P('');
P('### 1a. Whole sitting');P('');
table(['Rider','Final score','Points a minute (score / minutes)','Best Now reached','Now at the end of a minute, median over the sitting','Belt at the end (this sitting\'s points)'],riders.map(k=>{const R=runs[k];
  return[NAME[k],mr(R.map(d=>d.final.score)),mr(R.map(d=>d.final.score/minutesOf(d))),mr(R.map(d=>d.final.best)),mr(R.map(d=>med(d.mins.map(m=>m.now)))),[...new Set(R.map(d=>d.mins[d.mins.length-1].belt))].join(', ')]}));
P('### 1b. Momentum (`r.pace`), all simulated time');P('');
table(['Rider','Median','Mean','Highest reached','At or above ×1.10','×1.25','×1.35','×1.4','×1.5'],riders.map(k=>{const R=runs[k];
  return[NAME[k],mr(R.map(d=>histQ(d.paceHist,0.5,0.01,1)),f2),mr(R.map(d=>mean(d.mins.map(m=>m.paceMean))),f2),mr(R.map(d=>hi(d.mins.map(m=>m.paceMax))),f2)].concat(MARKS.map(v=>mr(R.map(d=>histAbove(d.paceHist,Math.round((v-1)*100))),pc)))}));
P('### 1c. Momentum, open riding only (not resting, not held at a stall or panel, not inside a course)');P('');
table(['Rider','Median','At or above ×1.10','×1.25','×1.35','×1.4','×1.5'],riders.map(k=>{const R=runs[k].filter(d=>sum(d.paceHistOpen)>0);
  return[NAME[k],mr(R.map(d=>histQ(d.paceHistOpen,0.5,0.01,1)),f2)].concat(MARKS.map(v=>mr(R.map(d=>histAbove(d.paceHistOpen,Math.round((v-1)*100))),pc)))}));
P('### 1d. Speed (px a second)');P('');
table(['Rider','Median, all time','Fastest tenth of the time is above','Median, open riding','Fastest tenth, open riding','Highest in any minute'],riders.map(k=>{const R=runs[k],Ro=R.filter(d=>sum(d.speedHistOpen)>0);
  return[NAME[k],mr(R.map(d=>histQ(d.speedHist,0.5,10,0))),mr(R.map(d=>histQ(d.speedHist,0.9,10,0))),mr(Ro.map(d=>histQ(d.speedHistOpen,0.5,10,0))),mr(Ro.map(d=>histQ(d.speedHistOpen,0.9,10,0))),mr(R.map(d=>hi(d.mins.map(m=>m.vMax))))]}));
P('### 1e. By part of the sitting');P('');
for(const k of riders){const R=runs[k];if(k==='idle')continue;P('**'+NAME[k]+'**');P('');
  table(['Minutes','Now at the end of a minute','Points scored a minute','Momentum, mean','Momentum, highest','Speed, mean (px/s)','Effort (0 to 1)','Director\'s skill estimate (0 to 1)'],WIN.filter(w=>w[0]<=minutesOf(R[0])).map(w=>{const sl=d=>d.mins.filter(m=>m.min>=w[0]&&m.min<=w[1]);
    const pts=d=>{const s=sl(d),a=d.mins[w[0]-2]?d.mins[w[0]-2].score:0;return(s[s.length-1].score-a)/s.length};
    return[w[0]+' to '+w[1],mr(R.map(d=>med(sl(d).map(m=>m.now)))),mr(R.map(pts)),mr(R.map(d=>mean(sl(d).map(m=>m.paceMean))),f2),mr(R.map(d=>hi(sl(d).map(m=>m.paceMax))),f2),mr(R.map(d=>mean(sl(d).map(m=>m.v)))),mr(R.map(d=>mean(sl(d).map(m=>m.eff))),f2),mr(R.map(d=>mean(sl(d).map(m=>m.skill))),f2)]}))}
P('### 1f. Share of minute-ends at which the Now stood at or above each town gate');P('');
table(['Rider','1,000','2,000','3,000','4,500','6,000','8,000','12,000'],riders.map(k=>{const all=[];for(const d of runs[k])for(const m of d.mins)all.push(m.now);return[NAME[k]].concat([1000,2000,3000,4500,6000,8000,12000].map(g=>pc(all.filter(v=>v>=g).length/all.length)))}));
P('### 1g. The skilled riders split by seed: even seeds also fire FLOW (the test bot\'s own rule, `useL1`), odd seeds fire MEGA only');P('');
table(['Rider','Seeds','Sittings','Final score','Best Now','Momentum, median'],[].concat(...riders.filter(k=>/^skilled/.test(k)).map(k=>[0,1].map(par=>{const R=runs[k].filter(d=>d.seed%2===par);return[NAME[k],par?'odd (MEGA only)':'even (FLOW and MEGA)',R.length,mr(R.map(d=>d.final.score)),mr(R.map(d=>d.final.best)),mr(R.map(d=>histQ(d.paceHist,0.5,0.01,1)),f2)]}))));
// ---------- 2. towns ----------
P('## 2. Towns');P('');
P('### 2a. Stops and towns reached');P('');
table(['Rider','Stops in the sitting','Of them at the Pedlar (no town)','Different named towns reached (of 9)','First stop, minute','Minutes between stops, median'],riders.map(k=>{const R=runs[k];
  const stops=d=>evs(d,'stop_dealt'),gaps=d=>{const s=stops(d).map(e=>e.t/60),g=[];for(let i=1;i<s.length;i++)g.push(s[i]-s[i-1]);return g.length?med(g):NaN};
  return[NAME[k],mr(R.map(d=>stops(d).length)),mr(R.map(d=>stops(d).filter(e=>e.town==='pedlar').length)),mr(R.map(d=>new Set(stops(d).filter(e=>e.town!=='pedlar').map(e=>e.town)).size)),mr(R.map(d=>stops(d).length?stops(d)[0].t/60:NaN).filter(isFinite),f1),mr(R.map(gaps).filter(isFinite),f1)]}));
P('### 2b. Each town: when its gate was first met, and when the town was first reached');P('');
P('"Gate first met" is the first moment the best one-minute score since the last stop (`D.legRate`) reached the town\'s mark. "First reached" is the first stop dealt as that town. "Sittings" is how many of the rider\'s sittings it happened in at all.');P('');
for(const k of riders){const R=runs[k];if(k==='idle')continue;P('**'+NAME[k]+'** ('+R.length+' sittings)');P('');
  table(['Town','Gate (Now)','Gate first met: sittings','Gate first met: minute','First reached: sittings','First reached: minute','Visits a sitting','Its course'],TOWN_ORDER.map(t=>{
    const g=R.map(d=>d.gateFirst[t]).filter(v=>v!=null).map(v=>v/60),fr=R.map(d=>d.first['town:'+t]).filter(v=>v!=null).map(v=>v/60),vis=R.map(d=>evs(d,'stop_dealt').filter(e=>e.town===t).length);
    return[TOWN_NAME[t],NEED[t]?f0(NEED[t]):'none',NEED[t]?g.length+' of '+R.length:'-',NEED[t]?mr(g,f1):'-',fr.length+' of '+R.length,mr(fr,f1),mr(vis,f1),CNAME[COURSE_OF[t]]]}))}
P('### 2b2. Different named towns reached by each minute (of 9)');P('');
{const TM=[2,5,10,15,20,30,45,60];table(['Rider'].concat(TM.map(m=>'by '+m)),riders.map(k=>{const R=runs[k];return[NAME[k]].concat(TM.map(m=>mr(R.map(d=>TOWN_ORDER.filter(t=>d.first['town:'+t]!=null&&d.first['town:'+t]<=m*60).length))))}))}
P('### 2c. What the score was when a stop was dealt');P('');
P('The town is chosen at the moment the stop is dealt, from `D.legRate`: the most points scored in any one minute since the last stop. Share of all stops at which that number was at or above each gate:');P('');
table(['Rider','Stops counted','Leg rate at the stop, median','1,000 (Stair)','2,000 (Metronome)','3,000 (Remembering)','4,500 (Hush)','6,000 (Thin Place)','8,000 (Lull)'],riders.filter(k=>k!=='idle').map(k=>{const all=[];for(const d of runs[k])for(const e of evs(d,'stop_dealt'))all.push(e.leg);
  return[NAME[k],all.length,f0(med(all))].concat([1000,2000,3000,4500,6000,8000].map(g=>pc(all.filter(v=>v>=g).length/Math.max(1,all.length))))}));
// ---------- 3. coins ----------
P('## 3. Coins, the stall, power levels');P('');
table(['Rider','Coins earned','Coins a minute','Coins spent','Held at minute 10','Held at minute 30','Held at the end','Earned inside courses','Earned on town ground'],riders.map(k=>{const R=runs[k],at=(d,m)=>d.mins[m-1]?d.mins[m-1].coins:NaN;
  return[NAME[k],mr(R.map(d=>d.final.earned)),mr(R.map(d=>d.final.earned/minutesOf(d)),f1),mr(R.map(d=>d.final.spent)),mr(R.map(d=>at(d,10)).filter(isFinite)),mr(R.map(d=>at(d,30)).filter(isFinite)),mr(R.map(d=>d.final.coins)),mr(R.map(d=>d.final.earnedCourse)),mr(R.map(d=>d.final.earnedTown))]}));
P('### 3b. What was bought (purchases a sitting)');P('');
const KEYS=['up1','up2','up3','shield','torch','sword','yo','lowg'],KN={up1:'FLOW level',up2:'MEGA level',up3:'RUSH level',shield:'Shield',torch:'Torch',sword:'Sword',yo:'Yo-yo',lowg:'Low gravity'};
table(['Rider','Stalls opened'].concat(KEYS.map(x=>KN[x])).concat(['All purchases']),riders.map(k=>{const R=runs[k];return[NAME[k],mr(R.map(d=>evs(d,'shop').length))].concat(KEYS.map(x=>mr(R.map(d=>evs(d,'buy').filter(e=>e.key===x).length)))).concat([mr(R.map(d=>evs(d,'buy').length))])}));
P('### 3c. Power levels over time (FLOW / MEGA / RUSH, median level at the end of that minute; levels run 1 to 4)');P('');
const LM=[2,5,10,15,20,30,45,60];
table(['Rider'].concat(LM.map(m=>'min '+m)).concat(['Levels worn away in the sitting','Free levels from epic chests']),riders.map(k=>{const R=runs[k];return[NAME[k]].concat(LM.map(m=>R[0].mins[m-1]?[0,1,2].map(j=>f1(med(R.map(d=>d.mins[m-1].lv[j]))).replace('.0','')).join(' / '):'-')).concat([mr(R.map(d=>d.final.wears)),mr(R.map(d=>evs(d,'chest').filter(e=>e.rar===2).length))])}));
P('### 3d. Share of minute-ends at which each power stood at each level');P('');
table(['Rider','FLOW 1 / 2 / 3 / 4','MEGA 1 / 2 / 3 / 4','RUSH 1 / 2 / 3 / 4','Shields carried (0 / 1 / 2)','Carrying a torch','Carrying a sword'],riders.map(k=>{const all=[];for(const d of runs[k])for(const m of d.mins)all.push(m);const n=all.length;
  const lv=j=>[1,2,3,4].map(L=>pc(all.filter(m=>m.lv[j]===L).length/n)).join(' / ');
  return[NAME[k],lv(0),lv(1),lv(2),[0,1,2].map(s=>pc(all.filter(m=>m.shield===s).length/n)).join(' / '),pc(all.filter(m=>m.torch>0).length/n),pc(all.filter(m=>m.sword>0).length/n)]}));
// ---------- 4. setbacks ----------
P('## 4. Setbacks');P('');
P('### 4a. How often (per ten simulated minutes)');P('');
table(['Rider','Hits','Bumps','Falls','Crash landings','Rough or hard landings','Rail slips','Hits a shield took','All that cost momentum'],riders.map(k=>{const R=runs[k],per=f=>R.map(d=>f(d.final)*10/minutesOf(d));
  return[NAME[k],mr(per(f=>f.hits),f1),mr(per(f=>f.bumps),f1),mr(per(f=>f.falls),f1),mr(per(f=>f.crashes),f1),mr(per(f=>f.roughs),f1),mr(per(f=>f.slips),f1),mr(R.map(d=>shSpent(d)*10/minutesOf(d)),f1),mr(R.map(d=>evs(d,'setback').filter(e=>e.pace0-e.pace1>=0.001).length*10/minutesOf(d)),f1)]}));
P('### 4a2. Where shields were spent, and what happened at the town gate (a sitting)');P('');
table(['Rider','Shields spent','At a town gate','In a boss fight','Elsewhere','Stops','Stops where the guard hit the rider','Stops where a shield took it','Stops with neither'],riders.map(k=>{const R=runs[k];const w=R.map(shWhere),g=R.map(gateStops);return[NAME[k],mr(R.map(d=>shSpent(d)),f0),mr(w.map(x=>x.gate),f0),mr(w.map(x=>x.boss),f0),mr(w.map(x=>x.other),f0),mr(g.map(x=>x.stops),f0),mr(g.map(x=>x.hit),f0),mr(g.map(x=>x.shield),f0),mr(g.map(x=>x.clean),f0)]}));
P('### 4b. Setbacks by part of the sitting (hits + bumps + falls, per ten minutes)');P('');
table(['Rider'].concat(WIN.map(w=>'min '+w[0]+' to '+w[1])),riders.map(k=>{const R=runs[k];return[NAME[k]].concat(WIN.filter(w=>w[0]<=minutesOf(R[0])).map(w=>mr(R.map(d=>{const a=d.mins[w[0]-2],b=d.mins[Math.min(w[1],d.mins.length)-1],c=m=>m?m.hits+m.bumps+m.falls:0;return(c(b)-c(a))*10/(Math.min(w[1],d.mins.length)-w[0]+1)}),f1)))}));
P('### 4c. What one setback took, measured (all riders pooled except idle)');P('');
{const all=[];for(const k of riders)if(k!=='idle')for(const d of runs[k])for(const e of evs(d,'setback'))all.push(Object.assign({rider:k},e));
  const kinds=['hit','fall','crash','slip','bump','rough'];
  table(['Kind','Events','Momentum before, median','Momentum after, median','Share of the momentum above ×1 lost, median','Events with nothing to lose (momentum under ×1.005)','Speed in the second before (px/s), median','Speed just after, median','Seconds to be back at 90% of that speed, median (9 in 10 within)'],kinds.map(kd=>{const E=all.filter(e=>e.kind===kd);if(!E.length)return[kd,0,'-','-','-','-','-','-','-'];
    const withMo=E.filter(e=>e.pace0>=1.005),back=E.map(e=>e.back).filter(v=>v!=null),sb=srt(back);
    return[kd,E.length,f2(med(E.map(e=>e.pace0))),f2(med(E.map(e=>e.pace1))),withMo.length?pc(med(withMo.map(e=>(e.pace0-e.pace1)/(e.pace0-1)))):'-',pc((E.length-withMo.length)/E.length),f0(med(E.map(e=>e.v0))),f0(med(E.map(e=>e.v1))),back.length?f1(med(back))+' ('+f1(sb[Math.floor(0.9*(sb.length-1))])+')':'-']}));
  P('Where the hits came from (the card under the rider), all riders pooled: '+Object.entries(all.filter(e=>e.kind==='hit').reduce((o,e)=>{const f=e.boss?'boss fight':e.inCourse?'course':e.feat;o[f]=(o[f]||0)+1;return o},{})).sort((a,b)=>b[1]-a[1]).map(([a,b])=>a+' '+b).join(', ')+'.');P('');
  P('Bumps by card: '+Object.entries(all.filter(e=>e.kind==='bump').reduce((o,e)=>{const f=e.boss?'boss fight':e.inCourse?'course':e.feat;o[f]=(o[f]||0)+1;return o},{})).sort((a,b)=>b[1]-a[1]).map(([a,b])=>a+' '+b).join(', ')+'.');P('');
  P('Falls by card: '+(Object.entries(all.filter(e=>e.kind==='fall').reduce((o,e)=>{const f=e.rider+' at '+e.feat;o[f]=(o[f]||0)+1;return o},{})).sort((a,b)=>b[1]-a[1]).map(([a,b])=>a+' '+b).join(', ')||'none')+'.');P('');
  summary.setbacks=kinds.map(kd=>({kind:kd,n:all.filter(e=>e.kind===kd).length}))}
// ---------- 5. courses and bosses ----------
P('## 5. Courses and bosses');P('');
table(['Rider','Course forks offered','Courses entered','Courses finished','Different courses ridden (of 9)','Bronze or better','Silver or better','Gold','First course entered, minute'],riders.map(k=>{const R=runs[k],ce=d=>evs(d,'course_end');
  return[NAME[k],mr(R.map(d=>evs(d,'course_fork').length)),mr(R.map(d=>evs(d,'course_start').length)),mr(R.map(d=>ce(d).length)),mr(R.map(d=>new Set(ce(d).map(e=>e.id)).size)),mr(R.map(d=>ce(d).filter(e=>e.medal!=='none').length)),mr(R.map(d=>ce(d).filter(e=>e.medal==='silver'||e.medal==='gold').length)),mr(R.map(d=>ce(d).filter(e=>e.medal==='gold').length)),mr(R.map(d=>evs(d,'course_start').length?evs(d,'course_start')[0].t/60:NaN).filter(isFinite),f1)]}));
P('### 5b. Each course, every run pooled per rider');P('');
for(const k of riders){const all=[];for(const d of runs[k])for(const e of evs(d,'course_end'))all.push(e);if(!all.length)continue;P('**'+NAME[k]+'** ('+all.length+' runs in '+runs[k].length+' sittings)');P('');
  table(['Course','Town','Length on the weight clock (s)','Marks: bronze / silver / gold','Runs','Sittings that rode it','Score, median (least to most)','Best as a share of gold','None','Bronze','Silver','Gold'],TOWN_ORDER.map(t=>{const id=COURSE_OF[t],E=all.filter(e=>e.id===id);if(!E.length)return[CNAME[id],TOWN_NAME[t],'-','-',0,'0 of '+runs[k].length,'-','-','-','-','-','-'];
    const m=E[0].marks,c=x=>E.filter(e=>e.medal===x).length;return[CNAME[id],TOWN_NAME[t],E[0].T,m.map(f0).join(' / '),E.length,runs[k].filter(d=>evs(d,'course_end').some(e=>e.id===id)).length+' of '+runs[k].length,mr(E.map(e=>e.score)),pc(hi(E.map(e=>e.score))/m[2]),c('none'),c('bronze'),c('silver'),c('gold')]}))}
P('### 5c. Real seconds a course run took (gate to the end of its clock is not logged; this is fork chosen to result shown)');P('');
table(['Rider','Seconds from taking the low road to the result, median (least to most)'],riders.map(k=>{const t=[];for(const d of runs[k]){let s=null;for(const e of d.events){if(e.k==='course_start')s=e.t;else if(e.k==='course_end'&&s!=null){t.push(e.t-s);s=null}}}return[NAME[k],t.length?mr(t):'-']}));
P('### 5d. Bosses');P('');
table(['Rider','Bosses met','Beaten','Got away','First boss, minute','Minutes between bosses, median','Fight length (s), median'],riders.map(k=>{const R=runs[k],bs=d=>evs(d,'boss_start'),be=d=>evs(d,'boss_end');
  const gaps=[];for(const d of R){const s=bs(d).map(e=>e.t/60);for(let i=1;i<s.length;i++)gaps.push(s[i]-s[i-1])}const secs=[];for(const d of R)for(const e of be(d))secs.push(e.secs);
  return[NAME[k],mr(R.map(d=>bs(d).length)),mr(R.map(d=>be(d).filter(e=>e.won).length)),mr(R.map(d=>be(d).filter(e=>!e.won).length)),mr(R.map(d=>bs(d).length?bs(d)[0].t/60:NaN).filter(isFinite),f1),gaps.length?f1(med(gaps)):'-',secs.length?f0(med(secs)):'-']}));
table(['Rider','The Knot: met / beaten','first met, minute','The Mirror: met / beaten','first met, minute','The Ark: met / beaten','first met, minute'],riders.map(k=>{const R=runs[k];const row=[NAME[k]];
  for(const b of['THE KNOT','THE MIRROR','THE ARK']){let met=0,won=0;const fm=[];for(const d of R){const E=evs(d,'boss_end').filter(e=>e.name===b);met+=evs(d,'boss_start').filter(e=>e.name===b).length;won+=E.filter(e=>e.won).length;const f=d.first['boss:'+b];if(f!=null)fm.push(f/60)}
    row.push(met+' / '+won+' (in '+fm.length+' of '+R.length+' sittings)',mr(fm,f1))}return row}));
// ---------- 6. regions and lands ----------
P('## 6. Regions and lands');P('');
const REG=['meadow','dunes','peaks','terraces','hollows','reach','course'],LND=['plain','descent','plateau','rollers','broken','gale','chute','(resting)','(course)','(none)'];
P('### 6a. Minutes under the rider, by region');P('');
table(['Rider'].concat(REG.map(x=>x==='reach'?'the Reach (momentum ×1.4)':x==='course'?'(inside a course)':x)).concat(['Regions seen (of 6)']),riders.map(k=>{const R=runs[k];return[NAME[k]].concat(REG.map(g=>mr(R.map(d=>(d.secondsByRegion[g]||0)/60),f1))).concat([mr(R.map(d=>REG.filter(g=>g!=='course'&&d.secondsByRegion[g]>0).length))])}));
P('### 6b. Minutes under the rider, by land');P('');
table(['Rider'].concat(LND.map(x=>x==='gale'?'gale (×1.25)':x==='chute'?'chute (×1.5)':x)),riders.map(k=>{const R=runs[k];return[NAME[k]].concat(LND.map(g=>mr(R.map(d=>(d.secondsByLand[g]||0)/60),f1)))}));
P('### 6c. The ground that momentum opens');P('');
table(['Rider','Gale: sittings that rode it','first minute','Chute: sittings','first minute','The Reach: sittings','first minute','Long ramps dealt a sitting','Sittings with a long ramp','first minute','Loops dealt a sitting'],riders.map(k=>{const R=runs[k],fs=key=>R.map(d=>d.first[key]).filter(v=>v!=null).map(v=>v/60);
  const g=fs('land:gale'),c=fs('land:chute'),re=fs('region:reach'),lk=fs('dealt:longkick');
  return[NAME[k],g.length+' of '+R.length,mr(g,f1),c.length+' of '+R.length,mr(c,f1),re.length+' of '+R.length,mr(re,f1),mr(R.map(d=>d.dealt.longkick||0)),lk.length+' of '+R.length,mr(lk,f1),mr(R.map(d=>d.dealt.loop||0))]}));
// ---------- 7. the shape of the sitting ----------
P('## 7. The shape of the sitting');P('');
const CATS=[['town','a town not met before'],['region','a region'],['land','a land'],['boss','a boss'],['item','an item (shield, torch, sword, yo-yo, low gravity)'],['course','a course'],['card','a kind of ground or hazard (card)'],['line','a speaker\'s line']];
P('### 7a. The last minute at which something new of each kind was met');P('');
table(['Rider'].concat(CATS.map(c=>c[1])).concat(['Any of these except lines','Any of town, region, boss, item']),riders.map(k=>{const R=runs[k];const last=(d,cats)=>{let t=-1;for(const key in d.first){const c=key.split(':')[0],nm=key.slice(c.length+1);if(cats.includes(c)&&nm!=='pedlar'&&nm!=='?'&&nm!=='course'&&d.first[key]>t)t=d.first[key]}return t<0?NaN:t/60};
  return[NAME[k]].concat(CATS.map(c=>mr(R.map(d=>last(d,[c[0]])).filter(isFinite),f1))).concat([mr(R.map(d=>last(d,CATS.map(c=>c[0]).filter(c=>c!=='line'))).filter(isFinite),f1),mr(R.map(d=>last(d,['town','region','boss','item'])).filter(isFinite),f1)])}));
P('### 7b. How many new things had been met by each minute (towns, regions, lands, bosses, items, courses and cards together; lines left out)');P('');
const NM=[1,2,3,5,7,10,15,20,30,45,60];
table(['Rider'].concat(NM.map(m=>'by '+m)),riders.map(k=>{const R=runs[k];const cnt=(d,m)=>{let n=0;for(const key in d.first){const c=key.split(':')[0],nm=key.slice(c.length+1);if(['town','region','land','boss','item','course','card'].includes(c)&&nm!=='pedlar'&&nm!=='?'&&nm!=='course'&&d.first[key]<=m*60)n++}return n};
  return[NAME[k]].concat(NM.map(m=>f0(med(R.map(d=>cnt(d,m))))))}));
P('### 7c. New things met in each part of the sitting (same list, median count)');P('');
table(['Rider'].concat(WIN.map(w=>'min '+w[0]+' to '+w[1])),riders.map(k=>{const R=runs[k];const cnt=(d,a,b)=>{let n=0;for(const key in d.first){const c=key.split(':')[0],nm=key.slice(c.length+1);if(['town','region','land','boss','item','course','card'].includes(c)&&nm!=='pedlar'&&nm!=='?'&&nm!=='course'&&d.first[key]>(a-1)*60&&d.first[key]<=b*60)n++}return n};
  return[NAME[k]].concat(WIN.map(w=>f1(med(R.map(d=>cnt(d,w[0],w[1])))).replace('.0','')))}));
P('### 7d. What was never met');P('');
{const ALL={town:TOWN_ORDER,region:['meadow','dunes','peaks','terraces','hollows','reach'],land:['plain','descent','plateau','rollers','broken','gale','chute'],boss:['THE KNOT','THE MIRROR','THE ARK'],item:['shield','torch','sword','yo','lowg'],course:Object.values(COURSE_OF)};
  table(['Rider','Towns','Regions','Lands','Bosses','Items','Courses'],riders.map(k=>{const R=runs[k];return[NAME[k]].concat(Object.keys(ALL).map(c=>{const miss=ALL[c].map(nm=>[nm,R.filter(d=>d.first[c+':'+nm]!=null).length]).filter(q=>q[1]<R.length);return miss.length?miss.map(q=>(TOWN_NAME[q[0]]||CNAME[q[0]]||q[0])+' ('+q[1]+'/'+R.length+')').join(', '):'all met in every sitting'}))}))}
P('### 7e. Speakers');P('');
table(['Rider','Panels shown in the sitting','Musings heard (of 9)','Rumours shown','Rumours shown after the town\'s gate had already been met','Boss warnings shown as a panel','Minutes held by panels and stalls'],riders.map(k=>{const R=runs[k],ln=d=>evs(d,'line');
  return[NAME[k],mr(R.map(d=>ln(d).length)),mr(R.map(d=>ln(d).filter(e=>/^w\d/.test(e.key)).length)),mr(R.map(d=>ln(d).filter(e=>/^s_rumour_/.test(e.key)).length)),sum(R.map(d=>ln(d).filter(e=>e.gateAlreadyMet===1).length))+' of '+sum(R.map(d=>ln(d).filter(e=>/^s_rumour_/.test(e.key)).length)),mr(R.map(d=>ln(d).filter(e=>/^s_herald/.test(e.key)).length)),mr(R.map(d=>sum(d.mins.map(m=>m.held))),f1)]}));
P('### 7f. Cards (kinds of ground and hazard) ridden, sittings in which each was met and median first minute, skilled riders pooled');P('');
{const R=(runs.skilled||[]).concat(runs.skilled_courses||[]);const cards={};for(const d of R)for(const key in d.first)if(key.startsWith('card:')){(cards[key.slice(5)]=cards[key.slice(5)]||[]).push(d.first[key]/60)}
  table(['Card','Sittings (of '+R.length+')','First met, minute'],Object.entries(cards).sort((a,b)=>med(a[1])-med(b[1])).map(([c,a])=>[c,a.length,mr(a,f1)]))}
fs.writeFileSync(path.join(process.cwd(),'tables.md'),out.join('\n'));
// ---------- CSVs ----------
{const rows=[['rider','seed','minute','now','now_max_in_minute','best_now','score','trick_points_held','coins','coins_earned_total','coins_spent_total','pace_at_end','pace_mean','pace_max','share_ge_1.10','share_ge_1.25','share_ge_1.35','share_ge_1.4','share_ge_1.5','speed_mean','speed_max','share_in_air','share_held','share_resting','share_in_course','share_boss','effort_mean','skill_mean','flow_lv','mega_lv','rush_lv','shields','torch','sword_strikes','hits_total','bumps_total','falls_total','crashes_total','roughs_total','slips_total','shields_used_total','towns_total','courses_total','bosses_met_total','bosses_beaten_total','belt','distance_px','leg_rate']];
  for(const k of riders)for(const d of runs[k])for(const m of d.mins)rows.push([k,d.seed,m.min,m.now,m.nowMax,m.best,m.score,m.tp,m.coins,m.earned,m.spent,m.pace,m.paceMean,m.paceMax].concat(m.pa).concat([m.v,m.vMax,m.air,m.held,m.rest,m.course,m.boss,m.eff,m.skill,m.lv[0],m.lv[1],m.lv[2],m.shield,m.torch,m.sword,m.hits,m.bumps,m.falls,m.crashes,m.roughs,m.slips,shSpent(d,m.min*60),m.towns,m.courses,m.bossN,m.bossWins,m.belt,m.dist,m.legRate]));
  fs.writeFileSync(path.join(process.cwd(),'per_minute.csv'),rows.map(r=>r.join(',')).join('\n')+'\n');
  const er=[['rider','seed','seconds','minute','event','detail']];for(const k of riders)for(const d of runs[k])for(const e of d.events){const o=Object.assign({},e);delete o.t;delete o.k;er.push([k,d.seed,e.t,(e.t/60).toFixed(2),e.k,'"'+JSON.stringify(o).replace(/"/g,"'")+'"'])}
  fs.writeFileSync(path.join(process.cwd(),'events.csv'),er.map(r=>r.join(',')).join('\n')+'\n');
  const sr=[['rider','seed','minutes','wall_seconds','score','best_now','coins_end','coins_earned','coins_spent','hits','bumps','falls','crashes','roughs','slips','shields_used','stops','courses','bosses_met','bosses_beaten','flow_lv','mega_lv','rush_lv','levels_worn','distance_px','pieces','pace_median','pace_max','towns_reached','town_order']];
  for(const k of riders)for(const d of runs[k]){const f=d.final;sr.push([k,d.seed,d.minutes,d.wallSeconds,f.score,f.best,f.coins,f.earned,f.spent,f.hits,f.bumps,f.falls,f.crashes,f.roughs,f.slips,shSpent(d),f.towns,f.courses,f.bossN,f.bossWins,f.lv[0],f.lv[1],f.lv[2],f.wears,f.dist,f.pieces,histQ(d.paceHist,0.5,0.01,1).toFixed(3),hi(d.mins.map(m=>m.paceMax)),new Set(d.townLog.filter(Boolean)).size,'"'+d.townLog.map(t=>t||'pedlar').join(' ')+'"'])}
  fs.writeFileSync(path.join(process.cwd(),'sittings.csv'),sr.map(r=>r.join(',')).join('\n')+'\n')}
console.log('wrote tables.md ('+out.length+' lines), per_minute.csv, events.csv, sittings.csv');
