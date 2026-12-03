/* פעילות הערפדים כמטלה: שם וכיתה, שמירת הסימונים, גרירה בשקף רמות הארגון,
   תיבות תשובה לשאלות הפעילות, והורדת קובץ PDF עם כל העבודה להגשה ב-Classroom */
(function () {
  const KEY = 'hadam-erf-task';
  let S = { who: null, skip: false, marks: {}, ans: {}, order: null, checked: false };
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const esc = t => String(t || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // השאלות לפי שקף (data-title)
  const QS = {
    'פתיחה': [['predict', '🔮 הניבוי שלי: מה יקרה לאדם שהגוף שלו לא מצליח לייצר "הם"? אילו תסמינים יופיעו?']],
    'לסיכום: מהי פורפיריה?': [['s1', '1. מהו הגורם הראשוני לפורפיריה?'], ['s2', '2. מהם התסמינים של פורפיריה?'], ['s3', '3. מהו הקשר בין הגורם הראשוני של פורפיריה לתסמינים של פורפיריה?']],
    'סרטון': [['vid', '🎬 אילו טענות מהסרטון מתאימות למה שקראנו, ואילו לא?']],
    'חזרה לניבוי': [['back1', 'האם הניבוי שכתבתם בתחילת השיעור התאים למה שקראתם? מה דומה ומה שונה?'], ['back2', 'האם פורפיריה היא ההסבר לאגדות הערפדים? נמקו בעזרת שתי טענות מהקטע האחרון.']]
  };
  const ALLQ = Object.values(QS).flat();
  const LV = { 'ב': 'תא דם אדום', 'ג': 'מולקולת המוגלובין', 'א': 'תרכובת HEME בתוך ההמוגלובין' };
  // איפה כל תיבת תשובה נכנסת בשקף: מתחת לשאלה עצמה
  const HOST = {
    predict: () => $('.v1 .q'),
    s1: () => $$('.slide[data-title="לסיכום: מהי פורפיריה?"] .qq > div')[0],
    s2: () => $$('.slide[data-title="לסיכום: מהי פורפיריה?"] .qq > div')[1],
    s3: () => $$('.slide[data-title="לסיכום: מהי פורפיריה?"] .qq > div')[2],
    vid: () => $('.vid .ask'),
    back1: () => $$('.slide[data-title="חזרה לניבוי"] .qq > div')[0],
    back2: () => $$('.slide[data-title="חזרה לניבוי"] .qq > div')[1]
  };
  const clean = t => String(t || '').replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u2064\uFEFF]/g, '');
  const wide = () => innerWidth >= 900 && innerHeight >= 520;

  const css = document.createElement('style');
  css.textContent = `
#etGate{position:fixed;inset:0;z-index:3000;background:rgba(19,10,14,.72);display:flex;align-items:center;justify-content:center;padding:16px;font-family:Assistant,Heebo,Arial,sans-serif;direction:rtl}
#etGate .gb{background:#fff;border:3px solid #7a1420;border-radius:18px;max-width:440px;width:100%;padding:20px;display:grid;gap:10px;color:#13233A}
#etGate h2{margin:0;font-size:24px}#etGate p{margin:0;font-size:16px;line-height:1.5}
#etGate label{display:grid;gap:4px;font-weight:700}#etGate input{font:inherit;padding:8px 12px;border:1px solid #ccc;border-radius:10px}
#etGate .go{font:inherit;font-weight:800;background:#7a1420;color:#fff;border:0;border-radius:12px;padding:10px}
#etGate .sk{font:inherit;background:none;border:0;color:#5E6E82;text-decoration:underline;font-size:14px}
#etGate .er{color:#B3261E;font-weight:700;min-height:1em}
#etPanel{position:fixed;left:12px;bottom:12px;z-index:150;width:min(400px,calc(100vw - 24px));max-height:52vh;overflow:auto;background:#fff;border:2px solid #7a1420;border-radius:16px;box-shadow:0 12px 30px rgba(0,0,0,.3);font-family:Assistant,Heebo,Arial,sans-serif;direction:rtl;color:#13233A;padding:10px 12px;display:grid;gap:8px;font-size:15px}
#etPanel .hd{display:flex;align-items:center;gap:8px;font-weight:800}#etPanel .hd span{margin-inline-start:auto;font-weight:600;color:#5E6E82;font-size:13px}
#etPanel .tg{font:inherit;font-size:13px;background:#f3e7e8;border:0;border-radius:8px;padding:2px 8px}
#etPanel.min .bd{display:none}
#etPanel label{display:grid;gap:4px;font-weight:700;line-height:1.35}
#etPanel textarea{font:inherit;font-weight:400;min-height:70px;padding:6px 8px;border:1.5px solid #ddd;border-radius:10px;resize:vertical}
#etPanel .bt{font:inherit;font-weight:800;border-radius:12px;padding:8px 14px;border:0;background:#7a1420;color:#fff}
#etPanel .bt.gh{background:#fff;color:#13233A;border:1.5px solid #13233A}
#etPanel .ok{background:#E8F4EE;border-radius:10px;padding:6px 10px}#etPanel .no{background:#FBE7E5;border-radius:10px;padding:6px 10px}
#etPanel .tip{color:#5E6E82;font-size:13px}
#etPanel .up{background:#FFF1E6;border:2px solid #C2410C;border-radius:10px;padding:6px 10px;font-weight:700;font-size:14px}
textarea.ia{display:block;width:100%;box-sizing:border-box;margin-top:12px;height:130px;font:400 30px/1.35 Assistant,Heebo,Arial,sans-serif;color:#13233A;background:#fffdf8;border:3px dashed #b9a3a6;border-radius:16px;padding:10px 16px;resize:none;direction:rtl;text-align:right}
textarea.ia:focus{outline:none;border:3px solid #7a1420;background:#fff}
textarea.ia::placeholder{color:#a08f91}
.sq .qq{top:205px!important;gap:16px!important}.sq .qq div{font-size:33px!important;padding:16px 28px!important}
.sq .lead{top:140px!important}
.sq .qq textarea.ia{height:118px}
.v1 .q{top:330px!important}.v1 .q textarea.ia{height:150px}
.vid .fr{top:150px!important;left:450px!important;width:1020px!important;height:574px!important}
.vid .ask{top:745px!important;font-size:30px!important}.vid .ask textarea.ia{height:150px}
.task .lv3 .cd .b{opacity:1!important}
.task .lv3 .cards{counter-reset:o}
.task .lv3 .cd{cursor:grab;touch-action:none;position:relative;counter-increment:o;user-select:none}
.task .lv3 .cd::before{content:counter(o);position:absolute;top:12px;right:12px;z-index:2;width:56px;height:56px;border-radius:50%;background:#7a1420;color:#fff;font-size:32px;font-weight:900;display:flex;align-items:center;justify-content:center}
.task .lv3 .cd.drag{opacity:.75;outline:6px dashed #7a1420;cursor:grabbing}
#etRep{position:fixed;left:0;top:0;display:none;z-index:-1;pointer-events:none;width:780px;background:#fff;color:#13233A;font-family:Arial,sans-serif;padding:24px;direction:rtl;font-size:14px;line-height:1.55}
#etRep h1{font-size:22px;margin:0 0 4px;color:#7a1420}#etRep h2{font-size:16px;margin:14px 0 6px;background:#7a1420;color:#fff;border-radius:6px;padding:3px 10px}
#etRep .meta{display:flex;flex-wrap:wrap;gap:4px 18px}#etRep .lg span{padding:1px 8px;border-radius:5px;margin-inline-end:8px}
#etRep .ps{border:1px solid #e3cfd1;border-radius:8px;padding:6px 10px;margin:6px 0}#etRep .ps b{color:#7a1420}
#etRep .m1{background:#fbd3e6}#etRep .m2{background:#cfe3fb}#etRep .m3{background:#fdf0a8}
#etRep .q{font-weight:700;margin-top:8px}#etRep .a{background:#F4F7FA!important;color:#13233A!important;opacity:1!important;border-radius:6px;padding:4px 8px;white-space:pre-wrap;min-height:1.5em}
#etRep .e{color:#B3261E}
@media print{#etPanel,#etGate{display:none!important}}`;
  document.head.appendChild(css);

  // ---- סימוני המשפטים: אינדקס גלובלי לכל .rd .sn
  const sns = () => $$('.rd .sn');
  function restoreMarks() { sns().forEach((s, i) => { const c = S.marks[i]; s.classList.remove('c1', 'c2', 'c3'); if (c) s.classList.add('c' + c); }); }
  function readMarks() { const m = {}; sns().forEach((s, i) => { const c = s.classList.contains('c1') ? 1 : s.classList.contains('c2') ? 2 : s.classList.contains('c3') ? 3 : 0; if (c) m[i] = c; }); return m; }

  // ---- גרירה בשקף רמות הארגון
  function cardsWrap() { return $('.lv3 .cards'); }
  function cardKey(cd) { return cd.querySelector('b').textContent.trim().replace('.', ''); }
  function applyOrder() {
    const w = cardsWrap(); if (!w || !S.order) return;
    S.order.forEach(k => { const cd = [...w.children].find(c => cardKey(c) === k); if (cd) w.appendChild(cd); });
  }
  function markOrder() { const sl = $('.lv3'); if (sl) sl.classList.remove('checked'); }
  function initDrag() {
    const w = cardsWrap(); if (!w) return;
    w.classList.add('no-advance');
    let drag = null;
    w.addEventListener('pointerdown', e => {
      if (!document.body.classList.contains('task')) return;
      const cd = e.target.closest('.cd'); if (!cd) return;
      e.preventDefault(); e.stopPropagation(); drag = cd; cd.classList.add('drag'); try { cd.setPointerCapture(e.pointerId); } catch (x) {}
    });
    w.addEventListener('pointermove', e => {
      if (!drag) return;
      const kids = [...w.children].filter(c => c !== drag);
      let before = null;
      for (const c of kids) { const r = c.getBoundingClientRect(); const mid = r.left + r.width / 2; if (e.clientX > mid) { before = c; break; } }
      if (before) { if (drag.nextSibling !== before) w.insertBefore(drag, before); } else if (w.lastElementChild !== drag) w.appendChild(drag);
    });
    const end = () => { if (!drag) return; drag.classList.remove('drag'); drag = null; S.order = [...w.children].map(cardKey); save(); };
    w.addEventListener('pointerup', end); w.addEventListener('pointercancel', end);
    w.addEventListener('click', e => e.stopPropagation());
  }

  // ---- הפאנל
  let panel, curTitle = null;
  function slideTitle() { const a = $('.slide.active'); return a ? a.dataset.title : ''; }
  function answered() { return ALLQ.filter(([k]) => (S.ans[k] || '').trim().split(/\s+/).filter(Boolean).length >= 2).length; }
  function renderPanel() {
    const t = slideTitle(); curTitle = t;
    const min = panel.classList.contains('min');
    let body = '';
    if (QS[t] && wide()) body += '<div class="tip">✍️ כתבו את התשובה בתיבה שמתחת לכל שאלה בשקף. התשובות נשמרות לבד.</div>';
    else if (QS[t]) body += QS[t].map(([k, q]) => `<label>${esc(q)}<textarea data-k="${k}" placeholder="כתבו כאן את התשובה">${esc(S.ans[k] || '')}</textarea></label>`).join('') + '<div class="tip">התשובה נשמרת לבד.</div>';
    else if ($('.slide.active.rd')) body += '<div class="tip">🖍️ לחיצה על משפט צובעת אותו: ורוד, כחול, צהוב, וחזרה ללא צבע. הסימונים נשמרים ונכנסים לקובץ.</div>';
    else if ($('.slide.active.lv3')) body += '<div class="tip">🧩 גררו את האיורים כך שמספר 1 (מימין) יהיה הרמה הגדולה ביותר. הסידור שלכם נשמר ונכנס לקובץ.</div>';
    if (t === 'בשיעור הבא' || t === 'חזרה לניבוי') body += `<div class="tip">ענית על ${answered()} מתוך ${ALLQ.length} שאלות.</div>`;
    body += `<button class="bt ${t === 'בשיעור הבא' || t === 'חזרה לניבוי' ? '' : 'gh'}" data-act="dl">⬇ סיימתי: הורדת הקובץ (PDF)</button><p class="up">📤 העלו את הקובץ שירד (PDF) למשימה ב-Classroom, לא קישור.</p><p class="tip" id="etMsg"></p>`;
    panel.innerHTML = `<div class="hd">✍️ ${esc(S.who.name)} · ${esc(S.who.cls)}<span>${answered()}/${ALLQ.length} תשובות</span><button class="tg" data-act="swap" title="תלמיד אחר באותו מחשב">לא אני</button><button class="tg" data-act="min">${min ? 'פתיחה' : 'הקטנה'}</button></div><div class="bd">${body}</div>`;
  }
  function startTask() {
    document.body.classList.add('task');
    panel = document.createElement('div'); panel.id = 'etPanel'; panel.className = 'no-advance'; document.body.appendChild(panel);
    panel.addEventListener('click', e => { e.stopPropagation(); const a = e.target.closest('[data-act]'); if (!a) return;
      if (a.dataset.act === 'min') { panel.classList.toggle('min'); renderPanel(); }
      if (a.dataset.act === 'dl') pdf();
      if (a.dataset.act === 'swap') { try { localStorage.removeItem(KEY); } catch (x) {} location.reload(); }
    });
    panel.addEventListener('keydown', e => e.stopPropagation());
    renderPanel();
    setInterval(() => { if (slideTitle() !== curTitle) renderPanel(); }, 300);
    let lastW = wide(); addEventListener('resize', () => { if (wide() !== lastW) { lastW = wide(); renderPanel(); } });
  }

  // ---- דוח PDF
  async function pdf() {
    const msg = $('#etMsg');
    S.marks = readMarks(); save();
    const d = new Date(), date = `${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()}`;
    let h = `<h1>פעילות: פורפיריה, עלילת דם</h1><div class="meta"><span><b>שם:</b> ${esc(S.who.name)}</span><span><b>כיתה:</b> ${esc(S.who.cls)}</span><span><b>תאריך:</b> ${date}</span><span><b>תשובות:</b> ${answered()} מתוך ${ALLQ.length}</span></div>`;
    h += `<h2>🔮 הניבוי בפתיחה</h2><div class="q">${esc(QS['פתיחה'][0][1])}</div><div class="a">${esc(clean(S.ans.predict)) || '<span class="e">לא נכתבה תשובה</span>'}</div>`;
    const cnt = [0, 0, 0, 0]; Object.values(S.marks).forEach(c => cnt[c]++);
    h += `<h2>🖍️ סימון רמות הארגון בטקסט</h2><div class="lg"><span class="m1">ורוד: רמה מולקולרית (${cnt[1]})</span><span class="m2">כחול: רמה תאית (${cnt[2]})</span><span class="m3">צהוב: רמת האורגניזם (${cnt[3]})</span></div>`;
    let gi = 0;
    $$('.slide.rd').forEach((sl, n) => {
      const ps = $$('.txt p', sl).map(p => [...p.childNodes].map(nd => { if (nd.nodeType === 1 && nd.classList.contains('sn')) { const c = S.marks[gi++]; return c ? `<span class="m${c}">${esc(nd.textContent)}</span>` : esc(nd.textContent); } return esc(nd.textContent); }).join('')).join('<br>');
      h += `<div class="ps"><b>קטע ${n + 1}: ${esc($('.t', sl).textContent)}</b><br>${ps}</div>`;
    });
    const ord = S.order || [...cardsWrap().children].map(cardKey);
    h += `<h2>🧩 סידור לפי רמות הארגון (מהגדולה לקטנה)</h2><div class="a">${ord.map((k, i) => `${i + 1}. ${LV[k]}`).join('  ←  ')}</div>`;
    h += '<h2>✍️ שאלות</h2>';
    ['לסיכום: מהי פורפיריה?', 'סרטון', 'חזרה לניבוי'].forEach(t => QS[t].forEach(([k, q]) => { h += `<div class="q">${esc(q)}</div><div class="a">${esc(clean(S.ans[k])) || '<span class="e">לא נכתבה תשובה</span>'}</div>`; }));
    h += '<p style="color:#5E6E82;font-size:12px;margin-top:14px">ביולוגיה · מערכת הדם · שיעור 12 · הטקסט עובד מתוך: זרחין ד., "פורפיריה: עלילת דם", מדע גדול, בקטנה</p>';
    let r = $('#etRep'); if (!r) { r = document.createElement('div'); r.id = 'etRep'; document.body.appendChild(r); }
    r.innerHTML = h;
    if (msg) msg.textContent = 'מכינים את הקובץ...';
    try { r.style.display = 'block'; const nm = String(S.who.name).replace(/[\\/:*?"<>|]/g, ''); await downloadPdf(r, `פעילות-ערפדים-${nm}.pdf`); if (msg) msg.textContent = 'הקובץ מוכן. העלו אותו למשימה ב-Classroom.'; }
    catch (e) { if (msg) msg.textContent = 'ההורדה נכשלה. נסו שוב, או פתחו את הדף בדפדפן כרום.'; }
    finally { r.style.display = 'none'; }
  }

  // ---- שער הכניסה
  function gate() {
    const g = document.createElement('div'); g.id = 'etGate'; g.className = 'no-advance';
    g.innerHTML = `<div class="gb" role="dialog" aria-modal="true"><h2>🧛 לפני שמתחילים</h2><p>כתבו שם מלא וכיתה. בסוף הפעילות תורידו קובץ PDF עם כל הסימונים והתשובות, ותעלו אותו למשימה ב-Classroom.</p><label>שם מלא<input id="etN" autocomplete="name"></label><label>כיתה<input id="etC"></label><p class="er" id="etE"></p><button class="go" type="button">מתחילים ←</button><button class="sk" type="button">הצגה בכיתה (בלי מטלה)</button></div>`;
    document.body.appendChild(g);
    g.addEventListener('click', e => e.stopPropagation());
    g.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') g.querySelector('.go').click(); });
    g.querySelector('.go').onclick = () => { const n = $('#etN').value.trim(), c = $('#etC').value.trim(); if (n.split(/\s+/).length < 2 || !c) { $('#etE').textContent = 'כתבו שם פרטי ושם משפחה, וכיתה.'; return; } S = { who: { name: n, cls: c }, skip: false, marks: {}, ans: {}, order: null, checked: false }; save(); $$('textarea[data-k]').forEach(t => { t.value = ''; }); restoreMarks(); applyOrder(); markOrder(); g.remove(); startTask(); };
    g.querySelector('.sk').onclick = () => { S.skip = true; save(); g.remove(); };
    setTimeout(() => $('#etN') && $('#etN').focus(), 50);
  }

  // ---- תיבות תשובה מתחת לכל שאלה בשקפים
  function injectInline() {
    ALLQ.forEach(([k]) => {
      const h = HOST[k] && HOST[k](); if (!h || h.querySelector('textarea.ia')) return;
      const ta = document.createElement('textarea');
      ta.className = 'ia no-advance'; ta.dataset.k = k; ta.placeholder = '✍️ כתבו כאן את התשובה'; ta.value = S.ans[k] || '';
      ['click', 'pointerdown', 'mousedown', 'touchstart', 'keydown', 'keyup', 'wheel'].forEach(ev => ta.addEventListener(ev, e => e.stopPropagation(), { passive: true }));
      h.appendChild(ta);
    });
  }
  function onInput(e) {
    const ta = e.target, k = ta && ta.dataset && ta.dataset.k; if (!k || ta.tagName !== 'TEXTAREA') return;
    S.ans[k] = ta.value; save();
    $$('textarea[data-k="' + k + '"]').forEach(o => { if (o !== ta) o.value = ta.value; });
    const sp = $('#etPanel .hd span'); if (sp) sp.textContent = `${answered()}/${ALLQ.length} תשובות`;
  }

  function init() {
    if (!$('.lv3')) return;
    injectInline();
    document.addEventListener('input', onInput, true);
    initDrag();
    new MutationObserver(() => { if (document.body.classList.contains('task')) { S.marks = readMarks(); save(); } }).observe($('#stage') || document.body, { subtree: true, attributes: true, attributeFilter: ['class'] });
    if (S.who && !S.skip) { restoreMarks(); applyOrder(); markOrder(); startTask(); }
    else if (!S.skip || new URLSearchParams(location.search).has('task')) gate();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
