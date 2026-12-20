/* 個人學習工具：便條紙、編輯模式（含插圖）、備份匯出/匯入。
   資料只存在這個瀏覽器（localStorage 與 IndexedDB），不會上傳，也不會給 AI。 */
(function () {
'use strict';
const TKEY = 'mis-user-tools-v1';
let data = { notes: [], edits: {}, notesHidden: false };
try { const d = JSON.parse(localStorage.getItem(TKEY)); if (d && typeof d === 'object') data = { ...data, ...d }; } catch (_) {}
data.notes = Array.isArray(data.notes) ? data.notes : [];
data.edits = data.edits && typeof data.edits === 'object' ? data.edits : {};

const $ = (s, r = document) => r.querySelector(s);
const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

function toast(msg) {
  const t = document.createElement('div'); t.className = 'ut-toast'; t.textContent = msg; document.body.append(t);
  setTimeout(() => t.remove(), 2600);
}
function persist() {
  try { localStorage.setItem(TKEY, JSON.stringify(data)); return true; }
  catch (_) { toast('瀏覽器儲存空間已滿，無法儲存。請先匯出備份並清理。'); return false; }
}
function confirmModal(title, msg, buttons) {
  return new Promise(resolve => {
    const ov = document.createElement('div'); ov.className = 'ut-modal';
    ov.innerHTML = `<div class="ut-dialog" role="dialog" aria-modal="true"><h3>${esc(title)}</h3><p>${esc(msg)}</p><div class="ut-dialog-actions"></div></div>`;
    const act = $('.ut-dialog-actions', ov);
    buttons.forEach(([label, kind, val]) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn' + (kind === 'primary' ? '' : ' alt'); b.textContent = label;
      b.onclick = () => { ov.remove(); resolve(val); }; act.append(b);
    });
    ov.addEventListener('keydown', ev => { if (ev.key === 'Escape') { ov.remove(); resolve(buttons[buttons.length - 1][2]); } });
    document.body.append(ov); act.firstChild.focus();
  });
}

/* ---------- 圖片（IndexedDB） ---------- */
const ST = 'images';
const dbp = new Promise(res => {
  try { const r = indexedDB.open('mis-user-images', 1); r.onupgradeneeded = () => r.result.createObjectStore(ST); r.onsuccess = () => res(r.result); r.onerror = () => res(null); }
  catch (_) { res(null); }
});
const tx = (mode, fn) => dbp.then(db => new Promise((ok, no) => {
  if (!db) return no(new Error('IndexedDB 不可用'));
  const t = db.transaction(ST, mode); const req = fn(t.objectStore(ST));
  t.oncomplete = () => ok(req && req.result); t.onerror = () => no(t.error); t.onabort = () => no(t.error);
}));
const imgPut = (id, blob) => tx('readwrite', st => st.put(blob, id));
const imgDel = id => tx('readwrite', st => st.delete(id));
const imgClear = () => tx('readwrite', st => st.clear());
const imgKeys = () => tx('readonly', st => st.getAllKeys());
const imgGet = id => tx('readonly', st => st.get(id));
const urls = new Map();
const ready = imgKeys().then(keys => Promise.all(keys.map(k => imgGet(k).then(b => { if (b) urls.set(k, URL.createObjectURL(b)); })))).catch(() => {});
function hydrate(root) {
  root.querySelectorAll('img[data-img]').forEach(img => {
    const u = urls.get(img.dataset.img);
    if (u) img.src = u;
    else ready.then(() => { const u2 = urls.get(img.dataset.img); if (u2) img.src = u2; else img.alt = '圖片遺失（可能已清除瀏覽器資料）'; });
  });
}
async function compress(file) {
  const bmp = await createImageBitmap(file);
  const sc = Math.min(1, 1200 / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas'); c.width = Math.round(bmp.width * sc); c.height = Math.round(bmp.height * sc);
  const ctx = c.getContext('2d'); const png = file.type === 'image/png';
  if (!png) { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); }
  ctx.drawImage(bmp, 0, 0, c.width, c.height);
  return new Promise(r => c.toBlob(b => r(b), png ? 'image/png' : 'image/jpeg', 0.85));
}
async function gcImages() {
  const used = new Set();
  Object.values(data.edits).forEach(ed => { (ed.html.match(/data-img="([^"]+)"/g) || []).forEach(m => used.add(m.slice(10, -1))); });
  try {
    const keys = await imgKeys();
    for (const k of keys) if (!used.has(k)) { await imgDel(k); const u = urls.get(k); if (u) URL.revokeObjectURL(u); urls.delete(k); }
  } catch (_) {}
}

/* ---------- 編輯模式 ---------- */
let editing = false, lastHash = location.hash, ignoreHash = false, lastRange = null, activeEl = null, selectedImg = null;
const dirty = new Set();
const toggle = $('#edit-toggle'), bar = $('#edit-bar'), imgBar = document.createElement('div');
imgBar.id = 'img-bar'; imgBar.hidden = true;
imgBar.innerHTML = '<button type="button" data-w="25">25%</button><button type="button" data-w="50">50%</button><button type="button" data-w="75">75%</button><button type="button" data-w="100">100%</button><button type="button" data-w="del" class="danger">刪除圖片</button>';
document.body.append(imgBar);
const fileInput = document.createElement('input'); fileInput.type = 'file'; fileInput.accept = 'image/*'; fileInput.multiple = true; fileInput.hidden = true; document.body.append(fileInput);

const containers = () => [...document.querySelectorAll('#main [data-hl]')];
const sel = key => containers().find(c => c.dataset.hl === key);

function serialize(c) {
  const k = c.cloneNode(true);
  k.querySelectorAll('mark[data-mark]').forEach(m => m.replaceWith(...m.childNodes));
  k.querySelectorAll('.table-scroll').forEach(w => { const t = w.querySelector('table'); t ? w.replaceWith(t) : w.remove(); });
  k.querySelectorAll('[data-w]').forEach(w => { w.innerHTML = ''; w.removeAttribute('class'); });
  k.querySelectorAll('img[data-img]').forEach(i => { i.removeAttribute('src'); i.classList.remove('selected'); });
  k.querySelectorAll('[contenteditable]').forEach(x => x.removeAttribute('contenteditable'));
  return k.innerHTML;
}
function applyEdits(root) {
  root.querySelectorAll('[data-hl]').forEach(c => { const ed = data.edits[c.dataset.hl]; if (ed && typeof ed.html === 'string') c.innerHTML = ed.html; });
  hydrate(root);
}
function enter() {
  if (editing) return;
  const cs = containers();
  if (!cs.length) { toast('此頁沒有可編輯的課程文字，請先進入某個小節'); return; }
  editing = true; dirty.clear(); document.body.classList.add('editing');
  cs.forEach(c => {
    c.querySelectorAll('mark[data-mark]').forEach(m => m.replaceWith(...m.childNodes)); c.normalize();
    c.contentEditable = 'true'; c.spellcheck = false; c.classList.add('ut-editable');
    c.querySelectorAll('[data-w]').forEach(w => w.contentEditable = 'false');
  });
  window.getSelection().removeAllRanges();
  bar.hidden = false; toggle.textContent = '✓ 完成編輯'; toggle.classList.add('on');
}
function resetState() {
  editing = false; dirty.clear(); selectImg(null); lastRange = null; activeEl = null;
  document.body.classList.remove('editing'); if (bar) bar.hidden = true;
  if (toggle) { toggle.textContent = '✎ 編輯模式'; toggle.classList.remove('on'); }
}
function commit() {
  const prev = {};
  dirty.forEach(key => {
    const c = sel(key); if (!c) return;
    prev[key] = data.edits[key]; data.edits[key] = { html: serialize(c), ts: Date.now() };
  });
  if (!persist()) { Object.keys(prev).forEach(k => { prev[k] ? data.edits[k] = prev[k] : delete data.edits[k]; }); return false; }
  gcImages(); return true;
}
function leave() { resetState(); window.MISApp.rerender(); }
async function requestSave() {
  if (!dirty.size) { leave(); return; }
  const secs = new Set([...dirty].map(k => k.split(':')[0])).size;
  const v = await confirmModal('是否儲存變更？', `這次修改了 ${dirty.size} 個區塊（${secs} 個小節）。儲存後會取代原本顯示的內容，之後可用「還原本頁」回到原始版本。`, [['儲存', 'primary', 'save'], ['放棄變更', 'alt', 'discard'], ['繼續編輯', 'alt', 'stay']]);
  if (v === 'save') { if (commit()) { toast('已儲存'); leave(); } }
  else if (v === 'discard') leave();
}
async function requestDiscard() {
  if (!dirty.size) { leave(); return; }
  const v = await confirmModal('放棄所有未儲存的修改？', '這次編輯的內容會全部捨棄，無法復原。', [['放棄修改', 'primary', 'discard'], ['繼續編輯', 'alt', 'stay']]);
  if (v === 'discard') leave();
}
async function requestRestore() {
  const keys = containers().map(c => c.dataset.hl).filter(k => data.edits[k]);
  if (!keys.length) { toast('本頁沒有已儲存的編輯，內容就是原始版本'); return; }
  const v = await confirmModal('還原本頁原始內容？', `本頁有 ${keys.length} 個區塊曾被你編輯過，還原後會回到原始內容，且無法復原。`, [['還原', 'primary', 'ok'], ['取消', 'alt', 'no']]);
  if (v !== 'ok') return;
  keys.forEach(k => delete data.edits[k]);
  if (persist()) { gcImages(); toast('已還原本頁'); leave(); }
}
function guardNav() {
  if (ignoreHash) { ignoreHash = false; return true; }
  if (!editing || !dirty.size) return false;
  const newHash = location.hash;
  confirmModal('有未儲存的修改', '要先儲存這次的修改再離開嗎？', [['儲存並離開', 'primary', 'save'], ['不儲存直接離開', 'alt', 'discard'], ['留在此頁', 'alt', 'stay']]).then(v => {
    if (v === 'stay') { ignoreHash = true; location.hash = lastHash; return; }
    if (v === 'save' && !commit()) { ignoreHash = true; location.hash = lastHash; return; }
    resetState(); lastHash = newHash; window.MISApp.route();
  });
  return true;
}
function onRoute() { resetState(); lastHash = location.hash; }

toggle && toggle.addEventListener('click', () => editing ? requestSave() : enter());
bar && bar.addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b) return;
  ({ save: requestSave, discard: requestDiscard, restore: requestRestore, image: () => fileInput.click() })[b.dataset.act]?.();
});
addEventListener('beforeunload', ev => { if (editing && dirty.size) { ev.preventDefault(); ev.returnValue = ''; } });
document.addEventListener('input', ev => {
  if (!editing) return; const c = ev.target.closest && ev.target.closest('[data-hl].ut-editable'); if (c) dirty.add(c.dataset.hl);
});
document.addEventListener('selectionchange', () => {
  if (!editing) return; const s = window.getSelection(); if (!s.rangeCount) return;
  const r = s.getRangeAt(0), c = containers().find(x => x.contains(r.commonAncestorContainer));
  if (c) { lastRange = r.cloneRange(); activeEl = c; }
});
document.addEventListener('click', ev => {
  if (!editing) return;
  const a = ev.target.closest('a'); if (a && a.closest('.ut-editable')) ev.preventDefault();
  const img = ev.target.closest('img.user-img');
  if (img && img.closest('.ut-editable')) selectImg(img); else if (!ev.target.closest('#img-bar')) selectImg(null);
}, true);
document.addEventListener('paste', ev => {
  if (!editing || !ev.target.closest || !ev.target.closest('.ut-editable')) return;
  const files = [...(ev.clipboardData?.files || [])].filter(f => f.type.startsWith('image/'));
  ev.preventDefault();
  if (files.length) { files.forEach(insertImage); return; }
  const text = ev.clipboardData?.getData('text/plain') || ''; if (text) document.execCommand('insertText', false, text);
});
document.addEventListener('drop', ev => { if (editing && ev.target.closest && ev.target.closest('.ut-editable')) ev.preventDefault(); });
fileInput.addEventListener('change', () => { [...fileInput.files].forEach(insertImage); fileInput.value = ''; });

