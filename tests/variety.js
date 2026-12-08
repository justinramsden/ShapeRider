// How much does the ground repeat? Rides five seeds with a bot and fingerprints every stretch of ordinary ground by its shape: the slope
// at 24 points along it, with the stretch's own mean slope taken out, so only the up-and-down outline is left. For each stretch it finds
// the closest match among the ten stretches before it. Higher "freshness" = less like what you just rode. A "near-copy" is a stretch
// closer than 0.02 to one of those ten. Curved track (loops, drops) is left out.
// node tests/variety.js [file] [bot] [secs]
const fs=require('fs'),path=require('path');
const file=process.argv[2]||path.join(__dirname,'..','index.html'),botName=process.argv[3]||'skilled',secs=+process.argv[4]||300;
const t5=fs.readFileSync(__dirname+'/test5.js','utf8').split('function run(')[0].replace("require('path').join(require('path').dirname(require('path').resolve(process.argv[1])),'..','index.html')",JSON.stringify(file));
const {createSim,DEF,lcg,bots}=new Function('require','process',t5+';return{createSim,DEF,lcg,bots}')(require,process);
const K=24,WIN=10,NEAR=0.02;
function print(sim,p){const t=p.tracks[p.main||0],L=t.x1-t.x0,v=[];for(let i=0;i<K;i++)v.push(sim.tS(t,t.x0+(i+0.5)*L/K));
  const m=v.reduce((a,b)=>a+b,0)/K;return{v:v.map(s=>s-m),L,feat:p.feat}}
function dist(a,b){let s=0;for(let i=0;i<K;i++)s+=(a.v[i]-b.v[i])**2;return Math.sqrt(s/K)+0.05*Math.abs(Math.log(a.L/b.L))}
const all=[],flow=[],shapes={};let near=0,nearF=0,n=0,nF=0;
for(const seed of[7,42,1234,99,5]){
  const sim=createSim(seed,Object.assign({},DEF)),r=sim.r,st={rnd:lcg(seed*977+botName.length),hold:0,useL1:seed%2===0};
  for(let i=0;i<120*secs;i++){const inp={heavy:false,holdMs:0,flat:false,hang:false,emits:[],jump:false,drag:0,ult:0};bots[botName](sim,st,inp);sim.step(inp,1/120)}
  const fp=[];for(const p of sim.pieces){if(p.x0>r.x)break;if(p.curve||!p.tracks||p.feat==='idle')continue;fp.push(print(sim,p));if(p.shape)shapes[p.shape]=(shapes[p.shape]||0)+1}
  for(let i=WIN;i<fp.length;i++){let b=1e9;for(let j=i-WIN;j<i;j++)b=Math.min(b,dist(fp[i],fp[j]));all.push(b);n++;if(b<NEAR)near++;
    if(fp[i].feat==='flow'){flow.push(b);nF++;if(b<NEAR)nearF++}}
}
const med=a=>{const s=a.slice().sort((x,y)=>x-y);return s[s.length>>1]||0};
console.log(path.basename(file),botName,secs*5+'s');
console.log('  all ground   freshness (median) '+med(all).toFixed(4)+'   near-copies '+(100*near/n).toFixed(1)+'%   stretches '+n);
console.log('  flow ground  freshness (median) '+med(flow).toFixed(4)+'   near-copies '+(100*nearF/nF).toFixed(1)+'%   stretches '+nF);
if(Object.keys(shapes).length)console.log('  flow shapes  '+Object.keys(shapes).sort((a,b)=>shapes[b]-shapes[a]).map(k=>k+' '+shapes[k]).join(', '));
