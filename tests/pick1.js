// WHICH TOWN COMES (build 94), AND WHICH COURSE IS OWED (build 104). Calls the sim's own townPick with set amounts of coins held, set
// courses beaten and set courses ridden, and prints the run of towns it gives ('-' is a plain shop).
// Build 104, new towns first: while an open town's course has never been ridden, the next stop is such a town: the one passed least
// often this game, then the cheapest, then the first in the list. So with nothing ridden the first three stops are First Bead, The
// Decree and Long Bowl whatever is held, then Stair once 300 is held.
// With no new town to give (here: every course ridden), the build 94 rule: only towns you can afford and have not beaten; the dearest
// of them (the Top) in the rhythm Top, 1 other, Top, 2 others, Top, 3 others, then Top and 3 others; never the same town twice
// running; an 'other' is never one of the last two stops; a new Top comes at once. Tune 'Towns in price order' off gives that alone.
// Then the line of owed courses: two towns passed before a fork leaves both courses owed, oldest first; the low road takes the front
// one out, the high road leaves it; a course won at gold leaves the line. And the Herald's rumour.
// Build 106: what opens a town is no longer coins but the best rate (trick points a minute) held since the last stop. The runs above
// are the coin rules (Tune 'Towns open by score' off); the score runs at the end set that rate before each stop, and check the gates
// (Stair 1,000, Metronome 2,000, The Remembering 3,000, Hush 4,500, Thin Place 6,000, Lull 8,000), that a stop uses the rate up, the
// banner when a town opens, and the rumour. node tests/pick1.js
const fs=require('fs');const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF,lcg,bots}=new Function('require','process',t5+';return{createSim,DEF,lcg,bots}')(require,process);
let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('   FAILED:',m)}};
// ridden: 'all' (default), a list of towns whose course has been ridden, or 'each' (every course is ridden as its town is passed)
function run(name,coins,gold,n,after,ridden,P){const byScore=!!(P&&P.score),sim=createSim(5,Object.assign({},DEF,byScore?{}:{townCoins:1},P||{})),T=sim.towns,seq=[];sim.D.courseGold={};for(const k of gold)sim.D.courseGold[T[k].course]=1;
  ridden=ridden||'all';for(const k of ridden==='all'?Object.keys(T):ridden==='each'?[]:ridden)sim.D.courseRidden[T[k].course]=1;
  for(let i=0;i<n;i++){const have=typeof coins==='function'?coins(i):coins;if(byScore){sim.r.coins=0;sim.D.legRate=have}else sim.r.coins=have;const open=sim.townOpen(),k=sim.townPick();seq.push(k);if(k&&ridden==='each')sim.D.courseRidden[T[k].course]=1;
    ok(!k||open.includes(k),name+': '+k+' was not open');ok(!k||k!==seq[i-1],name+': '+k+' twice running at stop '+i)}
  console.log(name.padEnd(44),seq.map(k=>k||'-').join(' '));if(after)after(seq,sim);return seq}