async function insertImage(file) {
  if (!editing) return;
  let blob;
  try { blob = await compress(file); } catch (_) { toast('無法讀取這張圖片'); return; }
  const id = uid('img');
  try { await imgPut(id, blob); } catch (_) { toast('無法儲存圖片（瀏覽器不支援或空間不足）'); return; }
  const url = URL.createObjectURL(blob); urls.set(id, url);
  const img = document.createElement('img'); img.className = 'user-img'; img.dataset.img = id; img.src = url; img.alt = ''; img.style.width = '60%';
  let range = lastRange, c = activeEl && activeEl.isConnected ? activeEl : null;
  if (!range || !c || !c.contains(range.commonAncestorContainer)) { c = containers()[0]; range = document.createRange(); range.selectNodeContents(c); range.collapse(false); }
  range.deleteContents(); range.insertNode(img); range.setStartAfter(img); range.collapse(true);
  lastRange = range; dirty.add(c.dataset.hl); selectImg(img); toast('已插入圖片');
}
function selectImg(img) {
  if (selectedImg) selectedImg.classList.remove('selected');
  selectedImg = img;
  if (!img) { imgBar.hidden = true; return; }
  img.classList.add('selected'); imgBar.hidden = false;
  const r = img.getBoundingClientRect();
  imgBar.style.left = Math.max(8, Math.min(innerWidth - imgBar.offsetWidth - 8, r.left)) + 'px';
  imgBar.style.top = Math.max(70, r.top > 56 ? r.top - 46 : r.bottom + 8) + 'px';
}
imgBar.addEventListener('pointerdown', ev => ev.preventDefault());
imgBar.addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b || !selectedImg) return;
  const c = selectedImg.closest('[data-hl]');
  if (b.dataset.w === 'del') { selectedImg.remove(); selectImg(null); } else { selectedImg.style.width = b.dataset.w + '%'; selectImg(selectedImg); }
  if (c) dirty.add(c.dataset.hl);
});

