// Build 113: MOMENTUM IS NOT BRAKED, AND IT OPENS GROUND. Justin, 14 Dec 2026: "count momentum to unlock certain areas and track
// formations. Add faster tracks to high momentum, don't try to slow them down, give them enough time to react to hazards."
// Checks: at high momentum the Director no longer flattens the ground (and does with the switch off, as build 112); the rider is
// faster for it and falls no more often; the fast lands, the fast region and the long ramp come only with the momentum that opens
// them, and go when it is lost; the clear ground before a hazard grows with speed; a course's ground is untouched.   node tests/mo1.js
const fs=require('fs');const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF,lcg,bots}=new Function('require','process',t5+';return{createSim,DEF,lcg,bots}')(require,process);
let bad=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)bad++};
const med=a=>{if(!a.length)return 0;const s=a.slice().sort((x,y)=>x-y);return s[s.length>>1]};
// a skilled scripted rider, 3 seeds of 12 minutes, with momentum held at 'pace' (0: left alone)
function ride(P,pace,mins){const o={n:0,flat:0,v:0,hits:0,bumps:0,falls:0,lands:{},locs:{},cards:{},dealt:{},lead:[],paceIn:1,inC:0,min:0};
  for(const seed of[3,7,11]){const sim=createSim(seed,Object.assign({},DEF,P)),r=sim.r,D=sim.D,st={rnd:lcg(seed*7+1),hold:0,useL1:false};let li=0;
    for(let i=0;i<120*60*(mins||12);i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};bots.skilled(sim,st,inp);
      if(pace&&!D.course)r.pace=typeof pace==='function'?pace(r.time):pace;sim.step(inp,1/120);if(D.course){if(D.course.state==='run'&&D.course.t0>0){o.inC++;o.paceIn=Math.max(o.paceIn,r.pace)}continue}
      if(D.rest||D.idle)continue;o.n++;o.v+=r.speed;if(D.Mn<D.M*0.75)o.flat++;
      o.lands[D.land]=(o.lands[D.land]||0)+1;o.locs[D.loc]=(o.locs[D.loc]||0)+1;
      for(;li<sim.pieces.length;li++){const p=sim.pieces[li];if(p.x0<r.x-50&&li<sim.pieces.length-1)continue;if(p.x0>r.x+2500)break;
        o.cards[p.feat]=(o.cards[p.feat]||0)+1;if(p.feat==='nail'&&p.tracks&&p.tracks[0].obs[0])o.lead.push((p.tracks[0].obs[0].x-p.tracks[0].x0)/Math.max(300,D.v))}}
    for(const k in D.count)o.dealt[k]=(o.dealt[k]||0)+D.count[k];o.hits+=r.hits;o.bumps+=r.bumps;o.falls+=r.falls;o.min+=r.time/60}
  o.flat=o.flat/o.n;o.v=o.v/o.n;return o}
const pct=x=>(100*x).toFixed(0)+'%';
// 1. no braking at high momentum
const hi=ride({},1.6),hiOld=ride({moBrake:true,moFlat:true,leadFixed:true},1.6),lo=ride({},1),loOld=ride({moBrake:true,moFlat:true,leadFixed:true},1);
ok(hi.flat<0.05&&hiOld.flat>0.4,'momentum x1.6: the ground is flattened '+pct(hi.flat)+' of the time (switches off, as build 112: '+pct(hiOld.flat)+')');
ok(hi.v>hiOld.v*1.08,'and the rider is faster for it: '+Math.round(hi.v)+' px a second against '+Math.round(hiOld.v));
ok(hi.falls===0&&hi.hits+hi.bumps<=1.5*(hiOld.hits+hiOld.bumps)+6,'without paying for it: falls '+hi.falls+', hits and bumps '+(hi.hits+hi.bumps)+' in '+hi.min.toFixed(0)+' minutes (build 112: '+(hiOld.hits+hiOld.bumps)+')');
ok(Math.abs(lo.flat-loOld.flat)<0.12&&Math.abs(lo.v-loOld.v)<0.08*loOld.v,'momentum x1.0: nothing changes (flattened '+pct(lo.flat)+' and '+pct(loOld.flat)+', speed '+Math.round(lo.v)+' and '+Math.round(loOld.v)+')');
// 2. what momentum opens, and only momentum
const gated=o=>[o.lands.gale||0,o.lands.chute||0,o.locs.reach||0,o.dealt.longkick||0];
ok(gated(lo).every(x=>x===0),'momentum x1.0: no gale, no chute, no Reach, no long ramp ('+gated(lo)+')');
ok(gated(hi).every(x=>x>0),'momentum x1.6: all four come (steps in gale '+(hi.lands.gale||0)+', chute '+(hi.lands.chute||0)+', the Reach '+(hi.locs.reach||0)+'; long ramps '+(hi.dealt.longkick||0)+')');
{const mid=ride({},1.3);ok((mid.lands.gale||0)>0&&!(mid.lands.chute||0)&&!(mid.locs.reach||0),'momentum x1.3: the gale only (gale '+(mid.lands.gale||0)+', chute '+(mid.lands.chute||0)+', the Reach '+(mid.locs.reach||0)+')')}
ok(gated(hiOld).every(x=>x===0),'switch off: none of them at any momentum ('+gated(hiOld)+')');
// momentum lost: nothing new is opened after it (what was already laid ahead is ridden out)
{const drop=ride({},t=>t<300?1.7:1,14);const sim=null;ok((drop.lands.gale||0)+(drop.lands.chute||0)+(drop.locs.reach||0)>0,'momentum held for 5 minutes and then lost: the fast ground came while it was held');
  const late=ride({},t=>t<120?1.7:1,14);ok(((late.lands.gale||0)+(late.lands.chute||0))/late.n<0.5*((hi.lands.gale||0)+(hi.lands.chute||0))/hi.n,'and stops coming once it is lost (fast land '+pct(((late.lands.gale||0)+(late.lands.chute||0))/late.n)+' of the ride, against '+pct(((hi.lands.gale||0)+(hi.lands.chute||0))/hi.n)+' when held)')}
