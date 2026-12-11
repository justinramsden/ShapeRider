// COIN INCOME (build 93). How many coins a scripted rider earns per minute of play, and where: on the open Line, inside towns, inside
// courses. Towns are called as the page calls them (100 seconds after the last one closed, from a calm stretch) and each is stayed in
// for 15 seconds; nothing is ever bought, so 'held after 10 minutes' is what a rider who never spends would be carrying. The scripted
// riders do not aim for coins, so a player who does will earn more. Also prints what the shop charges. node tests/coins1.js
const fs=require('fs');const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0];
const {createSim,DEF,lcg,bots}=new Function('require','process',t5+';return{createSim,DEF,lcg,bots}')(require,process);
const MIN=10;
for(const botName of['skilled','random','clumsy']){const tot=[],open=[],town=[],course=[],at=[[],[],[],[]];let towns=0,courses=0;
  for(const seed of[7,42,1234,99,2024]){const sim=createSim(seed,Object.assign({},DEF)),r=sim.r,D=sim.D,st={rnd:lcg(seed*977+botName.length),hold:0,useL1:seed%2===0};
    D.courseNone=true;                                                              // build 104: as on the page since build 94, a course comes only through its town
    let stop=null,last=0,c0=r.coins,prev=r.coins,o=0,tw=0,cs=0,wasC=false;
    for(let i=0;i<120*60*MIN;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};bots[botName](sim,st,inp);if(botName!=='random')bots.lowRoad(sim,inp);inp.up=0;sim.step(inp,1/120);
      const pa=sim.pace(),pc=sim.pieces[r.pi],d=r.coins-prev;prev=r.coins;if(d>0){if(D.course)cs+=d;else if(pc.townK)tw+=d;else o+=d}
      if(D.course&&!wasC)courses++;wasC=!!D.course;
      if(!stop&&!D.course&&!D.courseAhead&&!(D.forkP&&D.forkP.fork.course)&&r.time>25&&r.time-last>100&&(pa.phase==='relax'||pa.phase==='fade')&&r.on&&!pa.take&&!r.ult){stop={t0:r.time,in:0};sim.hold(true,'guard')}
      if(stop){if(pc.townK&&pc.feat==='idle'&&!stop.in){stop.in=r.time;towns++}if((stop.in&&r.time-stop.in>15)||r.time-stop.t0>50){sim.hold(false);last=r.time;stop=null}}
      for(const[j,m]of[[0,2],[1,4],[2,6],[3,10]])if(i===120*60*m-1)at[j].push(r.coins-c0)}
    tot.push((r.coins-c0)/MIN);open.push(o/MIN);town.push(tw/MIN);course.push(cs/MIN)}
  const a=v=>Math.round(v.reduce((x,y)=>x+y,0)/v.length),rg=v=>Math.round(Math.min(...v))+' to '+Math.round(Math.max(...v));
  console.log(botName.padEnd(8),'coins a minute',a(tot),'('+rg(tot)+') | of which open Line',a(open),'towns',a(town),'courses',a(course),'| held after 2, 4, 6, 10 minutes with nothing bought:',at.map(a).join(', '),'| towns a game',(towns/5).toFixed(1),'courses a game',(courses/5).toFixed(1))}
const sim=createSim(1,DEF);console.log('shop:',sim.catalogue().map(x=>x.name+' '+x.price).join(', '),'| upgrades, level 2 / 3 / 4:',[1,2,3].map(i=>{const out=[];for(let l=1;l<sim.MAXLV;l++){sim.r.lv[i]=l;out.push(sim.upCost(i))}return sim.PNAME[i]+' '+out.join('/')}).join(', '))
