// Build 117: THE FORK PATH. Justin, 19 Dec 2026: "project your path with a faint orange dotted line showing your current trajectory on
// approach to the track fork." On the real page (needs Playwright). Run it from a scratch folder:
//     node tests/path1.js           the checks (about a minute: 60 rounds of 12 forks)
//     node tests/path1.js 20        the same with fewer rounds, for a quick look
//     node tests/path1.js pics      the checks, then pictures written into the folder it is run from (712 by 375, Justin's phone)
// What it checks:
//   1. On the page as it plays: nothing is drawn or worked out away from a fork; the line comes up no sooner than FP_T seconds before the
//      branch point (by time at the rider's speed); it fades in and out, never more than a seventh a frame; its dots sit on a fixed grid
//      in the world and do not move while the rider touches nothing; it is gone once the road is chosen; it foretold the road taken; and
//      with forkPath=false (Tune: "Dotted path at a fork", off) nothing is drawn and fpTrace() is never called.
//   2. THE ROAD FORETOLD IS THE ROAD TAKEN. Hundreds of forks, of all three kinds, are ridden by a script up to a checkpoint somewhere on
//      the approach (on top or underneath, on the ground or in the air, heavy, floating, hanging, in a power, after a spin, with a leap
//      already asked for, in low gravity, in RUSH, with boosts banked) and nobody touches anything from there. What the line said at the
//      checkpoint, and in every frame after it, is compared with the road the rider ended on.
//   3. The line is the game's own arithmetic. fpTrace() copies the simulation's rules instead of running it, so this is the guard on the
//      copy: where the line called itself sure, the first landing and the commit point it foretold must be the game's to a millionth of a
//      pixel, on the very step. If a rule of ride(), fly(), launch(), land(), pay() or commitFork() changes and fpTrace() does not, this fails.
//   4. Change the fall and the arc follows: from one moment in the air, heavy comes down sooner and float later, and each is exact.
// Rails are true chance in the game (Math.random), so the counts move a little from run to run; the checks do not depend on them.
const {chromium}=require('playwright'),path=require('path');
const PICS=process.argv.includes('pics'),NTR=+(process.argv.find(a=>/^\d+$/.test(a))||60);

