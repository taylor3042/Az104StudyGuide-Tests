const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const c={};vm.runInNewContext(fs.readFileSync('bank.js','utf8'),c);
const all=()=>[...c.EXAM.questions,...c.EXAM.cases.flatMap(x=>x.qs)];
const before=new Map(all().map(q=>[q.id,JSON.stringify(q)]));
for(const file of ['review-identity.js','review-network.js','review-compute.js'])vm.runInNewContext(fs.readFileSync(file,'utf8'),c);
const questions=all(), urls=new Set(), counts={};
const updated=[];
for(const q of questions){
 assert.ok(q.q && q.x, q.id+' missing explanation');
 assert.ok(q.learn && new URL(q.learn).hostname==='learn.microsoft.com',q.id+' missing Learn source');
 urls.add(q.learn);
 const {learn,...content}=q;
 if(JSON.stringify(content)!==before.get(q.id))updated.push(q.id);
 const domain=q.d??c.EXAM.domains.find(d=>d.topics.some(t=>t.id===q.t)).id;
 counts[domain]=(counts[domain]??0)+1;
}
console.log({total:questions.length,counts,uniqueLinks:urls.size,changed:updated.length});
const base='// Adapted from the AZ-104 Prep study guide supplied by the user.\n// Source: https://claude.ai/artifact/K7k1V8RaeYSemsxSuLcbKG\n// Question IDs remain stable for saved attempts.\nvar EXAM = ';
fs.writeFileSync('bank.final.tmp',base+JSON.stringify(c.EXAM,null,2)+';\n');
fs.writeFileSync('final-links.tmp',[...urls].join('\n'));
