// Runs many sittings, two at a time (other jobs share this machine). node batch.js <minutes> <seeds, e.g. 1-12> <rider,rider,...> [outdir=out]
'use strict';
const {spawn}=require('child_process'),fs=require('fs'),path=require('path');
const [mins,seedSpec,riderSpec,outArg]=process.argv.slice(2);
const out=path.join(process.cwd(),outArg||'out');fs.mkdirSync(out,{recursive:true});   // results go to the folder this is run from: run it from a scratch folder, not the repository
const seeds=[];for(const part of seedSpec.split(',')){const m=/^(\d+)-(\d+)$/.exec(part);if(m)for(let s=+m[1];s<=+m[2];s++)seeds.push(s);else seeds.push(+part)}
const jobs=[];for(const rider of riderSpec.split(','))for(const seed of seeds)jobs.push({rider,seed});
const MAX=2;let running=0,done=0;const t0=Date.now();
function next(){while(running<MAX&&jobs.length){const j=jobs.shift();running++;
  const f=path.join(out,j.rider+'_'+j.seed+'.json'),c=spawn(process.execPath,[path.join(__dirname,'sitting.js'),j.rider,String(j.seed),String(mins),f],{stdio:['ignore','pipe','inherit']});
  let buf='';c.stdout.on('data',d=>buf+=d);c.on('exit',code=>{running--;done++;console.log((code?'FAILED '+code+' ':'')+buf.trim());next();if(!running&&!jobs.length)console.log('all done: '+done+' sittings in '+((Date.now()-t0)/1000).toFixed(0)+' s of wall time, two at a time')})}}
next();