// ---------- these three run inside the page (they are sent as text), so they see the game's own sim, inp and P ----------
function fpLcg(seed){let rs=seed>>>0;return()=>{rs=(rs*1664525+1013904223)>>>0;return rs/4294967296}}
function fpInpClear(){inp.heavy=false;inp.holdMs=0;inp.flat=false;inp.hang=false;inp.rheld=false;inp.rd=-1;inp.emits=[];inp.jump=false;inp.cut=false;inp.drag=0;inp.ult=0;inp.rush=false;inp.up=0;inp.buy=''}
// One fork, ridden by a script up to a checkpoint and hands-off from there (a thumb that is down stays down). Returns what was foretold at
// the checkpoint and what happened. o.stop: leave the game standing at the checkpoint (for a picture).
function fpTrial(o){
  const rnd=fpLcg(o.seed*7919+101*o.type+13),was=P.forkLift;P.forkLift=!!o.lift;
  sim=createSim(o.seed,P,SHAPE_PACKS);const r=sim.r,D=sim.D;D.courseNone=true;if(o.course){D.courseQ=[o.seed%sim.courses.length];D.courseT=-1e9}
  r.pace=o.pace||1;fpInpClear();fpClear();
  const res={o,got:false,cp:null,actual:-1,wrong:0,unk:0,frames:0,ms:0,maxSteps:0,why:{},pre:0,preUnk:0};
  let fork=null,xcp=null,cp=null,jumped=false,airT=0,hold=0,idn=0,side=o.side||1,bh=false,bf=false,k=0;const frameRoads=[];
  const warm=5+rnd()*4;
  for(let i=0;i<120*120;i++){
    D.lastInput=r.time;D.active=Math.max(D.active,99);
    if(!fork){if(r.time>warm&&!D.forkP){D.forkType=o.type;D.force='fork'}if(D.forkP){fork=D.forkP;D.force='';D.forkType=null}}
    const pc=sim.pieces[r.pi];
    if(!cp){                                                               // the script rides
      inp.heavy=false;inp.holdMs=0;inp.flat=false;inp.hang=false;inp.rheld=false;
      if(r.on&&!pc.curve){const t=pc.tracks[r.ti];
        if(!fork||!fpP){                                                   // before the approach: an ordinary ride
          if(sim.tS(t,r.x)>0.1&&!r.onRail){inp.heavy=true;inp.holdMs=300}if((t.lip||pc.gap)&&t.x1-r.x<Math.max(26,r.v*0.03))inp.jump=true;if(r.onRail)inp.drag=-(r.bal*14+r.balNext*4);if(rnd()<0.004)inp.jump=true}
        else{                                                              // on the approach: set up what this trial wants
          if(o.zone&&!res.zoned){res.zoned=1;sim.zones.push({x0:r.x-200,x1:r.x+12000,g:0.45,power:1,name:'LOW GRAVITY',tint:'#1b8a9e'})}
          if(o.rush&&!res.rushed){res.rushed=1;r.coins=999;inp.rush=true}
          if(o.charge&&!res.charged){res.charged=1;r.charge=o.charge}
          if(o.mode!=='busy'){if(r.side!==side)inp.emits.push({d:side>0?3:1,id:'f'+(++idn),chain:'',side:'L'});
            if(o.heavy){inp.heavy=true;inp.holdMs=300}}
          if(o.mode==='air'&&!jumped&&xcp!==null&&r.x>=xcp&&r.side>0&&!r.onRail){inp.jump=true;jumped=true;airT=0}
          if(o.mode==='busy'){if(--hold<=0){hold=6+rnd()*50|0;bh=rnd()<0.35;if(rnd()<0.35)inp.jump=true;if(rnd()<0.25)inp.emits.push({d:rnd()<0.5?3:1,id:'f'+(++idn),chain:'',side:'L'})}inp.heavy=bh;inp.holdMs=bh?300:0}
          if(r.onRail)inp.drag=-(r.bal*14+r.balNext*4);
          if((t.lip||pc.gap)&&t.x1-r.x<Math.max(26,r.v*0.03))inp.jump=true}
      }else if(!r.on&&o.mode==='busy'&&fork&&fpP){                        // busy in the air: strokes with either thumb, heavy, float, a cut, a leap asked for early
        if(--hold<=0){hold=4+rnd()*30|0;bh=rnd()<0.3;bf=!bh&&rnd()<0.25;const n=(rnd()*3)|0;let c='',pd=-1;const sd=rnd()<0.5?'L':'R';++idn;for(let j=0;j<n;j++){let d=rnd()*4|0;if(d===pd)d=(d+1)%4;pd=d;c+='RDLU'[d];inp.emits.push({d,id:'b'+idn,chain:c,side:sd})}if(rnd()<0.1)inp.cut=true;if(rnd()<0.08)inp.jump=true}
        inp.heavy=bh;inp.holdMs=bh?300:0;inp.flat=bf;inp.hang=bf;inp.rheld=bf}
      else if(!r.on&&jumped){airT+=1/120;if(o.air==='heavy'){inp.heavy=true;inp.holdMs=300}else if(o.air==='float'){inp.flat=true;inp.hang=true;inp.rheld=true}else if(o.air==='hang'){inp.hang=true;inp.rheld=true}
        else if(o.air==='ult'&&!res.ulted&&airT>0.05){res.ulted=1;r.tp=9999;inp.ult=1+(o.seed&1)}
        else if(o.air==='spin'&&!res.spun&&airT>0.05){res.spun=1;inp.emits.push({d:o.seed&1?0:2,id:'s'+(++idn),chain:'R',side:'R'})}
        else if(o.air==='late'&&!res.late&&forkPathNow.land&&forkPathNow.ln<8){res.late=1;inp.jump=true}}       // a leap asked for just before touchdown
      if(fork&&fpP&&xcp===null){const x0=r.x,x1=fork.fork.commitX-40,xb=fork.fork.cx||fork.x0;xcp=o.near?Math.max(x0,xb-(0.05+0.65*o.frac)*Math.max(200,r.v)):x0+o.frac*(x1-x0)}
      if(fork&&xcp!==null&&D.forkP===fork){                               // the checkpoint
        const ready=(o.mode==='air'?(jumped&&!r.on&&airT>=(o.delay||0.1))||(jumped&&r.on&&airT>0)||r.x>fork.fork.commitX-45:r.x>=xcp)&&(o.air==='late'?!!res.late||r.on:true);
        if(ready){const N=forkPathNow,f=fork.fork;inp.emits=[];inp.cut=false;inp.ult=0;inp.rush=false;
          if(o.air==='late'&&res.late&&!r.on){sim.step(inp,1/120);inp.jump=false}else inp.jump=false;                 // the leap is asked for, then the thumbs come off
          fpThink(0,Infinity,24);
          res.naive=!r.on?-2:sim.pieces[r.pi]!==fork?(f.type===0?(r.side>0?0:1):f.type===1?(r.side<0?1:0):(r.side>0&&P.forkLift?1:0)):(r.ti===0&&f.cx&&!f.crossed?((f.type===1&&r.side<0)||(f.type===2&&r.side>0&&P.forkLift)?1:0):r.ti);
          cp={known:N.known,road:N.road,why:N.why,sure:N.sure,on:r.on,side:r.side,x:r.x,y:r.y,v:r.on?r.v:r.vx,land:N.land,lx:N.lx,ly:N.ly,ln:N.ln,cn:N.cn,cx:N.cx,heavy:inp.heavy,flat:inp.flat,jbuf:r.jbuf,xb:(f.cx||fork.x0),cm:f.commitX,steps:N.steps};
          if(o.stop){res.cp=cp;res.type=f.type;res.hi=f.hi;P.forkLift=was;return res}}}
    }
    const onWas=r.on,xWas=r.x;
    sim.step(inp,1/120);inp.emits=[];inp.jump=false;inp.cut=false;inp.drag=0;inp.ult=0;inp.rush=false;inp.up=0;inp.buy='';
    if(cp){k++;
      if(cp.on&&!r.on&&D.forkP===fork)res.thrown=(res.thrown||0)+1;
      if(!onWas&&r.on&&res.landN==null){res.landN=k;res.landX=r.x;res.landY=r.y}
      if(!D.forkP&&res.cmN==null){res.cmN=k-1;res.cmX=xWas}}
    if(i%2===0&&D.forkP){const t0=performance.now();fpThink(1/60,Infinity,24);res.ms+=performance.now()-t0;res.frames++;const N=forkPathNow;if(N.known&&N.steps>res.maxSteps)res.maxSteps=N.steps;   // as draw() does, 60 times a second
      if(fpP){if(cp){if(!N.known){res.unk++;res.why[N.why]=(res.why[N.why]||0)+1}else frameRoads.push(N.road)}else{res.pre++;if(!N.known){res.preUnk++;res.why[N.why]=(res.why[N.why]||0)+1}}}}
    if(fork&&!D.forkP){res.got=true;res.actual=fork.main;res.type=fork.fork.type;res.hi=fork.fork.hi;res.falls=r.falls;res.hits=r.hits;break}
    if(r.falls>0&&!fork)break;
  }
  for(const q of frameRoads)if(q!==res.actual)res.wrong++;res.post=frameRoads.length;
  res.cp=cp;P.forkLift=was;return res}
