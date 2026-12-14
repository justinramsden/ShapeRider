// Fills table placeholders in a text from tables.md (written by analyze.js).
//   node fill.js <text file, or - for stdin> <tables.md> [output file; default: print]
// {{T key}}  the first table under the heading numbered <key> (e.g. "1a", "0b", "3")
// {{A key}}  everything under that heading, up to the next heading
const fs=require('fs');
const [src,tab,dst]=process.argv.slice(2);
if(!src||!tab){console.error('usage: node fill.js <text|-> <tables.md> [out]');process.exit(2)}
const text=fs.readFileSync(src==='-'?0:src,'utf8'),L=fs.readFileSync(tab,'utf8').split('\n');
function at(key){const i=L.findIndex(l=>/^#{2,3} /.test(l)&&l.replace(/^#+ /,'').startsWith(key+'. '));if(i<0)throw new Error('no heading numbered '+key);return i}
function all(key){const i=at(key);let j=i+1;while(j<L.length&&!/^#{1,3} /.test(L[j]))j++;return L.slice(i+1,j).join('\n').trim()}
function first(key){const i=at(key);let a=i+1;while(a<L.length&&L[a][0]!=='|'){if(/^#{1,3} /.test(L[a]))throw new Error('no table under '+key);a++}let b=a;while(b<L.length&&L[b][0]==='|')b++;return L.slice(a,b).join('\n')}
let n=0;const out=text.replace(/\{\{([TA]) ([0-9a-z]+)\}\}/g,(m,w,k)=>{n++;return w==='T'?first(k):all(k)});
const left=out.match(/\{\{[^}]*\}\}/g);if(left){console.error('unfilled: '+left.join(' '));process.exit(1)}
if(dst){fs.writeFileSync(dst,out);console.error('filled '+n+' places, wrote '+dst+' ('+out.split('\n').length+' lines)')}else process.stdout.write(out);
