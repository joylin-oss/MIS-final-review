(function () {
'use strict';
const main = document.getElementById('main');
const side = document.getElementById('side');
const menu = document.getElementById('menu-toggle');
const KEY = 'mis-final-v2';
let store = {};
try { store = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (_) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (_) {} };
const makeQuestion = (a, id) => ({ id, c: a[0], q: a[1], o: [[a[2],a[3],1],[a[4],a[5],0],[a[6],a[7],0],[a[8],a[9],0]] });
const units = window.UNITS.map(u => ({...u, qs: u.quiz.map((a,i) => makeQuestion(a, `u${u.id}-${i}`))}));
const mock = window.MOCK.map((a,i) => makeQuestion(a, `m${i}`));
const lab1 = (window.LAB1_EXAM||[]).map((a,i) => makeQuestion(a, `l${i}`));
const adv = {}; Object.entries(window.ADV_EXAMS||{}).forEach(([u,arr]) => { adv[u] = arr.map((a,i) => makeQuestion(a, `a${u}-${i}`)); });
const practice = window.PRACTICE.map((a,i) => makeQuestion(a, `p${i}`));
const extras = window.EXTRA_CHALLENGE.map((a,i) => makeQuestion(a, `x${i}`));
const extraQuick = window.EXTRA_QUICK.map((a,i) => makeQuestion(a, `s${i}`));
const secs = {};
units.forEach(u => {
  u.qs.push(...extraQuick.filter(q => u.sections.some(s => s.id === q.c)));
  u.sections.forEach(s => {
    const qs = u.qs.filter(q => q.c === s.id);
    const quickCount = Math.min(qs.length, 2);
    secs[s.id] = {...s, u, quick: qs.slice(0, quickCount), practice: practice.filter(q => q.c === s.id)};
  });
  const quickIds = new Set(u.sections.flatMap(s => secs[s.id].quick.map(q => q.id)));
  u.challenge = u.qs.filter(q => !quickIds.has(q.id)).concat(extras.filter(q => u.sections.some(s => s.id === q.c)));
});
const all = units.flatMap(u => u.qs).concat(extras, mock, practice);
if (!store._study) {
  store._study = { read: {}, weak: {}, highlights: {} };
  all.forEach(q => { if (store[q.id] && !store[q.id].ok) store._study.weak[q.c] = true; });
  save();
}
const meta = store._study;
meta.read ||= {}; meta.weak ||= {}; meta.highlights ||= {}; meta.stars ||= {};
const letters = ['A','B','C','D'];
let timer = null;
let activeSelection = null;
const shuffle = values => {
  const a = values.slice();
  for(let i=a.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; }
  return a;
};
const e = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sectionHref = s => `#u${s.u.id}/${s.id}`;
const completed = s => s.quick.every(q => store[q.id]);
const unitProgress = u => u.sections.filter(s => completed(secs[s.id])).length;
const weakCount = () => Object.keys(secs).filter(c => meta.weak[c]).length;
const sectionIndex = s => s.u.sections.findIndex(x => x.id === s.id);
const percent = (a,b) => b ? Math.round(a/b*100) : 0;
const bar = (a,b) => `<div class="bar" role="progressbar" aria-valuenow="${percent(a,b)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${percent(a,b)}%"></i></div>`;
const button = (href, label, cls='') => `<a class="btn ${cls}" href="${href}">${label}</a>`;
const title = (eyebrow, heading, description='') => `<div class="page-heading"><div class="eyebrow">${eyebrow}</div><h1>${heading}</h1>${description ? `<p>${description}</p>` : ''}</div>`;
function stat(c) {
  const qs = all.filter(q => q.c === c && store[q.id]);
  return { n: qs.length, ok: qs.filter(q => store[q.id].ok).length, miss: qs.reduce((n,q) => n+(store[q.id].miss||0),0) };
}
function record(q, ok) {
  const r = store[q.id] || {miss:0};
  r.ok = ok;
  if (!ok) { r.miss++; meta.weak[q.c] = true; }
  store[q.id] = r;
  save();
}
let navState=[0,'',''];
function nav(cur=0, sec='', area='') {
  navState=[cur,sec,area];
  const count = Object.values(secs).filter(completed).length;
  side.innerHTML = `<div class="side-top"><strong>我的學習進度</strong><span>${count} / ${Object.keys(secs).length} 小節</span>${bar(count,Object.keys(secs).length)}</div><div class="side-label">總整理</div><div class="nav-unit"><a class="unit-link ${location.hash==='#mindmap'?'on':''}" href="#mindmap"><span class="unit-number">◎</span><span>MECE 心智圖</span><span class="nav-count">7 主題</span></a></div>${lab1.length?`<div class="nav-unit"><a class="unit-link ${location.hash==='#lab1exam'?'on':''}" href="#lab1exam"><span class="unit-number">L1</span><span>Lab 1 進階考卷</span><span class="nav-count">${lab1.length} 題</span></a></div>`:''}<div class="side-label">課程內容</div>` + units.map(u => {
    const done = unitProgress(u);
    return `<div class="nav-unit"><a class="unit-link ${cur===u.id && !sec && !area?'on':''}" href="#u${u.id}"><span class="unit-number">${String(u.id).padStart(2,'0')}</span><span>${u.title}</span><span class="nav-count">${done===u.sections.length?'✓':`${done}/${u.sections.length}`}</span></a>${cur===u.id ? `<div class="subnav">` + u.sections.map(s => `<a class="sub ${sec===s.id?'on':''}" href="#u${u.id}/${s.id}" ${sec===s.id?'aria-current="page"':''}><span class="status ${completed(secs[s.id])?'done':meta.read[s.id]?'read':''}">${completed(secs[s.id])?'✓':meta.read[s.id]?'◐':'○'}</span><span>${s.t}</span>${meta.weak[s.id]?'<span class="weak-dot" title="待加強"></span>':''}</a>`).join('') + `<a class="sub challenge-link ${area==='challenge'?'on':''}" href="#q${u.id}">◆ 單元挑戰 <span class="nav-count">${u.challenge.length}</span></a>${adv[u.id]?`<a class="sub challenge-link ${area==='adv'?'on':''}" href="#adv${u.id}">★ 進階考卷 <span class="nav-count">${adv[u.id].length}</span></a>`:''}</div>`:''}</div>`;
  }).join('');
  document.getElementById('weak-count').textContent = weakCount() || '';
  document.getElementById('comment-count').textContent = allComments().length || '';
  document.querySelectorAll('header nav a').forEach(a => a.classList.toggle('current', a.getAttribute('href')===location.hash || (!location.hash && a.getAttribute('href')==='#home')));
}
function home() {
  const completedUnits = units.filter(u => unitProgress(u) === u.sections.length).length;
  const answered = all.filter(q => store[q.id]).length;
  const next = Object.values(secs).find(s => !completed(s));
  main.innerHTML = `<div class="hero"><div class="eyebrow">管理資訊系統 · 期末複習</div><h1>從 AI 原理到管理決策</h1><p>先理解管理與資料驅動、模型學習及評估，再認識生成式 AI 與 Agent。最後，透過三個 Lab 將預測、解釋與證據決策串接起來。</p><div class="hero-actions">${button(next?sectionHref(next):'#mock',next?'繼續學習 →':'挑戰模擬考 →','light')}${button('#report','查看弱點','hero-outline')}</div><div class="hero-visual" aria-hidden="true"><span>AI</span><span>ML</span><span>DL</span><i></i></div></div>
  <div class="course-roadmap" aria-label="完整課程脈絡"><div><strong>1–3　掌握基礎</strong><span>決策 → 學習 → 評估</span></div><div><strong>4–5　理解 AI 能力</strong><span>感知、生成 → 代理</span></div><div><strong>6–8　管理實作</strong><span>Predict → Explain → Decide</span></div></div>
  <div class="metrics"><div class="metric"><span>已完成單元</span><strong>${completedUnits}<small> / ${units.length}</small></strong>${bar(completedUnits,units.length)}</div><div class="metric"><span>已作答題目</span><strong>${answered}<small> / ${all.length}</small></strong>${bar(answered,all.length)}</div><a class="metric link-metric" href="#report"><span>待加強觀念</span><strong>${weakCount()}<small> 個</small></strong><span class="text-link">開始加練 →</span></a></div>
  <div class="section-heading"><h2>課程單元</h2><span>依序學習 · 可自由跳轉</span></div><div class="course-grid">` + units.map(u => {
    const done = unitProgress(u), w = u.sections.filter(s=>meta.weak[s.id]).length;
    const frame=window.COURSE_FRAMES[u.id];
    return `<article class="course-card"><div class="course-top"><span class="course-number">${String(u.id).padStart(2,'0')}</span><span class="course-type">${u.id<=5?'AI 課程':'實作 Lab'}</span></div><h3>${u.title}</h3><p class="english">${e(u.en)}</p><p class="topics"><strong>${e(frame.question)}</strong><br>${e(frame.path.join(' → '))}</p><div class="course-progress"><span>小測驗 ${done}/${u.sections.length} 完成</span>${w?`<span class="warn">${w} 個弱點</span>`:''}</div>${bar(done,u.sections.length)}<div class="card-actions">${button('#u'+u.id, done?'繼續複習':'開始學習')}${button('#q'+u.id,'單元挑戰','text-btn')}${adv[u.id]?button('#adv'+u.id,'進階考卷','text-btn'):''}</div></article>`;
  }).join('') + `</div><p class="footnote">題庫為自行編寫的複習練習，題目與選項採英文，詳解為中文。正式考試以課堂公告為準。學習進度、作答與螢光筆皆儲存在此瀏覽器。</p>`;
}
function mindMap(u) {
  const rows = u.sections.map(s => `<div class="map-row"><span class="map-line"></span><a href="#u${u.id}/${s.id}" class="map-branch"><span>${s.id}</span>${s.t}<b>→</b></a><span class="map-line short"></span><div class="map-topics">${window.MIND[s.id].map(t=>`<span>${e(t)}</span>`).join('')}</div></div>`).join('');
  return `<div class="mind-scroll" tabindex="0" aria-label="可橫向捲動的章節心智圖"><div class="mindmap"><div class="map-root"><small>單元 ${String(u.id).padStart(2,'0')}</small><strong>${u.title}</strong></div><div class="map-tree">${rows}</div></div></div>`;
}
function unit(u) {
  const frame=window.COURSE_FRAMES[u.id];
  main.innerHTML = title(`單元 ${u.id} / ${units.length}`,u.title,u.en) + `<div class="card course-frame"><h2>${e(frame.question)}</h2><p>${e(frame.lead)}</p><div class="frame-path">${frame.path.map((name,i)=>`<a href="${sectionHref(secs[u.sections[i].id])}"><small>${String(i+1).padStart(2,'0')}</small>${e(name)}</a>${i<frame.path.length-1?'<span aria-hidden="true">→</span>':''}`).join('')}</div></div><details class="card map-card course-map"><summary>展開章節心智圖</summary>${mindMap(u)}</details><div class="section-heading"><h2>按學習順序閱讀</h2><span>${unitProgress(u)} / ${u.sections.length} 小節完成</span></div><div class="lesson-list">` + u.sections.map((raw,i)=>{
    const s=secs[raw.id];
    const guide=window.REVIEW_GUIDE[s.id];
    const emphasis=guide?.red?.length?'<span class="lesson-emphasis lesson-emphasis-red">簡報紅字</span>':guide?.marked?.length?'<span class="lesson-emphasis lesson-emphasis-marked">簡報圖解</span>':'';
    return `<a class="lesson-row" href="${sectionHref(s)}"><span class="lesson-icon ${completed(s)?'done':''}">${completed(s)?'✓':String(i+1).padStart(2,'0')}</span><div><strong>${s.t}</strong><span class="lesson-purpose">${e(frame.roles[i])}</span><small>${s.quick.length} 題小測驗 · ${s.practice.length} 題加練 ${emphasis}</small></div><span class="lesson-state">${meta.weak[s.id]?'待加強':completed(s)?'已完成':meta.read[s.id]?'已閱讀':'開始'} →</span></a>`;
  }).join('') + `</div><div class="card challenge-card"><div><h2>單元挑戰</h2><p>${u.challenge.length} 道進階情境題，測試能否在實際情境辨識並應用觀念。</p></div>${button('#q'+u.id,'開始挑戰 →')}</div>${advCard(u)}`;
}
function reviewGuideCard(s, highlight) {
  const guide=window.REVIEW_GUIDE[s.id];
  if(!guide)return '';
  const list=items=>`<ul>${items.map(item=>`<li>${e(item)}</li>`).join('')}</ul>`;
  return `<section class="concept-card review-guide" ${highlight?`data-hl="${s.id}:guide"`:''}>
    <h2>簡報重點與複習順序</h2>
    <p class="review-source">對照 ${e(guide.source)}（PDF 頁碼依檔案順序）</p>
    <div class="review-emphasis">
      ${guide.red?.length?`<div class="review-mark review-mark-red"><h3>簡報紅字</h3>${list(guide.red)}</div>`:''}
      ${guide.marked?.length?`<div class="review-mark review-mark-special"><h3>簡報圖解／特別標示</h3>${list(guide.marked)}</div>`:''}
    </div>
    <div class="review-priorities">
      <div class="review-priority review-remember"><h3>要背 · 能辨認與說出核心觀念</h3>${list(guide.remember)}</div>
      <div class="review-priority review-understand"><h3>理解即可 · 能判斷與應用</h3>${list(guide.understand)}</div>
    </div>
    <p class="review-note">紅字及圖解標示依簡報呈現，掌握程度為搭配考試範圍整理的複習建議。</p>
  </section>`;
}
function figureCard(s) {
  const f=window.FIGURES[s.id];
  if(!f)return '';
  if(f.image) {
    return `<figure class="concept-card diagram-card"><h3>${e(f.title)}</h3><div class="diagram-scroll" tabindex="0"><a href="${e(f.image)}" target="_blank" rel="noopener" title="開啟原圖"><img src="${e(f.image)}" alt="${e(f.caption)}"></a></div><figcaption>${e(f.caption)} 點圖可開啟原圖。</figcaption></figure>`;
  }
  let drawing='',height=240;
  if(f.type==='nest') {
    drawing=`<rect x="35" y="12" width="730" height="214" rx="14" fill="#edf3f8" stroke="#a9bfd1"/><text x="58" y="43" class="fig-label">AI — 人工智慧</text><text x="58" y="65" class="fig-detail">所有智慧機器與系統</text><rect x="211" y="53" width="512" height="152" rx="12" fill="#d4e8ed" stroke="#83b3be"/><text x="235" y="84" class="fig-label">ML — 機器學習</text><text x="235" y="104" class="fig-detail">從資料學習規律</text><rect x="419" y="116" width="264" height="68" rx="10" fill="#1c5372"/><text x="551" y="143" class="fig-inverse">DL — 深度學習</text><text x="551" y="164" class="fig-inverse-small">多層神經網路</text>`;
  } else if(f.type==='matrix') {
    height=244;
    drawing=`<text x="460" y="24" text-anchor="middle" class="fig-label">模型預測 Predicted</text><text x="350" y="46" text-anchor="middle" class="fig-detail">陽性 / Positive</text><text x="570" y="46" text-anchor="middle" class="fig-detail">陰性 / Negative</text><text x="25" y="124" class="fig-label">真實 Actual</text><text x="174" y="96" text-anchor="middle" class="fig-detail">陽性</text><text x="174" y="184" text-anchor="middle" class="fig-detail">陰性</text>`;
    const cells=[['TP 真陽性','正確找出','#e2f2e9'],['FN 偽陰性','漏判','#fbe8e4'],['FP 偽陽性','誤報','#fbe8e4'],['TN 真陰性','正確排除','#e2f2e9']];
    drawing+=cells.map(([label,detail,fill],i)=>{const x=245+i%2*220,y=59+Math.floor(i/2)*88;return `<rect x="${x}" y="${y}" width="210" height="78" rx="8" fill="${fill}" stroke="#afc8cc"/><text x="${x+105}" y="${y+32}" class="fig-label" text-anchor="middle">${label}</text><text x="${x+105}" y="${y+54}" class="fig-detail" text-anchor="middle">${detail}</text>`;}).join('');
  } else {
    let y=0;
    for(const lane of f.lanes) {
      const count=lane.nodes.length,gap=22,w=(760-(count-1)*gap)/count;
      drawing+=`<text x="20" y="${y+19}" class="fig-detail">${e(lane.label)}</text>`;
      lane.nodes.forEach(([a,b],i)=>{
        const x=20+i*(w+gap),last=i===count-1;
        drawing+=`<rect x="${x}" y="${y+28}" width="${w}" height="66" rx="8" fill="${last?'#d6eced':'#eef4f8'}" stroke="${last?'#8bb7bd':'#bbcfdb'}"/><text x="${x+w/2}" y="${y+55}" text-anchor="middle" class="fig-label">${e(a)}</text><text x="${x+w/2}" y="${y+76}" text-anchor="middle" class="fig-detail">${e(b)}</text>`;
        if(!last) drawing+=`<path d="M${x+w} ${y+61} h${gap-7}" stroke="#7aabb9" stroke-width="2"/><path d="M${x+w+gap-10} ${y+56} l8 5 -8 5" fill="none" stroke="#7aabb9" stroke-width="2"/>`;
      });
      if(lane.loop) {const end=780-w/2,start=20+w/2;drawing+=`<path d="M${end} ${y+94} V${y+119} H${start} V${y+98}" fill="none" stroke="#247c87" stroke-width="2" stroke-dasharray="5 3"/><path d="M${start-5} ${y+104} l5 -8 5 8" fill="none" stroke="#247c87" stroke-width="2"/><text x="400" y="${y+141}" text-anchor="middle" class="fig-detail">反覆檢查，達成目標後停止</text>`;}
      y+=lane.loop?155:111;
    }
    height=y+4;
  }
  return `<figure class="concept-card diagram-card"><h3>${e(f.title)}</h3><div class="diagram-scroll" tabindex="0"><svg viewBox="0 0 800 ${height}" role="img" aria-label="${e(f.title)}">${drawing}</svg></div><figcaption>依 ${e(f.source)} 的課堂概念重繪</figcaption></figure>`;
}
// Preserve the source HTML while turning the explanation, examples, glossary and recap into smaller cards.
function legacyConceptCards(s, highlight = false) {
  const source = document.createElement('template');
  source.innerHTML = s.h;
  const groups=[];
  const append = node => {
    if (node.matches('.intro-tag')) return;
    if (node.matches('[data-w]')) { groups.push({markup:node.outerHTML, widget:true}); return; }
    const labels = {plain:'核心觀念',need:'為什麼需要它',walk:'例子與做法',trap:'容易混淆',ex:'實務例子',key:'考前重點',sup:'補充說明'};
    const type = Object.keys(labels).find(k=>node.classList.contains(k));
    if (type) { groups.push({markup:node.outerHTML, type}); return; }
    if (node.tagName==='H3') { groups.push({markup:node.outerHTML, heading:true}); return; }
    const previous=groups[groups.length-1];
    if(previous && !previous.widget && !previous.type) previous.markup+=node.outerHTML;
    else groups.push({markup:node.outerHTML});
  };
  Array.from(source.content.children).forEach(node => {
    if(node.classList.contains('intro')) Array.from(node.children).forEach(append);
    else append(node);
  });
  return reviewGuideCard(s,highlight)+groups.map((g,i)=>`<div class="concept-card ${i?'sub-card':''} ${g.widget?'interactive-card':''}" ${highlight&&!g.widget?`data-hl="${s.id}:${i}"`:''}>${g.markup}</div>${i===0?figureCard(s):''}`).join('');
}
const coursePriority={must:'必背',understand:'理解應用',reference:'背景了解'};
const lectureFiles={
  '人工智慧應用 1':'08_MIS-人工智慧簡介-2026-1.pdf',
  '人工智慧應用 2':'08_MIS-人工智慧簡介-2026-2.pdf',
  '人工智慧應用 3':'08_MIS-人工智慧簡介-2026-3.pdf',
  'MIS Lab 1':'MIS Lab 1 (2).pdf',
  'MIS Lab 2':'MIS Lab 2.pdf',
  'MIS Lab 3':'MIS_lab3_class_final.pdf',
  'MIS 實作與期末專題':'10-MIS實作與期末專題-2026 (1).pdf'
};
function lectureReferences(source) {
  return source.split('；').map(reference=>{
    const [name,pages]=reference.split('｜');
    const file=lectureFiles[name],firstPage=pages?.match(/PDF\s*(\d+)/)?.[1];
    if(!file||!firstPage)return e(reference);
    return `<a href="../${encodeURIComponent(file)}#page=${firstPage}" target="_blank" rel="noopener" title="開啟原始簡報第 ${firstPage} 頁">${e(reference)}</a>`;
  }).join('；');
}
function conceptCards(s, highlight = false) {
  const course=window.COURSE_LESSONS[s.id];
  const guide=window.REVIEW_GUIDE[s.id];
  if(!course)return legacyConceptCards(s,highlight);
  return `<div class="lesson-outline"><h2>本節學習順序</h2><p>${e(course.lead)}</p>${highlight?`<div class="topic-path">${course.steps.map((step,i)=>`<button type="button" class="topic-link" data-topic="${i}"><span>${i+1}</span>${e(step.title)}</button>`).join('')}</div>`:''}<p class="lesson-source">簡報對照 · ${lectureReferences(guide.source)} · 點選查看原 PDF</p></div>`+course.steps.map((step,i)=>{
    const marker=step.mark?`<div class="topic-marker ${/紅字|深紅|紅框|紅色/.test(step.mark)?'topic-marker-red':''}"><strong>簡報標示</strong><span>${e(step.mark)}</span></div>`:'';
    const interactive=step.widget?`<div class="topic-widget"><div data-w="${e(step.widget)}" ${step.steps?`data-steps="${e(step.steps)}"`:''}></div></div>`:'';
    return `<section class="topic-section" ${highlight?`id="topic-${i}" aria-labelledby="topic-title-${i}"`:''}><div class="concept-card course-topic topic-${step.level}"><div class="topic-head"><span class="topic-number">${String(i+1).padStart(2,'0')}</span><h2 ${highlight?`id="topic-title-${i}"`:''}>${e(step.title)}</h2><span class="topic-priority priority-${step.level}">${coursePriority[step.level]}</span></div>${marker}<div class="topic-content" ${highlight?`data-hl="${s.id}:course:${i}"`:''}>${step.html}</div>${step.figure?figureCard(s):''}${interactive}</div></section>`;
  }).join('');
}
function lesson(s) {
  const u = s.u, index = sectionIndex(s), prev = u.sections[index-1], next = u.sections[index+1];
  meta.read[s.id]=true; save();
  main.innerHTML = `<div class="breadcrumb"><a href="#home">課程總覽</a><span>›</span><a href="#u${u.id}">${u.title}</a><span>›</span><span>小節 ${index+1}</span></div>${title(`單元 ${u.id} · 小節 ${index+1}/${u.sections.length}`,s.t)}<div class="study-toolbar"><span>必背＝掌握定義、配對與公式；理解應用＝會判斷情境；背景了解＝補充脈絡。複習建議依簡報整理。</span><a href="#quick/${s.id}">前往小測驗 ↓</a></div><div class="concept-stack">${conceptCards(s,true)}</div><div class="card challenge-card"><div><h2>觀念小測驗</h2><p>${s.quick.length} 道題目，即時回饋並提供完整觀念解說。</p></div>${button('#quick/'+s.id,completed(s)?'重做小測驗 →':'開始小測驗 →')}</div><div class="lesson-footer">${prev?button(`#u${u.id}/${prev.id}`,'← 上一小節','alt'):button(`#u${u.id}`,'← 回章節框架','alt')}${next?button(`#u${u.id}/${next.id}`,'下一小節 →','alt'):button(`#q${u.id}`,'單元挑戰 →','alt')}</div><details class="previous-notes"><summary>查看先前版本的筆記與螢光標記</summary><div class="previous-notes-body"></div></details>`;
  window.UserTools&&UserTools.applyEdits(main); wrapTables(main); renderHighlights(main); widgets(); nav(u.id,s.id); doJump();
  main.querySelectorAll('[data-topic]').forEach(button=>button.onclick=()=>document.getElementById(`topic-${button.dataset.topic}`).scrollIntoView({behavior:'smooth',block:'start'}));
  const previousNotes=main.querySelector('.previous-notes');
  previousNotes.addEventListener('toggle',()=>{
    if(!previousNotes.open||previousNotes.dataset.loaded)return;
    previousNotes.dataset.loaded='true';
    const body=previousNotes.querySelector('.previous-notes-body');
    body.innerHTML=legacyConceptCards(s,true);
    window.UserTools&&UserTools.applyEdits(body);wrapTables(body);renderHighlights(body);widgets(body);
  });
}
function wrapTables(root) {
  root.querySelectorAll('table').forEach(table => {
    if (table.parentElement.classList.contains('table-scroll')) return;
    const wrapper=document.createElement('div'); wrapper.className='table-scroll'; wrapper.tabIndex=0;
    table.replaceWith(wrapper); wrapper.append(table);
  });
}
function textNodes(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode: n => n.parentElement.closest('button,input,select,textarea,svg,[data-w]') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT});
  const result=[]; while(walker.nextNode()) result.push(walker.currentNode); return result;
}
function cardText(card) { return textNodes(card).map(n=>n.data).join(''); }
// Anchor a highlight by its text (quote plus nearby context) so it survives edits to the page text.
function anchor(h, text) {
  if(h.quote===undefined) { h.quote=text.slice(h.start,h.end); h.prefix=text.slice(Math.max(0,h.start-20),h.start); h.suffix=text.slice(h.end,h.end+20); return true; }
  if(!h.quote) return false;
  if(text.slice(h.start,h.end)===h.quote) { h.orphan=false; return true; }
  const pre=h.prefix||'', suf=h.suffix||'';
  let best=-1, bestScore=-Infinity, i=text.indexOf(h.quote);
  while(i>=0) {
    const score=(text.slice(Math.max(0,i-pre.length),i)===pre?2:0)+(text.slice(i+h.quote.length,i+h.quote.length+suf.length)===suf?2:0)-Math.min(1,Math.abs(i-h.start)/100000);
    if(score>bestScore) { bestScore=score; best=i; }
    i=text.indexOf(h.quote,i+1);
  }
  if(best<0) { h.orphan=true; return false; }
  h.start=best; h.end=best+h.quote.length; h.orphan=false; return true;
}
function renderHighlights(root) {
  let changed=false;
  root.querySelectorAll('[data-hl]').forEach(card => {
    card.querySelectorAll('mark[data-mark]').forEach(mark=>mark.replaceWith(...mark.childNodes));
    card.normalize();
    const text=cardText(card);
    const ranges=(meta.highlights[card.dataset.hl] || []).filter(h=>{
      const before=JSON.stringify([h.start,h.end,h.quote,h.orphan]);
      const ok=anchor(h,text);
      if(JSON.stringify([h.start,h.end,h.quote,h.orphan])!==before) changed=true;
      return ok;
    });
    let offset=0;
    textNodes(card).forEach(node => {
      const length=node.length, start=offset, end=offset+length; offset=end;
      const hits=ranges.filter(h=>h.start<end && h.end>start).sort((a,b)=>a.start-b.start);
      if(!hits.length) return;
      const frag=document.createDocumentFragment(); let pos=0;
      hits.forEach(h=>{
        const left=Math.max(h.start-start,0,pos), right=Math.min(h.end-start,length);
        if(right<=left) return;
        if(left>pos) frag.append(node.data.slice(pos,left));
        const mark=document.createElement('mark'); mark.dataset.mark=h.id; mark.className='hl-'+h.color+(h.comment?' has-comment':'');
        if(!h.comment) mark.title='點擊編輯或移除標記'; mark.textContent=node.data.slice(left,right); frag.append(mark); pos=right;
      });
      if(pos<length) frag.append(node.data.slice(pos)); node.replaceWith(frag);
    });
  });
  if(changed) save();
}
const palette=document.getElementById('palette');
function hidePalette(){palette.hidden=true;activeSelection=null;}
function inspectSelection() {
  if(window.UserTools&&UserTools.isEditing()) { hidePalette(); return; }
  const selection=window.getSelection();
  if(!selection || selection.isCollapsed || !selection.rangeCount) { hidePalette(); return; }
  const r=selection.getRangeAt(0), container=n=>n.nodeType===1?n:n.parentElement;
  const card=container(r.startContainer).closest('[data-hl]');
  if(!card || card!==container(r.endContainer).closest('[data-hl]') || !selection.toString().trim()) { hidePalette(); return; }
  const prefix=document.createRange(); prefix.selectNodeContents(card); prefix.setEnd(r.startContainer,r.startOffset);
  const start=prefix.toString().length, end=start+r.toString().length;
  activeSelection={card,key:card.dataset.hl,start,end};
  const rect=r.getBoundingClientRect(); palette.hidden=false;
  const left=Math.max(8,Math.min(innerWidth-palette.offsetWidth-8,rect.left+rect.width/2-palette.offsetWidth/2));
  palette.style.left=left+'px'; palette.style.top=Math.max(8,rect.top>palette.offsetHeight+8?rect.top-palette.offsetHeight-8:Math.min(innerHeight-palette.offsetHeight-8,rect.bottom+8))+'px';
}
document.addEventListener('selectionchange',()=>setTimeout(inspectSelection,0));
palette.addEventListener('pointerdown',event=>event.preventDefault());
palette.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{
  if(!activeSelection) return;
  const {card,key,start,end}=activeSelection;
  const text=cardText(card), quote=text.slice(start,end);
  if(!quote.trim()) { hidePalette(); return; }
  const id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  const existing=meta.highlights[key]||[];
  const cut=(h,s,e2)=>({...h,start:s,end:e2,quote:text.slice(s,e2),prefix:text.slice(Math.max(0,s-20),s),suffix:text.slice(e2,e2+20)});
  // Keep non-overlapping portions when a new mark crosses an old one.
  meta.highlights[key]=existing.flatMap(h=>h.orphan||h.end<=start||h.start>=end?[h]:[
    ...(h.start<start?[cut(h,h.start,start)]:[]), ...(h.end>end?[cut(h,end,h.end)]:[])
  ]).concat({id,start,end,color:b.dataset.color,quote,prefix:text.slice(Math.max(0,start-20),start),suffix:text.slice(end,end+20)});
  save(); window.getSelection().removeAllRanges(); renderHighlights(main); hidePalette(); nav(...navState);
  if(b.dataset.color==='comment') { const m=main.querySelector(`mark[data-mark="${id}"]`); if(m) openPop(m,'edit'); }
}));
// Comment popover (private notes attached to marked text)
const pop=document.createElement('div'); pop.id='comment-pop'; pop.className='comment-pop'; pop.hidden=true; document.body.append(pop);
let popState=null, pendingJump=null;
const marksOf=(key,id)=>(meta.highlights[key]||[]).filter(h=>h.id===id);
function closePop(cancel) {
  if(popState&&cancel&&popState.isNew) {
    meta.highlights[popState.key]=(meta.highlights[popState.key]||[]).filter(h=>h.id!==popState.id); save(); renderHighlights(main);
  }
  popState=null; pop.hidden=true;
}
function placePop(mark) {
  const rect=(mark.getClientRects()[0]||mark.getBoundingClientRect());
  pop.style.left=Math.max(8,Math.min(innerWidth-pop.offsetWidth-8,rect.left))+'px';
  pop.style.top=(rect.bottom+pop.offsetHeight+16<innerHeight?rect.bottom+8:Math.max(8,rect.top-pop.offsetHeight-8))+'px';
}
// mode 'view': read-only card shown on hover (pencil icon switches to edit); mode 'edit': textarea
function openPop(mark,mode,pinned) {
  const key=mark.closest('[data-hl]').dataset.hl, id=mark.dataset.mark, hs=marksOf(key,id);
  if(!hs.length) return;
  const h=hs[0];
  if(!h.comment) mode='edit';
  closePop(true);
  popState={key,id,isNew:h.color==='comment'&&!h.comment,mode,pinned:!!pinned};
  const quote=h.quote||'', q=`<div class="pop-quote">${e(quote.length>60?quote.slice(0,60)+'…':quote)}</div>`;
  pop.classList.toggle('is-view',mode==='view');
  if(mode==='view') {
    pop.innerHTML=`<button type="button" class="pop-edit" data-a="edit" title="編輯留言" aria-label="編輯留言">✎</button>${q}<div class="pop-text">${e(h.comment)}</div>`;
  } else {
    pop.innerHTML=`${q}<textarea rows="3" placeholder="寫下你的留言（只有你看得到）">${e(h.comment||'')}</textarea><div class="pop-actions"><button type="button" class="btn" data-a="save">儲存</button><button type="button" class="btn alt" data-a="remove">移除標記</button><button type="button" class="btn alt" data-a="close">關閉</button></div>`;
  }
  pop.hidden=false; placePop(mark);
  if(mode==='edit') pop.querySelector('textarea').focus();
}
// hover on a commented mark shows its comment automatically
let popHideTimer=null;
const cancelPopHide=()=>{ clearTimeout(popHideTimer); popHideTimer=null; };
const schedulePopHide=()=>{ cancelPopHide(); popHideTimer=setTimeout(()=>{ if(popState&&popState.mode==='view'&&!popState.pinned) closePop(false); },250); };
main.addEventListener('mouseover',event=>{
  const mark=event.target.closest('mark.has-comment[data-mark]');
  if(!mark||event.buttons||!window.getSelection().isCollapsed) return;
  if(window.UserTools&&UserTools.isEditing()) return;
  if(popState&&popState.mode==='edit') return;
  cancelPopHide();
  if(popState&&popState.id===mark.dataset.mark) return;
  openPop(mark,'view',false);
});
main.addEventListener('mouseout',event=>{
  if(event.target.closest&&event.target.closest('mark.has-comment[data-mark]')) schedulePopHide();
});
pop.addEventListener('mouseenter',cancelPopHide);
pop.addEventListener('mouseleave',()=>{ if(popState&&popState.mode==='view') schedulePopHide(); });
pop.addEventListener('click',event=>{
  const a=event.target.closest('button')?.dataset.a; if(!a||!popState) return;
  if(a==='edit') { const m=main.querySelector(`mark[data-mark="${popState.id}"]`); if(m) openPop(m,'edit'); return; }
  const {key,id}=popState, hs=marksOf(key,id), text=(pop.querySelector('textarea')||{value:''}).value.trim();
  if(a==='save') {
    hs.forEach(h=>{ if(text) h.comment=text; else delete h.comment; });
    if(!text&&hs.some(h=>h.color==='comment')) meta.highlights[key]=meta.highlights[key].filter(h=>h.id!==id);
    popState=null; pop.hidden=true; save(); renderHighlights(main); nav(...navState);
  } else if(a==='remove') {
    meta.highlights[key]=meta.highlights[key].filter(h=>h.id!==id);
    popState=null; pop.hidden=true; save(); renderHighlights(main); nav(...navState);
  } else closePop(true);
});
pop.addEventListener('keydown',event=>{
  if(event.key==='Escape') closePop(true);
  if(event.key==='Enter'&&(event.ctrlKey||event.metaKey)) pop.querySelector('[data-a="save"]').click();
});
document.addEventListener('keydown',event=>{ if(event.key==='Escape'&&popState&&popState.mode==='view') closePop(false); });
document.addEventListener('pointerdown',event=>{ if(popState&&!pop.contains(event.target)&&!event.target.closest('mark[data-mark]')) closePop(true); });
function doJump() {
  if(!pendingJump) return;
  const id=pendingJump; pendingJump=null;
  const flash=m=>{ m.scrollIntoView({block:'center'}); m.classList.add('flash'); setTimeout(()=>m.classList.remove('flash'),2200); };
  const find=()=>main.querySelector(`mark[data-mark="${id}"]`);
  const m=find(); if(m) { flash(m); return; }
  const notes=main.querySelector('.previous-notes');
  if(notes) { notes.open=true; setTimeout(()=>{ const m2=find(); if(m2) flash(m2); },150); }
}
main.addEventListener('click',event=>{
  const jump=event.target.closest('[data-jump]'); if(jump) pendingJump=jump.dataset.jump;
  const mark=event.target.closest('mark[data-mark]');
  if(!mark || !window.getSelection().isCollapsed) return;
  if(window.UserTools&&UserTools.isEditing()) return;
  openPop(mark,mark.classList.contains('has-comment')?'view':'edit',true);
});
const allComments=()=>{
  const out=[];
  Object.entries(meta.highlights).forEach(([key,list])=>{
    const seen=new Set();
    (list||[]).forEach(h=>{ if(!h.comment||seen.has(h.id)) return; seen.add(h.id); out.push({key,h,sid:key.split(':')[0]}); });
  });
  return out;
};
function commentsPage() {
  const items=allComments(), order=Object.keys(secs);
  items.sort((a,b)=>order.indexOf(a.sid)-order.indexOf(b.sid)||a.h.start-b.h.start);
  const groups={}; items.forEach(it=>(groups[it.sid]||(groups[it.sid]=[])).push(it));
  const body=items.length?Object.entries(groups).map(([sid,list])=>{
    const s=secs[sid];
    return `<div class="card"><h2 class="cm-head">${s?`<a href="${sectionHref(s)}">${e(s.u.title)} · ${e(s.t)}</a>`:e(sid)}</h2>`+list.map(({key,h})=>`<div class="cm-item ${h.orphan?'orphan':''}" data-key="${e(key)}" data-id="${h.id}"><div class="cm-quote"><mark class="hl-comment has-comment">${e(h.quote||'')}</mark></div><p class="cm-text">${e(h.comment).replace(/\n/g,'<br>')}</p><div class="cm-actions">${s&&!h.orphan?`<a class="btn" href="${sectionHref(s)}" data-jump="${h.id}">跳到原文 →</a>`:''}${h.orphan?'<span class="warn">原文已被修改，找不到對應文字</span>':''}<button type="button" class="btn alt" data-cm-del>刪除留言與標記</button></div></div>`).join('')+`</div>`;
  }).join(''):`<div class="card"><p>還沒有留言。在課程內文選取文字，按調色盤上的 💬 即可新增；有留言的文字會顯示灰底。</p></div>`;
  main.innerHTML=title('我的筆記','我的留言',`共 ${items.length} 則。留言只存在這個瀏覽器，不會上傳，也不會給 AI 看。`)+body+`<div class="card backup-card"><h2>備份與還原</h2><p>留言、螢光標記、便條紙、編輯內容與插入的圖片都只存在這個瀏覽器。換電腦或清除瀏覽器資料前，請先匯出備份；之後可匯入還原。</p><div class="cm-actions"><button type="button" class="btn" id="bk-export">匯出備份</button><button type="button" class="btn alt" id="bk-import">匯入備份</button></div></div>`;
  main.querySelectorAll('[data-cm-del]').forEach(b=>b.onclick=()=>{
    const it=b.closest('.cm-item');
    meta.highlights[it.dataset.key]=(meta.highlights[it.dataset.key]||[]).filter(h=>h.id!==it.dataset.id);
    save(); commentsPage(); nav(...navState);
  });
  document.getElementById('bk-export').onclick=()=>UserTools.exportBackup();
  document.getElementById('bk-import').onclick=()=>UserTools.importBackup();
}
function qhtml(q,n) {
  return `<article class="q${meta.stars[q.id]?' starred':''}" data-id="${q.id}"><div class="q-heading"><span>題目 ${n}</span><span class="q-tools">${starBtn(q)}<button class="help-icon" type="button" title="作答後可查看觀念解說" aria-label="查看考點觀念" disabled>?</button></span></div><p class="question-text">${e(q.q)}</p><div class="options">${q.view.map((o,i)=>`<button class="opt" data-i="${i}"><span class="option-letter">${letters[i]}</span><span>${e(o[0])}</span></button>`).join('')}</div><div class="after" aria-live="polite"></div></article>`;
}
function explainOf(q) {
  if(q.id[0]==='a'){ const [u,i]=q.id.slice(1).split('-'); return ((window.ADV_EXPLAIN||{})[u]||[])[+i]||null; }
  const src={m:window.MOCK_EXPLAIN,l:window.LAB1_EXPLAIN}[q.id[0]]; return src?src[+q.id.slice(1)]:null;
}
function starBtn(q) { const on=!!meta.stars[q.id]; return `<button class="star-btn${on?' on':''}" type="button" data-star="${q.id}" aria-pressed="${on}" title="${on?'取消星號':'標記星號：特別要注意的題目'}">${on?'★':'☆'}<span>${on?'已標記':'標記'}</span></button>`; }
function starCount(qs) { return qs.filter(q=>meta.stars[q.id]).length; }
function syncStars() {
  const n=document.getElementById('star-count'); if(n) n.textContent=main.querySelectorAll('.q.starred').length;
  main.querySelectorAll('.mock-sheet tr[data-q]').forEach(tr=>{const on=!!meta.stars[tr.dataset.q];tr.classList.toggle('starred',on);const c=tr.querySelector('.st-cell');if(c)c.textContent=on?'★':'';});
  const f=main.querySelector('.exam-filter .on'); if(f) applyFilter(f.dataset.f);
}
function applyFilter(mode) {
  main.querySelectorAll('.exam-filter button').forEach(b=>b.classList.toggle('on',b.dataset.f===mode));
  main.querySelectorAll('.q').forEach(box=>{const star=box.classList.contains('starred'),wrong=box.dataset.ok!=='1';box.hidden=mode==='star'?!star:mode==='wrong'?!wrong:false;});
  main.querySelectorAll('.mock-sheet tr[data-q]').forEach(tr=>{tr.hidden=mode==='star'?!tr.classList.contains('starred'):mode==='wrong'?tr.classList.contains('r-ok'):false;});
  const empty=main.querySelector('.filter-empty'); if(empty) empty.hidden=!!main.querySelector('.q:not([hidden])');
}
function filterBar(qs) { return `<div class="exam-filter" role="group" aria-label="篩選題目"><button type="button" class="on" data-f="all">全部題目</button><button type="button" data-f="star">只看星號題（<span id="star-count">${starCount(qs)}</span>）</button><button type="button" data-f="wrong">只看答錯</button></div><p class="filter-empty muted" hidden>沒有符合的題目。作答時按題目右上角的 ☆ 就能標記星號。</p>`; }
function advCard(u) {
  const qs=adv[u.id]; if(!qs) return '';
  const a=(examStore().exams['adv'+u.id]||[]), last=a[0], best=a.length?Math.max(...a.map(x=>percent(x.right,x.total))):null;
  return `<div class="card challenge-card adv-card"><div><h2>進階考卷 · Advanced Exam</h2><p>${qs.length} 題英文單選題，比單元挑戰更難，交卷後有中文詳解與出處頁碼；作答時可以替重要題目打星號。${last?`<br><b>上次 ${percent(last.right,last.total)} 分 · 最佳 ${best} 分 · 已考 ${a.length} 次</b>`:''}</p></div>${button('#adv'+u.id,last?'再考一次 / 看紀錄 →':'開始進階考卷 →')}</div>`;
}
function mockExplain(q) {
  const x=explainOf(q);
  if(!x) return '';
  return `<div class="mock-exp"><p class="mock-src"><span class="src-tag">${e(x.tag)}</span><span>出處 · ${e(x.src)}</span></p><p><b>詳解</b>${e(x.exp)}</p><p class="mock-map">心智圖位置 · <a href="#mindmap">${e(x.map)}</a></p></div>`;
}
function reveal(box,q,pick) {
  const ok=pick!=null&&!!q.view[pick][2], ci=q.view.findIndex(o=>o[2]), s=secs[q.c];
  box.querySelectorAll('.opt').forEach((b,i)=>{
    const o=q.view[i]; b.disabled=true; b.classList.remove('sel');
    if(o[2]) b.classList.add('ok'); else if(i===pick) b.classList.add('no');
    b.insertAdjacentHTML('beforeend',`<span class="why">${o[2]?'✓ 正確':'✕ 錯誤'} · ${e(o[1])}</span>`);
  });
  box.querySelector('.after').innerHTML=`<div class="exp"><p class="vd ${ok?'g':'b'}">${ok?'答對了！':pick==null?'未作答':'答錯了'}</p><p><strong>正確答案 ${letters[ci]}</strong> · ${e(q.view[ci][0])}</p><p class="muted">考點 · ${s.u.title} / ${s.t}</p>${mockExplain(q)}<details class="rv"><summary>查看完整觀念解說</summary><div class="rvbody"></div></details></div>`;
  const d=box.querySelector('details.rv'), help=box.querySelector('.help-icon');
  help.disabled=false; help.title='查看完整觀念解說'; help.onclick=()=>{d.open=!d.open; if(d.open) d.scrollIntoView({block:'nearest',behavior:'smooth'});};
  d.addEventListener('toggle',()=>{
    if(d.open && !d.dataset.loaded) { d.dataset.loaded='1'; const body=d.querySelector('.rvbody'); body.innerHTML=conceptCards(s); wrapTables(body); widgets(body); }
  });
}
function weakList(ids=Object.keys(secs)) {
  const weak=ids.filter(c=>meta.weak[c]).sort((a,b)=>stat(b).miss-stat(a).miss);
  if (!weak.length) return `<div class="empty"><span class="empty-icon">✓</span><h3>目前沒有待加強的觀念</h3><p>作答後答錯的考點會出現在這裡。</p></div>`;
  return `<div class="weak-list">${weak.map(c=>{const s=secs[c], t=stat(c); return `<div class="weak-row"><div><span class="eyebrow">單元 ${s.u.id} · ${s.u.title}</span><h3>${s.t}</h3><p>累計答錯 ${t.miss} 次 · 最近作答紀錄 ${t.ok}/${t.n} 正確</p></div><div class="weak-actions">${button(sectionHref(s),'回去複習','alt')}${button('#practice/'+c,'開始加練 →')}</div></div>`;}).join('')}</div>`;
}
function session(config) {
  const qs=shuffle(config.qs).map(q=>({...q,view:shuffle(q.o)}));
  let cursor=0,right=0; const misses=new Set();
  function render() {
    const finished=cursor===qs.length;
    const s=config.section, u=config.unit;
    const navHref=s?sectionHref(s):'#u'+u.id;
    main.innerHTML=`<div class="breadcrumb"><a href="${navHref}">← ${s?s.t:u.title}</a></div>${title(config.type,config.heading,config.description)}<div class="quiz-status"><span>進度 ${cursor} / ${qs.length}</span><span>答對 ${right} 題</span>${bar(cursor,qs.length)}</div>`;
    if(finished) {
      if(config.practice && right===qs.length && qs.length) { delete meta.weak[s.id]; save(); }
      nav(u.id,s?.id||'',config.practice?'practice':'challenge');
      const next=s&&u.sections[sectionIndex(s)+1];
      main.insertAdjacentHTML('beforeend',`<div class="card result-card"><div class="result-number">${right}<small> / ${qs.length}</small></div><h2>${right===qs.length&&qs.length?'完成挑戰！':'本次練習完成'}</h2><p>${config.practice?(right===qs.length?'本組全部答對，已從弱點清單移除。':'請再複習並重做，整組全部答對後即可移除弱點。'):'本次答題結果已記錄。'}</p><button id="retry" class="btn alt">重新作答</button>${misses.size?button('#report','查看弱點與加練 →'):config.practice?button('#report','返回弱點清單 →'):next?button(`#u${u.id}/${next.id}`,'下一小節 →'):s?button('#q'+u.id,'單元挑戰 →'):button('#mock','前往模擬考 →')}</div>${misses.size?`<div class="card"><h2>本次待加強考點</h2>${weakList([...misses])}</div>`:''}`);
      document.getElementById('retry').onclick=()=>session(config); return;
    }
    const q=qs[cursor]; main.insertAdjacentHTML('beforeend',qhtml(q,cursor+1)+`<div class="quiz-footer"><a href="${navHref}">回到觀念</a><button class="btn" id="next-question" disabled>${cursor+1===qs.length?'查看結果 →':'下一題 →'}</button></div>`);
    const box=main.querySelector('.q'), nextBtn=document.getElementById('next-question');
    box.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
      const pick=+b.dataset.i, ok=!!q.view[pick][2];
      if(ok) right++; else misses.add(q.c);
      record(q,ok); if(config.practice && cursor+1===qs.length && right===qs.length) { delete meta.weak[s.id]; save(); } reveal(box,q,pick); nextBtn.disabled=false;
      main.querySelector('.quiz-status').innerHTML=`<span>進度 ${cursor+1} / ${qs.length}</span><span>答對 ${right} 題</span>${bar(cursor+1,qs.length)}`;
      nav(u.id,s?.id||'',s?'':'challenge');
    });
    nextBtn.onclick=()=>{cursor++;render();scrollTo(0,0);};
  }
  render(); scrollTo(0,0);
}
function quick(s) { session({qs:s.quick,section:s,unit:s.u,type:'觀念小測驗',heading:s.t,description:'單選題 · 作答後立即提供逐項詳解與完整觀念卡。'}); }
function practicePage(s) { session({qs:s.practice,section:s,unit:s.u,practice:true,type:'弱點加練',heading:s.t,description:'這組題目專門練習此考點，全部答對即可移除弱點。'}); }
function challenge(u, mode) {
  if(mode==='run'||mode==='all'||mode==='wrong') {
    const qs=mode==='all'?u.qs.concat(extras.filter(q=>secs[q.c].u.id===u.id)):mode==='wrong'?u.qs.concat(u.challenge.filter(q=>q.id.startsWith('x'))).filter(q=>store[q.id]&&!store[q.id].ok):u.challenge;
    session({qs,unit:u,type:'單元挑戰',heading:u.title,description:'情境式單選題 · 選項順序隨機 · 作答後立即解說。'}); return;
  }
  main.innerHTML=title(`單元 ${u.id} · 進階練習`,'單元挑戰',u.title)+`<div class="card challenge-intro"><h2>將觀念帶入實際情境</h2><p>完成小節觀念卡後，用英文情境題驗證你能否分辨相近概念，作出適當的管理決策。</p><div class="exam-facts"><div><strong>${u.challenge.length}</strong><span>進階題</span></div><div><strong>${u.sections.length}</strong><span>涵蓋小節</span></div><div><strong>即時</strong><span>答案回饋</span></div></div>${button('#q'+u.id+'/run','開始挑戰 →')}${button('#q'+u.id+'/all','全部單元題','alt')}${button('#q'+u.id+'/wrong','重做單元錯題','text-btn')}</div><div class="card"><h2>觀念小測驗</h2>${u.sections.map(s=>`<div class="simple-row"><a href="#quick/${s.id}">${s.t}</a><span>${secs[s.id].quick.length} 題</span></div>`).join('')}</div>`;
}
const MOCK_CFG = {list:()=>mock, eyebrow:'跨單元綜合測驗', heading:'期末模擬考', desc:'依現有期末練習格式，整合 AI 課程與三個 Lab。', intro:'題目與選項為英文，交卷後顯示中文詳解、出處、得分與本次答錯的觀念。可反覆作答。', foot:'正式期末考為中文出題，本練習採英文以熟悉專有名詞。題目為自編。', minutes:60, start:'開始模擬考 →', running:'模擬考作答中', done:'模擬考完成', retry:'重新模擬考'};
const LAB1_CFG = {list:()=>lab1, eyebrow:'Lab 1 Predict · 進階考卷', heading:'Lab 1 進階考卷', desc:'依 Lab 1 講義與 HW1（Telco 客戶流失）出題，比模擬考更細，含計算與陷阱選項。', intro:'中文出題、專有名詞附英文。交卷後顯示詳解、講義頁碼出處與逐題對照表。可反覆作答。', foot:'題目為依講義與 HW1 自編，正式考試以課堂公告為準。', minutes:40, start:'開始 Lab 1 考卷 →', running:'Lab 1 考卷作答中', done:'Lab 1 考卷完成', retry:'重新作答'};
const ADV_CFGS = {};
function advCfg(u) {
  return ADV_CFGS[u.id] ||= {list:()=>adv[u.id], key:'adv'+u.id, unit:u, eyebrow:`單元 ${u.id} · 進階考卷 Advanced Exam`, heading:`${u.title}｜進階考卷`, desc:`${u.en} · 依講義、Lab 與作業出題，難度高於單元挑戰。`, intro:'題目與選項為英文。作答時可按題目右上角的 ☆ 替特別要注意的題目打星號（星號會一直保存）。交卷後顯示中文詳解、講義頁碼出處、心智圖位置，並可「只看星號題」或「只看答錯」。每次交卷都會保存紀錄。', foot:'題目為依講義、Lab 與作業自編，正式期末考為中文出題。', minutes:25, start:'開始作答 →', running:'進階考卷作答中', done:'進階考卷完成', retry:'重新作答'};
}
const examKey = cfg => cfg.key || (cfg===LAB1_CFG ? 'lab1' : 'mock');
function examStore() { meta.exams ||= {}; meta.examDrafts ||= {}; return meta; }
function packQs(qs) { return qs.map(q => [q.id, q.view.map(o => q.o.indexOf(o))]); }
function unpackQs(cfg, items) {
  const byId = Object.fromEntries(cfg.list().map(q => [q.id, q]));
  return (items||[]).filter(([id,v]) => byId[id] && v.length===byId[id].o.length).map(([id,v]) => ({...byId[id], view: v.map(i => byId[id].o[i])}));
}
const fmtTime = t => { const d=new Date(t); return `${d.getMonth()+1}/${d.getDate()} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`; };
function legacyRecord(cfg) {
  if (cfg!==LAB1_CFG) return null;
  const done = lab1.filter(q => store[q.id]);
  return done.length ? done : null;
}
function mockPage(cfg=MOCK_CFG) {
  if(cfg instanceof Event) cfg=MOCK_CFG;
  const pool=cfg.list(), key=examKey(cfg), M=examStore();
  const attempts=M.exams[key]||[], draft=M.examDrafts[key];
  const history = attempts.length ? `<div class="card"><h2>作答紀錄</h2><p class="muted">每次交卷都會保存在這個瀏覽器，可以隨時回來看詳解。</p><div class="table-scroll"><table class="mock-sheet"><thead><tr><th>交卷時間</th><th>分數</th><th>答對</th><th></th></tr></thead><tbody>${attempts.map((a,i)=>`<tr><td>${fmtTime(a.at)}</td><td><b>${percent(a.right,a.total)}</b> 分</td><td>${a.right} / ${a.total}</td><td><button type="button" class="btn alt exam-review" data-i="${i}">查看詳解</button></td></tr>`).join('')}</tbody></table></div></div>` : '';
  const legacy = !attempts.length && legacyRecord(cfg) ? `<div class="card"><h2>舊的作答紀錄</h2><p class="muted">之前那次交卷只保存了「每題答對或答錯」，沒有保存妳選了哪個選項。下面可以逐題看題目、正確答案和詳解。</p><button type="button" class="btn alt" id="exam-legacy">查看舊紀錄詳解</button></div>` : '';
  const resume = draft && draft.deadline>Date.now() ? `<div class="card challenge-card"><div><h2>有一份還沒交卷的作答</h2><p>已作答 ${Object.keys(draft.picks||{}).length} / ${draft.items.length} 題，剩餘時間會接著計算。</p></div><button type="button" class="btn" id="exam-resume">繼續作答 →</button></div>` : '';
  main.innerHTML=title(cfg.eyebrow,cfg.heading,cfg.desc)+resume+`<div class="card challenge-intro"><h2>準備好了嗎？</h2><p>${cfg.intro}</p><div class="exam-facts"><div><strong>${pool.length}</strong><span>道單選題</span></div><div><strong>${cfg.minutes}</strong><span>分鐘</span></div><div><strong>100</strong><span>滿分</span></div></div><button id="go" class="btn">${cfg.start}</button></div>${history}${legacy}${cfg.unit?`<div class="card challenge-card"><div><h2>回到單元 ${cfg.unit.id}</h2><p>先複習觀念卡，再回來挑戰。</p></div>${button('#u'+cfg.unit.id,'回單元 →','alt')}</div>`:''}${cfg===MOCK_CFG&&lab1.length?`<div class="card challenge-card"><div><h2>Lab 1 進階考卷</h2><p>${lab1.length} 題，專攻 Lab 1 與 HW1 的細節與計算。</p></div>${button('#lab1exam','前往 →')}</div>`:''}<p class="footnote">${cfg.foot}</p>`;
  main.querySelectorAll('.exam-review').forEach(btn=>btn.onclick=()=>{const a=attempts[+btn.dataset.i];examReview(cfg,unpackQs(cfg,a.items),a.picks||{},a,false);});
  const lg=document.getElementById('exam-legacy'); if(lg) lg.onclick=()=>legacyReview(cfg);
  const rs=document.getElementById('exam-resume'); if(rs) rs.onclick=()=>runExam(cfg,unpackQs(cfg,draft.items),{...draft.picks},draft.deadline);
  document.getElementById('go').onclick=()=>{
    delete M.examDrafts[key];
    runExam(cfg, shuffle(pool).map(q=>({...q,view:shuffle(q.o)})), {}, Date.now()+cfg.minutes*60000);
  };
}
function runExam(cfg, qs, picks, deadline) {
  const key=examKey(cfg), M=examStore();
  let ended=false;
  const saveDraft=()=>{ if(ended) return; M.examDrafts[key]={items:packQs(qs),picks,deadline}; save(); };
  saveDraft();
  main.innerHTML=`<div class="exam-top"><span id="exam-progress">已作答 ${Object.keys(picks).length} / ${qs.length}</span><button type="button" class="star-jump" id="star-jump" title="跳到下一個星號題">★ <span id="star-count">${starCount(qs)}</span></button><div class="timer" id="tm">${cfg.minutes}:00</div></div>${title(cfg.eyebrow,cfg.running,'作答會自動暫存；離開這頁再回來，可以從考卷首頁繼續作答。')}${qs.map((q,i)=>qhtml(q,i+1)).join('')}<button class="btn" id="sub">交卷</button>`;
  const tm=document.getElementById('tm'), submit=document.getElementById('sub');
  let jumpAt=-1; document.getElementById('star-jump').onclick=()=>{const list=[...main.querySelectorAll('.q.starred')];if(!list.length)return;jumpAt=(jumpAt+1)%list.length;list[jumpAt].scrollIntoView({behavior:'smooth',block:'start'});};
  main.querySelectorAll('.q').forEach(box=>{
    const p=picks[box.dataset.id]; if(p!=null) box.querySelectorAll('.opt')[p]?.classList.add('sel');
    box.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
      box.querySelectorAll('.opt').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');picks[box.dataset.id]=+b.dataset.i;saveDraft();
      document.getElementById('exam-progress').textContent=`已作答 ${Object.keys(picks).length} / ${qs.length}`;
      submit.dataset.confirm='';submit.textContent='交卷';
    });
  });
  const show=()=>{const left=Math.max(0,Math.ceil((deadline-Date.now())/1000));tm.textContent=`${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`;if(!left)end();};
  function end(){
    if(ended)return;ended=true;clearInterval(timer);
    let right=0; qs.forEach(q=>{const p=picks[q.id],ok=p!=null&&!!q.view[p][2];if(ok)right++;record(q,ok);});
    const attempt={at:Date.now(),items:packQs(qs),picks:{...picks},right,total:qs.length};
    M.exams[key]=[attempt].concat(M.exams[key]||[]).slice(0,10); delete M.examDrafts[key]; save();
    examReview(cfg,qs,picks,attempt,true);
  }
  submit.onclick=()=>{const remaining=qs.length-Object.keys(picks).length;if(remaining&&!submit.dataset.confirm){submit.dataset.confirm='1';submit.textContent=`尚有 ${remaining} 題未答，再按一次交卷`;}else end();};
  timer=setInterval(show,1000);show();scrollTo(0,0);
}
function examResultTable(qs, picks) {
  return qs.map((q,i)=>{const p=picks[q.id],ok=p!=null&&!!q.view[p][2],x=explainOf(q),s=secs[q.c];
    return `<tr class="${ok?'r-ok':'r-no'}${meta.stars[q.id]?' starred':''}" data-q="${q.id}"><td><a href="#" data-jump="${i}">第 ${i+1} 題</a></td><td class="st-cell">${meta.stars[q.id]?'★':''}</td><td>${ok?'✓ 答對':p==null?'— 未答':'✕ 答錯'}</td><td>${x?`<span class="src-tag">${e(x.tag)}</span> ${e(x.src)}`:''}</td><td>${e(s.u.title)} / ${e(s.t)}</td></tr>`;}).join('');
}
function bindJumps() {
  main.querySelectorAll('.mock-sheet [data-jump]').forEach(a=>a.onclick=ev=>{ev.preventDefault();const t=main.querySelectorAll('.q')[+a.dataset.jump];if(t&&t.hidden)applyFilter('all');t&&t.scrollIntoView({behavior:'smooth',block:'start'});});
}
function examReview(cfg, qs, picks, attempt, fresh) {
  const misses=new Set(qs.filter(q=>{const p=picks[q.id];return !(p!=null&&q.view[p][2]);}).map(q=>q.c));
  main.innerHTML=`<div class="exam-top"><span>${fresh?'剛交卷':'交卷時間 '+fmtTime(attempt.at)}</span><div class="timer">已交卷</div></div>${title(cfg.eyebrow,cfg.heading+'｜詳解')}<div id="res"><div class="card result-card"><div class="result-number">${percent(attempt.right,attempt.total)}<small> 分</small></div><h2>${cfg.done}</h2><p>答對 ${attempt.right} / ${attempt.total} 題 · 這次作答已保存，之後可從考卷首頁「作答紀錄」回來看</p><button id="mock-retry" class="btn alt">${cfg.retry}</button><button id="exam-back" class="btn alt">回考卷首頁</button>${button('#report','查看全部弱點 →')}</div><div class="card"><h2>逐題對照：出處與對錯</h2><p class="muted">點題號可跳到該題，看詳解與出處。★ 是妳標記的星號題。</p><div class="table-scroll"><table class="mock-sheet"><thead><tr><th>題號</th><th>★</th><th>結果</th><th>出處</th><th>考點</th></tr></thead><tbody>${examResultTable(qs,picks)}</tbody></table></div></div><div class="card"><h2>這次待加強考點</h2>${weakList([...misses])}</div></div>${filterBar(qs)}${qs.map((q,i)=>qhtml(q,i+1)).join('')}`;
  main.querySelectorAll('.q').forEach(box=>{const q=qs.find(x=>x.id===box.dataset.id),p=picks[q.id];box.dataset.ok=p!=null&&q.view[p][2]?'1':'0';reveal(box,q,p);});
  bindJumps(); main.querySelectorAll('.exam-filter button').forEach(b=>b.onclick=()=>applyFilter(b.dataset.f));
  document.getElementById('mock-retry').onclick=()=>{delete examStore().examDrafts[examKey(cfg)];runExam(cfg,shuffle(cfg.list()).map(q=>({...q,view:shuffle(q.o)})),{},Date.now()+cfg.minutes*60000);};
  document.getElementById('exam-back').onclick=()=>mockPage(cfg);
  cfg.unit?nav(cfg.unit.id,'','adv'):nav(); scrollTo(0,0);
}
function legacyReview(cfg) {
  const qs=legacyRecord(cfg).map(q=>({...q,view:q.o}));
  const right=qs.filter(q=>store[q.id].ok).length;
  main.innerHTML=`${title(cfg.eyebrow,cfg.heading+'｜舊紀錄詳解','這份紀錄只保存了每題的對錯；正確答案固定顯示在 A，選項順序與當時不同。')}<div class="card result-card"><div class="result-number">${percent(right,qs.length)}<small> 分</small></div><h2>舊的作答紀錄</h2><p>答對 ${right} / ${qs.length} 題（最後一次作答）</p><button id="exam-back" class="btn alt">回考卷首頁</button></div><div class="card"><h2>逐題對照</h2><div class="table-scroll"><table class="mock-sheet"><thead><tr><th>題號</th><th>結果</th><th>出處</th><th>考點</th></tr></thead><tbody>${qs.map((q,i)=>{const ok=store[q.id].ok,x=explainOf(q),s=secs[q.c];return `<tr class="${ok?'r-ok':'r-no'}"><td><a href="#" data-jump="${i}">第 ${i+1} 題</a></td><td>${ok?'✓ 答對':'✕ 答錯'}</td><td>${x?`<span class="src-tag">${e(x.tag)}</span> ${e(x.src)}`:''}</td><td>${e(s.u.title)} / ${e(s.t)}</td></tr>`;}).join('')}</tbody></table></div></div>${qs.map((q,i)=>qhtml(q,i+1)).join('')}`;
  main.querySelectorAll('.q').forEach((box,i)=>{const q=qs[i];reveal(box,q,store[q.id].ok?0:null);if(!store[q.id].ok){const vd=box.querySelector('.vd');vd.textContent='當時答錯';}});
  bindJumps(); document.getElementById('exam-back').onclick=()=>mockPage(cfg); scrollTo(0,0);
}
function report() {
  main.innerHTML=title('依作答紀錄整理','弱點清單','從答錯的考點回到觀念卡，做完該考點的獨立加練題組。')+`<div class="card"><div class="section-heading"><h2>待加強觀念</h2><span>${weakCount()} 個</span></div>${weakList()}</div><div class="card"><h2>各單元學習熟練度</h2>${units.map(u=>{const qs=u.qs.concat(extras.filter(q=>secs[q.c].u.id===u.id)), answered=qs.filter(q=>store[q.id]), ok=answered.filter(q=>store[q.id].ok).length;return `<div class="mastery"><div><span>${u.id}. ${u.title}</span><span>答對 ${ok}/${qs.length} · 已答 ${answered.length}</span></div>${bar(ok,qs.length)}</div>`;}).join('')}</div><div class="card settings"><h2>本機學習紀錄</h2><p>作答、進度和螢光筆儲存在瀏覽器 localStorage。換瀏覽器或清除網站資料會失去這些紀錄。</p><button id="clear-answers" class="btn alt">清除作答與進度</button></div>`;
  const clear=document.getElementById('clear-answers');
  clear.onclick=()=>{if(!clear.dataset.confirm){clear.dataset.confirm='1';clear.textContent='再按一次確認清除';return;}all.forEach(q=>delete store[q.id]);meta.weak={};meta.read={};save();nav();report();};
}
function widgets(root){(root||main).querySelectorAll('[data-w]').forEach(el=>{const w=el.dataset.w;el.className='widget';
 if(w==='cm'){el.innerHTML=`<b>互動：混淆矩陣計算器</b>（預設為 HW1 正式模型的結果，可自行改數字）<p>TP <input type="number" data-k="tp" value="293"> FN <input type="number" data-k="fn" value="81"> FP <input type="number" data-k="fp" value="277"> TN <input type="number" data-k="tn" value="758"></p><div></div>`;
  const run=()=>{const v={};el.querySelectorAll('input').forEach(i=>v[i.dataset.k]=Math.max(0,+i.value||0));const d=(a,b)=>b?(a/b).toFixed(3):'—';
   el.querySelector('div').innerHTML=`Accuracy <b>${d(v.tp+v.tn,v.tp+v.tn+v.fp+v.fn)}</b>　Precision <b>${d(v.tp,v.tp+v.fp)}</b>　Recall <b>${d(v.tp,v.tp+v.fn)}</b>　F1 <b>${d(2*v.tp,2*v.tp+v.fp+v.fn)}</b>`};el.oninput=run;run()}
 if(w==='kfold'){el.innerHTML=`<b>互動：k 折交叉驗證</b>　k = <select>${[3,5,10].map(k=>`<option ${k==5?'selected':''}>${k}</option>`).join('')}</select><div></div>`;
  const s=el.querySelector('select'),run=()=>{const k=+s.value;el.querySelector('div').innerHTML=[...Array(k)].map((_,r)=>`<div class="fold">${[...Array(k)].map((_,i)=>`<span class="${i==r?'v':''}">${i==r?'驗證':'訓練'}</span>`).join('')}</div>`).join('')+`<p>共訓練 ${k} 次，每次用 ${k-1} 份訓練、1 份驗證，最後取平均。測試集不參與。</p>`};s.onchange=run;run()}
 if(w==='scale'){el.innerHTML=`<b>互動：標準化與正規化</b><p>輸入一組數字（逗號分隔）：<input type="text" value="20, 50, 70, 100" size="28"></p><div></div>`;
  const i=el.querySelector('input'),run=()=>{const a=i.value.split(/[,，]/).map(Number).filter(x=>!isNaN(x));if(a.length<2)return;const m=a.reduce((s,x)=>s+x,0)/a.length,sd=Math.sqrt(a.reduce((s,x)=>s+(x-m)**2,0)/a.length),lo=Math.min(...a),hi=Math.max(...a);
   el.querySelector('div').innerHTML=`<table><tr><th>原值</th><th>Z-score</th><th>Min-Max</th></tr>${a.map(x=>`<tr><td>${x}</td><td>${sd?((x-m)/sd).toFixed(2):0}</td><td>${hi>lo?((x-lo)/(hi-lo)).toFixed(2):0}</td></tr>`).join('')}</table>平均 ${m.toFixed(2)}、標準差 ${sd.toFixed(2)}`};i.oninput=run;run()}
 if(w==='order'){const steps=el.dataset.steps.split('|');let pos=0;el.innerHTML=`<b>互動：依正確順序點選</b><div></div><div></div><p></p>`;const[,pool,out]=el.children,msg=el.querySelector('p');
  shuffle(steps).forEach(s=>{const b=document.createElement('button');b.className='btn alt';b.textContent=s;b.onclick=()=>{if(s===steps[pos]){pos++;out.insertAdjacentHTML('beforeend',`<div>${pos}. ${s}</div>`);b.remove();msg.textContent=pos===steps.length?'全部正確！':''}else msg.textContent='順序不對，再想想下一步是什麼。'};pool.appendChild(b)})}
 if(w==='fit'){el.innerHTML=`<b>互動：模型複雜度與誤差</b>　<input type="range" min="0" max="100" value="15"><svg viewBox="0 0 320 170" width="100%" style="max-width:520px;display:block"><path d="M20 20 C70 110 160 140 310 155" fill="none" stroke="#1e7a46" stroke-width="3"/><path d="M20 30 C70 115 140 125 180 118 S270 70 310 35" fill="none" stroke="#c2571a" stroke-width="3"/><line y1="10" y2="160" stroke="#1f4e79" stroke-dasharray="4"/><text x="255" y="148" font-size="11">E-in</text><text x="270" y="30" font-size="11">E-out</text></svg><p></p>`;
  const r=el.querySelector('input'),run=()=>{const v=+r.value,x=20+v*2.9;const l=el.querySelector('line');l.setAttribute('x1',x);l.setAttribute('x2',x);el.querySelector('p').textContent=v<35?'欠擬合（Under-fitting）：E-in 與 E-out 都偏高。':v<65?'適中：E-out 接近最低點。':'過擬合（Over-fitting）：E-in 很低，E-out 反而升高。'};r.oninput=run;run()}
 if(w==='gradio'){el.innerHTML=`<b>互動：Gradio 流程模擬</b><p><input type="text" value="Hello lab3"> <select><option>轉成大寫</option><option>轉成小寫</option></select> <button class="btn">開始轉換</button></p><p></p>`;
  el.querySelector('button').onclick=()=>{const t=el.querySelector('input').value,up=el.querySelector('select').selectedIndex===0;el.lastElementChild.innerHTML='click 事件 → 讀取 inputs → 呼叫 fn → return → 更新 outputs：<b></b>';el.lastElementChild.querySelector('b').textContent=up?t.toUpperCase():t.toLowerCase()}}
})}