// the page as it plays: a watcher that notes every frame, and a pilot that keeps the game awake and can ask for a fork
function fpWatch(){
  const W=window.fpW={fills:0,calls:0,fr:[],want:-1,cur:null,forks:[]};
  const f0=ctx.fill;ctx.fill=function(){if(ctx.fillStyle==='#f5821f')W.fills++;return f0.apply(ctx,arguments)};       // every orange dot the page really draws
  const t0=fpTrace;fpTrace=function(a,b,c,d){W.calls++;return t0(a,b,c,d)};
  tutorial=false;notes.length=0;
  setInterval(()=>{const r=sim.r,D=sim.D;D.lastInput=r.time;D.active=Math.max(D.active,99);if(noteUp&&!tipEl.hidden)noteAck();
    if(W.want>=0&&!D.forkP&&!W.cur){D.forkType=W.want;D.force='fork'}
    if(D.forkP&&!W.cur){W.cur=D.forkP;W.want=-1;D.force='';D.forkType=null}
    if(W.cur&&!D.forkP){W.forks.push({type:W.cur.fork.type,hi:W.cur.fork.hi,main:W.cur.main});W.cur=null}},8);
  const tick=()=>{const r=sim.r,N=forkPathNow,fp=sim.D.forkP;let grid=true,dots=null;
    if(N.a>0){dots=[];for(let i=0;i<fpN;i++){if(Math.abs(fpX[i]/fpS-Math.round(fpX[i]/fpS))>1e-6)grid=false;dots.push(fpX[i],fpY[i])}}
    W.fr.push({t:performance.now(),x:r.x,v:r.on?r.v:r.vx,on:r.on,fork:!!fp,xb:fp?(fp.fork.cx||fp.x0):0,a:N.a,n:N.n,known:N.known,road:N.road,why:N.why,fills:W.fills,calls:W.calls,S:fpS,grid,dots,nf:W.forks.length,land:N.land,held:touches.size});
    requestAnimationFrame(tick)};requestAnimationFrame(tick)}

