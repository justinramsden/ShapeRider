// Build 75: levels of FLOW, MEGA and RUSH wear out with riding time; a stall or an idle game stops the clock (since build 93 a course no longer ignores the levels; since build 94 it wears them too).
const fs=require('fs'),path=require('path');const h=fs.readFileSync(path.join(path.dirname(path.resolve(process.argv[1])),'..','index.html'),'utf8');
const src=h.split('//SIM-START')[1].split('//SIM-END')[0];const createSim=new Function(src+';return createSim')();
const DEF={g:1400,heavy:1.9,float:0.45,pop:620,spin:7,rail:1,challenge:1,vmin:50,look:1700};
let bad=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)bad++};
function ride(sim,secs,active){if(!sim.D.course)sim.D.courseT=1e9;const N=120*secs;   // no course is offered in these runs: a course stops the clock, which test 6 covers
  for(let i=0;i<N;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};
  if(active){inp.heavy=(i%240)<90;inp.holdMs=inp.heavy?200:0;if(i%150===0)inp.jump=true}sim.step(inp,1/120)}}
// 1. the clock: 6 minutes a level by default (build 110: on the seconds of build 109 here, 'Weight clock' off; test 7 is the weight clock)
// Build 112: a chest can hand the rider a level (true chance), which once made this check fail for a reason that is not wear. A ride in
// which a chest gave one is thrown away and ridden again.
for(let go=0;go<8;go++){const sim=createSim(11+go,Object.assign({},DEF,{clockReal:true})),r=sim.r,out=[];r.lv=[0,3,2,1];r.life=[0,1,1,1];
  ride(sim,5.8*60,true);out.push([r.lv[1]===3&&r.lv[2]===2&&r.lv[3]===1,'nothing has worn at 5.8 minutes ('+r.lv.slice(1)+', life '+r.life[1].toFixed(2)+')']);
  ride(sim,0.4*60,true);out.push([r.lv[1]===2&&r.lv[2]===1&&r.lv[3]===1,'FLOW 3>2 and MEGA 2>1 just after 6 minutes ('+r.lv.slice(1)+')']);
  out.push([r.life[1]>0.9,'the level below starts with a full clock ('+r.life[1].toFixed(2)+')']);
  ride(sim,6.1*60,true);out.push([r.lv[1]===1&&r.lv[2]===1,'FLOW is back to level 1 after 12 minutes, and level 1 never wears ('+r.lv.slice(1)+')']);out.push([r.wears===3,'three levels worn in all ('+r.wears+')']);
  if(r.ups>0&&go<7)continue;for(const[c,m]of out)ok(c,m);break}
// 2. the Tune setting changes the pace
{const sim=createSim(12,Object.assign({},DEF,{wear:2,clockReal:true})),r=sim.r;r.lv=[0,1,1,4];ride(sim,2.1*60,true);ok(r.lv[3]===3,'at 2 minutes a level, RUSH 4>3 after 2.1 minutes ('+r.lv[3]+')')}
// 3. buying a level starts its clock full
{const sim=createSim(13,Object.assign({},DEF)),r=sim.r;r.lv=[0,2,1,1];ride(sim,180,true);const was=r.life[1];r.coins=9999;const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0,up:1};sim.step(inp,1/120);
  ok(was<0.6&&r.lv[1]===3&&r.life[1]>0.99,'bought at half life ('+was.toFixed(2)+'): level 3 with a full clock ('+r.life[1].toFixed(2)+')')}
// 4. a game left alone does not wear
{const sim=createSim(14,Object.assign({},DEF)),r=sim.r;r.lv=[0,2,2,2];ride(sim,10,true);ride(sim,6,false);const a=r.life[1];ride(sim,120,false);ok(r.life[1]===a,'no wear while nobody is playing ('+a.toFixed(3)+' = '+r.life[1].toFixed(3)+')')}
// 5. a stall stops the clock
{const sim=createSim(15,Object.assign({},DEF)),r=sim.r;r.lv=[0,2,2,2];ride(sim,10,true);sim.hold(true);const a=r.life[2];ride(sim,60,true);ok(r.life[2]===a,'no wear while a stall or a speaker holds the game');sim.hold(false)}
// 6. since build 93 bought levels count inside a course, and since build 94 they wear there like anywhere
{const sim=createSim(16,Object.assign({},DEF)),r=sim.r;r.lv=[0,4,4,4];ride(sim,10,true);ok(sim.lvNow(1)===4&&sim.lvNow(3)===4,'outside a course the bought level counts');
  sim.D.course={state:'out',x0:null,xEnd:null,t0:0,s0:0,score:0,n:0};const a=r.life[3];ride(sim,30,true);
  ok(sim.lvNow(1)===4&&sim.lvNow(2)===4&&sim.lvNow(3)===4,'inside a course the bought level counts (build 93)');ok(r.life[3]<a-0.05&&r.lv[3]===4,'and the clock runs: 30 seconds in a course wore the top level ('+a.toFixed(2)+' to '+r.life[3].toFixed(2)+')');
  r.rush=0;r.rushCd=0;const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0,rush:true};sim.step(inp,1/120);ok(Math.abs(r.rushT-7)<1e-9,'RUSH inside a course lasts the level 4 time ('+r.rushT+' s)');
  sim.D.course=null;ok(sim.lvNow(3)===4,'level 4 still counts once out')}
// 7. build 110: by default the 6 minutes are counted on the weight clock (stopped in the air, quicker while heavy)
{const sim=createSim(17,Object.assign({},DEF)),r=sim.r;r.lv=[0,3,1,1];sim.D.courseT=1e9;const go=w=>{let i=0;while(r.wt<w&&i<120*3600){const inp={heavy:(i%240)<90,holdMs:(i%240)<90?200:0,flat:false,hang:false,emits:[],jump:i%150===0,drag:0,ult:0};sim.step(inp,1/120);i++}};
  go(5.9*60);ok(r.lv[1]===3,'weight clock: nothing has worn at 5.9 minutes of the clock ('+(r.time/60).toFixed(1)+' real minutes)');go(6.1*60);ok(r.lv[1]===2,'weight clock: FLOW 3>2 just after 6 minutes of the clock ('+(r.time/60).toFixed(1)+' real minutes)')}
console.log(bad?bad+' FAILED':'all passed');process.exit(bad?1:0);
