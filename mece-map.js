/* 期末範圍 MECE 心智圖頁面（#mindmap）
   資料來自 mece-data.js 的 window.MECE_MAP；只渲染在 #main，不寫入 app.js 的作答紀錄。 */
(function () {
'use strict';
const KEY = 'mis-final-v2-mece';
const e = v => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let state = {};
try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (_) {}
state.open ||= {};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (_) {} };

function ids(M) {
  const out = { branch: [], sub: [], term: [] };
  M.branches.forEach(b => { out.branch.push(b.id); b.subs.forEach((s, i) => { const sid = `${b.id}${i + 1}`; out.sub.push(sid); s.terms.forEach((_, j) => out.term.push(`${sid}-${j + 1}`)); }); });
  return out;
}
function counts(M) {
  let s = 0, t = 0;
  M.branches.forEach(b => { s += b.subs.length; b.subs.forEach(x => t += x.terms.length); });
  return { b: M.branches.length, s, t };
}
const isOpen = id => !!state.open[id];

function termHtml(sid, j, a) {
  const id = `${sid}-${j + 1}`;
  return `<li class="mm-item mm-term-item" data-id="${id}" data-search="${e((a[0] + ' ' + a[1] + ' ' + a[2] + ' ' + a[3]).toLowerCase())}">
    <button type="button" class="mm-node mm-term ${isOpen(id) ? 'open' : ''}" data-toggle="${id}" aria-expanded="${isOpen(id)}">
      <span class="mm-term-name">${e(a[0])}</span><span class="mm-term-en">${e(a[1])}</span>
    </button>
    <div class="mm-detail" ${isOpen(id) ? '' : 'hidden'}><p><b>解釋</b>${e(a[2])}</p><p><b>例子</b>${e(a[3])}</p></div>
  </li>`;
}
function subHtml(b, s, i) {
  const sid = `${b.id}${i + 1}`;
  return `<li class="mm-item" data-id="${sid}">
    <button type="button" class="mm-node mm-sub ${isOpen(sid) ? 'open' : ''}" data-toggle="${sid}" aria-expanded="${isOpen(sid)}">
      <span class="mm-code">${b.id}${i + 1}</span><span class="mm-sub-name">${e(s.t)}</span><span class="mm-src">${e(s.src)}</span><span class="mm-count">${s.terms.length}</span>
    </button>
    <ul class="mm-children" ${isOpen(sid) ? '' : 'hidden'}>${s.terms.map((a, j) => termHtml(sid, j, a)).join('')}</ul>
  </li>`;
}
function branchHtml(b) {
  return `<li class="mm-item mm-branch-item mm-c-${b.id}" data-id="${b.id}">
    <button type="button" class="mm-node mm-branch ${isOpen(b.id) ? 'open' : ''}" data-toggle="${b.id}" aria-expanded="${isOpen(b.id)}">
      <span class="mm-letter">${b.id}</span><span><strong>${e(b.t)}</strong><small>${e(b.en)}</small><em>${e(b.q)}</em></span><span class="mm-count">${b.subs.length}</span>
    </button>
    <ul class="mm-children" ${isOpen(b.id) ? '' : 'hidden'}>${b.subs.map((s, i) => subHtml(b, s, i)).join('')}</ul>
  </li>`;
}

function setOpen(root, id, open) {
  const li = root.querySelector(`.mm-item[data-id="${id}"]`); if (!li) return;
  const btn = li.querySelector(':scope > .mm-node'), panel = li.querySelector(':scope > .mm-children, :scope > .mm-detail');
  btn.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open));
  if (panel) panel.hidden = !open;
  if (open) state.open[id] = 1; else delete state.open[id];
}
function expandTo(root, M, level) {
  const all = ids(M);
  state.open = {};
  const want = level === 0 ? [] : level === 1 ? all.branch : level === 2 ? all.branch.concat(all.sub) : all.branch.concat(all.sub, all.term);
  all.branch.concat(all.sub, all.term).forEach(id => setOpen(root, id, want.includes(id)));
  save();
}