(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
const file='file://'+path.join(path.dirname(path.resolve(process.argv[1])),'..','index.html');
const errs=[],fails=[],ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails.push(m)};
const open=async o=>{const p=await b.newPage(o);p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.goto(file);await p.waitForTimeout(800);await p.locator('#tip').tap().catch(()=>{});await p.waitForTimeout(300);
  await p.addScriptTag({content:[fpLcg,fpInpClear,fpTrial,fpWatch].map(String).join('\n')});return p};
const p=await open({viewport:{width:844,height:390},hasTouch:true});
const K=await p.evaluate(()=>({T:FP_T,FADE:FP_FADE,COL:FP_COL,ALPHA:FP_ALPHA,DOT:FP_DOT,GAP:FP_GAP,CAP:FP_CAP,on:forkPath}));
console.log('the line: '+K.COL+' at alpha '+K.ALPHA+', dots of radius '+K.DOT+' px every '+K.GAP+' world px, from '+K.T+' s before the branch point, fading over '+K.FADE+' s; forkPath starts '+(K.on?'on':'off'));
ok(K.on===true,'forkPath is on by default');

// ---------- 1. the page as it plays ----------
await p.evaluate(()=>{begin();fpWatch()});
const frames=()=>p.evaluate(()=>{const f=fpW.fr;fpW.fr=[];return f});
const until=async(fn,ms,arg)=>{for(let i=0;i<ms/40;i++){if(await p.evaluate(fn,arg))return true;await p.waitForTimeout(40)}return false};
const nextFork=async(type,leap)=>{await until(()=>!fpW.cur&&!sim.D.forkP,60000);await p.waitForTimeout(600);await frames();   // from open ground: ask for a fork, ride it, and a little more
  const n=await p.evaluate(([t,leap])=>{fpW.want=t;fpW.leapt=0;fpW.lifted=0;const n=fpW.forks.length;
    if(leap){const iv=setInterval(()=>{const r=sim.r,fp=sim.D.forkP;if(fpW.forks.length>n){clearInterval(iv);return}                    // a real thumb: down on the right of the glass just before the branch point, up a quarter of a second later
      if(fp&&!fpW.leapt&&r.on&&r.side>0&&(fp.fork.cx||fp.x0)-r.x<0.3*Math.max(200,r.v)){fpW.leapt=performance.now();tdown('fpj',700,200);setTimeout(()=>{tup('fpj');fpW.lifted=performance.now()},260)}},4)}
    return n},[type,!!leap]);
  const got=await until(n=>fpW.forks.length>n,60000,n);await p.waitForTimeout(700);return got};
await p.waitForTimeout(2500);
{const f=(await frames()).filter(q=>!q.fork&&q.nf===0);
  ok(f.length>=30&&f.every(q=>q.a===0&&q.n===0)&&f[f.length-1].fills===0&&f[f.length-1].calls===0,'away from any fork nothing is drawn and nothing is worked out ('+f.length+' frames, '+(f.length?f[f.length-1].fills:'?')+' orange dots, '+(f.length?f[f.length-1].calls:'?')+' traces)')}