/* ---------- 便條紙 ---------- */
const layer = document.createElement('div'); layer.id = 'notes-layer'; document.body.append(layer);
const fab = document.createElement('div'); fab.id = 'ut-fab';
fab.innerHTML = '<button type="button" data-f="add" title="新增便條紙" aria-label="新增便條紙">＋</button><button type="button" data-f="toggle" title="顯示／隱藏便條紙" aria-label="顯示或隱藏便條紙">🗒</button>';
document.body.append(fab);
const COLORS = ['yellow', 'pink', 'green', 'blue'];
const mobile = () => matchMedia('(max-width:700px)').matches;
const clampNote = n => { n.w = Math.min(n.w, innerWidth - 16); n.x = Math.max(4, Math.min(innerWidth - n.w - 4, n.x)); n.y = Math.max(64, Math.min(innerHeight - 40, n.y)); };
let zTop = 1;
function noteEl(n) {
  const el = document.createElement('div'); el.className = `ut-note c-${n.color}${n.min ? ' min' : ''}`; el.dataset.id = n.id;
  el.innerHTML = '<div class="ut-note-head"><span>便條紙</span><span class="ut-note-btns"><button type="button" data-n="color" title="換顏色">●</button><button type="button" data-n="min" title="縮小／展開">–</button><button type="button" data-n="del" title="刪除">×</button></span></div><textarea placeholder="在這裡輸入文字…" spellcheck="false"></textarea>';
  const ta = $('textarea', el); ta.value = n.text || '';
  place(el, n);
  ta.addEventListener('input', () => { n.text = ta.value; persist(); });
  el.addEventListener('pointerdown', () => { el.style.zIndex = ++zTop; });
  el.addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.n === 'del') { data.notes = data.notes.filter(x => x.id !== n.id); persist(); el.remove(); }
    if (b.dataset.n === 'min') { n.min = !n.min; el.classList.toggle('min', n.min); persist(); }
    if (b.dataset.n === 'color') { el.classList.remove('c-' + n.color); n.color = COLORS[(COLORS.indexOf(n.color) + 1) % COLORS.length]; el.classList.add('c-' + n.color); persist(); }
  });
  const head = $('.ut-note-head', el);
  head.addEventListener('pointerdown', ev => {
    if (ev.target.closest('button') || mobile()) return;
    const sx = ev.clientX, sy = ev.clientY, ox = n.x, oy = n.y; head.setPointerCapture(ev.pointerId); ev.preventDefault();
    const move = e2 => { n.x = ox + e2.clientX - sx; n.y = oy + e2.clientY - sy; clampNote(n); place(el, n); };
    const up = () => { head.removeEventListener('pointermove', move); head.removeEventListener('pointerup', up); head.removeEventListener('pointercancel', up); persist(); };
    head.addEventListener('pointermove', move); head.addEventListener('pointerup', up); head.addEventListener('pointercancel', up);
  });
  let first = true, t = 0;
  new ResizeObserver(() => {
    if (first) { first = false; return; } if (mobile() || n.min) return;
    clearTimeout(t); t = setTimeout(() => { n.w = el.offsetWidth; n.h = el.offsetHeight; persist(); }, 250);
  }).observe(el);
  return el;
}
function place(el, n) { el.style.left = n.x + 'px'; el.style.top = n.y + 'px'; el.style.width = n.w + 'px'; el.style.height = n.min ? '' : n.h + 'px'; }
function renderNotes() {
  layer.innerHTML = ''; data.notes.forEach(n => { clampNote(n); layer.append(noteEl(n)); });
  layer.classList.toggle('hide', !!data.notesHidden);
}
function addNote() {
  const i = data.notes.length % 5;
  const n = { id: uid('n'), x: innerWidth - 270 - i * 22, y: 96 + i * 30, w: 250, h: 190, color: COLORS[data.notes.length % 4], text: '', min: false };
  clampNote(n); data.notes.push(n); data.notesHidden = false; persist(); renderNotes();
  layer.classList.add('m-open'); $('.ut-note[data-id="' + n.id + '"] textarea', layer).focus();
}
fab.addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b) return;
  if (b.dataset.f === 'add') addNote();
  else if (mobile()) layer.classList.toggle('m-open');
  else { data.notesHidden = !data.notesHidden; persist(); layer.classList.toggle('hide', data.notesHidden); }
});
addEventListener('resize', () => { data.notes.forEach(clampNote); layer.querySelectorAll('.ut-note').forEach(el => place(el, data.notes.find(n => n.id === el.dataset.id))); });
renderNotes();

