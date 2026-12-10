// WHICH TOWN COMES (build 94). Calls the sim's own townPick with set amounts of coins held and set courses beaten, and prints the run
// of towns it gives ('-' is a plain shop). Checks the rule: only towns you can afford and have not beaten; the dearest of them (the Top)
// in the rhythm Top, 1 other, Top, 2 others, Top, 3 others, then Top and 3 others; never the same town twice running; an 'other' is
// never one of the last two stops; a new Top comes at once. node tests/pick1.js
const fs=require('fs');const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF}=new Function('require','process',t5+';return{createSim,DEF}')(require,process);
let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('   FAILED:',m)}};
function run(name,coins,gold,n,after){const sim=createSim(5,Object.assign({},DEF)),T=sim.towns,seq=[];sim.D.courseGold={};for(const k of gold)sim.D.courseGold[T[k].course]=1;
  for(let i=0;i<n;i++){sim.r.coins=typeof coins==='function'?coins(i):coins;const open=sim.townOpen(),k=sim.townPick();seq.push(k);
    ok(!k||open.includes(k),name+': '+k+' was not open');ok(!k||k!==seq[i-1],name+': '+k+' twice running at stop '+i)}
  console.log(name.padEnd(44),seq.map(k=>k||'-').join(' '));if(after)after(seq,sim);return seq}
const idx=(seq,k)=>seq.map((x,i)=>x===k?i:-1).filter(i=>i>=0);
run('new rider, 50 coins (three free towns)',50,[],12,q=>{ok(q[0]==='firstbead','starts at First Bead');ok(!q.some(k=>['stair','metronome','hush','lull'].includes(k)),'no priced town')});
run('holding 700 (six towns open)',700,[],14,q=>{ok(q[0]==='remembering','the Top is The Remembering');ok(''+idx(q,'remembering').slice(0,4)==='0,2,5,9','Top at stops 0, 2, 5, 9 ('+idx(q,'remembering')+')');ok(!q.includes(''),'no plain shop needed')});
run('holding 2000 (all nine open)',2000,[],14,q=>{ok(q[0]==='lull','the Top is Lull');ok(new Set(q).size>=8,'the others go round widely ('+new Set(q).size+' towns in 14 stops)')});
run('two open (free towns, two of them beaten)',50,['decree'],10,q=>ok(q.join()==='firstbead,longbowl,firstbead,,longbowl,firstbead,,longbowl,,firstbead','Top, A, Top, shop, A, Top, shop, A, shop, Top'));
run('one open',50,['decree','longbowl'],8,q=>ok(q.join()==='firstbead,,firstbead,,,firstbead,,','alone, the Top takes turns with plain shops'));
run('none open (all free towns beaten)',50,['firstbead','decree','longbowl'],4,q=>ok(q.every(k=>!k),'plain shops only'));
run('saving up: 100, then 320 from the fourth stop',i=>i<3?100:320,[],8,q=>{ok(q[3]==='stair','Stair comes the moment it is affordable ('+q[3]+')');ok(q[5]==='stair','and is the Top from then on')});
run('spending: 700, then 100 from the fourth stop',i=>i<3?700:100,[],8,q=>ok(!q.slice(3).some(k=>['stair','metronome','remembering'].includes(k)),'priced towns stop coming once the coins are spent'));
// the Herald's rumour
{const sim=createSim(9,Object.assign({},DEF)),r=sim.r;const step=n=>{for(let i=0;i<n;i++)sim.step({heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0},1/120)};
  r.coins=100;step(600);ok(!sim.told.some(t=>t.key==='rumour_stair'),'no rumour of Stair at 100 coins');r.coins=160;step(600);const t=sim.told.find(t=>t.key==='rumour_stair');ok(t&&/300/.test(t.text),'a rumour of Stair, naming 300, at 160 coins');
  console.log('rumour:'.padEnd(44),t?t.text:'(none)');step(1200);ok(sim.told.filter(t=>t.key==='rumour_stair').length===1,'told once')}
console.log(bad?bad+' FAILED':'all passed');process.exit(bad?1:0)