// a fork ridden without a touch, the line on
{const got=await nextFork(2),all=await frames(),i0=all.findIndex(q=>q.fork),i1=all.length-1-all.slice().reverse().findIndex(q=>q.fork),f=all.slice(Math.max(0,i0-1)),ap=all.slice(i0,i1+1),fk=await p.evaluate(()=>fpW.forks[fpW.forks.length-1]);
  ok(got&&i0>=0,'a fork came and was ridden through ('+ap.length+' frames on the way to it'+(fk?', kind '+fk.type:'')+')');
  const shown=ap.filter(q=>q.a>0),first=shown[0],full=ap.filter(q=>q.a>=0.999);
  ok(shown.length>20&&full.length>5&&full.every(q=>q.n>0)&&all[i1].fills>all[i0].fills,'on the approach the line is drawn: '+shown.length+' frames, at full strength in '+full.length+', '+(all[i1].fills-all[i0].fills)+' fills of orange, '+Math.min(...full.map(q=>q.n))+' to '+Math.max(...full.map(q=>q.n))+' dots on screen');
  const tl=q=>(q.xb-q.x)/Math.max(200,q.v);
  ok(first&&tl(first)<=K.T+0.05,'it comes up no sooner than '+K.T+' s before the branch point: first shown with '+(first?tl(first).toFixed(2):'?')+' s to go at '+(first?Math.round(first.v):'?')+' px a second');
  {const j=ap.findIndex(q=>tl(q)<=K.T&&q.known),js=ap.findIndex(q=>q.a>0);ok(j>=0&&js>=0&&js<=j+2,'and no later than it could: shown within two frames of the fork being '+K.T+' s away (or dealt nearer than that)')}
  let up=0,dn=0;for(let i=1;i<f.length;i++){const d=f[i].a-f[i-1].a;if(d>up)up=d;if(-d>dn)dn=-d}
  ok(up<=0.05/K.FADE+1e-9&&dn<=0.05/K.FADE+1e-9&&first.a<=0.05/K.FADE+1e-9,'it fades, never pops: the most it gained in a frame is '+up.toFixed(3)+' and lost '+dn.toFixed(3)+' (limit '+(0.05/K.FADE).toFixed(3)+')');
  ok(shown.every(q=>q.grid),'every dot sits on a fixed grid in the world: x is a whole multiple of the spacing ('+[...new Set(shown.map(q=>q.S))].join(', ')+' px) in all '+shown.length+' frames');
  let cmp=0,moved=0,worst=0;for(let i=1;i<ap.length;i++){const A=ap[i-1],B=ap[i];if(!A.dots||!B.dots||A.S!==B.S||!A.known||!B.known)continue;const m=new Map();for(let j=0;j<A.dots.length;j+=2)m.set(A.dots[j],A.dots[j+1]);
    for(let j=0;j<B.dots.length;j+=2)if(m.has(B.dots[j])){cmp++;const d=Math.abs(m.get(B.dots[j])-B.dots[j+1]);if(d>worst)worst=d;if(d>0.01)moved++}}
  ok(cmp>500&&moved===0,'and none of them moves while the rider touches nothing: '+cmp+' dot-to-next-frame comparisons, '+moved+' moved (largest shift '+worst.toFixed(4)+' px)');
  const after=f.slice(f.findIndex((q,i)=>i>0&&!q.fork&&f[i-1].fork));const tOff=after.length?after[0].t:0,gone=after.find(q=>q.a===0);
  ok(gone&&gone.t-tOff<=K.FADE*1000+120&&after.filter(q=>q.t-tOff>K.FADE*1000+120).every(q=>q.a===0&&q.n===0),'once the road is chosen it fades out: gone '+(gone?Math.round(gone.t-tOff):'?')+' ms later, and stays gone');
  const last=ap.slice().reverse().find(q=>q.known);
  ok(last&&fk&&last.road===fk.main,'it foretold the road taken ('+(fk&&fk.main===fk.hi?'the upper':'the lower')+' road: road '+(last?last.road:'?')+' foretold, road '+(fk?fk.main:'?')+' taken)')}
// the same with forkPath off
{await until(()=>!fpW.cur&&!sim.D.forkP,60000);await p.waitForTimeout(600);await p.evaluate(()=>{forkPath=false});await p.waitForTimeout(100);const c0=await p.evaluate(()=>[fpW.fills,fpW.calls]);
  const got=await nextFork(0),f=await frames(),c1=await p.evaluate(()=>[fpW.fills,fpW.calls]);
  ok(got&&f.some(q=>q.fork)&&f.every(q=>q.a===0&&q.n===0&&!q.known)&&c1[0]===c0[0]&&c1[1]===c0[1],'forkPath=false: a fork is ridden through and nothing is drawn or worked out ('+f.filter(q=>q.fork).length+' frames with the fork ahead, '+(c1[0]-c0[0])+' orange dots, '+(c1[1]-c0[1])+' traces)');
  await p.evaluate(()=>{forkPath=true})}
