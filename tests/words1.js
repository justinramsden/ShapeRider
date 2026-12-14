// WORDS BOOK (build 115). docs/words-book.md lists every word a player can see, with the line of index.html it is written on. This
// keeps the two in step. For every entry it checks that the entry's fixed text (what is outside {curly brackets}) is still on the
// line the book gives: text found on another line is "moved", text found nowhere is "changed or gone". Line numbers in the book's
// notes ("line 2462") follow the entries on that line, or a row of the book's section 8. It then reads the game for words the book
// does not have: Tune labels, choices and buttons, everything passed to say( and fail(, and the speakers' tables.
//   node tests/words1.js        checks. The last line is the summary; the exit code is 1 if anything moved, changed or is missing.
//   node tests/words1.js fix    rewrites the moved line numbers in the book (nothing else), then checks again.
// Other files, for trying it out: node tests/words1.js [fix] <book.md> <index.html>. Needs only Node, and takes about a second.
const fs=require('fs'),path=require('path');
const argv=process.argv.slice(2),FIX=argv.includes('fix'),files=argv.filter(a=>a!=='fix'),root=path.join(path.dirname(path.resolve(process.argv[1])),'..');
const BOOK=files[0]||path.join(root,'docs','words-book.md'),HTML=files[1]||path.join(root,'index.html');
const src=fs.readFileSync(HTML,'utf8').split('\n'),N=src.length;
// The game writes some marks as escapes (·, &gt;, \'); the book writes them plainly. Both sides are compared plain.
const dec=s=>s.replace(/\\u([0-9a-fA-F]{4})/g,(m,h)=>String.fromCharCode(parseInt(h,16))).replace(/\\n/g,' ').replace(/\\(['"`])/g,'$1').replace(/&gt;/g,'>').replace(/&lt;/g,'<').replace(/&amp;/g,'&');
const L=src.map(dec),build=+(/const BUILD=(\d+)/.exec(src.join('\n'))||[])[1];

// ---------- is this text on that line? ----------
// A piece of an entry must stand as written text: where the entry begins, the piece follows a quote mark or a tag, and where the
// entry ends, a quote mark or a tag follows it. So `on` is found as 'on', and not inside "function".
const OPEN='\'"`>',SHUT='\'"`<';
function at(n,p,lb,rb){const s=L[n-1];if(s===undefined)return false;
  for(let i=s.indexOf(p);i>=0;i=s.indexOf(p,i+1)){let a=i-1,z=i+p.length;while(a>=0&&/\s/.test(s[a]))a--;while(z<s.length&&/\s/.test(s[z]))z++;
    if((!lb||a<0||OPEN.includes(s[a]))&&(!rb||z>=s.length||SHUT.includes(s[z])))return true}
  return false}
const piecesOf=t=>{const raw=t.split(/\{[^}]*\}/);return raw.map((p,i)=>({p,lb:i===0,rb:i===raw.length-1})).filter(x=>x.p.trim())};
const holds=(e,n)=>e.code?(src[n-1]||'').includes(e.text)||(L[n-1]||'').includes(e.text):e.pieces.every(x=>at(n,x.p,x.lb,x.rb));
// "in parts": the game joins the wording from several quoted pieces, so a piece of the entry may be split in up to three, at a space
// or a punctuation mark, and each part may be on any of the entry's lines. Every one of its lines must hold at least one part.
function inParts(e,lines){const used=new Set(),on=q=>{let f=false;for(const n of lines)if((L[n-1]||'').includes(q)){used.add(n);f=true}return f};
  const cut=(p,j)=>p[j-1]===' '||p[j]===' '||/[^\w\s]/.test(p[j-1])!==/[^\w\s]/.test(p[j]);
  const cover=(p,k)=>{if(on(p))return true;if(k>1)for(let j=p.length-1;j>0;j--)if(cut(p,j)&&lines.some(n=>(L[n-1]||'').includes(p.slice(0,j)))&&cover(p.slice(j),k-1)){on(p.slice(0,j));return true}return false};
  for(const x of e.pieces)if(!cover(x.p,3))return x.p;
  for(const n of lines)if(!used.has(n))return 'nothing of it is on line '+n;
  return null}

// ---------- read the book ----------
// An entry is a table row whose first cell is `text` and which has a Line cell ("2462" or "885, 922", with ", in parts" after it
// where that applies), or a bullet - "text" with a "Found at: line N" under it. Section 8's rows are a line and a piece of its code.
// Every other "line N", "lines N and M", "lines N to M" in the book is a note, and is followed too.
function readBook(md){
  const entries=[],refs=[],odd=[],counts={},said={},ranges=[];let head=null,sec=0;
  const cells=s=>{const out=[];let i=2;for(const c of s.slice(2).replace(/ \|\s*$/,'').split(' | ')){out.push({t:c,a:i});i+=c.length+3}return out};
  const cite=(e,row,a,str)=>{const re=/\d+/g;let m;while((m=re.exec(str))){refs.push({row,a:a+m.index,b:a+m.index+m[0].length,old:+m[0],e,k:e.lines.length});e.lines.push(+m[0])}};
  for(let i=0;i<md.length;i++){const s=md[i];let h;
    if((h=/^## (\d+)\./.exec(s)))sec=+h[1];
    if(/Counted as one entry/.test(s))counts[sec]=(counts[sec]||0)+1;
    if(s.startsWith('| ')){const c=cells(s);
      if(!(md[i-1]||'').startsWith('|')){const names=c.map(x=>x.t);head={line:names.indexOf('Line'),text:names.findIndex(x=>x==='Text'||x==='Label'||x==='Code on that line'),code:names.includes('Code on that line'),counts:names[0]==='Section'}}
      else if(/^\| -/.test(s)){}
      else if(head.counts){const k=/^(\d+)\./.exec(c[0].t);if(k)said[+k[1]]=+c[1].t;else if(c[0].t==='Total')said.total=+c[1].t}
      else if(head.line>=0&&head.text>=0){const t=/^`(.*)`$/.exec(c[head.text]?c[head.text].t:''),ln=/^(\d+(?:, \d+)*)(, in parts)?$/.exec(c[head.line]?c[head.line].t:'');
        if(!t||!ln)odd.push('book line '+(i+1)+': cannot read this row (it needs `text` in its first cell and line numbers in its Line cell)');
        else{const e={row:i,text:t[1],lines:[],parts:!!ln[2],code:head.code,sec};cite(e,i,c[head.line].a,ln[1]);entries.push(e);if(!head.code)counts[sec]=(counts[sec]||0)+1}}}
    const b=/^- "(.*)"$/.exec(s);
    if(b)for(let j=i+1;j<Math.min(i+5,md.length);j++){const f=/^(  - Found at: lines? )(\d+(?:, \d+)*)/.exec(md[j]);
      if(f){const e={row:i,text:b[1],lines:[],parts:/\bin parts\b/.test(md[j]),sec};cite(e,j,f[1].length,f[2]);entries.push(e);counts[sec]=(counts[sec]||0)+1;break}}}
  for(let i=0;i<md.length;i++){const re=/\b[Ll]ines? (\d+\b(?:(?:, and |, | and | to )\d+\b)*)(?! ?px)/g;let m;
    while((m=re.exec(md[i]))){const a0=m.index+m[0].length-m[1].length,r2=/\d+/g;let q;
      while((q=r2.exec(m[1]))){const a=a0+q.index;let r=refs.find(r=>r.row===i&&r.a===a);if(!r)refs.push(r={row:i,a,b:a+q[0].length,old:+q[0]});
        if(/ to $/.test(m[1].slice(0,q.index)))ranges.push([refs[refs.indexOf(r)-1],r]);}}}
  for(const e of entries)e.pieces=e.code?[]:piecesOf(e.text);
  return {entries,refs,odd,counts,said,ranges}}

// ---------- where is each line now? ----------
function settle(book){const {entries,refs}=book,firm=entries.filter(e=>!e.parts&&(e.code||e.pieces.length));
  for(const e of entries){e.to=e.lines.map(()=>undefined);e.why=e.lines.map(()=>'')}
  for(const e of firm){e.cand=[];for(let n=1;n<=N;n++)if(holds(e,n))e.cand.push(n)}
  // Entries found on exactly as many lines as the book gives are certain, and say how far their part of the file has moved.
  const sure=new Map();
  for(const e of firm)if(e.cand.length===e.lines.length){const o=e.lines.map((n,k)=>k).sort((a,b)=>e.lines[a]-e.lines[b]);o.forEach((k,j)=>{e.to[k]=e.cand[j];if(!sure.has(e.lines[k]))sure.set(e.lines[k],new Set());sure.get(e.lines[k]).add(e.cand[j])})}
  const fixed=[...sure].filter(x=>x[1].size===1).map(x=>[x[0],[...x[1]][0]]).sort((a,b)=>a[0]-b[0]);
  // The rest are found in more places than the book gives (or fewer). Each is looked for between its certain neighbours.
  for(const e of firm)if(e.cand.length!==e.lines.length){const free=()=>e.cand.filter(c=>!e.to.includes(c));
    e.lines.forEach((n,k)=>{if(!e.cand.length){e.to[k]=null;return}
      let lo=null,hi=null;for(const f of fixed){if(f[0]<=n)lo=f;if(f[0]>=n&&!hi)hi=f}
      if(lo&&lo[0]===n&&e.cand.includes(lo[1])){e.to[k]=lo[1];return}
      const w=free().filter(c=>(!lo||c>lo[1])&&(!hi||c<hi[1])),g=[...new Set([lo,hi].filter(Boolean).map(f=>n+f[1]-f[0]))].filter(c=>w.includes(c));
      if(w.length===1)e.to[k]=w[0];else if(w.length>1&&g.length===1)e.to[k]=g[0];else if(w.length>1)e.why[k]='it is on lines '+w.join(', ')+' and the book does not say which'});
    e.lines.forEach((n,k)=>{if(e.to[k]!==undefined||e.why[k])return;const f=free();if(f.length===1)e.to[k]=f[0];else if(!f.length)e.to[k]=null;else e.why[k]='it is on lines '+f.join(', ')+' and the book does not say which'})}
  // One answer for each line the book names. Entries with nothing fixed to look for, entries in parts and the notes go by it.
  const map=new Map();for(const e of firm)e.lines.forEach((n,k)=>{if(typeof e.to[k]==='number'){if(!map.has(n))map.set(n,new Set());map.get(n).add(e.to[k])}});
  const where=n=>{const s=map.get(n);return !s?{why:'no entry and no row of section 8 says what is on that line'}:s.size>1?{why:'the entries on that line are now on lines '+[...s].join(' and ')}:{to:[...s][0]}};
  for(const e of entries)if(!firm.includes(e)){e.lines.forEach((n,k)=>{const w=where(n);e.to[k]=w.to;e.why[k]=w.why||''});
    if(e.parts&&e.to.every(t=>typeof t==='number')){const miss=inParts(e,e.to);if(miss){e.to=e.to.map(()=>null);e.miss=miss}}}
  for(const r of refs)if(r.e)r.to=r.e.to[r.k];else{const w=where(r.old);r.to=w.to;r.why=w.why}}

// ---------- words in the game that the book does not have ----------
function strs(s){const out=[];let i=0;                                  // the quoted strings on one line of code; stops at a // comment
  while(i<s.length){const c=s[i];if(c==='/'&&s[i+1]==='/')break;
    if(c==="'"||c==='"'||c==='`'){let j=i+1;while(j<s.length&&s[j]!==c)j+=s[j]==='\\'?2:1;out.push({s:dec(s.slice(i+1,j)),a:i,b:j});i=j+1}else i++}
  return out}
function span(n,i,stmt){const out=[];let d=stmt?1:0;               // the strings from an opening bracket (line n, place i) to the bracket that closes it; or, with stmt, to the end of that statement
  for(let k=n;k<=N&&k<n+40;k++){const s=src[k-1],q=strs(s);let j=k===n?i:0;
    for(;j<s.length;j++){const t=q.find(x=>x.a===j);if(t){out.push({s:t.s,n:k,first:k===n&&t.a===i+(stmt?0:1),before:s.slice(0,t.a),after:s.slice(t.b+1)});j=t.b;continue}
      const c=s[j];if(c==='/'&&s[j+1]==='/')break;
      if('([{'.includes(c))d++;else if(')]}'.includes(c)){if(--d===0)return out}else if(stmt&&d===1&&(c===';'||c===','))return out}
    if(stmt)return out}
  return out}
const wordy=x=>/[A-Za-z]/.test(x.s)&&(x.first||!/\.\w+\(\s*$/.test(x.before))&&!/[=!]==?\s*$/.test(x.before)&&!/^\s*[=!]==?/.test(x.after)&&!(/\[\s*$/.test(x.before)&&/^\s*\]/.test(x.after));
function gameWords(odd){const out=[],add=(n,s,kind,opt)=>out.push({n,s,kind,opt});
  const end=src.findIndex(s=>/^<script/.test(s)),strip=s=>dec(s.replace(/<[^>]*>/g,' ')).replace(/\s+/g,' ').trim();
  for(let n=1;n<=(end<0?N:end);n++){const s=src[n-1];let m;
    const lab=/<label[^>]*>(.*?)<\/label>/g;while((m=lab.exec(s))){const name=strip(m[1].replace(/<select.*?<\/select>/g,' '));add(n,name,'Tune label');
      const op=/<option[^>]*>(.*?)<\/option>/g;let o;while((o=op.exec(m[1])))add(n,strip(o[1]),'choice under "'+name+'"',name)}
    const bt=/<(button|summary)[^>]*>([^<]+)/g;while((m=bt.exec(s)))if(strip(m[2]))add(n,strip(m[2]),m[1]==='summary'?'label':'button')}
  // words the code writes: messages, spoken lines, text drawn on the canvas, and text put into a panel or a button
  const KIND={say:'message, say(',fail:'message, fail(','told.push':'spoken line',fillText:'drawn text',strokeText:'drawn text',mk:'shop button',textContent:'panel text',innerHTML:'panel text'};
  for(let n=1;n<=N;n++){const s=src[n-1],re=/(?<![\w$])(say|fail|told\.push|fillText|strokeText|mk)\(|\.(textContent|innerHTML)=/g;let m;
    while((m=re.exec(s))){let q=m[1]?span(n,m.index+m[0].length-1):span(n,m.index+m[0].length,true);if(m[1]==='told.push')q=q.filter(x=>x.n>n||/\btext:/.test(x.before.slice(m.index)));
      for(const x of q)if(wordy(x))for(const part of x.s.split(/<[^>]*>/))if(/[A-Za-z]/.test(part))add(x.n,part,KIND[m[1]||m[2]])}}
  const table=(name,keys)=>{const n=src.findIndex(s=>new RegExp('\\bconst '+name+'=').test(s))+1;if(!n){odd.push('index.html has no table called '+name+' any more: tests/words1.js needs to be told where those words went');return}
    const s0=src[n-1],i0=s0.indexOf(name+'=')+name.length+1,q='[{'.includes(s0[i0])?span(n,i0):strs(s0.slice(i0)).slice(0,1).map(x=>({s:x.s,n,before:''}));
    let inHi=0;for(const x of q){const key=(/(\w+):\s*\[?\s*$/.exec(x.before)||[])[1];if(key)inHi=key==='hi'&&/\[\s*$/.test(x.before)?x.n:0;
      if(!keys||keys.includes(key)||(inHi===x.n&&/,\s*$/.test(x.before)&&keys.includes('hi')))add(x.n,x.s,'the '+name+' table')}};
  table('OPENING');table('STORY');table('NOW_LINE');table('SHOPBUY');table('PEDLAR');table('NPC');table('TOWNS',['name','keeper','hi','fear','tale']);table('COURSES',['name','sub']);
  return out}

// ---------- one run ----------
function run(md,quiet){const book=readBook(md),{entries,refs,odd}=book,out=[];settle(book);
  const show=e=>(e.code?'section 8 row ':'')+'`'+(e.text.length>64?e.text.slice(0,61)+'...':e.text)+'`';
  let moved=0,gone=0,unsure=0;const movedRows=new Set();
  for(const e of entries){const mv=[],bad=[],un=[];
    e.lines.forEach((n,k)=>{const t=e.to[k];if(t===null)bad.push(n);else if(t===undefined)un.push('line '+n+': '+e.why[k]);else if(t!==n)mv.push(n+' -> '+t)});
    if(mv.length)out.push('moved            book line '+(e.row+1)+'  '+show(e)+'  '+mv.join(', '));
    if(bad.length){gone++;out.push('changed or gone  book line '+(e.row+1)+'  '+show(e)+'  it was on line '+bad.join(', ')+(e.miss?' (not found: "'+e.miss+'")':'')+(e.code?': the notes that name that line need a new piece of code here':''))}
    if(un.length){unsure++;out.push('cannot tell      book line '+(e.row+1)+'  '+show(e)+'  '+un.join('; '))}}
  const notes={};for(const r of refs){if(typeof r.to==='number'&&r.to!==r.old){moved++;movedRows.add(r.row);if(!r.e)(notes[r.row]=notes[r.row]||[]).push(r.old+' -> '+r.to)}
    else if(!r.e&&r.to===undefined){unsure++;out.push('cannot tell      book line '+(r.row+1)+'  the note names line '+r.old+': '+r.why)}}
  for(const k in notes)out.push('moved            book line '+(+k+1)+'  in the notes: '+notes[k].join(', '));
  // what the book has for a line of the game: the entries that give that line, and the text of any book line that names it
  const byLine=new Map(),put=(n,v)=>{if(!byLine.has(n))byLine.set(n,[]);byLine.get(n).push(v)};
  for(const r of refs)if(typeof r.to==='number'){put(r.to,md[r.row]);if(r.e)put(r.to,md[r.e.row])}
  for(const [a,b] of book.ranges)if(typeof a.to==='number'&&typeof b.to==='number')for(let n=a.to+1;n<b.to;n++)put(n,md[a.row]);   // "lines 3376 to 3380" names the lines between as well
  const rowOf=new Map();for(const e of entries)if(!e.code)e.to.forEach(t=>{if(typeof t==='number')put(t,'\n`'+e.text+'`\n'),rowOf.set(t+'|'+e.text,md[e.row])});
  const flat=t=>t.replace(/\{[^}]*\}/g,'\u0001'),words=gameWords(odd);let missing=0;
  for(const w of words){const have=byLine.get(w.n)||[];let ok;
    if(w.opt!==undefined){const row=rowOf.get(w.n+'|'+w.opt);ok=!!row&&row.includes('`'+w.s+'`')}
    else if(w.kind==='Tune label'||w.kind==='button'||w.kind==='label')ok=have.includes('\n`'+w.s+'`\n');
    else ok=have.some(t=>flat(t).includes(w.s.trim()));
    if(!ok){missing++;out.push('not in the book  index.html line '+w.n+'  '+w.kind+':  '+w.s)}}
  // the book's own count of its entries
  let total=0;for(const k in book.counts){total+=book.counts[k];if(book.said[k]!==book.counts[k])odd.push('the Counts table says '+book.said[k]+' for section '+k+', and the section has '+book.counts[k]+' entries')}
  if(book.said.total!==total)odd.push('the Counts table says '+book.said.total+' in all, and the book has '+total+' entries');
  for(const o of odd)out.push('look at this     '+o);
  const says=+(/\*\*Build:\*\* (\d+)/.exec(md.join('\n'))||[])[1];
  if(says!==build)out.push('note             the book\'s head says build '+says+' and the game is build '+build+(moved+gone+missing+unsure+odd.length?'':': the words and lines agree, so only that number needs changing'));
  const bad=moved+gone+missing+unsure+odd.length;
  if(!quiet){for(const o of out)console.log(o);
    console.log('words book: build '+build+' | '+total+' entries, '+refs.length+' line numbers, '+words.length+' of the game\'s words looked up | moved '+moved+' | changed or gone '+gone+' | not in the book '+missing+' | cannot tell '+unsure+' | other '+odd.length+' | '+(bad?(moved&&!FIX?'FAIL (node tests/words1.js fix repairs what moved)':'FAIL'):'ok'))}
  return {refs,bad,moved,movedRows}}

let md=fs.readFileSync(BOOK,'utf8').split('\n'),res;
if(FIX){res=run(md,true);
  if(res.moved){const by={};for(const r of res.refs)if(typeof r.to==='number'&&r.to!==r.old)(by[r.row]=by[r.row]||[]).push(r);
    for(const k in by){let s=md[k];for(const r of by[k].sort((a,b)=>b.a-a.a))s=s.slice(0,r.a)+r.to+s.slice(r.b);md[k]=s}
    fs.writeFileSync(BOOK,md.join('\n'));console.log('fixed: '+res.moved+' line numbers on '+res.movedRows.size+' lines of '+path.basename(BOOK)+'. Nothing else was changed.')}
  else console.log('fixed: nothing had moved, and the book was not written.')}
res=run(md,false);process.exitCode=res.bad?1:0;