// 3. room before a hazard is laid by time
{const a=med(hi.lead),b=med(hiOld.lead),c=med(lo.lead);
  ok(hi.lead.length>5&&hiOld.lead.length>5&&a>=0.42&&a>b*1.2,'momentum x1.6: a nail has '+a.toFixed(2)+' s of its own ground before it at the speed expected (fixed lengths: '+b.toFixed(2)+' s)');
  ok(c>=0.42,'momentum x1.0: '+c.toFixed(2)+' s')}
// 4. a course is its own place: momentum stays outside
// The rider carries momentum into a course, as always. The course's ground is laid as for x1 whatever they carry, so it is the same ground.
{const prints=m=>{const out={};for(const seed of[5,9]){const sim=createSim(seed,Object.assign({},DEF)),r=sim.r,D=sim.D,st={rnd:lcg(seed*36),hold:0,useL1:false};let was=null;
    for(let i=0;i<120*60*12;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};bots.skilled(sim,st,inp);bots.lowRoad(sim,inp);if(!D.course)r.pace=m;sim.step(inp,1/120);
      const c=D.course;if(c&&!was)was={i0:sim.pieces[sim.pieces.length-1].i};if(!c)was=null;
      if(c&&was&&!was.h&&c.n>=12){was.h=1;let h='';for(const q of sim.pieces.filter(q=>q.course&&q.course<=40&&q.i>=was.i0).slice(0,10)){const t=q.tracks[q.main||0];h+=q.feat[0]+Math.round(t.x1-t.x0)+':'+Math.round((t.y[t.n]-t.y[0])*10)+' '}(out[c.id]=out[c.id]||new Set()).add(h)}}}return out};
  const a=prints(1),b=prints(1.7),ids=Object.keys(a).filter(k=>b[k]);
  ok(ids.length>=3&&ids.every(k=>a[k].size===1&&b[k].size===1&&[...a[k]][0]===[...b[k]][0]),'a course is the same ground at x1.0 and at x1.7 ('+ids.length+' courses ridden at both: '+ids.join(', ')+')')}
// 5. build 115: far above what a scripted rider reaches by itself (x2.5, with the look-ahead of the page's widest view), nothing is laid wrong and nobody falls.
// Found by review of build 113: a gap's run-in threw the rider before the lip (7 falls in 720 such minutes), and a summit on the steep ground momentum
// opens got a last stretch of negative length (6 in 360 minutes). Chance decides how often either comes, so this is three hours of riding.
{let falls=0,neg=0,summits=0,holes=0;for(const seed of[3,7,11,19,23,31]){const P=Object.assign({},DEF),sim=createSim(seed,P),r=sim.r,D=sim.D,st={rnd:lcg(seed*7+1),hold:0,useL1:false};let vw=1400,np=0;
    for(let i=0;i<120*60*30;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};bots.skilled(sim,st,inp);if(!D.course)r.pace=2.5;sim.step(inp,1/120);
      for(;np<sim.pieces.length;np++){const q=sim.pieces[np];if(q.feat==='summit')summits++;if(q.gap)holes++;if(q.path&&Array.isArray(q.path[1])&&q.path[1].some(g=>Array.isArray(g)&&g[0]<0))neg++}
      if(i%2===0){const base=1000+0.9*Math.min(r.speed,1450)+0.45*Math.max(0,r.speed-1450),w0=D.idle?950:Math.max(1100,Math.min(3600,base));
        const tw=w0+(r.ult?220:0)+(r.on?0:Math.max(0,Math.min(900,sim.groundY(r.x)-r.y-250))*0.55)+(!D.idle?Math.max(0,Math.min(3400,r.speed*2)-base):0);vw+=(tw-vw)*0.03;P.look=vw*0.74+(D.rest?70:320)}}
    falls+=r.falls}
  ok(neg===0,'momentum x2.5 for three hours: no stretch of ground has a negative length ('+summits+' summits)');
  ok(falls===0,'and nobody falls ('+holes+' gaps met): falls '+falls)}
console.log(bad?'FAIL '+bad:'all passed');if(bad)process.exitCode=1;
