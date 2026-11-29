const assert=require('node:assert/strict'), vm=require('node:vm'), fs=require('node:fs');
const app={innerHTML:''}, cache=new Map();
const cx={console, location:{hash:'#practice'}, localStorage:{getItem:k=>cache.get(k),setItem:(k,v)=>cache.set(k,v)},
document:{querySelector:s=>s==='#app'?app:null,addEventListener(){}},window:{addEventListener(){},scrollTo(){}},
setInterval(){return 1},clearInterval(){},setTimeout(){},clearTimeout(){}};
vm.createContext(cx);
vm.runInContext(fs.readFileSync('bank.js','utf8'),cx);
const src=fs.readFileSync('study.js','utf8');
const expose='globalThis.test={S,scoreQ,feedbackHTML,finish,newSession,startMode,render,viewResults,Qget,planDays};';
vm.runInContext(src.replace(/\}\)\(\);\s*$/,expose+'})();'),cx);
const {S,scoreQ,startMode,finish,render,feedbackHTML,Qget}=cx.test, qs=Object.values(S.qmap);
assert.equal(new Set(qs.map(q=>q.id)).size,510);
for(const q of qs){
 const correct=q.type==='h'?q.parts.map(p=>p.a):q.type==='o'?q.items:q.a;
 assert.equal(scoreQ(q,correct),1,q.id);
 assert.equal(scoreQ(q,null),0,q.id);
 assert.ok(feedbackHTML(q,null).includes('learn.microsoft.com'),q.id);
}
for(const d of ['#today','#cram','#study','#hooks','#compare','#code','#outline','#bank','#practice','#progress']){
 cx.location.hash=d;render();assert.match(app.innerHTML,/<h1>/);
}
cx.location.hash='#practice';
for(let i=0;i<80;i++){
 S.session=null;startMode('mock');const s=S.session;
 assert.ok(s.items.length===52,JSON.stringify([s.items.length,s.sections]));
 assert.equal(new Set(s.items).size,s.items.length);assert.equal(s.sections.length,3);
 assert.equal(new Set(s.items.map(id=>Qget(id).d)).size,5);
 assert.equal(s.duration,6000000);
 for(const id of s.items){const q=Qget(id);s.answers[id]=q.type==='h'?q.parts.map(p=>p.a):q.type==='o'?q.items:q.a}
 finish();assert.equal(s.result.score,100);assert.equal(s.result.got,s.result.total);
}
S.session=null;startMode('quick');assert.equal(S.session.items.length,10);finish();assert.equal(S.session.result.score,0);
const multi=qs.find(q=>q.type==='m'),hot=qs.find(q=>q.type==='h'),order=qs.find(q=>q.type==='o');
assert.equal(scoreQ(multi,[multi.a[0]]),1/multi.a.length);
assert.equal(scoreQ(hot,[hot.parts[0].a]),1/hot.parts.length);assert.equal(scoreQ(order,order.items.slice(1)),0);
const single=qs.find(q=>q.type==='s' && q.d!==multi.d);
cx.test.newSession({mode:'test',title:'Test',items:[single.id,multi.id]});S.session.answers[single.id]=single.a;finish();
const dom=cx.EXAM.domains;
const expected=Math.round(100*dom.find(d=>d.id===single.d).w/(dom.find(d=>d.id===single.d).w+dom.find(d=>d.id===multi.d).w));
assert.equal(S.session.result.score,expected);assert.equal(S.session.result.total,1+multi.a.length);
assert.ok(JSON.parse([...cache.values()][0]).session.done);
console.log('Verified 510 answer keys, 10 pages, 80 mock forms, Quick 10, partial credit, weighted results, persisted attempts.');