const idx=(seq,k)=>seq.map((x,i)=>x===k?i:-1).filter(i=>i>=0);
console.log('-- with no new town to give: the build 94 rhythm (every course ridden)');
run('new rider, 50 coins (three free towns)',50,[],12,q=>{ok(q[0]==='firstbead','starts at First Bead');ok(!q.some(k=>['stair','metronome','hush','lull'].includes(k)),'no priced town')});
run('holding 700 (six towns open)',700,[],14,q=>{ok(q[0]==='remembering','the Top is The Remembering');ok(''+idx(q,'remembering').slice(0,4)==='0,2,5,9','Top at stops 0, 2, 5, 9 ('+idx(q,'remembering')+')');ok(!q.includes(''),'no plain shop needed')});
run('holding 2000 (all nine open)',2000,[],14,q=>{ok(q[0]==='lull','the Top is Lull');ok(new Set(q).size>=8,'the others go round widely ('+new Set(q).size+' towns in 14 stops)')});
run('two open (free towns, two of them beaten)',50,['decree'],10,q=>ok(q.join()==='firstbead,longbowl,firstbead,,longbowl,firstbead,,longbowl,,firstbead','Top, A, Top, shop, A, Top, shop, A, shop, Top'));
run('one open',50,['decree','longbowl'],8,q=>ok(q.join()==='firstbead,,firstbead,,,firstbead,,','alone, the Top takes turns with plain shops'));
run('none open (all free towns beaten)',50,['firstbead','decree','longbowl'],4,q=>ok(q.every(k=>!k),'plain shops only'));
run('saving up: 100, then 320 from the fourth stop',i=>i<3?100:320,[],8,q=>{ok(q[3]==='stair','Stair comes the moment it is affordable ('+q[3]+')');ok(q[5]==='stair','and is the Top from then on')});
run('spending: 700, then 100 from the fourth stop',i=>i<3?700:100,[],8,q=>ok(!q.slice(3).some(k=>['stair','metronome','remembering'].includes(k)),'priced towns stop coming once the coins are spent'));
// build 104: new towns first
console.log('-- new towns first (build 104)');
const F3='firstbead,decree,longbowl',ORDER='firstbead,decree,longbowl,stair,metronome,remembering,hush,thinplace,lull';
for(const c of[0,50,299,700,2000])run('nothing ridden, holding '+c,c,[],6,q=>ok(q.slice(0,3).join()===F3,'holding '+c+': First Bead, The Decree, Long Bowl first ('+q.slice(0,3)+')'),[]);
run('nothing ridden, holding 2000: all nine',2000,[],11,q=>{ok(q.slice(0,9).join()===ORDER,'all nine in price order');ok(q[9]==='firstbead'&&q[10]==='decree','then round again')},[]);
run('nothing ridden, 100 then 320 from stop 4',i=>i<3?100:320,[],5,q=>ok(q.join()===F3+',stair,firstbead','Stair fourth, once 300 is held ('+q+')'),[]);
run('nothing ridden, 100 throughout',100,[],6,q=>ok(q.join()===F3+','+F3,'never riding a course: the three free towns in turn'),[]);
run('riding each course, holding 50',50,[],9,q=>{ok(q.slice(0,3).join()===F3,'the three free towns first');const old=run('  the same stops, every course ridden before',50,[],6);ok(q.slice(3).join()===old.join(),'then the build 94 rhythm, as if nothing were new ('+q.slice(3)+')')},'each');
run('riding each course, 100 then 320 from stop 4',i=>i<3?100:320,[],8,q=>{ok(q.slice(0,4).join()===F3+',stair','Stair comes fourth');ok(''+idx(q,'stair')==='3,5,7','and is the Top after that ('+idx(q,'stair')+')')},'each');
run('First Bead ridden only, holding 50',50,[],5,q=>ok(q.join()==='decree,longbowl,decree,longbowl,decree','the two new towns take turns'),['firstbead']);
run('only Long Bowl unridden, holding 50',50,[],6,q=>{ok(q[0]==='longbowl','the new town first');ok(''+idx(q,'longbowl')==='0,2,4','then every other stop, never twice running ('+q+')')},['firstbead','decree','stair','metronome','remembering','hush','thinplace','lull']);
run('Long Bowl unridden but beaten towns gone',50,['longbowl'],4,q=>ok(!q.includes('longbowl'),'a beaten town is gone, ridden or not'),['firstbead','decree']);
run('switch off: nothing ridden, holding 700',700,[],6,q=>ok(q[0]==='remembering'&&''+idx(q,'remembering')==='0,2,5','the dearest first, as before build 104 ('+q+')'),[],{townDear:1});
// build 104: owed courses wait in line
console.log('-- owed courses wait in line (build 104)');
{const mk=P=>{const sim=createSim(5,Object.assign({},DEF,P||{}));sim.D.courseNone=true;return sim},step=(sim,n,low,until)=>{const st={rnd:lcg(11),hold:0};for(let i=0;i<n;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};bots.skilled(sim,st,inp);if(low)bots.lowRoad(sim,inp);inp.up=0;sim.step(inp,1/120);if(until&&until())return true}return false};
  const leave=(sim,tk)=>{sim.D.townSeen[tk]=1;sim.D.townK=tk;sim.hold(false)},ids=sim=>sim.D.courseQ.map(k=>sim.courses[k].id).join(),cid=(sim,tk)=>sim.towns[tk].course;
  let sim=mk();leave(sim,'firstbead');leave(sim,'decree');const A=cid(sim,'firstbead'),B=cid(sim,'decree');
  ok(ids(sim)===A+','+B,'two towns passed before a fork: both courses owed, oldest first ('+ids(sim)+')');
  leave(sim,'firstbead');ok(ids(sim)===A+','+B,'passing a town again adds nothing, and keeps its place');
  console.log('two towns passed, no fork yet:'.padEnd(44),ids(sim));
  // the low road: the front course is ridden and leaves the line; the next fork leads to the second
  const seen=[];let fk=null;const watch=()=>{const f=sim.D.forkP;if(f&&f!==fk&&f.fork.course){fk=f;seen.push(sim.courses[f.fork.ck].id)}return false};
  ok(step(sim,120*200,true,()=>{watch();return!!sim.D.course}),'a course fork came, and the low road began a course');
  ok(sim.D.course&&sim.D.course.id===A,'it is the oldest owed course ('+(sim.D.course&&sim.D.course.id)+')');ok(ids(sim)===B,'which has left the line; the other waits ('+ids(sim)+')');
  step(sim,120*120,true,()=>{watch();return!sim.D.course});const t1=sim.r.time;
  ok(step(sim,120*200,true,()=>{watch();return!!sim.D.course})&&sim.D.course.id===B,'the next course fork leads to the second owed course');ok(ids(sim)==='','and the line is empty');
  console.log('low road, forks led to:'.padEnd(44),seen.join(' '),' (the second, '+(sim.r.time-t1).toFixed(0)+' s after the first ended)');
  step(sim,120*120,true,()=>!sim.D.course);ok(sim.D.courseRidden[A]&&sim.D.courseRidden[B],'both courses are marked ridden');ok(!sim.r.falls,'no falls');
  // the high road: the course stays at the front, and is offered again
  sim=mk();leave(sim,'firstbead');leave(sim,'decree');const at=[];fk=null;
  step(sim,120*200,false,()=>{const f=sim.D.forkP;if(f&&f!==fk&&f.fork.course){fk=f;at.push([sim.courses[f.fork.ck].id,sim.r.time])}return at.length>=3});
  ok(at.length>=3&&at.every(q=>q[0]===A),'staying on top, the same course is offered again and again ('+at.map(q=>q[0])+')');ok(ids(sim)===A+','+B,'and the line is unchanged ('+ids(sim)+')');
  console.log('high road, the fork again after:'.padEnd(44),at.slice(1).map((q,i)=>(q[1]-at[i][1]).toFixed(0)+' s').join(', '));
  // gold
  sim.D.courseGold[A]=1;step(sim,120*40,false,()=>sim.D.courseQ.length<2);ok(ids(sim)===B,'a course won at gold leaves the line ('+ids(sim)+')');
  // switch off: only the latest town's course is owed
  sim=mk({courseOne:1});leave(sim,'firstbead');leave(sim,'decree');ok(ids(sim)===B,'switch off: only the latest town\'s course is owed, as before build 104 ('+ids(sim)+')')}