/* ---------- 備份匯出／匯入 ---------- */
async function exportBackup() {
  const app = window.MISApp, images = {};
  try {
    for (const k of await imgKeys()) {
      const b = await imgGet(k); if (!b) continue;
      images[k] = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(b); });
    }
  } catch (_) {}
  const payload = { app: 'mis-final-review', version: 1, exportedAt: new Date().toISOString(), store: localStorage.getItem(app.getKey()), tools: data, images };
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(payload)], { type: 'application/json' }));
  const d = new Date(), p = x => String(x).padStart(2, '0');
  a.download = `MIS期末複習備份-${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}.json`; document.body.append(a); a.click(); a.remove();
  toast('已匯出備份檔');
}
function importBackup() {
  const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'application/json,.json';
  inp.onchange = async () => {
    const f = inp.files[0]; if (!f) return;
    let p; try { p = JSON.parse(await f.text()); } catch (_) { toast('檔案格式不正確'); return; }
    if (!p || p.app !== 'mis-final-review' || !p.tools) { toast('這不是本網站的備份檔'); return; }
    const v = await confirmModal('匯入備份？', '匯入會覆蓋目前這個瀏覽器中的留言、螢光標記、便條紙、編輯內容與作答紀錄，無法復原。', [['覆蓋並匯入', 'primary', 'ok'], ['取消', 'alt', 'no']]);
    if (v !== 'ok') return;
    try {
      if (typeof p.store === 'string') localStorage.setItem(window.MISApp.getKey(), p.store);
      localStorage.setItem(TKEY, JSON.stringify(p.tools));
      await imgClear();
      for (const [k, url] of Object.entries(p.images || {})) await imgPut(k, await (await fetch(url)).blob());
    } catch (_) { toast('匯入失敗，部分資料可能未還原'); return; }
    location.reload();
  };
  inp.click();
}

window.UserTools = { applyEdits, isEditing: () => editing, onRoute, guardNav, exportBackup, importBackup, toast };
})();