// a leap on the approach, with real thumbs
{const got=await nextFork(2,true);
  const f=await frames(),W=await p.evaluate(()=>({j:fpW.leapt,l:fpW.lifted,fk:fpW.forks[fpW.forks.length-1]})),ho=f.filter(q=>q.fork&&W.l&&q.t>W.l+40),air=f.filter(q=>q.fork&&W.j&&q.t>W.j&&!q.on&&q.known&&q.land),kn=ho.filter(q=>q.known);
  ok(got&&W.j&&air.length>3,'a leap just before the branch point, with a real thumb: '+air.length+' frames in the air with a landing foretold');
  ok(kn.length>10&&kn.every(q=>q.road===W.fk.main),'from the thumb leaving the glass to the road being chosen, every frame foretold the road taken ('+kn.length+' frames, '+(W.fk.main===W.fk.hi?'the upper':'the lower')+' road, fork kind '+W.fk.type+')')}

// ---------- 2 and 3. hundreds of forks, hands-off from a checkpoint ----------
const out=await p.evaluate(([N,SEED0])=>{const rows=[];let k=0;
  for(let n=0;n<N;n++)for(const type of[0,1,2])for(const mode of['ground','air','near','busy']){k++;const rnd=fpLcg(k*31+7+SEED0);
    rows.push(fpTrial({seed:SEED0+n*7+type,type,mode:mode==='near'?'air':mode,near:mode==='near',course:type<2&&rnd()<0.4,pace:[1,1,1.2,1.4,1.7,2.1][(rnd()*6)|0],frac:rnd(),side:mode==='ground'&&rnd()<0.35?-1:1,heavy:rnd()<0.3,
      air:['','','heavy','float','hang','ult','spin','late'][(rnd()*8)|0],delay:0.05+rnd()*0.4,zone:rnd()<0.12,rush:rnd()<0.1,charge:rnd()<0.1?1+((rnd()*3)|0):0,lift:type===2&&rnd()<0.15}))}
  reset();return rows},[NTR,300]);
{let n=0,known=0,match=0,wrongF=0,post=0,ms=0,frames=0,maxSteps=0,pre=0,preUnk=0,postUnk=0,nl=0,nc=0,mxl=0,mxc=0,inexact=0,sure=0,gT=0,gNaive=0;const unk={},why={},by={},miss=[],T={};
  for(const q of out){if(!q.got||!q.cp)continue;n++;ms+=q.ms;frames+=q.frames;maxSteps=Math.max(maxSteps,q.maxSteps);pre+=q.pre;preUnk+=q.preUnk;postUnk+=q.unk;post+=q.post;wrongF+=q.wrong;for(const k in q.why)why[k]=(why[k]||0)+q.why[k];
    const c=q.cp,key=(c.on?'on the ground':'in the air');by[key]=by[key]||[0,0,0];by[key][0]++;if(c.on){gT++;if(q.naive===q.actual)gNaive++}
    if(!c.known){unk[c.why]=(unk[c.why]||0)+1;continue}known++;by[key][1]++;if(c.road===q.actual){match++;by[key][2]++}else miss.push(q);
    const tk='kind '+q.type+(q.o.lift?' (old lift rule)':'')+', '+(c.on?(c.side>0?'riding on top':'riding underneath'):'in the air')+' -> '+(c.road===q.hi?'upper':'lower')+' road';T[tk]=T[tk]||[0,0];T[tk][0]++;if(c.road===q.actual)T[tk][1]++;
    if(c.sure){sure++;
      if(c.land&&q.landN!=null){nl++;const d=Math.max(Math.abs(q.landX-c.lx),Math.abs(q.landY-c.ly));if(d>mxl)mxl=d;if(d>1e-6||q.landN!==c.ln)inexact++}
      if(c.cn>=0&&q.cmN!=null){nc++;const d=Math.abs(q.cmX-c.cx);if(d>mxc)mxc=d;if(d>1e-6||q.cmN!==c.cn)inexact++}}}
  console.log('forks ridden to a checkpoint and hands-off from there: '+n+' of '+out.length+' trials');
  for(const k of Object.keys(T).sort())console.log('     '+k.padEnd(58)+String(T[k][1]).padStart(4)+' of '+T[k][0]);
  const sum=re=>Object.keys(T).filter(k=>re.test(k)).reduce((a,k)=>a+T[k][0],0);
  ok(n>=out.length*0.9,'nine trials in ten or more reached their fork ('+n+' of '+out.length+')');
  ok(known>=n*0.9,'a road was foretold at the checkpoint in '+known+' of '+n+' ('+(100*known/n).toFixed(1)+'%); not told: '+(Object.keys(unk).map(k=>k+' '+unk[k]).join(', ')||'none'));
  ok(miss.length===0&&match===known,'THE ROAD FORETOLD WAS THE ROAD TAKEN in '+match+' of '+known+' ('+Object.keys(by).map(k=>k+' '+by[k][2]+' of '+by[k][1]).join(', ')+')');
  for(const q of miss.slice(0,6))console.log('     MISS '+JSON.stringify({o:q.o,cp:q.cp,actual:q.actual,hi:q.hi}));
  ok(sum(/top -> upper|underneath -> upper/)>=Math.floor(known/20)&&sum(/top -> lower|underneath -> lower/)>=Math.floor(known/20)&&sum(/air -> upper/)>=Math.floor(known/20)&&sum(/air -> lower/)>=Math.floor(known/40),'both roads were reached both ways: from the ground upper '+sum(/(top|underneath) -> upper/)+' and lower '+sum(/(top|underneath) -> lower/)+', by leaping upper '+sum(/air -> upper/)+' and lower '+sum(/air -> lower/));
  ok(wrongF===0,'in every frame from the checkpoint to the commit point the line showed the road taken: '+post+' frames with a line, '+wrongF+' on the other road');
  ok(nl>=Math.floor(known/5)&&nc>=Math.floor(known/2.5)&&inexact===0,'where it called itself sure ('+sure+' of '+known+') it was the game to the step: '+nl+' first landings out by at most '+mxl.toExponential(1)+' px, '+nc+' commit points by at most '+mxc.toExponential(1)+' px, '+inexact+' not exact');
  console.log('     frames on the approach, thumbs busy: '+pre+', not told in '+preUnk+' ('+(100*preUnk/Math.max(1,pre)).toFixed(1)+'%); hands-off: '+(post+postUnk)+', not told in '+postUnk+' ('+(100*postUnk/Math.max(1,post+postUnk)).toFixed(1)+'%); why: '+(Object.keys(why).map(k=>k+' '+why[k]).join(', ')||'-'));
  console.log('     riders on the ground at the checkpoint: '+gT+'; a rule that only followed the road underfoot would have been right for '+gNaive);
  const us=1000*ms/Math.max(1,frames);ok(us<1000,'cost of working the line out: '+us.toFixed(0)+' millionths of a second a frame here, on the approach only; the longest trace took '+maxSteps+' steps of the '+K.CAP+' allowed')}