// the Herald's rumour
{const sim=createSim(9,Object.assign({},DEF,{townCoins:1})),r=sim.r;const step=n=>{for(let i=0;i<n;i++)sim.step({heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0},1/120)};
  r.coins=100;step(600);ok(!sim.told.some(t=>t.key==='rumour_stair'),'no rumour of Stair at 100 coins');r.coins=160;step(600);const t=sim.told.find(t=>t.key==='rumour_stair');ok(t&&/300/.test(t.text),'a rumour of Stair, naming 300, at 160 coins');
  console.log('rumour:'.padEnd(44),t?t.text:'(none)');step(1200);ok(sim.told.filter(t=>t.key==='rumour_stair').length===1,'told once')}
// build 106: towns open by score
console.log('-- towns open by how you ride (build 106)');
{const S={score:1},ALL=['firstbead','decree','longbowl','stair','metronome','remembering','hush','thinplace','lull'];
  run('rate 0 (three free towns)',0,[],8,q=>ok(q.every(k=>ALL.slice(0,3).includes(k)),'only the free towns'),'all',S);
  run('rate 999',999,[],8,q=>ok(!q.includes('stair'),'Stair is shut at 999'),'all',S);
  run('rate 1000',1000,[],8,q=>ok(q[0]==='stair','Stair opens at 1,000 and is the Top'),'all',S);
  run('rate 3200 (six towns open)',3200,[],14,q=>{ok(q[0]==='remembering','the Top is The Remembering');ok(''+idx(q,'remembering').slice(0,4)==='0,2,5,9','in the build 94 rhythm ('+idx(q,'remembering')+')');ok(!q.some(k=>['hush','thinplace','lull'].includes(k)),'nothing dearer')},'all',S);
  run('rate 9000 (all nine open)',9000,[],14,q=>{ok(q[0]==='lull','the Top is Lull');ok(new Set(q).size>=8,'the others go round widely')},'all',S);
  for(const c of[0,1200,9000])run('nothing ridden, rate '+c,c,[],6,q=>ok(q.slice(0,3).join()===F3,'rate '+c+': First Bead, The Decree, Long Bowl first ('+q.slice(0,3)+')'),[],S);
  run('nothing ridden, rate 9000: all nine',9000,[],9,q=>ok(q.join()===ORDER,'all nine, the lowest gate first'),[],S);
  run('a hard leg, then gentle ones',i=>i===0?5000:300,[],6,q=>{ok(q[0]==='hush','the hard leg meets Hush');ok(q.slice(1).every(k=>ALL.slice(0,3).includes(k)),'the gentle legs meet only the free towns ('+q.slice(1)+')')},'all',S);
  run('coins do not open towns',0,[],6,(q,sim)=>{sim.r.coins=5000;ok(sim.townOpen().length===3,'5,000 coins and no rate: three towns open')},'all',S);
  // the real thing: points scored on the Line raise the rate, a banner says a town has opened, and a stop uses the rate up
  const sim=createSim(9,Object.assign({},DEF)),r=sim.r,D=sim.D;const step=s=>{for(let i=0;i<s*120;i++){D.lastInput=r.time;sim.step({heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0},1/120)}};
  step(2);ok(D.legRate<200,'an idle rider holds almost no rate ('+D.legRate+')');r.score+=300;step(3);
  ok(!sim.told.some(t=>t.key==='rumour_stair'),'no rumour of Stair below half its gate');r.score+=300;step(3);const t=sim.told.find(t=>t.key==='rumour_stair');ok(t&&/Now of 1,000/.test(t.text),'a rumour of Stair, naming a Now of 1,000 (build 107), at half its gate');console.log('rumour:'.padEnd(44),t?t.text:'(none)');
  r.score+=500;step(0.1);ok(D.legRate>=1100&&D.legRate<1300,'1,100 points in a few seconds is a rate of 1,100 ('+D.legRate+')');ok(r.msg==='STAIR OPENS','the banner: '+r.msg);ok(sim.townOpen().includes('stair'),'Stair is open');
  ok(sim.townNext().k==='metronome'&&sim.townNext().need===2000,'the next gate is Metronome, 2,000');
  step(70);ok(r.rate<500,'a minute on, the rate itself has fallen away to what rolling alone scores (build 107: a rider rolling with a thumb down is offered kickers, so this is no longer under 200) ('+Math.round(r.rate)+')');ok(D.legRate>=1100,'but the best held since the last stop still counts ('+D.legRate+')');
  const k=sim.townPick();ok(D.legRate===0,'a stop uses the rate up');ok(!sim.townOpen().includes('stair'),'so the same burst cannot open the next stop too');
  r.msg='';r.score+=1100;step(0.1);ok(sim.townOpen().includes('stair'),'ridden hard again, Stair is open again');ok(r.msg!=='STAIR OPENS','with no second banner');
  console.log('a burst of 1,100:'.padEnd(44),'stop gave '+k+'; rate after the stop '+0+', after another burst '+D.legRate)}
console.log(bad?bad+' FAILED':'all passed');process.exit(bad?1:0)