function render(main) {
  const M = window.MECE_MAP;
  if (!M) { main.innerHTML = '<p>心智圖資料載入失敗。</p>'; return; }
  const c = counts(M);
  main.innerHTML = `<div class="page-heading"><div class="eyebrow">期末範圍總整理</div><h1>MECE 心智圖</h1><p>${c.b} 個主題 → ${c.s} 個子題 → ${c.t} 個關鍵名詞。點主題或子題展開；點名詞看一句話解釋與例子。</p></div>
  <div class="card mm-rule"><b>切分邏輯</b>${e(M.rule)}<div class="mm-legend"><span>來源標籤：</span><span>AI1–3＝人工智慧簡介 1–3</span><span>L1–3＝Lab 講義</span><span>HW1–3＝自己的作業</span><span>期末＝實作與期末專題</span></div></div>
  <div class="mm-toolbar card"><div class="mm-levels" role="group" aria-label="展開層級"><span>顯示到</span><button type="button" class="btn alt" data-level="0">主題</button><button type="button" class="btn alt" data-level="1">子題</button><button type="button" class="btn alt" data-level="2">名詞</button><button type="button" class="btn alt" data-level="3">名詞＋解釋</button></div>
  <label class="mm-search"><span class="sr-only">搜尋名詞</span><input type="search" placeholder="搜尋名詞，例如 Recall、Gradio、幻覺" autocomplete="off"></label><span class="mm-hits" aria-live="polite"></span></div>
  <div class="mm-scroll" tabindex="0" aria-label="可橫向捲動的心智圖"><div class="mm-tree"><div class="mm-root"><strong>${e(M.root)}</strong><small>${e(M.rootSub)}</small></div><ul class="mm-children mm-top">${M.branches.map(branchHtml).join('')}</ul></div></div>`;
  const tree = main.querySelector('.mm-tree');
  tree.addEventListener('click', ev => {
    const btn = ev.target.closest('[data-toggle]'); if (!btn) return;
    const id = btn.dataset.toggle; setOpen(tree, id, !isOpen(id)); save();
  });
  main.querySelector('.mm-levels').addEventListener('click', ev => {
    const b = ev.target.closest('[data-level]'); if (!b) return;
    input.value = ''; filter(''); expandTo(tree, M, +b.dataset.level);
  });
  const input = main.querySelector('.mm-search input'), hits = main.querySelector('.mm-hits');
  let before = null;
  function filter(q) {
    q = q.trim().toLowerCase();
    tree.querySelectorAll('.mm-item').forEach(li => li.classList.remove('mm-dim', 'mm-hit'));
    if (!q) { hits.textContent = ''; if (before) { state.open = before; before = null; tree.querySelectorAll('.mm-item').forEach(li => setOpen(tree, li.dataset.id, !!state.open[li.dataset.id])); save(); } return; }
    if (!before) before = {...state.open};
    let n = 0;
    tree.querySelectorAll('.mm-branch-item').forEach(bl => {
      let bHit = false;
      bl.querySelectorAll(':scope > .mm-children > .mm-item').forEach(sl => {
        let sHit = false;
        sl.querySelectorAll('.mm-term-item').forEach(tl => {
          const hit = tl.dataset.search.includes(q);
          tl.classList.toggle('mm-hit', hit); tl.classList.toggle('mm-dim', !hit);
          if (hit) { n++; sHit = true; }
        });
        if (!sHit && sl.querySelector('.mm-sub-name').textContent.toLowerCase().includes(q)) sHit = true;
        sl.classList.toggle('mm-dim', !sHit); setOpen(tree, sl.dataset.id, sHit); if (sHit) bHit = true;
      });
      bl.classList.toggle('mm-dim', !bHit); setOpen(tree, bl.dataset.id, bHit);
    });
    hits.textContent = n ? `找到 ${n} 個名詞` : '沒有符合的名詞';
  }
  input.addEventListener('input', () => filter(input.value));
  if (!Object.keys(state.open).length) expandTo(tree, M, 1);
}
window.MECEPage = { render };
})();