// ---------- 4. change the fall and the arc follows ----------
{const q=await p.evaluate(()=>{const rows=[];
  for(const seed of[11,23,37,51,64,78,85,92,104,117,131,146]){const base={seed,type:2,mode:'air',near:true,frac:0.9,delay:0.12,pace:1.2,air:'',stop:true};
    const one=set=>{const s=fpTrial(base);if(!s.cp||sim.r.on)return null;fpInpClear();set();fpThink(0,Infinity,24);const N=forkPathNow,want={known:N.known,ln:N.ln,lx:N.lx,sure:N.sure,land:N.land};
      let k=0;while(!sim.r.on&&k<2000){sim.step(inp,1/120);k++}return{want,k,x:sim.r.x}};
    const plain=one(()=>{}),heavy=one(()=>{inp.heavy=true;inp.holdMs=300}),flo=one(()=>{inp.flat=true;inp.hang=true;inp.rheld=true});if(plain&&heavy&&flo&&[plain,heavy,flo].every(s=>s.want.known&&s.want.land))rows.push({seed,plain,heavy,flo})}
  fpInpClear();reset();return rows});
  const exact=q.filter(r=>[r.plain,r.heavy,r.flo].every(s=>s.want.land&&s.k===s.want.ln&&Math.abs(s.x-s.want.lx)<1e-6)).length,order=q.filter(r=>r.heavy.want.ln<r.plain.want.ln&&r.plain.want.ln<r.flo.want.ln).length;
  ok(q.length>=4&&order===q.length&&exact===q.length,'from one moment in the air, heavy is foretold down sooner and float later than letting be, and each comes true to the step ('+q.length+' flights: '+q.map(r=>r.heavy.want.ln+' < '+r.plain.want.ln+' < '+r.flo.want.ln).join(', ')+' steps)')}

