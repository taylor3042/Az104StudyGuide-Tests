// ================= App =================
(function(){
"use strict";
const EXAM_CODE = "AZ-104";
const LS_KEY = "az104.studyDesk.v1";
const PRACTICE_TARGET = 80;

// ---------- helpers ----------
const $ = (s, r=document) => r.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const strip = s => String(s ?? "").replace(/<[^>]+>/g, "").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&");
const shuffle = a => { a = a.slice(); for (let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const pct = (n,d) => d ? Math.round(100*n/d) : 0;
const todayISO = () => { const d=new Date(); d.setHours(0,0,0,0); return d; };
const iso = d => { const z=new Date(d); z.setMinutes(z.getMinutes()-z.getTimezoneOffset()); return z.toISOString().slice(0,10); };
const addDays = (d,n) => { const z=new Date(d); z.setDate(z.getDate()+n); return z; };
const daysBetween = (a,b) => Math.round((new Date(b).setHours(0,0,0,0) - new Date(a).setHours(0,0,0,0))/86400000);
const fmtDay = d => new Date(d).toLocaleDateString(undefined,{weekday:"short", day:"numeric", month:"short"});
const lsGet = k => { try { return JSON.parse(localStorage.getItem(k)); } catch(e){ return null; } };
function toast(msg){ const t=document.createElement("div"); t.className="toast"; t.textContent=msg; document.body.appendChild(t); setTimeout(()=>t.remove(), 2600); }

// ---------- model ----------
const DOM = Object.fromEntries(EXAM.domains.map(d=>[d.id,d]));
const TOPIC = {}; EXAM.domains.forEach(d=>d.topics.forEach(t=>{ TOPIC[t.id] = {...t, d:d.id}; }));
EXAM.cases.forEach(c => c.qs.forEach(q => { EXAM.questions.push({...q, d: TOPIC[q.t]?.d || "identity", caseId: c.id}); }));
const BULLET = {}; const SKQ = {};   // bullet id -> bullet, bullet id -> [qid]
EXAM.outline.forEach((sub,si) => sub.bullets.forEach(b => { BULLET[b.id] = {...b, sub: sub.sub, si, d: sub.d}; SKQ[b.id] = new Set(b.qs); }));
EXAM.questions.forEach(q => { if (q.sk && SKQ[q.sk]) SKQ[q.sk].add(q.id); });
const QSK = {}; Object.entries(SKQ).forEach(([b,set]) => set.forEach(id => (QSK[id] = QSK[id] || []).push(b)));
EXAM.hooks.forEach((h,i) => h.id = "h"+(i+1));
const QHOOK = {}; EXAM.hooks.forEach(h => h.qs.forEach(id => (QHOOK[id] = QHOOK[id] || []).push(h)));
const CODEX = new Set(EXAM.codeExtra || []);
const isCode = q => !!(q && (q.code || CODEX.has(q.id)));
const bulletsOf = q => q.sk ? [q.sk] : (QSK[q.id] || []);
const S = {
  data: defaultData(), qmap: {},
  studyDomain: "identity", studyFilter: "", hookD: "all", hookQ: "", hookView: "cards", codeD: "all", codeQ: "", codeLang: {cli:true, ps:true, bicep:true}, codeView: "tasks", hookHide: false, hookQuiz: false, hookWeak: false, hookShown: {}, openTopic: null, compareFilter: "all",
  session: null, view: null, confirmReset: false,

};
function defaultData(){ return { v:1, exam:EXAM_CODE, planStart: iso(todayISO()), examDate: iso(addDays(todayISO(), 21)), q:{}, attempts:[], plan:{}, flags:[], hooks:{}, updatedAt:0 }; }
function rebuildMap(){ S.qmap = {}; EXAM.questions.forEach(q=>S.qmap[q.id]=q); patrolChallenges.flat().forEach(q=>S.qmap[q.id]=q); }
const Qget = id => S.qmap[id];

// ---------- persistence ----------
let storageAvailable = true;
function save(){
  S.data.updatedAt = Date.now();
  try {
    localStorage.setItem(LS_KEY, JSON.stringify({ ...S.data, session: S.session }));
    storageAvailable = true;
  } catch {
    storageAvailable = false;
  }
}
function syncHTML(){
  return storageAvailable ? "Saved in this browser" : "Browser storage unavailable. Keep this tab open.";
}
rebuildMap();
const stored = lsGet(LS_KEY);
if (stored?.v === 1) {
  const { session, ...progress } = stored;
  S.data = { ...defaultData(), ...progress };
  if (session?.items?.length && session.items.every(id => Qget(id))) S.session = session;
}

// ---------- stats ----------
function recordAnswer(q, score){
  const s = S.data.q[q.id] || [0,0,0];
  if (score === 1) s[0]++; else s[1]++;
  s[2] = Date.now(); s[3] = score;
  S.data.q[q.id] = s;
}
function domainStats(){
  const out = {};
  EXAM.domains.forEach(d => out[d.id] = {right:0, seen:0, total:0});
  EXAM.questions.forEach(q => {
    const o = out[q.d]; if (!o) return;
    o.total++;
    const s = S.data.q[q.id]; if (s) { o.seen++; o.right += s[3]; }
  });
  return out;
}
function topicStats(){
  const out = {};
  Object.keys(TOPIC).forEach(t => out[t] = {right:0, seen:0, total:0});
  EXAM.questions.forEach(q => { const o = out[q.t]; if (!o) return; o.total++; const s=S.data.q[q.id]; if (s){ o.seen++; o.right += s[3]; } });
  return out;
}
function readiness(){
  const ds = domainStats(); let w=0, acc=0, seen=0, total=0;
  EXAM.domains.forEach(d => { const s=ds[d.id]; seen+=s.seen; total+=s.total; if (s.seen){ w+=d.w; acc+=d.w*(s.right/s.seen); } });
  return { score: w ? Math.round(100*acc/w) : null, coverage: pct(seen,total), ds };
}

// ---------- study plan ----------
const PLAN = [
 {t:"Networking: VNets, subnets, peering, UDRs", topics:["vnet"], lab:"Build hub + 2 spokes, peer them, prove spoke↔spoke fails, then fix with a UDR via an NVA or Azure Firewall."},
 {t:"Networking: NSGs, ASGs, Bastion, service & private endpoints", topics:["nsg"], lab:"Put NSGs on subnet and NIC; use IP flow verify. Create a storage private endpoint and nslookup it from a VM."},
 {t:"Networking: DNS & load balancing, then a 25-question networking drill", topics:["dnslb"], lab:"Standard internal LB with 2 VMs; break the probe with an NSG and watch Health probe status."},
 {t:"Compute: VMs, disks, availability, encryption at host, moves", topics:["vm"], lab:"Deallocate a VM, enable encryption at host, resize it, and move it to another RG."},
 {t:"Compute: scale sets + ARM/Bicep", topics:["vmss","arm"], lab:"Export an RG template, decompile to Bicep, preview the changes with what-if, then deploy incrementally to a test resource group."},
 {t:"Compute: ACR, ACI, Container Apps", topics:["containers"], lab:"az acr build an image, run it in ACI with a managed identity, then in Container Apps with minReplicas 0."},
 {t:"Compute: App Service, then a 25-question compute drill", topics:["appservice"], lab:"S1 plan, staging slot, sticky connection string, swap, 20% traffic routing."},
 {t:"Storage: keys, SAS, stored access policies, firewall, Files identity", topics:["stg-access"], lab:"Create a service SAS tied to a stored access policy, then revoke it by deleting the policy."},
 {t:"Storage: account kinds, redundancy, object replication, encryption", topics:["stg-accounts"], lab:"Set up object replication between two accounts (versioning + change feed) and try writing to the destination."},
 {t:"Storage: tiers, lifecycle, soft delete, versioning, snapshots, then a storage drill", topics:["stg-data"], lab:"Write a lifecycle policy for one prefix; enable container soft delete and restore a deleted container."},
 {t:"Monitor: metrics, diagnostic settings, KQL, alerts, Insights", topics:["monitor"], lab:"Send a storage account's logs to Log Analytics, write 3 KQL queries, create an alert with an action group."},
 {t:"Backup & Site Recovery, then a 20-question monitor/backup drill", topics:["backup"], lab:"Back up a VM, do a file recovery, then enable ASR to another region and run a test failover."},
 {t:"Identity: Entra users, groups, licenses, guests, SSPR", topics:["entra"], lab:"Create a dynamic group rule, bulk invite 2 guests, set SSPR to Selected for a pilot group."},
 {t:"Identity: RBAC + governance, then a 25-question identity drill", topics:["rbac","governance"], lab:"Write a custom role JSON, assign a Modify tag-inheritance policy, run remediation, test a ReadOnly lock."},
 {t:"Mock exam #1, then review every wrong answer", mode:"mock", lab:"For each wrong answer, open its topic and re-read the traps."},
 {t:"Weak-spot drill + re-read traps for your 2 weakest topics", mode:"weak", lab:"Redo any lab from a weak topic."},
 {t:"Comparison tables + three rounds of Quick 10", mode:"quick", lab:"Say each table out loud from memory, then check it."},
 {t:"Mock exam #2, then review", mode:"mock", lab:""},
 {t:"All 5 case studies + weak spots", mode:"case", lab:""},
 {t:"Mock exam #3 (target: 80%+), then the last-minute sheet", mode:"mock", lab:""},
 {t:"Exam eve: last-minute sheet only. Check ID, exam time, room/check-in. Sleep.", mode:"cram", lab:""}
];
const CRUNCH = [
 {t:"Baseline: full mock exam (timed), then review every wrong answer and its hook", mode:"mock", lab:"Note your 2 weakest domains from the result. They drive the next 3 days."},
 {t:"Code day 1: Networking + Compute commands (CLI, PowerShell, Bicep), then a code drill", mode:"code", lab:"In Cloud Shell: create a VNet with 2 subnets, peer both ways, add a UDR, resize a VM in PowerShell."},
 {t:"Code day 2: Storage, Identity/governance, Monitor/backup commands, plus a weakest-domain drill", mode:"code", lab:"Generate a user delegation SAS, create a lock and a tag merge in PowerShell, enable a VM backup with az backup."},
 {t:"Mock #2, then Weak spots, then Hooks filtered to 'Only ones I've missed'", mode:"mock", lab:""},
 {t:"All 5 case studies, then mock #3 (target 80%+), then Hooks quiz mode on Code & commands", mode:"case", lab:""},
 {t:"Exam eve: last-minute sheet + code tells + skim the Hooks you haven't ticked. No new material. Check ID, time, check-in. Sleep.", mode:"cram", lab:""}
];
function planDays(){
  { const n0 = daysBetween(new Date(S.data.planStart+"T00:00:00"), new Date(S.data.examDate+"T00:00:00"));
    if (n0 > 0 && n0 <= 7) { const L=CRUNCH.length, days=[], start=new Date(S.data.planStart+"T00:00:00");
      for (let k=0;k<n0;k++){ const a=Math.floor(k*L/n0), b=Math.floor((k+1)*L/n0); const idx=[]; for(let i=a;i<Math.max(b,a+1);i++) idx.push("c"+i); days.push({date:addDays(start,k), idx}); }
      return days; } }
  const start = new Date(S.data.planStart+"T00:00:00"); const exam = new Date(S.data.examDate+"T00:00:00");
  let n = daysBetween(start, exam); if (isNaN(n)) n = 21;
  const L = PLAN.length; const days = [];
  if (n <= 0) return [];
  if (n >= L) { const first = addDays(exam, -L); for (let i=0;i<L;i++) days.push({date:addDays(first,i), idx:[i]}); }
  else { for (let k=0;k<n;k++){ const a=Math.floor(k*L/n), b=Math.floor((k+1)*L/n); const idx=[]; for(let i=a;i<Math.max(b,a+1);i++) idx.push(i); days.push({date:addDays(start,k), idx}); } }
  return days;
}

// ---------- routing ----------
const ROUTES = [["today","Today"],["cram","Last-minute"],["hooks","Hooks"],["code","Code"],["outline","Exam outline"],["study","Study"],["compare","Compare"],["practice","Practice"],["bank","Question bank"],["progress","Progress"]];
function route(){ const h = (location.hash||"").replace("#",""); return ROUTES.some(r=>r[0]===h) ? h : "today"; }
function go(r){ if (location.hash !== "#"+r) location.hash = r; else render(); }

window.addEventListener("hashchange", () => { render(); window.scrollTo(0,0); });

// ---------- shell ----------
function shell(inner){
  const r = route();
  const bankN = EXAM.questions.length;
  return `<div class="shell">
  <aside class="rail">
    <div class="brand"><div class="brand-mark">104</div><div><b>Study Desk</b><span>Azure Administrator</span></div></div>
    <nav class="nav" aria-label="Sections">${ROUTES.map(([k,l])=>`<a href="#${k}" ${r===k?'aria-current="page"':''}>${l}${k==="practice"?`<span class="count">${bankN}</span>`:""}</a>`).join("")}</nav>
    <div class="rail-foot"><span id="sync" class="sync">${syncHTML()}</span><a class="outline-link" href="https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-104" target="_blank" rel="noopener">Microsoft exam outline · Apr 2026</a></div>
  </aside>
  <main class="main"><div class="wrap">${inner}</div></main></div>`;
}
function render(){ document.onkeydown = null; save(); renderInner(); const nav=$(".nav"), cur=$('.nav a[aria-current="page"]'); if (nav && cur && nav.scrollWidth>nav.clientWidth) nav.scrollLeft = cur.offsetLeft - nav.clientWidth/2 + cur.offsetWidth/2; }
function renderInner(){
  stopTimer();
  const app = $("#app");
  const r = route();
  if (S.session && r==="practice") {
    if (!S.session.done) { app.innerHTML = shell(viewSession()); bindSession(); startTimer(); return; }
    app.innerHTML = shell(viewResults()); return;
  }
  const v = {today:viewToday, cram:viewCram, hooks:viewHooks, code:viewCode, outline:viewOutline, study:viewStudy, compare:viewCompare, practice:viewPractice, bank:viewBank, progress:viewProgress}[r]();
  const banner = S.session && !S.session.done ? `<div class="confirm" style="border-color:var(--accent);background:var(--accent-soft)"><span><b>${esc(S.session.title)}</b> is in progress (question ${S.session.idx+1} of ${S.session.items.length})${S.session.duration?", and the timer is still running":""}.</span><a class="btn small primary" href="#practice">Resume</a></div>` : S.session && S.session.done ? `<div class="confirm" style="border-color:var(--accent);background:var(--accent-soft)"><span>Your ${esc(S.session.title)} results are ready.</span><a class="btn small primary" href="#practice">View results</a></div>` : "";
  app.innerHTML = shell(banner + v);
  if (S.session && !S.session.done) startTimer();
  if (r === "study" && S.openTopic) { const el = document.getElementById("topic-"+S.openTopic); if (el){ const det=el.querySelector("details.deep"); if(det) det.open=true; el.scrollIntoView({block:"start"}); } S.openTopic = null; }
}

// ---------- TODAY ----------
function viewToday(){
  const exam = new Date(S.data.examDate+"T00:00:00");
  const left = daysBetween(todayISO(), exam);
  const R = readiness();
  const days = planDays();
  const todayI = days.findIndex(d => iso(d.date) === iso(todayISO()));
  const cur = todayI >= 0 ? days[todayI] : null;
  const weakest = EXAM.domains.map(d=>({d, s:R.ds[d.id]})).filter(x=>x.s.seen>=5).sort((a,b)=>(a.s.right/a.s.seen)-(b.s.right/b.s.seen))[0];
  const last = S.data.attempts.filter(a=>a.mode==="mock").slice(-1)[0];
  let coach;
  if (!Object.keys(S.data.q).length) coach = `Take a <b>Quick 10</b> to find your starting point. After the drill, review your missed questions and open the linked Microsoft Learn articles.`;
  else if (R.coverage < 40) coach = `You've answered ${R.coverage}% of the bank. Try unseen questions to broaden your coverage. Keep drilling by domain.${weakest?` Weakest so far: <b>${esc(weakest.d.name)}</b> (${pct(weakest.s.right,weakest.s.seen)}%).`:""}`;
  else if (weakest && weakest.s.right/weakest.s.seen < .7) coach = `<b>${esc(weakest.d.name)}</b> is at ${pct(weakest.s.right,weakest.s.seen)}%. That's where points are leaking. Re-read its traps, run a drill on it, and do one hands-on lab before touching anything else.`;
  else coach = `You're in good shape across domains. Now build stamina: full timed mocks, and review every wrong answer until you can explain why each wrong option is wrong.`;
  if (last) coach += ` Last mock: <b>${last.score}%</b> weighted practice score.`;
  const ring = R.score==null ? "—" : R.score + "%";
  return `
  <div class="page-head"><div><div class="eyebrow">AZ-104 · Microsoft Azure Administrator</div><h1>Exam plan</h1></div>
    <div class="row"><label for="examDate" class="muted">Exam date</label><input type="date" id="examDate" value="${esc(S.data.examDate)}"></div></div>
  <div class="hero">
    <div class="card stack">
      <div class="spread"><div class="countdown"><span class="big num">${Math.max(left,0)}</span><span class="muted">${left===1?"day":"days"} to exam · ${exam.toLocaleDateString(undefined,{weekday:"long",day:"numeric",month:"long"})}</span></div></div>
      <p style="margin:0">${coach}</p>
      <div class="row">
        <button class="btn primary" data-start="mock">Start mock exam</button>
        <button class="btn" data-start="quick">Quick 10</button>
        <button class="btn" data-start="weak">Weak spots</button>
        <a class="btn ghost" href="#cram">Last-minute sheet</a>
      </div>
    </div>
    <div class="card stack">
      <div class="spread"><h3>Practice readiness</h3><span class="chip num">${R.coverage}% of bank seen</span></div>
      <div class="row" style="align-items:flex-end;gap:8px"><span style="font-family:var(--f-disp);font-size:2.4rem;font-weight:600;line-height:1" class="num ${R.score!=null?(R.score>=PRACTICE_TARGET?"pass":"fail"):""}">${ring}</span><span class="muted">Study target ${PRACTICE_TARGET}%</span></div>
      ${EXAM.domains.map(d=>{ const s=R.ds[d.id]; const p=s.seen?pct(s.right,s.seen):0; const cls=!s.seen?"":p>=80?"good":p>=65?"warn":"bad"; return `<div class="dom-row"><div class="stack" style="gap:4px"><div class="lbl"><span>${esc(d.name)} <span class="muted">${d.weight}</span></span></div><div class="meter ${cls}"><i style="width:${p}%"></i></div></div><div class="pct num">${s.seen?p+"%":"—"}</div></div>`; }).join("")}
      <p class="muted" style="margin:0;font-size:.8rem">Latest question credit, averaged within each attempted domain and weighted by the exam outline.</p>
    </div>
  </div>
  <div class="card">
    <div class="spread"><h2>${cur ? "Today" : left>0 ? "Study plan" : "Exam day"}</h2><span class="muted">${days[0]?.idx.some(i => String(i).startsWith("c")) ? "Final-week crunch plan · " : ""}${days.length} study days</span></div>
    ${cur ? planDayHTML(cur, true) : left<=0 ? `<p>Good luck. Skim the <a href="#cram">last-minute sheet</a> once, then stop studying.</p>` : ""}
  </div>
  ${days.length ? `<details class="deep"><summary>Full ${days.length}-day plan</summary><div class="deep-body">${days.map(d=>planDayHTML(d, iso(d.date)===iso(todayISO()))).join("")}</div></details>`:""}
  `;
}
function planDayHTML(day, isToday){
  const items = day.idx.map(i=>({i, p: typeof i==="string" ? CRUNCH[+i.slice(1)] : PLAN[i]}));
  const done = items.every(x=>S.data.plan[x.i]);
  return `<div class="plan-day ${isToday?"today":""} ${done?"done":""}"><div class="d">${fmtDay(day.date)}</div><div class="stack" style="gap:6px">
   ${items.map(({i,p})=>`<label class="inline"><input type="checkbox" data-plan="${i}" ${S.data.plan[i]?"checked":""}> <span class="t">${esc(p.t)}</span></label>
   <div class="row" style="gap:6px">${(p.topics||[]).map(t=>`<button class="btn small" data-topic="${t}">Study: ${esc(TOPIC[t].title.split(":")[0])}</button><button class="btn small" data-drill-topic="${t}">Drill</button>`).join("")}${p.mode?`<button class="btn small" data-start="${p.mode}">${{mock:"Start mock",weak:"Weak spots",quick:"Quick 10",case:"Case studies",cram:"Open sheet",code:"Code drill"}[p.mode]}</button>`:""}</div>
   ${p.lab?`<div class="lab">Hands-on: ${esc(p.lab)}</div>`:""}`).join("")}
  </div></div>`;
}

// ---------- CRAM ----------
function viewCram(){
  return `<div class="page-head"><div><div class="eyebrow">Read in 20 minutes</div><h1>Last-minute sheet</h1><p>Numbers, if-this-then-that patterns, and exam technique. Then the traps, grouped by topic.</p></div><button class="btn" data-start="quick">Quick 10</button></div>
  <div class="cram">${EXAM.cram.map(c=>`<div class="card"><h3>${esc(c.h)}</h3><ul>${c.items.map(i=>`<li>${esc(i)}</li>`).join("")}</ul></div>`).join("")}</div>
  <h2>Trap digest</h2>
  <div class="cram">${EXAM.domains.flatMap(d=>d.topics.map(t=>`<div class="card"><div class="eyebrow">${esc(d.name)}</div><h3 style="margin-bottom:6px">${esc(t.title)}</h3><ul>${t.traps.slice(0,4).map(x=>`<li>${x}</li>`).join("")}</ul><button class="btn ghost small" data-topic="${t.id}">All traps and details →</button></div>`)).join("")}</div>`;
}

// ---------- STUDY ----------
function viewStudy(){
  const f = S.studyFilter.trim().toLowerCase();
  const ts = topicStats();
  let topics;
  if (f) topics = Object.values(TOPIC).filter(t => (t.title+" "+t.traps.join(" ")+" "+t.summary.join(" ")+" "+strip(t.deep)).toLowerCase().includes(f));
  else topics = DOM[S.studyDomain].topics.map(t=>TOPIC[t.id]);
  return `<div class="page-head"><div><div class="eyebrow">5 domains · ${Object.keys(TOPIC).length} topics</div><h1>Study</h1><p>Each topic starts with the exam traps and a summary. Open "How it works" when a concept doesn't click.</p></div>
   <input type="search" id="studySearch" placeholder="Search topics (e.g. SAS, peering)" value="${esc(S.studyFilter)}" aria-label="Search topics"></div>
  ${f ? `<p class="muted">${topics.length} topic(s) match "${esc(S.studyFilter)}". <button class="btn ghost small" id="clearSearch">Clear</button></p>` :
  `<div class="dom-tabs" role="group" aria-label="Domain">${EXAM.domains.map(d=>`<button data-dom="${d.id}" aria-pressed="${S.studyDomain===d.id}">${esc(d.name)} <span class="muted">${d.weight}</span></button>`).join("")}</div>`}
  ${topics.map(t=>topicHTML(t, ts[t.id])).join("")}`;
}
function topicHTML(t, st){
  const acc = st && st.seen ? `<span class="chip ${pct(st.right,st.seen)>=80?"good":pct(st.right,st.seen)>=65?"":"bad"} num">${pct(st.right,st.seen)}% on ${st.seen}</span>` : `<span class="chip num">${st?st.total:0} questions</span>`;
  return `<article class="topic" id="topic-${t.id}">
  <div class="topic-head"><div><div class="eyebrow">${esc(DOM[t.d].name)}</div><h2>${esc(t.title)}</h2><div class="skills">${t.skills.map(esc).join(" · ")}</div></div>
   <div class="row">${acc}<button class="btn small primary" data-drill-topic="${t.id}">Drill this topic</button></div></div>
  <div class="topic-body">
   <div class="traps"><h4>Exam tips & tricky points</h4><ul>${t.traps.map(x=>`<li>${x}</li>`).join("")}</ul></div>
   <div class="sum"><h4>Summary</h4><ul>${t.summary.map(x=>`<li>${x}</li>`).join("")}</ul></div>
   <details class="deep"><summary>How it works: detailed explanation</summary><div class="deep-body"><div class="mini-wrap">${t.deep}</div></div></details>
   <div class="learn"><span class="muted">Microsoft Learn:</span>${t.learn.map(([n,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join("")}</div>
  </div></article>`;
}

// ---------- COMPARE ----------
function viewCompare(){
  const f = S.compareFilter;
  const tabs = [["all","All"], ...EXAM.domains.map(d=>[d.id,d.name])];
  const list = EXAM.tables.filter(t => f==="all" || t.d===f);
  return `<div class="page-head"><div><div class="eyebrow">${EXAM.tables.length} tables</div><h1>Compare</h1><p>Tiers, SKUs, and look-alike services side by side. The exam loves "lowest tier that supports X".</p></div></div>
  <div class="dom-tabs" role="group" aria-label="Filter">${tabs.map(([k,l])=>`<button data-cmp="${k}" aria-pressed="${f===k}">${esc(l)}</button>`).join("")}</div>
  ${list.map(t=>`<section class="stack"><div class="spread"><h2>${esc(t.title)}</h2><span class="chip">${esc(DOM[t.d].name)}</span></div>
   <div class="tbl-wrap"><table class="t"><thead><tr>${t.cols.map(c=>`<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${t.rows.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
   ${t.note?`<p class="muted" style="margin:0;font-size:.9rem">${esc(t.note)}</p>`:""}</section>`).join("")}`;
}

// ---------- HOOKS ----------
const GLOSS = {RG:"resource group",RGs:"resource groups",MG:"management group",MGs:"management groups",SP:"service principal",SPs:"service principals",
 DINE:"DeployIfNotExists",UDR:"user-defined route",UDRs:"user-defined routes",NVA:"network virtual appliance",PS:"PowerShell",CRR:"Cross Region Restore",
 ASR:"Azure Site Recovery",AMA:"Azure Monitor Agent",DCR:"data collection rule",ACI:"Azure Container Instances",ACR:"Azure Container Registry",
 LB:"load balancer",ILB:"internal load balancer",UD:"update domain",UDs:"update domains",FD:"fault domain",HNS:"hierarchical namespace",
 WORM:"write once, read many",CMK:"customer-managed key",ADE:"Azure Disk Encryption",SSE:"server-side encryption",RPO:"recovery point objective (max data loss)",
 RTO:"recovery time objective (time to recover)",GA:"Global Administrator",UAA:"User Access Administrator",MSI:"managed identity",KEDA:"Kubernetes event-driven autoscaling",
 MMA:"legacy Microsoft Monitoring Agent",ER:"ExpressRoute",P2S:"point-to-site VPN",FDID:"Front Door ID",SKU:"tier/size",DB:"database",VMSS:"VM scale set"};
function plain(html, seen){
  // expand each abbreviation once per hook, outside HTML tags and <code>
  return String(html).split(/(<code>[\s\S]*?<\/code>|<[^>]+>)/).map(seg => {
    if (!seg || seg.startsWith("<")) return seg;
    return seg.replace(/\b([A-Z]{2,5}s?)\b/g, (m) => { if (GLOSS[m] && !seen.has(m)) { seen.add(m); return `${m} <span class="gloss">(${GLOSS[m]})</span>`; } return m; });
  }).join("");
}
function hookTexts(h){ const seen = new Set(); return { bait: plain(h.bait, seen), truth: plain(h.truth, seen), cue: plain(h.cue, seen) }; }
function hookMiss(h){ let miss=0; h.qs.forEach(id => { const st=S.data.q[id]; if (st && st[3] < 1) miss++; }); return miss; }
function viewHooks(){
  const H = S.data.hooks || (S.data.hooks = {});
  const total = EXAM.hooks.length, mastered = EXAM.hooks.filter(h=>H[h.id]).length;
  const f = S.hookQ.trim().toLowerCase();
  let list = EXAM.hooks.filter(h => {
    const d = h.t==="exam" ? "exam" : TOPIC[h.t].d;
    if (S.hookD==="code") { if (!h.code) return false; }
    else if (S.hookD==="lim") { if (!h.lim) return false; }
    else if (S.hookD!=="all" && d!==S.hookD) return false;
    if (S.hookHide && H[h.id]) return false;
    if (S.hookWeak && !hookMiss(h)) return false;
    if (f && !strip(h.bait+" "+h.truth+" "+h.cue+" "+(TOPIC[h.t]?.title||"")).toLowerCase().includes(f)) return false;
    return true; });
  const missedN = EXAM.hooks.filter(h=>hookMiss(h)).length;
  const groups = [];
  const order = ["exam", ...EXAM.domains.flatMap(d=>d.topics.map(t=>t.id))];
  order.forEach(t => { const hs = list.filter(h=>h.t===t); if (hs.length) groups.push([t, hs]); });
  const tabs = [["all","All"],["exam","Exam technique"],["lim","Limits & exceptions"],["code","Code & commands"],...EXAM.domains.map(d=>[d.id,d.name])];
  return `<div class="page-head"><div><div class="eyebrow">${total} hooks · every question in the bank is linked to one</div><h1>Hooks</h1><p>Every trick the exam can play, in plain language: what you might think, what's actually true, and the words in a question that should warn you. Use Flashcards to test yourself, or the Revision sheet to read them all on one page.</p></div>
   <div class="stack" style="gap:6px;min-width:200px"><span class="muted num" style="font-size:.85rem">${mastered} of ${total} mastered</span><div class="meter good"><i style="width:${pct(mastered,total)}%"></i></div></div></div>
  <div class="dom-tabs" role="tablist">${[["cards","Flashcards"],["sheet","Revision sheet (all on one page)"]].map(([k,l])=>`<button data-hookview="${k}" aria-pressed="${S.hookView===k}">${l}</button>`).join("")}</div>
  <div class="dom-tabs" role="group" aria-label="Domain">${tabs.map(([k,l])=>`<button data-hookd="${k}" aria-pressed="${S.hookD===k}">${esc(l)}</button>`).join("")}</div>
  <div class="row">
   <input type="search" id="hookSearch" placeholder="Search hooks (e.g. archive, peering, swap)" value="${esc(S.hookQ)}" aria-label="Search hooks" style="flex:1;min-width:220px">
   <label class="inline"><input type="checkbox" id="hookQuiz" ${S.hookQuiz?"checked":""}> Quiz me (hide the answer)</label>
   <label class="inline"><input type="checkbox" id="hookHide" ${S.hookHide?"checked":""}> Hide mastered</label>
   <label class="inline"><input type="checkbox" id="hookWeak" ${S.hookWeak?"checked":""}> Only ones I've missed <span class="chip bad num">${missedN}</span></label>
  </div>
  ${S.hookView==="sheet" ? sheetHTML(groups, H) : groups.length ? groups.map(([t,hs]) => `<section class="stack" style="gap:10px">
    <div class="spread"><h2>${t==="exam" ? "Exam technique" : esc(TOPIC[t].title)}</h2>${t!=="exam"?`<span class="chip">${esc(DOM[TOPIC[t].d].name)}</span>`:""}</div>
    <div class="hooks">${hs.map(h => hookHTML(h, H)).join("")}</div></section>`).join("") : `<div class="empty">No hooks match these filters.</div>`}`;
}
function sheetHTML(groups, H){
  if (!groups.length) return `<div class="empty">No hooks match these filters.</div>`;
  let n = 0;
  const body = groups.map(([t,hs]) => `<section class="sheet-sec"><h2>${t==="exam" ? "Exam technique" : esc(TOPIC[t].title)}</h2>
    <ol class="sheet" start="${n+1}">${hs.map(h => { n++; const x = hookTexts(h); return `<li class="${H[h.id]?"done":""}">
      <div class="sh-think"><span class="sh-k">You might think</span> ${x.bait}</div>
      <div class="sh-rule"><span class="sh-k">Actually</span> ${x.truth}</div>
      <div class="sh-cue"><span class="sh-k">Watch for</span> ${x.cue}</div></li>`; }).join("")}</ol></section>`).join("");
  return `<div class="row"><button class="btn small" id="copySheet">Copy this sheet as text</button><span class="muted" style="font-size:.85rem">${n} hooks shown. Filters and search apply. Ticked hooks are greyed.</span></div>${body}`;
}
function sheetText(){
  return [...document.querySelectorAll(".sheet-sec")].map(sec => sec.querySelector("h2").textContent.toUpperCase() + "\n" +
    [...sec.querySelectorAll("li")].map((li,i) => `${li.parentElement.start + i}. THINK: ${li.querySelector(".sh-think").innerText.replace(/^You might think\s*/,"")}\n   ACTUALLY: ${li.querySelector(".sh-rule").innerText.replace(/^Actually\s*/,"")}\n   WATCH FOR: ${li.querySelector(".sh-cue").innerText.replace(/^Watch for\s*/,"")}`).join("\n")).join("\n\n");
}
function hookHTML(h, H){
  const miss = hookMiss(h); const hidden = S.hookQuiz && !S.hookShown[h.id]; const x = hookTexts(h);
  return `<article class="hook ${H[h.id]?"done":""}" id="hook-${h.id}">
   ${h.code||h.lim?`<div class="row" style="gap:6px">${h.code?`<span class="chip acc">code</span>`:""}${h.lim?`<span class="chip acc">limit / exception</span>`:""}</div>`:""}
   <div class="hook-row trap"><span class="hook-lbl">You might think</span><div>${x.bait}</div></div>
   ${hidden ? `<button class="btn small" data-hookshow="${h.id}">Show what's actually true</button>` : `<div class="hook-row truth"><span class="hook-lbl">Actually</span><div>${x.truth}</div></div>
   <div class="hook-row cue"><span class="hook-lbl">Watch for</span><div>${x.cue}</div></div>`}
   <div class="spread" style="gap:8px"><div class="row" style="gap:6px">
     <button class="btn small" data-hookdrill="${h.id}">Drill ${h.qs.length} question${h.qs.length>1?"s":""}</button>
     ${h.t!=="exam"?`<button class="btn ghost small" data-topic="${h.t}">Topic</button>`:""}
     ${miss?`<span class="chip bad">missed ${miss}×</span>`:""}</div>
    <label class="inline"><input type="checkbox" data-hookdone="${h.id}" ${H[h.id]?"checked":""}> Got it</label></div>
  </article>`;
}

// ---------- CODE ----------
function viewCode(){
  const nQ = EXAM.questions.filter(isCode).length;
  const tabs = [["all","All"],...EXAM.domains.map(d=>[d.id,d.name])];
  const f = S.codeQ.trim().toLowerCase();
  const L = S.codeLang;
  const list = EXAM.code.filter(c => (S.codeD==="all" || c.d===S.codeD) && (!f || (c.task+" "+(c.cli||"")+" "+(c.ps||"")+" "+(c.bicep||"")+" "+(c.note||"")).toLowerCase().includes(f)));
  const block = (lang, label, code) => code && L[lang] ? `<div class="code-block"><div class="code-lbl ${lang}">${label}</div><pre>${esc(code)}</pre></div>` : "";
  return `<div class="page-head"><div><div class="eyebrow">Azure CLI · Az PowerShell · Bicep</div><h1>Code</h1><p>The exam shows commands and templates, then asks what they do, what's missing, or which line to complete. Each task shows the CLI, PowerShell, and Bicep forms side by side, with the trap underneath.</p></div>
   <div class="row"><button class="btn primary" data-start="code">Code drill (${nQ} questions)</button></div></div>
  <div class="dom-tabs" role="tablist">${[["tasks","Commands by task"],["rules","Syntax rules"]].map(([k,l])=>`<button data-codeview="${k}" aria-pressed="${S.codeView===k}">${l}</button>`).join("")}</div>
  ${S.codeView==="rules" ? `<div class="grid g3">${EXAM.codeRules.map(r=>`<div class="card stack"><h3>${esc(r.h)}</h3><ul style="margin:0;padding-left:1.1em;display:flex;flex-direction:column;gap:8px">${r.items.map(i=>`<li>${i}</li>`).join("")}</ul></div>`).join("")}</div>` : `
  <div class="dom-tabs" role="group" aria-label="Domain">${tabs.map(([k,l])=>`<button data-coded="${k}" aria-pressed="${S.codeD===k}">${esc(l)}</button>`).join("")}</div>
  <div class="row"><input type="search" id="codeSearch" placeholder="Search commands (e.g. peering, slot, lock)" value="${esc(S.codeQ)}" aria-label="Search commands" style="flex:1;min-width:220px">
   ${[["cli","Azure CLI"],["ps","PowerShell"],["bicep","Bicep"]].map(([k,l])=>`<label class="inline"><input type="checkbox" data-codelang="${k}" ${L[k]?"checked":""}> ${l}</label>`).join("")}</div>
  ${list.length ? list.map(c => `<article class="card stack code-task">
    <div class="spread"><div><div class="eyebrow">${esc(DOM[c.d].name)} · ${esc(TOPIC[c.t].title.split(":")[0])}</div><h3>${esc(c.task)}</h3></div>
     <div class="row" style="gap:6px"><button class="btn small" data-code-drill="${c.t}">Code drill: topic</button><button class="btn ghost small" data-topic="${c.t}">Topic</button></div></div>
    <div class="code-grid">${block("cli","Azure CLI",c.cli)}${block("ps","PowerShell",c.ps)}${block("bicep","Bicep",c.bicep)}</div>
    ${c.note?`<div class="hook-inline"><b>Trap:</b> ${esc(c.note)}</div>`:""}</article>`).join("") : `<div class="empty">No commands match.</div>`}`}`;
}

// ---------- OUTLINE / COVERAGE ----------
function viewOutline(){
  const nB = Object.keys(BULLET).length;
  let practised = 0;
  const bStat = {}; Object.entries(SKQ).forEach(([b,set]) => { let seen=0,right=0; set.forEach(id=>{ const st=S.data.q[id]; if(st){seen++; if(st[3]) right++;} }); bStat[b]={n:set.size, seen, right}; if (seen) practised++; });
  return `<div class="page-head"><div><div class="eyebrow">Official skills outline · 17 April 2026</div><h1>Exam outline</h1><p>Every bullet Microsoft lists for AZ-104, with the number of questions mapped to it and your accuracy. Mock exams follow the domain weights and spread questions across these bullets.</p></div><span class="chip num">${practised}/${nB} bullets practised</span></div>
  ${EXAM.domains.map(d => `<section class="stack"><div class="spread"><h2>${esc(d.full)}</h2><span class="chip acc">${d.weight} of exam</span></div>
   ${EXAM.outline.map((o,si)=>({o,si})).filter(x=>x.o.d===d.id).map(({o,si}) => `<div class="card stack" style="gap:8px">
     <div class="spread"><h3>${esc(o.sub)}</h3><button class="btn small" data-drill-si="${si}">Drill this area</button></div>
     <div class="tbl-wrap"><table class="t"><thead><tr><th>Skill</th><th>Questions</th><th>Your accuracy</th><th></th></tr></thead><tbody>
     ${o.bullets.map(b => { const st=bStat[b.id]; const p=st.seen?pct(st.right,st.seen):null;
       return `<tr><td style="font-weight:500">${esc(b.text)}</td><td class="num">${st.n}</td><td class="num">${p==null?`<span class="muted">not yet</span>`:`<span class="${p>=80?"pass":p<65?"fail":""}">${p}%</span> <span class="muted">(${st.seen}/${st.n})</span>`}</td><td><button class="btn small" data-drill-sk="${b.id}">Drill</button></td></tr>`; }).join("")}
     </tbody></table></div></div>`).join("")}</section>`).join("")}`;
}

// ---------- PRACTICE: setup ----------
// Verified course test IDs; local companion items use independently authored scenarios.
const COURSE_TESTS = [
  {quiz:"6611849", topics:"Blob access conditions and registry roles", extra:["i45","s01","c34","s38","i14","c05","s18"]},
  {quiz:"6611853", topics:"Azure Files, resource locks and alert actions", extra:["s30","m07","i28","s60","m22","i53","m21"]},
  {quiz:"6625373", topics:"Peering, effective access and deployment slots", extra:["n17","n06","c48","n34","c40","n08","s26"]},
  {quiz:"6628409", topics:"Templates, health probes and monitoring", extra:["c03","k16","n39","n42","m09","c09","n36"]},
  {quiz:"6631859", topics:"Flow logs, encryption scopes and VM insights", extra:["m13","m41","s50","s18","m38","m30","m23"]},
  {quiz:"6659019", topics:"Blob lifecycle, replication and web app networking", extra:["s28","s48","c51","s33","s23","c85","s17"]}
];
function courseUrl(index){ return "https://www.udemy.com/course/microsoft-azure-administrator-az-104-practice-tests-latest/learn/quiz/" + COURSE_TESTS[index].quiz + "#overview"; }
function unansweredQuestions(){
  return EXAM.questions.filter(q => !S.data.q[q.id]);
}

function unansweredBatch(){
  const groups = new Map();
  for (const q of unansweredQuestions()) {
    const key = q.caseId ? "case:" + q.caseId : q.type === "yn" ? "series:" + q.group : q.id;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(q);
  }

  const items = [];
  for (const group of shuffle([...groups.values()])) {
    if (items.length + group.length > 10) continue;
    if (group[0].type === "yn") group.sort((a,b) => a.gi - b.gi);
    items.push(...group.map(q => q.id));
    if (items.length === 10) break;
  }
  return items;
}

function viewPractice(){
  const remaining = unansweredQuestions().length;
  const weakN = weakPool().length;
  const flagN = S.data.flags.length;
  const mockSeen = previousMockIds();
  return `<div class="page-head"><div><div class="eyebrow">${EXAM.questions.length} reviewed questions</div><h1>Practice</h1><a class="btn primary" href="patrol.html?desk">Play Fallout V.A.T.S.</a><p>Mock exams are timed. Scores and explanations appear after submission.</p></div></div>
  <div class="grid g2">
   <div class="card mode"><h3>Mock exam <span class="chip acc">2 min per question</span></h3><p class="muted" style="margin:0">At least 50 questions per mock. Each question appears once per mock cycle, including skipped questions. Available case studies and Yes/No series stay together. The timer allows two minutes per question. <strong>${EXAM.questions.filter(q=>!mockSeen.has(q.id)).length} questions left this cycle.</strong></p><div class="row"><button class="btn primary" data-start="mock">Start mock</button></div></div>
   <div class="card mode">
    <h3>Unanswered Only <span class="chip num">${remaining} of ${EXAM.questions.length} left</span></h3>
    <p class="muted" style="margin:0">${remaining ? "Practice up to 10 questions with instant feedback. Skipped questions stay eligible. Related case study and Yes/No questions stay together." : "You've answered every question in the bank."}</p>
    <div><button class="btn primary" data-start="unanswered" ${remaining ? "" : "disabled"}>Start unanswered</button></div>
   </div>
   <div class="card mode"><h3>Domain drill <span class="chip">instant feedback</span></h3>
    <div class="row"><select id="drillDom" aria-label="Domain"><option value="all">All domains</option>${EXAM.domains.map(d=>`<option value="${d.id}">${esc(d.name)}</option>`).join("")}</select>
    <select id="drillTopic" aria-label="Topic"><option value="all">All topics</option>${Object.values(TOPIC).map(t=>`<option value="${t.id}" data-d="${t.d}">${esc(t.title)}</option>`).join("")}</select></div>
    <div class="row"><select id="drillN" aria-label="Number of questions"><option>10</option><option selected>20</option><option>30</option><option value="999">All</option></select>
    <label class="inline"><input type="checkbox" id="drillUnseen"> Unseen first</label></div>
    <div><button class="btn primary" id="startDrill">Start drill</button></div></div>
   <div class="card mode"><h3>Exhibit drill <span class="chip acc">exam-style</span></h3><p class="muted" style="margin:0">Read a resource exhibit and answer questions about it: a table of users, VNets, rules, or accounts, then Yes/No statements or a 'minimum number' question.</p><div><button class="btn" data-start="exhibit">Start</button></div></div>
   <div class="card mode"><h3>Code snippets <span class="chip acc">CLI · PS · Bicep</span></h3><p class="muted" style="margin:0">30 random command/template questions: read a snippet, fill the blank, spot the missing line.</p><div class="row"><button class="btn" data-start="code">Start</button><a class="btn ghost" href="#code">Command reference</a></div></div>
   <div class="card mode"><h3>Weak spots <span class="chip num">${weakN}</span></h3><p class="muted" style="margin:0">Questions you got wrong on your latest try, plus unseen questions from your weakest domain.</p><div><button class="btn" data-start="weak" ${weakN?"":"disabled"}>Start</button></div></div>
   <div class="card mode"><h3>Timed practice</h3><p class="muted" style="margin:0">Review and change answers before submission. Explanations unlock at the end. The clock continues if you leave the page.</p>
    <label>Session <select id="timedLength"><option value="10">10 questions · 18 minutes</option><option value="30">30 questions · 54 minutes</option><option value="90">90 questions · 160 minutes (course pace)</option></select></label>
    <div><button class="btn primary" id="startTimed">Start timed practice</button></div></div>
   <div class="card mode"><h3>Course companion</h3><label>Udemy test <select id="courseTest">${COURSE_TESTS.map((test,i)=>`<option value="${i}">Test ${i+1} · ${EXAM.practiceForms[i].length} questions · ${Math.round(EXAM.practiceForms[i].length * 160 / 90)} min · ${esc(test.topics)}</option>`).join("")}</select></label><p class="muted" style="margin:0">Each local form has its own question set. Timed exams reveal explanations after submission.</p><div class="row"><button class="btn primary" id="courseTimed">Start timed exam</button><button class="btn" id="coursePractice">Practice full test</button><button class="btn" id="startCompanion">10-question drill</button><a class="btn" id="courseLink" target="_blank" rel="noopener noreferrer" href="${courseUrl(0)}">Open Udemy test ↗</a></div></div>
   <div class="card mode"><h3>Quick 10</h3><p class="muted" style="margin:0">Ten mixed questions with instant feedback. Good for a coffee break or the exam morning.</p><div><button class="btn" data-start="quick">Start</button></div></div>
   <div class="card mode"><h3>Case studies <span class="chip num">${EXAM.cases.length}</span></h3><p class="muted" style="margin:0">Read the company requirements and exhibits, then review your answers after submission.</p><div class="row">${EXAM.cases.map(c=>`<button class="btn small" data-case="${c.id}">${esc(c.title)}</button>`).join("")}</div></div>
   <div class="card mode"><h3>Marked for review <span class="chip num">${flagN}</span></h3><p class="muted" style="margin:0">Questions you flagged during practice.</p><div><button class="btn" data-start="flagged" ${flagN?"":"disabled"}>Start</button></div></div>
  </div>
  <p class="muted" style="font-size:.88rem">Keyboard: <span class="kbd">1</span>–<span class="kbd">5</span> select an option, <span class="kbd">Enter</span> check or next, <span class="kbd">M</span> mark for review.</p>`;
}
function viewBank(){
  return `<div class="page-head"><div><div class="eyebrow">${EXAM.questions.length} questions</div><h1>Question bank</h1></div></div>
    <div class="row"><input type="search" id="bankSearch" aria-label="Search question text or ID" placeholder="Search question text or ID">
    <select id="bankDomain" aria-label="Filter by domain"><option value="">All domains</option>${EXAM.domains.map(d=>`<option value="${d.id}">${esc(d.name)}</option>`).join("")}</select></div>
    <div id="bankList">${bankRows("", "")}</div>`;
}
function bankRows(term, domain){
  const words = term.trim().toLowerCase();
  const hits = EXAM.questions.filter(q => (!domain || q.d === domain) && (q.id + " " + strip(q.stem) + " " + strip(q.q)).toLowerCase().includes(words));
  return `<p class="muted">${hits.length} matching questions</p>` + hits.map(q=>{
    const stat = S.data.q[q.id];
    const status = stat ? stat[3] === 1 ? "Correct" : "Revisit" : "Unseen";
    return `<details class="deep"><summary><span class="chip">${esc(q.id)}</span> ${esc(strip(q.q).slice(0,140))}</summary>
    <div class="deep-body"><p class="muted">${esc(DOM[q.d].name)} · ${esc(TOPIC[q.t].title)} · ${status}</p>
    ${q.stem ? `<p>${q.stem}</p>` : ""}${q.q}<div class="row"><button class="btn primary" data-single="${q.id}">Practice this question</button></div></div></details>`;
  }).join("");
}
function filterBank(){
  $("#bankList").innerHTML = bankRows($("#bankSearch").value, $("#bankDomain").value);
}
function weakPool(){
  const wrong = EXAM.questions.filter(q => { const s=S.data.q[q.id]; return s && s[3] < 1; }).map(q=>q.id);
  const ds = domainStats();
  const weakD = EXAM.domains.map(d=>({id:d.id, s:ds[d.id]})).filter(x=>x.s.seen).sort((a,b)=>(a.s.right/a.s.seen)-(b.s.right/b.s.seen))[0];
  let unseen = [];
  if (weakD) unseen = shuffle(EXAM.questions.filter(q=>q.d===weakD.id && !S.data.q[q.id] && !q.caseId).map(q=>q.id)).slice(0, 10);
  return [...new Set([...wrong, ...unseen])];
}

// ---------- session builders ----------
function newSession(o){
  if (!o.items.length) { toast("No questions available for this selection."); return; }
  if (S.session && !S.session.done) {
    toast("Finish your current session before starting another.");
    go("practice"); return;
  }
  const s = { mode:o.mode, title:o.title, items:o.items, sections:o.sections || [{name:"Questions", start:0, end:o.items.length, noBack:false}],
    idx:0, answers:{}, marked:{}, checked:{}, perm:{}, pool:{}, instant:!!o.instant, startTs:Date.now(), duration:o.duration||0, done:false, caseTab:0, secLocked:0, confirmLeave:false, showGrid:false };
  s.items.forEach(id => { const q=Qget(id); if(!q) return;
    if (q.type==="s"||q.type==="m") s.perm[id] = shuffle(q.o.map((_,i)=>i));
    if (q.type==="o") s.pool[id] = shuffle(q.items.concat(q.pool||[])); });
  S.session = s; save(); go("practice"); window.scrollTo(0,0);
}
function startCourseForm(index, timed){
  const questions = EXAM.practiceForms[index].map(Qget);
  const standard = shuffle(questions.filter(q => !q.caseId && q.type !== "yn"));
  const series = questions.filter(q => q.type === "yn");
  const cases = questions.filter(q => q.caseId);
  const items = [], sections = [];
  function section(name, rows, noBack){
    if (!rows.length) return;
    const start = items.length;
    items.push(...rows.map(q => q.id));
    sections.push({name, start, end:items.length, noBack});
  }
  section("Standalone questions", standard, false);
  for (const group of new Set(series.map(q => q.group))) {
    section("Yes/No series", series.filter(q => q.group === group).sort((a,b)=>a.gi-b.gi), true);
  }
  section("Case study", cases, false);
  const minutes = Math.round(items.length * 160 / 90);
  newSession({mode:timed ? "courseTimed" : "coursePractice",title:"Local test " + (index+1) + (timed ? " · timed" : " · practice"),items,sections,instant:!timed,duration:timed ? minutes * 60000 : 0});
}
function previousMockIds(){
  const used = new Set();
  for (const attempt of S.data.attempts) {
    if (attempt.mode === "mock" && attempt.ts >= (S.data.mockCycleStart || 0))
      for (const id of attempt.items || []) used.add(id);
  }
  return used;
}
function startMode(mode, opt={}){
  const base = EXAM.questions.filter(q => !q.caseId && q.type!=="yn");
  if (mode==="mock"){
    if (S.session && !S.session.done) { toast("Finish your current session before starting another."); return; }
    let seen = previousMockIds();
    let fresh = EXAM.questions.filter(q => !seen.has(q.id));
    const carry = new Set();
    if (fresh.length < 50) {
      const message = fresh.length
        ? "Only " + fresh.length + " unused questions remain. Start a new cycle with those questions plus previously used questions?"
        : "You've used every mock question. Start a new cycle and keep your previous scores?";
      if (!window.confirm(message)) return;
      fresh.forEach(q=>carry.add(q.id));
      S.data.mockCycleStart = Date.now();
      seen = new Set();
      fresh = EXAM.questions;
    }
    const examsLeft = Math.floor(fresh.length / 50);
    const TOTAL = Math.floor(fresh.length / examsLeft);
    const sumW = EXAM.domains.reduce((sum,d)=>sum+d.w,0);
    const units = new Map();
    for (const q of fresh) {
      if (!q.caseId && q.type!=="yn") continue;
      const key = q.caseId || q.group;
      if (!units.has(key)) units.set(key, []);
      units.get(key).push(q);
    }
    const sections = [], grouped = [];
    for (const kind of ["series","case"]) {
      const series = kind==="series";
      const candidates = shuffle([...units.values()].filter(rows=>series ? rows[0].type === "yn" : Boolean(rows[0].caseId)));
      const preferred = candidates.filter(rows=>rows.some(q=>carry.has(q.id)));
      const selected = carry.size ? preferred : candidates.slice(0,Math.ceil(candidates.length/examsLeft));
      for (const rows of selected) {
        if (series) rows.sort((a,b)=>a.gi-b.gi);
        const ids = rows.filter(q=>!carry.size || carry.has(q.id)).map(q=>q.id);
        const title = series ? "Yes/No series" : EXAM.cases.find(c=>c.id===rows[0].caseId).title;
        sections.push({name:title, ids, noBack:series});
        grouped.push(...ids);
      }
    }
    const reserved = base.filter(q=>carry.has(q.id)).map(q=>q.id);
    const fixedByD = {};
    for (const id of [...grouped,...reserved]) {
      const d = Qget(id).d;
      fixedByD[d] = (fixedByD[d] || 0)+1;
    }
    const quotas = Object.fromEntries(EXAM.domains.map(d => [d.id, fixedByD[d.id] || 0]));
    for (let i = grouped.length + reserved.length; i < TOTAL; i++) {
      const deficit = d => TOTAL * d.w / sumW - quotas[d.id];
      const next = EXAM.domains.reduce((a,b) => deficit(a) >= deficit(b) ? a : b);
      quotas[next.id]++;
    }
    const used = new Set(reserved); let items = reserved.slice();
    EXAM.domains.forEach(d => {
      const need = quotas[d.id] - (fixedByD[d.id] || 0);
      const pool = base.filter(q=>q.d===d.id && !seen.has(q.id));
      const ranks = new Map(pool.map(q => [q.id, (S.data.q[q.id] ? 1 : 0) + Math.random()*0.5 - (q.ex ? 0.35 : 0)]));   // unseen first, exhibit-style favoured
      const byB = EXAM.outline.filter(o=>o.d===d.id).flatMap(o=>o.bullets.map(b=>b.id))
        .map(b => pool.filter(q=>bulletsOf(q).includes(b)).sort((x,y)=>ranks.get(x.id)-ranks.get(y.id)));
      const extra = pool.filter(q=>!bulletsOf(q).length).sort((x,y)=>ranks.get(x.id)-ranks.get(y.id));
      if (extra.length) byB.push(extra);
      const order = shuffle(byB.map((_,i)=>i));
      let picked = 0, guard = 0;
      while (picked < need && guard++ < 500) {
        let progress = false;
        for (const i of order) { if (picked>=need) break; const list = byB[i]; while (list.length && used.has(list[0].id)) list.shift(); if (list.length){ const q=list.shift(); used.add(q.id); items.push(q.id); picked++; progress=true; } }
        if (!progress) break;
      }
    });
    const remaining = shuffle(base.filter(q=>!seen.has(q.id) && !used.has(q.id)));
    items.push(...remaining.slice(0,TOTAL-grouped.length-items.length).map(q=>q.id));
    // Imported histories can leave mostly case questions. Keep the next group together.
    if (items.length + grouped.length < TOTAL) {
      const selected = new Set(grouped);
      for (const rows of units.values()) {
        if (rows.some(q=>selected.has(q.id))) continue;
        const series = rows[0].type==="yn";
        if (series) rows.sort((a,b)=>a.gi-b.gi);
        const ids = rows.map(q=>q.id);
        const name = series ? "Yes/No series" : EXAM.cases.find(c=>c.id===rows[0].caseId).title;
        sections.push({name,ids,noBack:series});
        grouped.push(...ids);
        if (items.length+grouped.length>=TOTAL) break;
      }
      items = items.slice(0,Math.max(reserved.length,TOTAL-grouped.length));
    }
    const all = [], ranges = [];
    if (items.length) sections.unshift({name:"Standalone questions", ids:shuffle(items), noBack:false});
    for (const {name,ids,noBack} of sections) {
      const start = all.length;
      all.push(...ids);
      ranges.push({name,start,end:all.length,noBack});
    }
    newSession({mode, title:"Mock exam", items:all, duration:all.length*2*60000, sections:ranges});
   } else if (mode==="timed"){
    const minutes = {10:18, 30:54, 90:160}[opt.n];
    if (!minutes) return;
    const items = shuffle(base).slice(0, opt.n).map(q => q.id);
    newSession({mode, title:"Timed practice · " + items.length, items, duration:minutes * 60000});
  } else if (mode==="unanswered"){
    newSession({mode, title:"Unanswered Only", items:unansweredBatch(), instant:true});
  } else if (mode==="quick"){
    newSession({mode, title:"Quick 10", items:shuffle(base).sort((a,b) => Number(!!S.data.q[a.id])-Number(!!S.data.q[b.id])).slice(0,10).map(q=>q.id), instant:true});
  } else if (mode==="weak"){
    const ids = shuffle(weakPool()).slice(0,30);
    if (!ids.length) { toast("No weak spots yet. Answer some questions first."); return; }
    newSession({mode, title:"Weak spots", items:ids, instant:true});
  } else if (mode==="flagged"){
    const ids = S.data.flags.filter(id=>Qget(id));
    if (!ids.length) { toast("Nothing marked for review."); return; }
    newSession({mode, title:"Marked for review", items:ids, instant:true});
  } else if (mode==="case"){
    const c = EXAM.cases.find(x=>x.id===opt.caseId) || EXAM.cases[0];
    newSession({mode, title:`Case study: ${c.title}`, items:EXAM.questions.filter(q=>q.caseId===c.id).map(q=>q.id), instant:false});
  } else if (mode==="drill"){
    let pool = EXAM.questions.filter(q => !q.caseId);
    if (opt.d && opt.d!=="all") pool = pool.filter(q=>q.d===opt.d);
    if (opt.t && opt.t!=="all") pool = pool.filter(q=>q.t===opt.t);
    if (opt.sk) pool = pool.filter(q=>bulletsOf(q).includes(opt.sk));
    if (opt.si != null) { const bs = EXAM.outline[opt.si].bullets.map(b=>b.id); pool = pool.filter(q=>bulletsOf(q).some(b=>bs.includes(b))); }
    // keep yes/no series intact and in order
    const singles = pool.filter(q=>q.type!=="yn");
    const groups = [...new Set(pool.filter(q=>q.type==="yn").map(q=>q.group))];
    let units = singles.map(q=>[q.id]).concat(groups.map(g=>EXAM.questions.filter(q=>q.group===g).sort((a,b)=>a.gi-b.gi).map(q=>q.id)));
    units = shuffle(units);
    if (opt.unseen) units.sort((a,b)=>(S.data.q[a[0]]?1:0)-(S.data.q[b[0]]?1:0));
    const n = +opt.n || 20; let items=[];
    for (const u of units){ if (items.length>=n) break; items.push(...u); }
    if (!items.length){ toast("No questions match that filter."); return; }
    newSession({mode, title: opt.sk ? `Skill: ${BULLET[opt.sk].text}` : opt.si!=null ? `Skill area: ${EXAM.outline[opt.si].sub}` : opt.t && opt.t!=="all" ? `Drill: ${TOPIC[opt.t].title}` : opt.d && opt.d!=="all" ? `Drill: ${DOM[opt.d].name}` : "Drill: all domains", items, instant:true});
  } else if (mode==="exhibit"){
    const ids = shuffle(EXAM.questions.filter(q=>q.ex && !q.caseId)).slice(0,25).map(q=>q.id);
    newSession({mode:"drill", title:"Exhibit drill (exam-style tables)", items:ids, instant:true});
  } else if (mode==="code"){
    let pool = EXAM.questions.filter(q => isCode(q) && !q.caseId && q.type!=="yn");
    if (opt.t) pool = pool.filter(q=>q.t===opt.t);
    const ids = shuffle(pool).slice(0, opt.t ? 999 : 30).map(q=>q.id);
    if (!ids.length){ toast("No code questions for this topic yet."); return; }
    newSession({mode:"drill", title: opt.t ? `Code drill: ${TOPIC[opt.t].title.split(":")[0]}` : "Code snippets drill", items:ids, instant:true});
  } else if (mode==="cram"){ go("cram"); }
}

// ---------- scoring ----------
function scoreQ(q, r){
  if (r==null) return 0;
  switch(q.type){
    case "s": case "yn": return r===q.a ? 1 : 0;
    case "m": { const A=new Set(q.a); let good=0,bad=0; (r||[]).forEach(i=>A.has(i)?good++:bad++); return Math.max(0,(good-bad)/A.size); }
    case "h": { let c=0; q.parts.forEach((p,i)=>{ if (r[i]===p.a) c++; }); return c/q.parts.length; }
    case "o": return r.length === q.items.length && q.items.every((item,i) => r[i] === item) ? 1 : 0;
  }
  return 0;
}
const answered = (q,r) => r!=null && !(Array.isArray(r) && (r.length===0 || (q.type==="h" && r.every(x=>x==null||x<0))));

// ---------- session view ----------
function curSection(s){ return s.sections.find(x=>s.idx>=x.start && s.idx<x.end) || s.sections[0]; }
function viewSession(){
  const s = S.session; const id = s.items[s.idx]; const q = Qget(id);
  const sec = curSection(s); const secI = s.sections.indexOf(sec);
  const inSeries = q.type==="yn";
  const r = s.answers[id];
  const checked = s.instant && s.checked[id];
  const nAns = s.items.filter(i=>answered(Qget(i), s.answers[i])).length;
  const timer = s.duration ? `<span class="muted num">${nAns}/${s.items.length} answered</span><span class="timer num" id="timer">${fmtLeft(s)}</span>` : `<span class="muted num">${nAns}/${s.items.length} answered</span>`;
  const qNum = s.idx+1;
  const canPrev = s.idx>sec.start && !sec.noBack && !(s.instant && inSeries);
  const isLastInSec = s.idx === sec.end-1;
  const isLast = s.idx === s.items.length-1;
  let caseHTML = "";
  if (q.caseId){ const c = EXAM.cases.find(x=>x.id===q.caseId);
    caseHTML = `<div class="card"><div class="spread"><h3>${esc(c.title)}</h3><span class="chip">Case study</span></div>
     <div class="case-tabs" role="tablist">${c.tabs.map((t,i)=>`<button role="tab" aria-selected="${s.caseTab===i}" data-ctab="${i}">${esc(t[0])}</button>`).join("")}</div>
     <div class="case-body">${c.tabs[s.caseTab][1]}</div></div>`; }
  const grid = s.showGrid ? gridHTML(s, sec) : "";
  const leave = s.confirmLeave ? `<div class="confirm"><span>${isLast ? "Submit the exam? You can't change answers afterwards." : "You're leaving this section. You can't return to it."}${unansweredIn(s,sec)?` ${unansweredIn(s,sec)} unanswered in this section.`:""}</span><button class="btn small primary" data-act="leave-yes">${isLast?"Submit":"Continue"}</button><button class="btn small" data-act="leave-no">Stay</button></div>` : "";
  return `
  <div class="exam-bar"><div class="row" style="gap:12px"><b>${esc(s.title)}</b><span class="muted num">Question ${qNum} of ${s.items.length}</span>${s.sections.length>1?`<span class="chip">${esc(sec.name)}</span>`:""}</div>
   <div class="row">${timer}${s.mode==="mock" ? `<a class="btn small" href="https://learn.microsoft.com/" target="_blank" rel="noopener">Microsoft Learn</a>` : ""}<button class="btn small" data-act="grid">${s.showGrid?"Hide":"Review"} list</button><button class="btn small" data-act="end">End</button></div></div>
  ${s.confirmEnd ? `<div class="confirm"><span>End now? ${s.instant?"Your answers are saved. Unanswered questions earn zero points in this attempt.":"Unanswered questions count as wrong."}</span><button class="btn small primary" data-act="end-yes">End and score</button><button class="btn small" data-act="end-no">Keep going</button></div>`:""}
  ${grid}${caseHTML}
  <div class="qcard" id="qcard">
   <div class="spread"><div class="row" style="gap:6px"><span class="chip">${esc(DOM[q.d]?.name||"")}</span><span class="chip">${esc(TOPIC[q.t]?.title.split(":")[0]||"")}</span>${isCode(q)?`<span class="chip acc">code</span>`:""}${q.ex?`<span class="chip acc">exhibit</span>`:""}${typeLabel(q)}</div>
    <label class="inline"><input type="checkbox" data-act="mark" ${s.marked[id]?"checked":""}> Mark for review</label></div>
   ${inSeries ? `<div class="series-note"><b>Note:</b> This question is part of a series that presents the same scenario (${q.gi+1} of ${q.gn}). Each question has a unique solution that might meet the goal. <b>You can't return to it after you answer.</b></div><div class="scenario qtext">${q.stem}</div><div class="qtext"><b>Solution:</b> ${q.q}</div><div class="qtext">Does this meet the goal?</div>` : `<div class="qtext">${q.q}</div>`}
   ${renderInput(q, r, checked, s)}
   ${checked ? feedbackHTML(q, r) : ""}
   ${leave}
   <div class="spread">
    <button class="btn" data-act="prev" ${canPrev?"":"disabled"}>← Previous</button>
    <div class="row">
     ${s.instant && !checked ? `<button class="btn primary" data-act="check" ${answered(q,r)?"":"disabled"}>Check answer</button>` : `<button class="btn primary" data-act="next">${isLast?"Finish":isLastInSec?"Next section →":"Next →"}</button>`}
    </div></div>
  </div>`;
}
function typeLabel(q){ return q.type==="m" ? `<span class="chip">Select ${q.a.length}</span>` : q.type==="h" ? `<span class="chip">Hot area</span>` : q.type==="o" ? `<span class="chip">Build list</span>` : ""; }
function unansweredIn(s, sec){ let n=0; for(let i=sec.start;i<sec.end;i++){ if(!answered(Qget(s.items[i]), s.answers[s.items[i]])) n++; } return n; }
function gridHTML(s, sec){
  const secs = s.sections.map((x,si)=>{ const locked = si < s.secLocked; const btns=[];
    for (let i=x.start;i<x.end;i++){ const id=s.items[i], q=Qget(id);
      let cls = answered(q,s.answers[id])?"ans":""; if (s.instant && s.checked[id]) cls = scoreQ(q,s.answers[id])===1?"right":"wrong";
      if (s.marked[id]) cls+=" flag"; if (i===s.idx) cls+=" cur";
      const dis = locked || x!==sec || (x.noBack) ? "disabled" : "";
      btns.push(`<button class="${cls}" data-jump="${i}" ${dis}>${i+1}</button>`); }
    return `<div class="stack" style="gap:6px"><span class="eyebrow">${esc(x.name)}${locked?" · locked":""}</span><div class="nav-grid">${btns.join("")}</div></div>`; }).join("");
  return `<div class="card stack">${secs}<p class="muted" style="margin:0;font-size:.82rem">Filled = answered · dot = marked for review.</p></div>`;
}
function renderInput(q, r, reveal, s){
  const id = q.id;
  if (q.type==="s" || q.type==="yn" || q.type==="m"){
    const order = q.type==="yn" ? [0,1] : (s.perm[id] || q.o.map((_,i)=>i));
    const multi = q.type==="m"; const sel = multi ? new Set(r||[]) : new Set(r!=null?[r]:[]);
    const correct = new Set(multi ? q.a : [q.a]);
    return `<div class="opts" role="${multi?"group":"radiogroup"}">${order.map((oi,k)=>{
      let cls = sel.has(oi) ? "sel" : ""; if (reveal){ if (correct.has(oi)) cls="right"; else if (sel.has(oi)) cls="wrong"; }
      return `<label class="opt ${cls}"><input type="${multi?"checkbox":"radio"}" name="opt-${id}" data-opt="${oi}" ${sel.has(oi)?"checked":""} ${reveal?"disabled":""}><span><span class="k">${k+1}</span> ${q.o[oi]}</span></label>`; }).join("")}</div>`;
  }
  if (q.type==="h"){
    const rr = r || [];
    return `<div class="hot">${q.parts.map((p,i)=>{ let cls=""; if (reveal) cls = rr[i]===p.a ? "right" : "wrong";
      return `<div class="hot-row ${cls}"><label for="h-${id}-${i}">${esc(p.l)}</label><select id="h-${id}-${i}" data-part="${i}" ${reveal?"disabled":""}><option value="-1">Select…</option>${p.o.map((o,oi)=>`<option value="${oi}" ${rr[i]===oi?"selected":""}>${esc(o)}</option>`).join("")}</select>${reveal && rr[i]!==p.a ? `<span class="muted" style="grid-column:1/-1;font-size:.86rem">Correct: ${esc(p.o[p.a])}</span>`:""}</div>`; }).join("")}</div>`;
  }
  if (q.type==="o"){
    const ans = r || []; const pool = (s.pool[id] || q.items).filter(x=>!ans.includes(x));
    return `<div class="build"><div class="col"><h4>Actions</h4>${pool.map(x=>`<div class="bitem"><span>${esc(x)}</span>${reveal?"":`<button data-bo="add" data-item="${esc(x)}" aria-label="Add">Add →</button>`}</div>`).join("") || `<span class="muted" style="font-size:.85rem">All actions moved.</span>`}</div>
     <div class="col"><h4>Answer area (in order)</h4>${ans.map((x,i)=>{ const cls = reveal ? (q.items[i]===x?"right":"wrong") : ""; return `<div class="bitem ${cls}"><span class="ix">${i+1}</span><span>${esc(x)}</span>${reveal?"":`<button data-bo="up" data-i="${i}" aria-label="Move up">↑</button><button data-bo="down" data-i="${i}" aria-label="Move down">↓</button><button data-bo="rm" data-i="${i}" aria-label="Remove">✕</button>`}</div>`; }).join("") || `<span class="muted" style="font-size:.85rem">Add the required actions, then order them.</span>`}
     ${reveal ? `<div class="muted" style="font-size:.86rem;margin-top:6px"><b>Correct order:</b><ol style="margin:4px 0 0;padding-left:1.2em">${q.items.map(x=>`<li>${esc(x)}</li>`).join("")}</ol></div>`:""}</div></div>`;
  }
  return "";
}
function feedbackHTML(q, r){
  const sc = scoreQ(q, r); const ok = sc===1;
  const ans = q.type==="s"||q.type==="yn" ? q.o[q.a] : q.type==="m" ? q.a.map(i=>q.o[i]).join(" + ") : "";
  return `<div class="feedback ${ok?"ok":"no"}"><b class="verdict">${ok?"Correct":sc>0?`Partially correct (${Math.round(sc*100)}%)`:"Incorrect"}</b>
   ${!ok && ans ? `<div><b>Answer:</b> ${ans}</div>`:""}
   <div>${q.x||""}</div>
   ${!ok && QHOOK[q.id] ? QHOOK[q.id].slice(0,2).map(h=>{ const x=hookTexts(h); return `<div class="hook-inline"><b>Remember:</b> ${x.truth} <span class="muted">Watch for: ${x.cue}</span></div>`; }).join("") : ""}
   <div class="row"><button class="btn small" data-topic="${q.t}">Open topic</button><a class="btn small" href="${esc(q.learn || TOPIC[q.t].learn[0][1])}" target="_blank" rel="noopener">Read the Microsoft Learn article</a></div></div>`;
}

// ---------- session events ----------
function bindSession(){
  const s = S.session;
  document.onkeydown = e => {
    if (finishIfExpired() || !S.session || S.session.done) return;
    if (/input|select|textarea/i.test(e.target.tagName) && e.target.type!=="radio" && e.target.type!=="checkbox") return;
    const q = Qget(s.items[s.idx]);
    if (/^[1-9]$/.test(e.key) && (q.type==="s"||q.type==="m"||q.type==="yn") && !(s.instant && s.checked[q.id])){
      const order = q.type==="yn" ? [0,1] : s.perm[q.id]; const oi = order[+e.key-1]; if (oi==null) return;
      pick(q, oi); e.preventDefault();
    } else if (e.key==="Enter"){ const b = $('[data-act="check"]') || $('[data-act="next"]'); if (b && !b.disabled){ b.click(); e.preventDefault(); } }
    else if (e.key==="m"||e.key==="M"){ s.marked[q.id] = !s.marked[q.id]; syncFlag(q.id, s.marked[q.id]); render(); }
  };
}
function pick(q, oi){
  const s = S.session;
  if (q.type==="m"){ const set = new Set(s.answers[q.id]||[]); if (set.has(oi)) set.delete(oi); else if (set.size < q.a.length) set.add(oi); else { toast("Choose up to " + q.a.length + " answers."); return; } s.answers[q.id]=[...set]; }
  else s.answers[q.id] = oi;
  render();
}
function syncFlag(id, on){ const f = new Set(S.data.flags); on ? f.add(id) : f.delete(id); S.data.flags=[...f]; save(); }
function checkCurrent(){
  const s = S.session; const q = Qget(s.items[s.idx]);
  s.checked[q.id] = true; recordAnswer(q, scoreQ(q, s.answers[q.id])); save(); render();
}
function nextQ(){
  const s = S.session; const sec = curSection(s);
  const last = s.idx === s.items.length-1, lastInSec = s.idx === sec.end-1;
  if (last){ if (s.instant) finish(); else { s.confirmLeave = true; render(); } return; }
  if (lastInSec && s.sections.length>1){ s.confirmLeave = true; render(); return; }
  s.idx++; s.caseTab=0; render(); $("#qcard")?.scrollIntoView({block:"nearest"});
}
function leaveSection(){
  const s = S.session; s.confirmLeave=false;
  if (s.idx===s.items.length-1){ finish(); return; }
  s.secLocked = s.sections.indexOf(curSection(s))+1; s.idx++; s.caseTab=0; render(); window.scrollTo(0,0);
}
function finish(){
  const s = S.session; if (!s || s.done) return; stopTimer();
  saveAttempt(s,Date.now());
  s.done = true; s.filter = s.instant ? "all" : "wrong"; render(); window.scrollTo(0,0);
}
function saveAttempt(s,ts){
  const res = {byD:{}, total:0, got:0};
  s.items.forEach(id => {
    const q = Qget(id);
    const sc = scoreQ(q, s.answers[id]);
    const possible = q.type === "h" ? q.parts.length : q.type === "m" ? q.a.length : 1;
    const earned = Math.round(sc * possible);
    res.total += possible;
    res.got += earned;
    const b = res.byD[q.d] || (res.byD[q.d]=[0,0]); b[0]+=earned; b[1]+=possible;
    if (s.mode==="patrol" && s.checked[id]) return;
    if (!s.instant && answered(q, s.answers[id])) recordAnswer(q, sc);
    else if (!s.checked[id] && answered(q, s.answers[id])) recordAnswer(q, sc);
  });
  const p = res.total ? res.got/res.total : 0;
  let weighted = 0, weights = 0;
  for (const domain of EXAM.domains) {
    const points = res.byD[domain.id];
    if (!points) continue;
    weighted += domain.w * points[0] / points[1];
    weights += domain.w;
  }
  s.result = { pct: Math.round(p*100), score: Math.round(100*weighted/weights), byD: res.byD, got: Math.round(res.got*10)/10, total: res.total, secs: s.mode==="patrol" ? s.secs : Math.round(Math.min(Date.now()-s.startTs, s.duration || Infinity)/1000) };
  S.data.attempts.push({items:s.items, answers:s.answers, marked:s.marked, result:s.result, ts, mode:s.mode, title:s.title, n:s.items.length, pct:s.result.pct, score:s.result.score, byD:Object.fromEntries(Object.entries(res.byD).map(([k,v])=>[k,[Math.round(v[0]*10)/10,v[1]]])), secs:s.result.secs});
  
}

// ---------- timer ----------
let tick = null;
function finishIfExpired(){
  const s = S.session;
  if (!s || s.done || !s.duration || Date.now() < s.startTs + s.duration) return false;
  finish();
  return true;
}
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) finishIfExpired();
});
function fmtLeft(s){ const ms = Math.max(0, s.duration - (Date.now()-s.startTs)); const m=Math.floor(ms/60000), sec=Math.floor(ms%60000/1000); return `${m}:${String(sec).padStart(2,"0")} left`; }
function startTimer(){ const s=S.session; if (!s || !s.duration) return;
  if (s.duration-(Date.now()-s.startTs) <= 0){ setTimeout(finish, 0); return; }
  tick = setInterval(()=>{ const el=$("#timer"); if (el) el.textContent = fmtLeft(s); const left = s.duration-(Date.now()-s.startTs); el?.classList.toggle("low", left<Math.min(10*60000, s.duration/10)); if (left<=0){ toast("Time's up. Scoring your exam."); finish(); } }, 1000); }
function stopTimer(){ if (tick){ clearInterval(tick); tick=null; } }

// ---------- results ----------
function ringSVG(score){
  const r=62, c=2*Math.PI*r, f=Math.max(0,Math.min(1,score/100));
  const passA = (PRACTICE_TARGET/100)*360 - 90; const px = 75+r*Math.cos(passA*Math.PI/180), py = 75+r*Math.sin(passA*Math.PI/180);
  return `<svg class="score-ring" viewBox="0 0 150 150" role="img" aria-label="Score ${score} percent">
   <circle cx="75" cy="75" r="${r}" fill="none" stroke="var(--surface-2)" stroke-width="12"/>
   <circle cx="75" cy="75" r="${r}" fill="none" stroke="${score>=PRACTICE_TARGET?"var(--good)":"var(--bad)"}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${c*f} ${c}" transform="rotate(-90 75 75)"/>
   <circle cx="${px}" cy="${py}" r="4" fill="var(--ink)"/>
   <text x="75" y="76" text-anchor="middle" font-family="IBM Plex Sans Condensed, sans-serif" font-size="32" font-weight="600" fill="var(--ink)">${score}</text>
   <text x="75" y="98" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="var(--muted)">percent</text></svg>`;
}
function caseReview(caseId){
  const scenario = EXAM.cases.find(c => c.id === caseId);
  return `<details class="deep"><summary>${esc(scenario.title)} case details</summary><div class="deep-body">${scenario.tabs.map(([title,body]) => `<h4>${esc(title)}</h4>${body}`).join("")}</div></details>`;
}
function viewResults(){
  const s = S.session; const R = s.result;
  const pass = R.score >= PRACTICE_TARGET;
  const remaining = s.mode === "unanswered" ? unansweredQuestions().length : 0;
  const list = s.items.map((id,i)=>({i, q:Qget(id), r:s.answers[id]})).map(x=>({...x, sc:scoreQ(x.q,x.r)}));
  const f = s.filter || "all";
  const shown = list.filter(x => f==="all" || (f==="wrong" && x.sc<1) || (f==="marked" && s.marked[x.q.id]));
  const nWrong = list.filter(x=>x.sc<1).length;
  const mm = Math.floor(R.secs/60);
  return `<div class="page-head"><div><div class="eyebrow">${esc(s.title)} · ${mm} min</div><h1>Results</h1></div><div class="row"><button class="btn" data-act="close">Back to practice</button>${remaining ? `<button class="btn primary" data-start="unanswered">Next batch · ${remaining} left</button>` : ""}${s.mode==="mock"?`<button class="btn primary" data-start="mock">New mock</button>`:""}</div></div>
  <div class="card result-hero">${ringSVG(R.score)}
   <div class="stack"><h2 class="${pass?"pass":"fail"}">${pass?"Study target reached":"Below the study target"}</h2>
    <p style="margin:0">${R.got} of ${R.total} component points (${R.pct}%). Your domain-weighted score is ${R.score}%. The practice target is ${PRACTICE_TARGET}%.</p>
    ${Object.entries(R.byD).map(([d,[g,t]])=>{ const p=pct(g,t); return `<div class="dom-row"><div class="stack" style="gap:4px"><div class="lbl"><span>${esc(DOM[d]?.name||d)}</span><span class="muted num">${Math.round(g*10)/10}/${t}</span></div><div class="meter ${p>=80?"good":p>=65?"warn":"bad"}"><i style="width:${p}%"></i></div></div><div class="pct num">${p}%</div></div>`; }).join("")}
    <p class="muted" style="margin:0;font-size:.8rem">Each correct selection or drop-down earns one point. Ordered tasks and single answers earn one point each. The practice score weights each tested domain by its AZ-104 outline midpoint and normalizes across tested domains. Microsoft scales each exam form for difficulty and does not publish its conversion. <a href="https://learn.microsoft.com/en-us/credentials/certifications/exam-scoring-reports" target="_blank" rel="noopener">Microsoft exam scoring</a></p>
   </div></div>
  <div class="spread"><h2>Review</h2><div class="dom-tabs">${[["all","All"],["wrong",`Wrong (${nWrong})`],["marked","Marked"]].map(([k,l])=>`<button data-rf="${k}" aria-pressed="${f===k}">${l}</button>`).join("")}</div></div>
  ${shown.length ? shown.map(({i,q,r,sc})=>`<div class="qcard"><div class="spread"><div class="row" style="gap:6px"><span class="chip num">Q${i+1}</span><span class="chip">${esc(DOM[q.d]?.name||"")}</span><span class="chip ${sc===1?"good":"bad"}">${sc===1?"Correct":sc>0?`${Math.round(sc*100)}%`:"Wrong"}</span></div></div>
    ${q.type==="yn"?`<div class="scenario qtext">${q.stem}</div><div class="qtext"><b>Solution:</b> ${q.q}</div>`:`<div class="qtext">${q.q}</div>`}
    ${q.caseId ? caseReview(q.caseId) : ""}
    ${renderInput(q, r, true, s)}${feedbackHTML(q, r)}</div>`).join("") : `<div class="empty">Nothing to show for this filter.</div>`}`;
}

// A patrol can be reviewed before it is finished. Only new answers update stats.
function collectPatrols(){
 let keys
 try{keys=Object.keys(localStorage).filter(k=>k.startsWith('az104.patrol.')).sort()}catch{return false}
 const consumed=[]
 for(const key of keys){
  const row=lsGet(key)
  if(!row||key!=='az104.patrol.'+row.ts||!Number.isSafeInteger(row.ts)||typeof row.title!=='string'||!row.answers||!Number.isFinite(row.secs))continue
  const items=Object.keys(row.answers)
  if(!items.length||items.length>10)continue
  const old=S.data.attempts.find(a=>a.ts===row.ts)
  if(old && old.mode!=='patrol')continue
  try{
   validateAttempt({...row,items,mode:'patrol',marked:{},result:{score:0,pct:0,secs:row.secs,got:0,total:0,byD:{}}})
  }catch{continue}
  if(old&&old.items.some(id=>!items.includes(id)))continue
  if(old)S.data.attempts.splice(S.data.attempts.indexOf(old),1)
  const title=row.title+(items.length<10?' · Partial':'')
  saveAttempt({mode:'patrol',title,items,answers:row.answers,marked:{},checked:Object.fromEntries((old?.items||[]).map(id=>[id,true])),secs:row.secs},row.ts)
  consumed.push(key)
 }
 if(!consumed.length)return false
 S.data.attempts.sort((a,b)=>a.ts-b.ts)
 save()
 if(storageAvailable)for(const key of consumed)localStorage.removeItem(key)
 return true
}
window.addEventListener('pageshow',e=>{if(e.persisted&&collectPatrols())render()})
window.addEventListener('focus',()=>{if(collectPatrols()&&route()==='progress')render()})
collectPatrols()
// ---------- PROGRESS ----------
function exportTests(){
  const chosen = $("#transferAttempt").value;
  const attempts = S.data.attempts.filter(a => !chosen || String(a.ts) === chosen);
  const file = new Blob([JSON.stringify({format:"az104-tests-v1", attempts})], {type:"application/json"});
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = "az104-tests-" + iso(new Date()) + ".json";
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href), 10000);
}
function validateAttempt(a){
  const number = n => Number.isFinite(n) && n >= 0;
  const validIndex = (i, options) => Number.isInteger(i) && i>=0 && i<options.length;
  const validAnswer = (q,r) => {
    if (r == null) return true;
    if (q.type==="m") return Array.isArray(r) && r.every(i=>validIndex(i,q.o));
    if (q.type==="h") return Array.isArray(r) && r.length<=q.parts.length && r.every((v,i)=>v==null || v===-1 || validIndex(v,q.parts[i].o));
    if (q.type==="o") return Array.isArray(r) && r.every(x=>q.items.concat(q.pool||[]).includes(x));
    return validIndex(r,q.o);
  };
  if (!a || !Number.isSafeInteger(a.ts) || typeof a.title!=="string" || typeof a.mode!=="string" ||
      !Array.isArray(a.items) || !a.items.length || !a.answers || !a.marked ||
      !a.items.every(id=>typeof id==="string" && Object.hasOwn(S.qmap,id) && validAnswer(Qget(id),a.answers[id]))) throw Error();
  const r = a.result;
  if (!r || ![r.score,r.pct,r.secs,r.got,r.total].every(number) || !r.byD ||
      !Object.entries(r.byD).every(([k,v])=>Object.hasOwn(DOM,k) && Array.isArray(v) && v.length===2 && v.every(number))) throw Error();
  return {ts:a.ts, title:a.title, mode:a.mode, items:a.items, n:a.items.length,
    answers:Object.fromEntries(a.items.filter(id=>a.answers[id]!=null).map(id=>[id,a.answers[id]])),
    marked:Object.fromEntries(a.items.filter(id=>a.marked[id]).map(id=>[id,true])),
    result:r, score:r.score, pct:r.pct, byD:r.byD, secs:r.secs};
}
async function importTests(file){
  try {
    const data = JSON.parse(await file.text());
    if (data.format!=="az104-tests-v1" || !Array.isArray(data.attempts)) throw Error();
    const incoming = data.attempts.map(validateAttempt);
    const known = new Set(S.data.attempts.map(a=>a.ts));
    const attempts = S.data.attempts.slice(), stats = {...S.data.q};
    for (const a of incoming) {
      if (known.has(a.ts)) continue;
      known.add(a.ts);
      attempts.push(a);
      for (const id of a.items) {
        const q = Qget(id), answer = a.answers[id];
        if (!answered(q,answer)) continue;
        const stat = (stats[id] || [0,0,0,0]).slice();
        const score = scoreQ(q,answer);
        stat[score===1 ? 0 : 1]++;
        if (a.ts>=stat[2]) {stat[2]=a.ts; stat[3]=score;}
        stats[id]=stat;
      }
    }
    const count = attempts.length-S.data.attempts.length;
    if (!count) {toast("No new completed tests to import."); return;}
    const merged = {...S.data, attempts:attempts.sort((a,b)=>a.ts-b.ts), q:stats, updatedAt:Date.now()};
    localStorage.setItem(LS_KEY,JSON.stringify({...merged, session:S.session}));
    S.data=merged;
    render();
    toast("Imported " + count + (count===1?" completed test.":" completed tests."));
  } catch { toast("Import failed. Check the file, question bank version, and available browser storage."); }
}
function viewProgress(){
  const ts = topicStats(); const ds = domainStats();
  collectPatrols();
  const att = S.data.attempts.slice().reverse();
  const seen = Object.keys(S.data.q).length;
  return `<div class="page-head"><div><div class="eyebrow">${seen} questions answered</div><h1>Progress</h1></div></div>
  <div class="grid g2">
   <div class="card stack"><h3>By domain</h3>${EXAM.domains.map(d=>{ const s=ds[d.id]; const p=s.seen?pct(s.right,s.seen):0; return `<div class="dom-row"><div class="stack" style="gap:4px"><div class="lbl"><span>${esc(d.name)}</span><span class="muted num">${s.seen}/${s.total} seen</span></div><div class="meter ${!s.seen?"":p>=80?"good":p>=65?"warn":"bad"}"><i style="width:${p}%"></i></div></div><div class="pct num">${s.seen?p+"%":"—"}</div></div>`; }).join("")}</div>
   <div class="card stack"><h3>By topic</h3>${Object.values(TOPIC).map(t=>{ const s=ts[t.id]; const p=s.seen?pct(s.right,s.seen):0; return `<div class="dom-row"><div class="stack" style="gap:4px"><div class="lbl"><button class="btn ghost small" style="padding:0;text-align:left" data-topic="${t.id}">${esc(t.title.split(":")[0])}</button><span class="muted num">${s.seen}/${s.total}</span></div><div class="meter ${!s.seen?"":p>=80?"good":p>=65?"warn":"bad"}"><i style="width:${p}%"></i></div></div><div class="pct num">${s.seen?p+"%":"—"}</div></div>`; }).join("")}</div>
  </div>
  <div class="card stack"><h3>Transfer completed tests</h3><p>Choose one attempt or all attempts to take your answers and scores to another browser. Import merges completed tests into this browser.</p><div class="row"><select id="transferAttempt" aria-label="Tests to export"><option value="">All completed tests</option>${att.map(a=>`<option value="${a.ts}">${esc(a.title || a.mode)} · ${new Date(a.ts).toLocaleString()}</option>`).join("")}</select><button class="btn" id="exportTests" ${att.length?"":"disabled"}>Export tests</button><button class="btn" id="importTests">Import tests</button><input id="testsFile" type="file" accept=".json,application/json" hidden></div></div>
  <div class="stack"><h2>Attempts</h2>${att.some(a=>a.mode==='patrol')?'<p class="muted">Open a Vault 104 patrol to review missed questions. Study scores use your answers and exclude Stimpak bonuses.</p>':''}${att.length ? `<div class="tbl-wrap"><table class="t"><thead><tr><th>When</th><th>Mode</th><th>Questions</th><th>Score</th><th>Time</th></tr></thead><tbody>${att.map(a=>`<tr><td class="num">${new Date(a.ts).toLocaleString(undefined,{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}</td><td><button class="btn small" data-history="${a.ts}">${esc(a.title || a.mode)}</button>${a.mode==='patrol'?' · '+a.items.filter(id=>scoreQ(Qget(id),a.answers[id])<1).length+' missed':''}</td><td class="num">${a.n}</td><td class="num ${a.score>=PRACTICE_TARGET?"pass":"fail"}">${a.score}% weighted · ${a.pct}% raw</td><td class="num">${Math.round((a.secs||0)/60)} min</td></tr>`).join("")}</tbody></table></div>` : `<div class="empty">No attempts yet. Try a Quick 10.</div>`}</div>
  <div class="card stack"><h3>Reset</h3><p class="muted" style="margin:0">Clears answers, attempts, plan checkmarks, and marked questions.</p>
   ${S.confirmReset ? `<div class="confirm"><span>Delete all progress for AZ-104?</span><button class="btn small primary" data-act="reset-yes">Delete progress</button><button class="btn small" data-act="reset-no">Cancel</button></div>` : `<div><button class="btn" data-act="reset">Reset progress</button></div>`}</div>`;
}

// ---------- global events ----------
document.addEventListener("click", e => {
  const t = e.target.closest("button, a, input[type=checkbox], input[type=radio]"); if (!t) return;
  if (finishIfExpired()) return;
  const d = t.dataset;
  if (t.id==="exportTests"){ exportTests(); return; }
  if (t.id==="importTests"){ $("#testsFile").click(); return; }
  if (d.single){ newSession({mode:"drill", title:"Question " + d.single, items:[d.single], instant:true}); return; }
  if (d.start){ e.preventDefault(); startMode(d.start); return; }
  if (d.case){ startMode("case", {caseId:d.case}); return; }
  if (d.topic){ const tp=TOPIC[d.topic]; if(!tp) return; S.studyDomain = tp.d; S.studyFilter=""; S.openTopic = d.topic; go("study"); return; }
  if (d.coded){ S.codeD = d.coded; render(); return; }
  if (d.codeview){ S.codeView = d.codeview; render(); return; }
  if (d.codelang && t.type==="checkbox"){ S.codeLang[d.codelang] = t.checked; render(); return; }
  if (d.codeDrill){ startMode("code", {t:d.codeDrill}); return; }
  if (d.hookview){ S.hookView = d.hookview; render(); return; }
  if (t.id==="copySheet"){ const txt = sheetText(); try { navigator.clipboard.writeText(txt).then(()=>toast("Revision sheet copied."), ()=>toast("Copy blocked. Select the text and copy it manually.")); } catch(e){ toast("Copy blocked. Select the text and copy it manually."); } return; }
  if (d.hookd){ S.hookD = d.hookd; render(); return; }
  if (d.hookshow){ S.hookShown[d.hookshow] = true; render(); return; }
  if (d.hookdrill){ const h = EXAM.hooks.find(x=>x.id===d.hookdrill); const ids = h.qs.filter(id=>Qget(id));
    newSession({mode:"drill", title:"Hook drill", items:ids, instant:true}); return; }
  if (d.hookdone && t.type==="checkbox"){ S.data.hooks = S.data.hooks || {}; if (t.checked) S.data.hooks[d.hookdone]=true; else delete S.data.hooks[d.hookdone]; save(); render(); return; }
  if (t.id==="hookQuiz"){ S.hookQuiz = t.checked; S.hookShown = {}; render(); return; }
  if (t.id==="hookHide"){ S.hookHide = t.checked; render(); return; }
  if (t.id==="hookWeak"){ S.hookWeak = t.checked; render(); return; }
  if (d.drillSk){ startMode("drill", {sk:d.drillSk, n:999}); return; }
  if (d.drillSi){ startMode("drill", {si:+d.drillSi, n:25}); return; }
  if (d.drillTopic){ const tp=TOPIC[d.drillTopic]; startMode("drill", {d:tp.d, t:d.drillTopic, n:20}); return; }
  if (d.plan != null && t.type==="checkbox"){ S.data.plan[d.plan] = t.checked; save(); render(); return; }
  if (d.dom){ S.studyDomain = d.dom; render(); return; }
  if (d.cmp){ S.compareFilter = d.cmp; render(); return; }
  if (t.id==="clearSearch"){ S.studyFilter=""; render(); return; }
  if (t.id==="courseTimed" || t.id==="coursePractice"){ startCourseForm(Number($("#courseTest").value),t.id==="courseTimed"); return; }
  if (t.id==="startCompanion"){
    const index=Number($("#courseTest").value);
    const ids=EXAM.questions.filter(q=>q.course===index+1).map(q=>q.id);
    newSession({mode:"drill",title:"Course companion · Test " + (index+1),items:shuffle(ids.concat(COURSE_TESTS[index].extra)),instant:true});
    return;
  }
  if (t.id==="startTimed"){ startMode("timed", {n:Number($("#timedLength").value)}); return; }
  if (t.id==="startDrill"){ startMode("drill", {d:$("#drillDom").value, t:$("#drillTopic").value, n:$("#drillN").value, unseen:$("#drillUnseen").checked}); return; }
  if (d.history){
    if (S.session && !S.session.done) { toast("Finish the current session before opening a past review."); return; }
    const attempt = S.data.attempts.find(a => a.ts === Number(d.history));
    if (!attempt?.items) return;
    S.session = {mode:attempt.mode, title:attempt.title, items:attempt.items, marked:attempt.marked,
      done:true, perm:{}, pool:{}, answers:attempt.answers, result:attempt.result, filter:"wrong"};
    go("practice"); return;
  }
  if (d.rf){ S.session.filter = d.rf; render(); return; }
  if (d.act){
    const s = S.session;
    switch(d.act){
      case "reset": S.confirmReset=true; render(); return;
      case "reset-no": S.confirmReset=false; render(); return;
      case "reset-yes": { const date=S.data.examDate; S.data = {...defaultData(), examDate:date}; S.session=null; S.confirmReset=false; save(); render(); toast("Progress cleared."); return; }
      case "close": S.session=null; go("practice"); return;
    }
    if (!s) return;
    const q = Qget(s.items[s.idx]);
    switch(d.act){
      case "mark": s.marked[q.id] = t.checked; syncFlag(q.id, t.checked); render(); return;
      case "check": checkCurrent(); return;
      case "next": nextQ(); return;
      case "prev": { const sec=curSection(s); if (s.idx>sec.start){ s.idx--; s.caseTab=0; render(); } return; }
      case "grid": s.showGrid=!s.showGrid; render(); return;
      case "end": s.confirmEnd=true; render(); return;
      case "end-no": s.confirmEnd=false; render(); return;
      case "end-yes": s.confirmEnd=false; finish(); return;
      case "leave-yes": leaveSection(); return;
      case "leave-no": s.confirmLeave=false; render(); return;
    }
  }
  if (d.jump){ const s=S.session; s.idx=+d.jump; s.caseTab=0; s.showGrid=false; render(); return; }
  if (d.ctab){ S.session.caseTab=+d.ctab; render(); return; }
  if (d.bo){ const s=S.session; const q=Qget(s.items[s.idx]); const a=(s.answers[q.id]||[]).slice();
    if (d.bo==="add") a.push(d.item); else { const i=+d.i; if (d.bo==="rm") a.splice(i,1); if (d.bo==="up"&&i>0) [a[i-1],a[i]]=[a[i],a[i-1]]; if (d.bo==="down"&&i<a.length-1) [a[i+1],a[i]]=[a[i],a[i+1]]; }
    s.answers[q.id]=a; render(); return; }
  if (d.opt != null && S.session && !S.session.done && !S.session.checked[S.session.items[S.session.idx]]){ const q=Qget(S.session.items[S.session.idx]); e.preventDefault(); pick(q, +d.opt); return; }
});
document.addEventListener("change", e => {
  if (finishIfExpired()) return;
  const t = e.target;
  if (t.id==="testsFile" && t.files[0]){ importTests(t.files[0]); t.value=""; return; }
  if (t.id==="courseTest"){ $("#courseLink").href=courseUrl(Number(t.value)); return; }
  if (t.id==="bankDomain"){ filterBank(); return; }
  if (t.id==="examDate" && t.value){ S.data.planStart=iso(todayISO()); S.data.examDate = t.value; save(); render(); return; }
  if (t.dataset.part != null && S.session){ const s=S.session; const q=Qget(s.items[s.idx]); const a=(s.answers[q.id]||q.parts.map(()=>-1)).slice(); a[+t.dataset.part]=+t.value; s.answers[q.id]=a; save(); const b=$('[data-act="check"]'); if (b) b.disabled=!answered(q,a); return; }
  if (t.id==="drillDom"){ const sel=$("#drillTopic"); [...sel.options].forEach(o=>{ o.hidden = t.value!=="all" && o.value!=="all" && o.dataset.d!==t.value; }); sel.value="all"; }
});
let searchT=null;
document.addEventListener("input", e => {
  if (e.target.id==="bankSearch"){ filterBank(); return; }
  if (e.target.id==="codeSearch"){ clearTimeout(searchT); const v=e.target.value; searchT=setTimeout(()=>{ S.codeQ=v; render(); const el=$("#codeSearch"); if(el){ el.focus(); el.setSelectionRange(v.length,v.length);} }, 250); return; }
  if (e.target.id==="hookSearch"){ clearTimeout(searchT); const v=e.target.value; searchT=setTimeout(()=>{ S.hookQ=v; render(); const el=$("#hookSearch"); if(el){ el.focus(); el.setSelectionRange(v.length,v.length);} }, 250); return; }
  if (e.target.id==="studySearch"){ clearTimeout(searchT); const v=e.target.value; searchT=setTimeout(()=>{ S.studyFilter=v; render(); const el=$("#studySearch"); if(el){ el.focus(); el.setSelectionRange(v.length,v.length);} }, 250); }
});
render();

})();








