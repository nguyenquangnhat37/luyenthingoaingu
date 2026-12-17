/* =========================================================================
 * exam.js — Luyện đề thi tuyển sinh lớp 10 chuyên Anh (đề thật các tỉnh).
 * Dữ liệu: exams/index.json + exams/<id>.json (dựng từ exam-src bằng build.py).
 * Các dạng phần thi: mcq, gap (điền từ / biến đổi từ), rewrite (viết lại câu),
 * errors (tìm & sửa lỗi), listening (không chấm – không có file nghe), essay (AI chấm nếu có key).
 * ========================================================================= */
import * as S from './store.js';
import * as AI from './gemini.js';
import { $, $$, esc, normalize, matchesAny, richText } from './util.js';
import { toast, btn, chip, spinner, emptyState, aiGradeHtml } from './ui.js';

const LANG = 'en';
const memo = {};
function loadJSON(path) {
  memo[path] ??= fetch(path).then((r) => {
    if (!r.ok) throw new Error(`Không tải được ${path} (${r.status})`);
    return r.json();
  }).catch((e) => { delete memo[path]; throw e; });
  return memo[path];
}
const examProgress = () => { const p = S.langProgress(LANG); p.exams ??= {}; return p.exams; };
const draftKey = (id) => `polyglot-exam-${id}`;
const loadDraft = (id) => { try { return JSON.parse(localStorage.getItem(draftKey(id))) || null; } catch { return null; } };
const saveDraft = (id, d) => { try { localStorage.setItem(draftKey(id), JSON.stringify(d)); } catch { /* đầy bộ nhớ */ } };
const clearDraft = (id) => localStorage.removeItem(draftKey(id));
const fmt1 = (x) => (Math.round(x * 100) / 100).toString().replace('.', ',');
const fmtLeft = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); const h = Math.floor(s / 3600); const m = Math.floor((s % 3600) / 60);
  return `${h ? h + ':' : ''}${String(m).padStart(h ? 2 : 1, '0')}:${String(s % 60).padStart(2, '0')}`; };

/* ============================== DANH SÁCH ĐỀ ============================== */
export async function viewExamList(el) {
  if (S.currentLang() !== LANG) {
    el.innerHTML = emptyState('🏆', 'Hiện mới có đề thi chuyên Tiếng Anh', 'Đổi ngôn ngữ sang Tiếng Anh (nút cờ ở góc trên) để luyện đề.');
    return;
  }
  el.innerHTML = spinner('Đang tải danh sách đề...');
  let list;
  try { list = await loadJSON('exams/index.json'); } catch (e) { el.innerHTML = emptyState('⚠️', 'Không tải được danh sách đề', esc(e.message)); return; }
  const prog = examProgress();
  const years = [...new Set(list.map((x) => x.year))].sort((a, b) => b - a);
  const done = list.filter((x) => prog[x.id]);
  el.innerHTML = `
    <section class="rounded-3xl bg-gradient-to-br from-amber-500 to-rose-500 text-white p-5 shadow-lg shadow-amber-200">
      <p class="text-sm text-amber-100">Đề thật tuyển sinh lớp 10 chuyên Anh</p>
      <p class="text-2xl font-extrabold mt-1">${list.length} đề · ${done.length} đã làm</p>
      <p class="text-sm text-amber-50 mt-2">Làm bài có bấm giờ, nộp bài để xem điểm, đáp án và lời giải từng câu. Phần Nghe không có file âm thanh nên không chấm; bài viết đoạn văn được AI chấm nếu bạn có Gemini API Key.</p>
    </section>
    ${years.map((y) => `<h2 class="font-bold text-slate-800 mt-5 mb-2">Năm ${y}</h2>
      <div class="grid gap-3">${list.filter((x) => x.year === y).map((x) => {
        const p = prog[x.id]; const draft = loadDraft(x.id);
        return `<a href="#/exam/${esc(x.id)}" class="rounded-3xl bg-white p-4 shadow-sm border border-slate-100 active:bg-slate-50 block">
          <div class="flex items-start gap-3">
            <div class="flex-1 min-w-0"><p class="font-bold text-slate-800">${esc(x.province)}</p>
              <p class="text-sm text-slate-500 truncate">${esc(x.school || '')}</p></div>
            ${p ? `<div class="text-right"><p class="text-xl font-extrabold ${p.best >= 8 ? 'text-emerald-600' : p.best >= 6.5 ? 'text-amber-600' : 'text-rose-600'}">${fmt1(p.best)}</p><p class="text-[11px] text-slate-400">cao nhất /10</p></div>` : ''}
          </div>
          <div class="flex flex-wrap gap-1.5 mt-2">${chip(`⏱ ${x.minutes} phút`, 'bg-slate-100 text-slate-600')}${chip(`${x.questions} câu tự chấm`, 'bg-sky-50 text-sky-700')}
            ${draft && !draft.submitted ? chip('✏️ Đang làm dở', 'bg-amber-100 text-amber-800') : ''}${p ? chip(`${p.attempts} lần làm`, 'bg-emerald-50 text-emerald-700') : ''}</div></a>`;
      }).join('')}</div>`).join('')}
    <p class="text-xs text-slate-400 mt-6 text-center">Đáp án và lời giải do Claude tự giải, không phải đáp án chính thức của Sở GD&ĐT. Nếu thấy đáp án chưa chuẩn, bạn có thể tự chấm lại câu đó.</p>`;
}