// ---------- pictures, on request ----------
if(PICS){const g=await open({viewport:{width:712,height:375},deviceScaleFactor:2,hasTouch:true});
  await g.evaluate(()=>{begin();tutorial=false;notes.length=0;setInterval(()=>{if(noteUp&&!tipEl.hidden)noteAck()},50)});
  // a scene: the game is ridden to a moment and stopped there; the page goes on drawing it
  const scene=async(want,tag,note)=>{const o=await g.evaluate(want=>{
      for(let seed=1;seed<400;seed++){const o={seed,type:2,mode:want.air?'air':'ground',near:!!want.air,frac:want.frac,delay:want.delay,pace:1,air:'',stop:true};reset();const s=fpTrial(o);
        if(!s.cp||!s.cp.known||!s.cp.sure||sim.r.on===!!want.air||(s.cp.road===s.hi)!==want.high||sim.zones.length||sim.ents.some(e=>Math.abs(e.x-sim.r.x)<2500))continue;
        const r=sim.r,fp=sim.D.forkP,tl=(fp.fork.cx-r.x)/Math.max(200,r.on?r.v:r.vx);if(tl<want.t0||tl>want.t1)continue;
        if(want.air&&!(forkPathNow.land&&forkPathNow.lx>r.x+160&&(forkPathNow.lx>fp.fork.cx)===want.high))continue;
        sim.step=function(){};fpInpClear();return{seed,tl,road:s.cp.road,hi:s.hi,v:Math.round(r.on?r.v:r.vx)}}
      return null},want);
    if(!o){ok(false,'picture '+tag+': no such moment found');return}
    await g.waitForTimeout(3500);await g.screenshot({path:'path_'+tag+'.png'});const N=await g.evaluate(()=>({a:forkPathNow.a,n:forkPathNow.n,road:forkPathNow.road,known:forkPathNow.known}));
    console.log('     path_'+tag+'.png  '+note+' (seed '+o.seed+', '+o.tl.toFixed(2)+' s before the crossing at '+o.v+' px a second, '+N.n+' dots)');
    ok(N.a>=0.999&&N.n>0&&N.known&&(N.road===o.hi)===want.high,'picture '+tag+': the line is up and points at the '+(want.high?'upper':'lower')+' road')};
  await scene({air:false,high:false,frac:0.45,t0:0.9,t1:1.6},'a_ground','on the ground, a road coming up from below: the line stays on the rider\'s own road, which is the lower one after the crossing');
  await g.evaluate(()=>{forkPath=false});await g.waitForTimeout(400);await g.screenshot({path:'path_d_off.png'});
  {const N=await g.evaluate(()=>({a:forkPathNow.a,n:forkPathNow.n}));ok(N.a===0&&N.n===0,'picture d: the same moment as a, forkPath=false, nothing drawn');console.log('     path_d_off.png   the same moment with forkPath=false')}
  await g.evaluate(()=>{forkPath=true});await g.waitForTimeout(600);
  // the same moment on every ground there is, and beside a hazard: is the orange apart from red, gold and each Line?
  for(const L of await g.evaluate(()=>Object.keys(sim.locales))){await g.evaluate(L=>{for(const q of sim.pieces)q.loc=L;bgRGB=null;if(!window.fpSpike){window.fpSpike=1;const fp=sim.D.forkP,t=fp.tracks[0],x=Math.round((sim.r.x+420)/24)*24+12;t.obs.push({x,side:1,h:34,d:0.3,hit:false,done:false})}},L);
    await g.waitForTimeout(1800);await g.screenshot({path:'path_ground_'+L+'.png'});console.log('     path_ground_'+L+'.png')}
  await scene({air:true,high:true,frac:0.5,delay:0.16,t0:-0.4,t1:0.6},'b_air_upper','in the air over the crossing, coming down on the upper road');
  await scene({air:true,high:false,frac:0.95,delay:0.16,t0:0.2,t1:0.9},'c_air_lower','in the air, coming down short of the crossing on the rider\'s own road, the lower one');
  await g.close()}
console.log(fails.length?'FAILED: '+fails.length:'all passed','| errors',JSON.stringify(errs));await b.close();process.exit(fails.length||errs.length?1:0)})();