function route() {
  clearInterval(timer); hidePalette(); closePop(true); window.UserTools&&UserTools.onRoute(); menu.setAttribute('aria-expanded','false');side.classList.remove('open');
  const h=location.hash.slice(1)||'home'; let m;
  scrollTo(0,0);
  if((m=h.match(/^u(\d+)(?:\/(.+))?$/))) {
    const u=units.find(x=>x.id===+m[1]);
    if(u) {const s=secs[m[2]];nav(u.id,s?.id||'');s&&s.u.id===u.id?lesson(s):unit(u);return;}
  }
  if((m=h.match(/^q(\d+)(?:\/(run|all|wrong))?$/))) {const u=units.find(x=>x.id===+m[1]);if(u){nav(u.id,'','challenge');challenge(u,m[2]);return;}}
  if((m=h.match(/^adv(\d+)$/))) {const u=units.find(x=>x.id===+m[1]);if(u&&adv[u.id]){nav(u.id,'','adv');mockPage(advCfg(u));return;}}
  if((m=h.match(/^(quick|practice)\/(.+)$/))&&secs[m[2]]) {const s=secs[m[2]];nav(s.u.id,s.id);m[1]==='quick'?quick(s):practicePage(s);return;}
  nav();h==='mindmap'&&window.MECEPage?MECEPage.render(main):h==='report'?report():h==='mock'?mockPage():h==='lab1exam'&&lab1.length?mockPage(LAB1_CFG):h==='comments'?commentsPage():home();
}
menu.onclick=()=>{const open=side.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));};
document.addEventListener('click',ev=>{const st=ev.target.closest('.star-btn');if(st){ev.preventDefault();const id=st.dataset.star,on=!meta.stars[id];if(on)meta.stars[id]=1;else delete meta.stars[id];save();st.outerHTML=starBtn({id});main.querySelectorAll(`.q[data-id="${id}"]`).forEach(b=>b.classList.toggle('starred',on));syncStars();return;}const a=ev.target.closest('a[href="#mock"],a[href="#lab1exam"],a[href^="#adv"]');if(a&&!a.dataset.jump&&a.getAttribute('href')===location.hash){ev.preventDefault();route();}});
addEventListener('hashchange',()=>{ if(window.UserTools&&UserTools.guardNav()) return; route(); });
window.MISApp={getKey:()=>KEY,route,rerender:()=>{const y=scrollY;route();scrollTo(0,y);}};
route();
})();
