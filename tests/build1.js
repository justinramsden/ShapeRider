// BUILD NUMBER (build 100). The build number lives in two hand-edited places: `const BUILD` in index.html (the Tune label and bug
// reports read it, and a change clears saved sound edits so each build starts clean) and the README heading. This fails if they
// disagree, or if docs/builds has no note for this build. node tests/build1.js
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8'),readme=fs.readFileSync(path.join(root,'README.md'),'utf8');
const all=[...html.matchAll(/const BUILD=(\d+)/g)],m=readme.match(/^# .*build (\d+)/m),errs=[];
if(all.length!==1)errs.push('index.html should have exactly one "const BUILD=", found '+all.length);
const g=all.length?+all[0][1]:NaN,r=m?+m[1]:NaN;
if(!m)errs.push('no build number in the README heading');
if(g!==r)errs.push('index.html says build '+g+', README says build '+r);
if(/>build \d+</.test(html))errs.push('index.html has a typed-in "build NN" label; it should read BUILD');
const notes=fs.readdirSync(path.join(root,'docs/builds'));
if(!notes.some(f=>f==='build-'+g+'.md'||(f.match(/builds-(\d+)-to-(\d+)/)&&(([,a,b])=>g>=+a&&g<=+b)(f.match(/builds-(\d+)-to-(\d+)/)))))errs.push('no docs/builds note for build '+g);
console.log('build',g,'| README',r,'| errors',JSON.stringify(errs));if(errs.length){console.log('FAIL');process.exitCode=1}