/* ============================== LÀM ĐỀ ============================== */
export async function viewExam(el, id, ctx) {
  el.innerHTML = spinner('Đang tải đề...');
  let ex;
  try { ex = await loadJSON(`exams/${id}.json`); } catch (e) { el.innerHTML = emptyState('⚠️', 'Không tải được đề', esc(e.message)); return; }
  ctx.setTitle(ex.title);
  const parts = [];
  ex.sections.forEach((s, si) => s.parts.forEach((p, pi) => parts.push({ ...p, section: s.title, pid: `${si}-${pi}` })));
  const gradable = parts.filter((p) => p.graded !== false);
  const totalQ = gradable.reduce((a, p) => a + (p.type === 'errors' ? p.count : p.items.length), 0);
  const maxPts = gradable.reduce((a, p) => a + p.points, 0);

  let st = loadDraft(id) || { answers: {}, overrides: {}, deadline: null, started: false, submitted: false, essays: {} };
  st.overrides ??= {}; st.essays ??= {};
  let timer = null;
  const persist = () => saveDraft(id, st);
  const stop = () => { clearInterval(timer); timer = null; };
  ctx.onCleanup(stop);

  /* ---------- chấm ---------- */
  const fullOf = (it, a) => (it.frame || '___').replace('___', a);
  function itemResult(p, it) {
    const ua = st.answers[it.n];
    let ok;
    if (p.type === 'mcq') ok = ua === it.answer;
    else if (p.type === 'gap') ok = !!ua && matchesAny(ua, it.answers, LANG);
    else if (p.type === 'rewrite') ok = !!ua && (matchesAny(ua, it.answers, LANG) || matchesAny(ua, it.answers.map((a) => fullOf(it, a)), LANG));
    if (!ok && st.overrides[it.n]) return { ok: true, override: true };
    return { ok: !!ok };
  }
  function errorResult(p) {
    const used = new Set(); const rows = [];
    for (let i = 0; i < p.count; i++) {
      const r = { ...(st.answers[`e${p.first + i}`] || {}) };
      if (p.fixed) r.line = p.lines[i].no;
      let hit = -1;
      if (r.right) {
        hit = p.key.findIndex((k) => !used.has(`${k.line}|${k.wrong}`) && normalize(k.right, LANG) === normalize(r.right, LANG)
          && (p.fixed ? Number(r.line) === k.line : (Number(r.line) === k.line || normalize(r.wrong || '', LANG) === normalize(k.wrong, LANG))));
        if (hit >= 0) used.add(`${p.key[hit].line}|${p.key[hit].wrong}`);
      }
      const ov = st.overrides[`e${p.first + i}`];
      rows.push({ r, ok: hit >= 0 || !!ov, hit, override: hit < 0 && !!ov });
    }
    return rows;
  }
  function score() {
    let earned = 0; const bySection = {};
    for (const p of gradable) {
      let got = 0, n;
      if (p.type === 'errors') { const rows = errorResult(p); n = p.count; got = rows.filter((x) => x.ok).length; }
      else { n = p.items.length; got = p.items.filter((it) => itemResult(p, it).ok).length; }
      const pts = n ? (p.points * got) / n : 0;
      earned += pts;
      bySection[p.section] ??= { got: 0, max: 0, right: 0, n: 0 };
      Object.assign(bySection[p.section], { got: bySection[p.section].got + pts, max: bySection[p.section].max + p.points, right: bySection[p.section].right + got, n: bySection[p.section].n + n });
    }
    return { earned, ten: maxPts ? (earned / maxPts) * 10 : 0, bySection };
  }
  const answeredCount = () => gradable.reduce((a, p) => a + (p.type === 'errors'
    ? Array.from({ length: p.count }, (_, i) => st.answers[`e${p.first + i}`]?.right).filter(Boolean).length
    : p.items.filter((it) => st.answers[it.n] !== undefined && st.answers[it.n] !== '').length), 0);

  /* ---------- màn hình mở đầu ---------- */
  function renderIntro() {
    const p = examProgress()[id];
    el.innerHTML = `
      <section class="rounded-3xl bg-white p-5 shadow-sm border border-slate-100">
        <p class="text-sm text-slate-500">${esc(ex.school || '')}</p>
        <h2 class="text-xl font-extrabold text-slate-900">${esc(ex.title)}</h2>
        <p class="text-sm text-slate-500 mt-1">${ex.date ? `Ngày thi ${esc(ex.date)} · ` : ''}${ex.minutes} phút</p>
        <div class="mt-4 grid gap-1.5 text-sm">${ex.sections.map((s) => `<div class="flex justify-between gap-2"><span class="text-slate-700">${esc(s.title)}</span>
          <span class="text-slate-500 shrink-0">${s.parts.every((x) => x.graded === false) ? 'không chấm' : `${fmt1(s.parts.filter((x) => x.graded !== false).reduce((a, x) => a + x.points, 0))} điểm`}</span></div>`).join('')}</div>
        <p class="mt-4 text-sm rounded-2xl bg-amber-50 text-amber-800 p-3">Chấm tự động <b>${totalQ} câu</b> (${fmt1(maxPts)}/${fmt1(parts.reduce((a, x) => a + x.points, 0))} điểm), quy đổi về <b>thang 10</b>. Phần Nghe không có file âm thanh; bài viết đoạn văn chấm riêng bằng AI.</p>
        ${p ? `<p class="mt-3 text-sm text-slate-600">Lần gần nhất: <b>${fmt1(p.last)}/10</b> · Cao nhất: <b>${fmt1(p.best)}/10</b> · ${p.attempts} lần làm</p>` : ''}
      </section>
      <div class="grid gap-2 mt-4">
        ${st.started && !st.submitted ? btn('▶ Tiếp tục bài đang làm', 'data-continue', 'primary', 'w-full') : ''}
        ${btn(`⏱ ${st.started && !st.submitted ? 'Làm lại từ đầu' : 'Bắt đầu'} – tính giờ ${ex.minutes} phút`, 'data-start-timed', st.started && !st.submitted ? 'soft' : 'primary', 'w-full')}
        ${btn('📝 Luyện tự do (không tính giờ)', 'data-start-free', 'ghost', 'w-full')}
        ${st.submitted ? btn('🔍 Xem lại bài đã nộp', 'data-review', 'soft', 'w-full') : ''}
      </div>`;
    const begin = (timed) => {
      st = { answers: {}, overrides: {}, essays: {}, started: true, submitted: false, deadline: timed ? Date.now() + ex.minutes * 60000 : null };
      persist(); renderExam();
    };
    $('[data-continue]', el)?.addEventListener('click', renderExam);
    $('[data-start-timed]', el).addEventListener('click', () => begin(true));
    $('[data-start-free]', el).addEventListener('click', () => begin(false));
    $('[data-review]', el)?.addEventListener('click', renderExam);
  }

  /* ---------- hiển thị đề / xem đáp án ---------- */
  const passageHtml = (text) => text ? `<div class="rounded-2xl bg-slate-50 border border-slate-100 p-4 text-[15px] leading-relaxed text-slate-800 whitespace-pre-line">${esc(text).replace(/\((\d{1,3})\)\s*_{2,}|\((\d{1,3})\.\s*([a-zA-Z\-]+)\)\s*_{2,}/g, (m, a, b, w) => `<b class="text-indigo-700">(${a || b}${w ? '. ' + w : ''})</b> ______`)}</div>` : '';
  const verdict = (ok, override) => ok ? `<span class="text-emerald-600 font-bold">${override ? '✓ (tự chấm)' : '✓'}</span>` : '<span class="text-rose-600 font-bold">✗</span>';
  const explainHtml = (t) => t ? `<p class="mt-1.5 text-sm text-slate-600">💡 ${esc(t)}</p>` : '';
  const overrideBtn = (k, on) => `<button type="button" data-override="${esc(String(k))}" class="mt-2 text-xs font-semibold ${on ? 'text-slate-500' : 'text-indigo-600'}">${on ? '↺ Bỏ tự chấm' : '✓ Bài của tôi cũng đúng – tính điểm'}</button>`;

  function partHtml(p) {
    const R = st.submitted;
    let body = '';
    if (p.type === 'listening') {
      body = `<p class="text-sm text-slate-600 rounded-2xl bg-slate-50 p-3">🎧 ${esc(p.note || '')}</p>`;
    } else if (p.type === 'essay') {
      const txt = st.answers[`essay-${p.pid}`] || '';
      const words = (txt.trim().match(/\S+/g) || []).length;
      const ai = st.essays[p.pid];
      body = `<p class="text-[15px] text-slate-800 rounded-2xl bg-slate-50 p-3">${esc(p.prompt)}</p>
        <textarea data-essay="${p.pid}" rows="10" ${R ? 'readonly' : ''} class="mt-3 w-full rounded-2xl border border-slate-200 p-3 text-[15px] leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-400" placeholder="Viết đoạn văn khoảng ${p.words || 150} từ...">${esc(txt)}</textarea>
        <p class="text-xs text-slate-400 mt-1" data-wc="${p.pid}">${words} từ</p>
        ${R ? `<div class="mt-3 rounded-2xl bg-indigo-50 p-3 text-sm text-slate-700"><p class="font-bold text-indigo-800 mb-1">📋 Gợi ý dàn ý</p>${esc(p.guide || '')}</div>
          <div data-essay-ai="${p.pid}" class="mt-3">${ai ? essayAiHtml(ai, p.points) : AI.hasKey() ? btn('🤖 Nhờ AI chấm bài viết', `data-grade-essay="${p.pid}" ${words < 20 ? 'disabled' : ''}`, 'soft', 'w-full') : '<p class="text-xs text-slate-500">Nhập Gemini API Key trong Cài đặt để AI chấm bài viết.</p>'}</div>` : ''}`;
    } else if (p.type === 'errors') {
      const rows = R ? errorResult(p) : [];
      body = p.fixed ? '' : `<div class="rounded-2xl bg-slate-50 border border-slate-100 p-3 text-[15px] leading-relaxed">${p.lines.map((l) => `<div class="flex gap-3"><span class="w-6 shrink-0 text-right text-slate-400 font-mono text-sm pt-0.5">${l.no}</span><span>${esc(l.text)}</span></div>`).join('')}</div>
        <div class="mt-3 grid gap-2">${Array.from({ length: p.count }, (_, i) => {
          const k = `e${p.first + i}`; const r = st.answers[k] || {};
          const res = rows[i];
 return `<div class="rounded-2xl border ${R ? (res.ok ? 'border-emerald-200 bg-emerald-50' : 'border-rose-200 bg-rose-50') : 'border-slate-200 bg-white'} p-2">
            ${p.fixed ? `<p class="text-[15px] text-slate-800 mb-1.5"><b class="text-slate-500">${p.lines[i].no}.</b> ${esc(p.lines[i].text)}</p>` : ''}
            <div class="flex items-center gap-1.5 text-sm">${p.fixed ? '' : `<b class="w-9 shrink-0">${p.first + i}.</b>`}
              <input data-err="${k}" data-f="line" ${p.fixed ? 'hidden' : ''} inputmode="numeric" value="${esc(r.line || '')}" ${R ? 'disabled' : ''} placeholder="${esc(p.unit || 'Dòng')}" class="w-14 h-10 rounded-xl border border-slate-200 px-2 text-center">
              <input data-err="${k}" data-f="wrong" value="${esc(r.wrong || '')}" ${R ? 'disabled' : ''} placeholder="Từ sai" class="flex-1 min-w-0 h-10 rounded-xl border border-slate-200 px-2">
              <span>→</span>
              <input data-err="${k}" data-f="right" value="${esc(r.right || '')}" ${R ? 'disabled' : ''} placeholder="Sửa thành" class="flex-1 min-w-0 h-10 rounded-xl border border-slate-200 px-2">
              ${R ? verdict(res.ok, res.override) : ''}</div>
            ${R && !res.ok && r.right ? overrideBtn(k, false) : R && res.override ? overrideBtn(k, true) : ''}</div>`;
        }).join('')}</div>
        ${R ? `<div class="mt-3 rounded-2xl bg-white border border-emerald-200 p-3 text-sm"><p class="font-bold text-emerald-700 mb-1">Đáp án</p>
          ${p.key.map((k, i) => `<p class="mt-1"><b>${esc(p.unit || 'Dòng')} ${k.line}:</b> <s class="text-rose-600">${esc(k.wrong)}</s> → <b class="text-emerald-700">${esc(k.right)}</b>${i >= p.count ? ' <span class="text-xs text-slate-400">(cũng chấp nhận)</span>' : ''}
            ${p.explain?.[k.right] ? `<br><span class="text-slate-600">💡 ${esc(p.explain[k.right])}</span>` : ''}</p>`).join('')}</div>` : ''}`;
    } else {
      const L = p.labels || 'ABCDEFGHIJ';
      const shared = p.shared ? `<div class="mt-3 rounded-2xl border border-slate-200 p-3 text-[14px] grid gap-1">${p.items[0].options.map((o, oi) => `<p><b class="mr-1">${esc(L[oi])}.</b>${esc(o)}</p>`).join('')}</div>` : '';
      body = passageHtml(p.passage) + shared + `<div class="grid gap-3 mt-3">${p.items.map((it) => itemHtml(p, it)).join('')}</div>`;
    }
    const sub = p.graded === false ? 'không chấm' : `${fmt1(p.points)} điểm`;
    return `<section id="part-${p.pid}" class="rounded-3xl bg-white p-4 shadow-sm border border-slate-100 scroll-mt-32">
      <div class="flex items-start justify-between gap-2"><h3 class="font-bold text-slate-800">${esc(p.title)}</h3><span class="text-xs text-slate-400 shrink-0 mt-1">${sub}</span></div>
      ${p.instr ? `<p class="text-sm text-slate-500 mt-1">${esc(p.instr)}</p>` : ''}
      <div class="mt-3">${body}</div></section>`;
  }

  function itemHtml(p, it) {
    const R = st.submitted;
    const ua = st.answers[it.n];
    const res = R ? itemResult(p, it) : null;
    const head = `<b class="text-slate-500">${it.n}.</b>`;
    if (p.type === 'mcq') {
      const L = p.labels || 'ABCDEFGHIJ';
      if (p.shared) {
        return `<div id="q-${it.n}"><div class="flex flex-wrap items-center gap-1.5"><span class="text-[15px] text-slate-800 mr-1">${head} ${esc(it.q || '')}</span>
          ${it.options.map((o, oi) => {
            let cls = 'border-slate-200 bg-white';
            if (R && oi === it.answer) cls = 'border-emerald-400 bg-emerald-50 text-emerald-800';
            else if (R && ua === oi) cls = 'border-rose-400 bg-rose-50 text-rose-700';
            else if (!R && ua === oi) cls = 'border-indigo-500 bg-indigo-50 text-indigo-800';
            return `<button type="button" data-mcq="${it.n}" data-o="${oi}" ${R ? 'disabled' : ''} class="min-w-10 h-10 px-2 rounded-xl border ${cls} font-bold text-sm">${esc(L[oi])}</button>`;
          }).join('')}${R ? verdict(res.ok) : ''}</div>
          ${R ? `${ua === undefined ? '<p class="text-xs text-rose-600 mt-1">Bỏ trống</p>' : ''}<p class="mt-1 text-sm">Đáp án: <b class="text-emerald-700">${esc(L[it.answer])}. ${esc(it.options[it.answer])}</b></p>${explainHtml(it.explain)}` : ''}</div>`;
      }
      return `<div id="q-${it.n}">${it.q ? `<p class="text-[15px] text-slate-800">${head} ${esc(it.q)}</p>` : `<p class="text-sm">${head} ${R ? verdict(res.ok) : ''}</p>`}
        <div class="grid ${it.options.every((o) => o.length < 22) ? 'grid-cols-2' : ''} gap-1.5 mt-1.5">${it.options.map((o, oi) => {
          let cls = 'border-slate-200 bg-white';
          if (R && oi === it.answer) cls = 'border-emerald-400 bg-emerald-50 text-emerald-800';
          else if (R && ua === oi) cls = 'border-rose-400 bg-rose-50 text-rose-700';
          else if (!R && ua === oi) cls = 'border-indigo-500 bg-indigo-50 text-indigo-800';
          return `<button type="button" data-mcq="${it.n}" data-o="${oi}" ${R ? 'disabled' : ''} class="text-left rounded-xl border ${cls} px-3 py-2 text-[14px]"><b class="mr-1">${L[oi]}.</b>${esc(o)}</button>`;
        }).join('')}</div>
        ${R ? `${ua === undefined ? '<p class="text-xs text-rose-600 mt-1">Bỏ trống</p>' : ''}${explainHtml(it.explain)}` : ''}</div>`;
    }
    const inputCls = 'h-11 rounded-xl border px-3 text-[15px] min-w-0';
    const state = R ? (res.ok ? 'border-emerald-400 bg-emerald-50' : 'border-rose-400 bg-rose-50') : 'border-slate-200';
    const answerBox = R ? `<p class="mt-1 text-sm">${verdict(res.ok, res.override)} Đáp án: <b class="text-emerald-700">${esc(p.type === 'rewrite' ? fullOf(it, it.answers[0]) : it.answers.join(' / '))}</b></p>
      ${p.type === 'rewrite' && it.answers.length > 1 ? `<details class="text-xs text-slate-500 mt-0.5"><summary>Các cách viết khác được chấp nhận (${it.answers.length - 1})</summary>${it.answers.slice(1).map((a) => `<p>• ${esc(fullOf(it, a))}</p>`).join('')}</details>` : ''}
      ${explainHtml(it.explain)}
      ${!res.ok && ua ? overrideBtn(it.n, false) : res.override ? overrideBtn(it.n, true) : ''}
      ${p.type === 'rewrite' && !res.ok && ua && AI.hasKey() ? `<div data-ai-slot="${it.n}"><button type="button" data-ai-rewrite="${it.n}" class="mt-1 ml-3 text-xs font-semibold text-violet-600">🤖 Nhờ AI chấm câu này</button></div>` : ''}` : '';
    if (p.type === 'gap') {
      return `<div id="q-${it.n}">
        ${it.q ? `<p class="text-[15px] text-slate-800">${head} ${esc(it.q)}</p>` : ''}
        <div class="flex items-center gap-2 mt-1">${it.q ? '' : head}${it.base ? chip(it.base, 'bg-slate-900 text-white font-bold') : ''}
          <input data-gap="${it.n}" value="${esc(ua || '')}" ${R ? 'disabled' : ''} autocomplete="off" autocapitalize="off" spellcheck="false" class="${inputCls} ${state} flex-1" placeholder="Điền từ..."></div>
        ${answerBox}</div>`;
    }
    // rewrite
    const [before, after] = (it.frame || '___').split('___');
    return `<div id="q-${it.n}">
      <p class="text-[15px] text-slate-800">${head} ${esc(it.q)} ${it.word ? chip(it.word, 'bg-slate-900 text-white font-bold') : ''}</p>
      <div class="mt-1.5 text-[15px]"><span class="text-slate-500">→ ${esc(before)}</span>
        <textarea data-rw="${it.n}" rows="2" ${R ? 'disabled' : ''} autocapitalize="off" spellcheck="false" class="mt-1 w-full rounded-xl border ${state} p-2 text-[15px]" placeholder="Viết phần còn lại...">${esc(ua || '')}</textarea>
        ${after && after.trim() ? `<span class="text-slate-500">${esc(after)}</span>` : ''}</div>
      ${answerBox}</div>`;
  }

  function essayAiHtml(r, pts) {
    const sc = Number(r.score) || 0;
    return `<div class="rounded-2xl border border-violet-200 bg-violet-50 p-3 text-sm">
      <div class="flex items-center justify-between"><p class="font-bold text-violet-800">🤖 AI chấm bài viết</p><span class="font-extrabold text-violet-800">${fmt1(sc)}/${fmt1(pts)}</span></div>
      ${Array.isArray(r.criteria) ? `<ul class="mt-2 space-y-1">${r.criteria.map((c) => `<li><b>${esc(c.name)}</b> (${esc(c.score)}): ${esc(c.comment)}</li>`).join('')}</ul>` : ''}
      ${Array.isArray(r.errors) && r.errors.length ? `<p class="font-semibold mt-2">Lỗi cần sửa</p><ul class="space-y-1">${r.errors.map((e) => `<li><s class="text-rose-600">${esc(e.part)}</s> → <b class="text-emerald-700">${esc(e.fix)}</b> <span class="text-slate-600">${esc(e.issue || '')}</span></li>`).join('')}</ul>` : ''}
      ${r.comment ? `<p class="mt-2 text-slate-700">${richText(r.comment)}</p>` : ''}
      ${r.improved ? `<details class="mt-2"><summary class="font-semibold text-violet-700">Bài viết gợi ý</summary><p class="mt-1 whitespace-pre-line text-slate-700">${esc(r.improved)}</p></details>` : ''}</div>`;
  }

  function summaryHtml() {
    const sc = score();
    const wrongCount = totalQ - gradable.reduce((a, p) => a + (p.type === 'errors' ? errorResult(p).filter((x) => x.ok).length : p.items.filter((it) => itemResult(p, it).ok).length), 0);
    return `<section class="rounded-3xl p-5 text-center ${sc.ten >= 8 ? 'bg-emerald-50 border border-emerald-200' : sc.ten >= 6.5 ? 'bg-amber-50 border border-amber-200' : 'bg-rose-50 border border-rose-200'}">
      <p class="text-sm text-slate-500">Điểm phần chấm tự động (quy về thang 10)</p>
      <p class="text-5xl font-extrabold mt-1">${fmt1(sc.ten)}</p>
      <p class="text-sm text-slate-600 mt-1">${fmt1(sc.earned)}/${fmt1(maxPts)} điểm · sai/bỏ trống ${wrongCount}/${totalQ} câu${st.timeUp ? ' · ⏰ hết giờ' : ''}</p>
      <div class="mt-4 grid gap-1.5 text-left">${Object.entries(sc.bySection).map(([k, v]) => `<div class="flex items-center gap-2 text-sm">
        <span class="w-36 shrink-0 truncate text-slate-700">${esc(k.replace(/^SECTION\s+[IVX]+\.\s*/i, ''))}</span>
        <div class="flex-1 h-2 rounded-full bg-white overflow-hidden"><div class="h-full ${v.got / v.max >= 0.8 ? 'bg-emerald-500' : v.got / v.max >= 0.5 ? 'bg-amber-500' : 'bg-rose-500'}" style="width:${Math.round((v.got / v.max) * 100)}%"></div></div>
        <span class="w-16 text-right font-semibold">${v.right}/${v.n}</span></div>`).join('')}</div>
      <div class="grid grid-cols-2 gap-2 mt-4">${btn('Chỉ xem câu sai', 'data-only-wrong', 'soft')}${btn('💾 Lưu câu sai', 'data-save-wrong', 'ghost')}</div>
    </section>`;
  }

  let onlyWrong = false;
  function renderExam() {
    stop();
    const R = st.submitted;
    el.innerHTML = `
      <div class="sticky z-10 -mx-4 px-4 py-2 mb-3 bg-slate-50/95 backdrop-blur border-b border-slate-200 flex items-center gap-2" style="top: calc(57px + env(safe-area-inset-top))">
        ${R ? '<span class="font-semibold text-slate-700">Xem đáp án</span>' : st.deadline ? '<span id="ex-timer" class="font-mono font-bold text-lg"></span>' : '<span class="text-sm text-slate-500">Không tính giờ</span>'}
        <select id="ex-jump" class="ml-auto h-9 max-w-[42%] rounded-xl border border-slate-200 bg-white px-2 text-sm"><option value="">Mục lục</option>${parts.map((p) => `<option value="${p.pid}">${esc(p.title.split('.')[0])} – ${esc(p.section.replace(/^SECTION\s+([IVX]+)\..*/i, '$1'))}</option>`).join('')}</select>
        ${R ? btn('Làm lại', 'data-redo', 'soft', 'h-9 px-3 text-sm') : `<span id="ex-count" class="text-xs text-slate-500"></span>${btn('Nộp bài', 'data-submit', 'primary', 'h-9 px-3 text-sm')}`}
      </div>
      ${R ? summaryHtml() : ''}
      <div class="grid gap-4 ${R ? 'mt-4' : ''}">${parts.map((p) => {
        if (R && onlyWrong && p.graded !== false) {
          if (p.type === 'errors') return errorResult(p).every((x) => x.ok) ? '' : partHtml(p);
          const wrong = p.items.filter((it) => !itemResult(p, it).ok);
          return wrong.length ? partHtml({ ...p, items: wrong }) : '';
        }
        if (R && onlyWrong) return '';
        return partHtml(p);
      }).join('')}</div>
      ${R ? '' : `<div class="mt-4">${btn('Nộp bài', 'data-submit', 'primary', 'w-full')}</div>`}
      <p class="text-xs text-slate-400 mt-4 text-center">Nguồn đề: ${esc(ex.title)}. Đáp án do Claude giải, chỉ mang tính tham khảo.</p>`;
    bind();
    if (!R) { updateCount(); if (st.deadline) { tick(); timer = setInterval(tick, 1000); } }
  }

  function updateCount() { const c = $('#ex-count', el); if (c) c.textContent = `${answeredCount()}/${totalQ}`; }
  function tick() {
    const left = st.deadline - Date.now();
    const t = $('#ex-timer', el);
    if (t) { t.textContent = '⏱ ' + fmtLeft(left); t.className = `font-mono font-bold text-lg ${left < 5 * 60000 ? 'text-rose-600' : 'text-slate-800'}`; }
    if (left <= 0 && !st.submitted) { st.timeUp = true; toast('Hết giờ! Bài đã được nộp tự động.', 'warn', 4000); submit(); }
  }

  function submit() {
    stop();
    st.submitted = true;
    const sc = score();
    const prog = examProgress();
    const old = prog[id];
    prog[id] = { best: Math.max(old?.best ?? 0, sc.ten), last: sc.ten, attempts: (old?.attempts || 0) + 1, at: Date.now() };
    S.save(); persist();
    ctx.updateHeader();
    renderExam();
    window.scrollTo(0, 0);
  }
  function rescore() {
    const prog = examProgress();
    if (prog[id]) { const t = score().ten; prog[id].last = t; prog[id].best = Math.max(prog[id].best, t); S.save(); }
    persist();
    const y = window.scrollY; renderExam(); window.scrollTo(0, y);
  }

  function bind() {
    $('#ex-jump', el)?.addEventListener('change', (e) => { if (e.target.value) $(`#part-${e.target.value}`, el)?.scrollIntoView({ behavior: 'smooth' }); e.target.value = ''; });
    $$('[data-submit]', el).forEach((b) => b.addEventListener('click', () => {
      const left = totalQ - answeredCount();
      if (left > 0 && !confirm(`Còn ${left} câu chưa làm. Vẫn nộp bài?`)) return;
      submit();
    }));
    $('[data-redo]', el)?.addEventListener('click', () => { if (confirm('Xóa bài làm hiện tại và làm lại từ đầu?')) { clearDraft(id); st = { answers: {}, overrides: {}, essays: {}, started: false, submitted: false, deadline: null }; renderIntro(); window.scrollTo(0, 0); } });
    $('[data-only-wrong]', el)?.addEventListener('click', () => { onlyWrong = !onlyWrong; renderExam(); });
    $('[data-save-wrong]', el)?.addEventListener('click', saveWrong);
    $$('[data-mcq]', el).forEach((b) => b.addEventListener('click', () => {
      const n = Number(b.dataset.mcq); st.answers[n] = Number(b.dataset.o); persist();
      $$(`[data-mcq="${n}"]`, el).forEach((x) => {
        const on = x === b;
        x.classList.toggle('border-indigo-500', on); x.classList.toggle('bg-indigo-50', on); x.classList.toggle('text-indigo-800', on);
        x.classList.toggle('border-slate-200', !on); x.classList.toggle('bg-white', !on);
      });
      updateCount();
    }));
    $$('[data-gap]', el).forEach((i) => i.addEventListener('input', () => { st.answers[i.dataset.gap] = i.value; persist(); updateCount(); }));
    $$('[data-rw]', el).forEach((i) => i.addEventListener('input', () => { st.answers[i.dataset.rw] = i.value; persist(); updateCount(); }));
    $$('[data-err]', el).forEach((i) => i.addEventListener('input', () => { (st.answers[i.dataset.err] ??= {})[i.dataset.f] = i.value; persist(); updateCount(); }));
    $$('[data-essay]', el).forEach((t) => t.addEventListener('input', () => {
      st.answers[`essay-${t.dataset.essay}`] = t.value; persist();
      const wc = $(`[data-wc="${t.dataset.essay}"]`, el); if (wc) wc.textContent = `${(t.value.trim().match(/\S+/g) || []).length} từ`;
    }));
    $$('[data-override]', el).forEach((b) => b.addEventListener('click', () => {
      const k = b.dataset.override; if (st.overrides[k]) delete st.overrides[k]; else st.overrides[k] = true; rescore();
    }));
    $$('[data-ai-rewrite]', el).forEach((b) => b.addEventListener('click', async () => {
      const n = Number(b.dataset.aiRewrite);
      const p = parts.find((x) => x.type === 'rewrite' && x.items.some((it) => it.n === n)); const it = p.items.find((x) => x.n === n);
      const slot = $(`[data-ai-slot="${n}"]`, el); slot.innerHTML = spinner('Gemini đang chấm...');
      const ua = st.answers[n];
      const full = normalize(ua, LANG).startsWith(normalize((it.frame || '').split('___')[0], LANG)) ? ua : fullOf(it, ua);
      try {
        const r = await AI.gradeRewrite(LANG, { prompt: it.q, instruction: `Viết lại câu bắt đầu bằng "${(it.frame || '').split('___')[0].trim()}"${it.word ? `, bắt buộc dùng từ "${it.word}" (không đổi dạng)` : ''}, giữ nguyên nghĩa.`, answers: it.answers.map((a) => fullOf(it, a)) }, full);
        if (r.correct) { st.overrides[n] = true; rescore(); toast('AI xác nhận câu trả lời đúng – đã cộng điểm.', 'success'); }
        else slot.innerHTML = `<div class="mt-2">${aiGradeHtml(r)}</div>`;
      } catch (e) { slot.innerHTML = `<p class="text-xs text-rose-600 mt-1">❌ ${esc(e.message)}</p>`; }
    }));
    $$('[data-grade-essay]', el).forEach((b) => b.addEventListener('click', async () => {
      const k = b.dataset.gradeEssay; const p = parts.find((x) => x.pid === k);
      const slot = $(`[data-essay-ai="${k}"]`, el); slot.innerHTML = spinner('Gemini đang chấm bài viết... (10–30 giây)');
      try {
        const r = await AI.gradeEssay(p.prompt, st.answers[`essay-${k}`] || '', p.points, p.words || 150);
        st.essays[k] = r; persist(); slot.innerHTML = essayAiHtml(r, p.points);
      } catch (e) { slot.innerHTML = `<p class="text-sm text-rose-600">❌ ${esc(e.message)}</p>`; }
    }));
  }

  function saveWrong() {
    let n = 0;
    for (const p of gradable) {
      if (p.type === 'errors') {
        errorResult(p).forEach((res, i) => { if (!res.ok && res.r.right) { n++; S.logMistake(LANG, { kind: 'exam', itemId: `${id}#e${p.first + i}`, prompt: `[${ex.title}] Câu ${p.first + i} – tìm lỗi sai`, userAnswer: `dòng ${res.r.line}: ${res.r.wrong} → ${res.r.right}`, correct: p.key.map((k) => `dòng ${k.line}: ${k.wrong} → ${k.right}`).join('; '), note: 'Đọc kỹ từng dòng: chia động từ, giới từ, từ loại, cụm cố định.' }); } });
        continue;
      }
      for (const it of p.items) {
        const ua = st.answers[it.n];
        if (itemResult(p, it).ok || ua === undefined || ua === '') continue;
        n++;
        S.logMistake(LANG, {
          kind: 'exam', itemId: `${id}#${it.n}`,
          prompt: `[${ex.title}] Câu ${it.n}: ${it.q || (p.passage ? '(điền vào đoạn văn)' : '')}${it.base ? ` (${it.base})` : ''}${it.word ? ` (${it.word})` : ''}`.slice(0, 400),
          userAnswer: p.type === 'mcq' ? it.options[ua] : ua,
          correct: p.type === 'mcq' ? it.options[it.answer] : p.type === 'rewrite' ? fullOf(it, it.answers[0]) : it.answers.join(' / '),
          note: it.explain || '',
        });
      }
    }
    toast(n ? `Đã lưu ${n} câu làm sai vào trang Lỗi sai (không tính câu bỏ trống).` : 'Không có câu làm sai nào để lưu.', 'success');
  }

  st.started ? renderExam() : renderIntro();
}
