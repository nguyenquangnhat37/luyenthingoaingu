/* =========================================================================
 * ui.js — Thành phần giao diện dùng chung: toast, bottom sheet, nút nghe,
 * khung chấm phát âm, chi tiết từ vựng, hiển thị kết quả AI.
 * ========================================================================= */
import { POS_LABELS } from './data.js';
import * as S from './store.js';
import { esc, $, verbForms, similarity, wordDiff, diffHtml, richText } from './util.js';
import { speak, listen, sttSupported } from './speech.js';

/* ------------------------------ Toast ------------------------------ */
export function toast(message, type = 'info', ms = 2600) {
  const colors = { info: 'bg-slate-800', success: 'bg-emerald-600', error: 'bg-rose-600', warn: 'bg-amber-500' };
  const el = document.createElement('div');
  el.className = `pop pointer-events-auto max-w-sm w-full ${colors[type] || colors.info} text-white text-sm rounded-2xl px-4 py-3 shadow-lg`;
  el.textContent = message;
  $('#toast-root').appendChild(el);
  setTimeout(() => { el.style.transition = 'opacity .3s'; el.style.opacity = '0'; setTimeout(() => el.remove(), 300); }, ms);
}

/* --------------------------- Bottom sheet --------------------------- */
export function openSheet(innerHtml, onMount) {
  const root = $('#sheet-root');
  root.innerHTML = `
    <div class="fixed inset-0 z-40 bg-black/40" data-close></div>
    <div class="sheet fixed bottom-0 inset-x-0 z-50 max-w-md mx-auto bg-white rounded-t-3xl p-5 pb-8 safe-bottom shadow-2xl max-h-[85vh] overflow-y-auto">
      <div class="w-10 h-1.5 bg-slate-300 rounded-full mx-auto mb-4"></div>
      ${innerHtml}
    </div>`;
  const close = () => { root.innerHTML = ''; };
  root.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', close));
  onMount?.(root, close);
  return close;
}

/* ------------------------------ Giọng đọc ------------------------------ */
export function say(text, rate) {
  const cfg = S.langCfg();
  const st = S.settings();
  return speak(text, cfg.tts, { rate: rate ?? st.rate, voiceName: st.voices?.[cfg.code] });
}

/** Nút loa: click được xử lý tập trung ở app.js qua thuộc tính data-say. */
export function speakBtn(text, { size = 'md', rate, label = '' } = {}) {
  const sz = size === 'lg' ? 'w-12 h-12 text-xl' : size === 'sm' ? 'w-8 h-8 text-sm' : 'w-10 h-10 text-lg';
  return `<button type="button" data-say="${esc(text)}" ${rate ? `data-rate="${rate}"` : ''} class="${label ? 'px-3 h-10 gap-1 text-sm font-semibold' : sz} shrink-0 inline-flex items-center justify-center rounded-full bg-indigo-50 text-indigo-600 active:bg-indigo-100" aria-label="Nghe">🔊${label ? ` ${esc(label)}` : ''}</button>`;
}

/* ------------------------------ Mảnh HTML nhỏ ------------------------------ */
export const spinner = (text = 'Đang xử lý...') =>
  `<div class="flex items-center gap-3 text-slate-500 text-sm py-3"><span class="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></span>${esc(text)}</div>`;

export const emptyState = (icon, title, sub = '', action = '') =>
  `<div class="text-center py-12 px-6"><div class="text-5xl mb-3">${icon}</div><p class="font-semibold text-slate-700">${esc(title)}</p>${sub ? `<p class="text-sm text-slate-500 mt-1">${esc(sub)}</p>` : ''}${action}</div>`;

export const chip = (text, cls = 'bg-slate-100 text-slate-700') =>
  `<span class="inline-block text-xs font-medium rounded-full px-2.5 py-1 ${cls}">${esc(text)}</span>`;

export const btn = (label, attrs = '', variant = 'primary', extra = '') => {
  const v = {
    primary: 'bg-indigo-600 text-white active:bg-indigo-700 disabled:bg-slate-300',
    ghost: 'bg-white border border-slate-200 text-slate-700 active:bg-slate-100 disabled:opacity-50',
    soft: 'bg-indigo-50 text-indigo-700 active:bg-indigo-100 disabled:opacity-50',
    danger: 'bg-rose-50 text-rose-700 active:bg-rose-100',
    success: 'bg-emerald-600 text-white active:bg-emerald-700 disabled:bg-slate-300',
  }[variant];
  return `<button type="button" ${attrs} class="h-12 px-4 rounded-2xl font-semibold text-[15px] transition ${v} ${extra}">${label}</button>`;
};

export const progressBar = (value, max, cls = 'bg-indigo-500') =>
  `<div class="h-2 rounded-full bg-slate-200 overflow-hidden"><div class="h-full ${cls} rounded-full transition-all" style="width:${max ? Math.round((value / max) * 100) : 0}%"></div></div>`;

export const KIND_LABELS = { vocab: 'Từ vựng', rewrite: 'Viết lại câu', listen: 'Nghe', read: 'Đọc hiểu', speak: 'Phát âm', wordform: 'Biến đổi từ', exam: 'Đề thi chuyên' };
export const KIND_COLORS = {
  vocab: 'bg-indigo-100 text-indigo-700', rewrite: 'bg-amber-100 text-amber-700', listen: 'bg-sky-100 text-sky-700',
  read: 'bg-emerald-100 text-emerald-700', speak: 'bg-rose-100 text-rose-700', wordform: 'bg-violet-100 text-violet-700', exam: 'bg-amber-100 text-amber-800',
};

/* ------------------------- Chi tiết từ vựng ------------------------- */
export function verbFormsHtml(item) {
  const forms = verbForms(S.langCfg(), item);
  if (!forms.length) return '';
  return `<div class="mt-3 rounded-2xl bg-violet-50 border border-violet-100 p-3">
    <p class="text-xs font-bold text-violet-700 uppercase tracking-wide mb-2">Dạng động từ</p>
    <div class="grid gap-1.5">${forms.map(([label, value, derived]) => `
      <div class="flex items-center justify-between gap-2 text-sm">
        <span class="text-slate-600">${esc(label)}</span>
        <span class="flex items-center gap-1.5"><b class="text-violet-800">${esc(value)}</b>${value !== '—' && !/\(/.test(value) && !['avoir', 'être', 'haben', 'sein'].includes(value) ? speakBtn(value, { size: 'sm' }) : ''}</span>
      </div>${derived ? '<p class="text-[11px] text-violet-500 -mt-1 text-right">tự suy theo quy tắc</p>' : ''}`).join('')}
    </div></div>`;
}

export function vocabDetailHtml(item) {
  const syn = item.synonyms?.length ? item.synonyms.map((s) => chip(s, 'bg-emerald-50 text-emerald-700 border border-emerald-100')).join(' ') : '<span class="text-xs text-slate-400">—</span>';
  const ant = item.antonyms?.length ? item.antonyms.map((s) => chip(s, 'bg-rose-50 text-rose-700 border border-rose-100')).join(' ') : '<span class="text-xs text-slate-400">—</span>';
  return `
    <div class="flex items-start justify-between gap-2">
      <div>
        <p class="text-2xl font-bold text-slate-900">${esc(item.word)}</p>
        <p class="text-sm text-slate-500">${esc(item.ipa || '')} · <i>${esc(POS_LABELS[item.pos] || item.pos)}</i></p>
      </div>${speakBtn(item.word)}
    </div>
    <p class="mt-3 text-xl font-semibold text-indigo-700">${esc(item.meaning)}</p>
    ${item.example ? `<div class="mt-3 rounded-2xl bg-slate-50 p-3 flex gap-2 items-start">
      <div class="flex-1"><p class="text-[15px] text-slate-800">${esc(item.example)}</p><p class="text-sm text-slate-500 mt-0.5">${esc(item.exampleVi || '')}</p></div>
      ${speakBtn(item.example, { size: 'sm' })}</div>` : ''}
    <div class="mt-3 space-y-2">
      <div><p class="text-xs font-bold text-emerald-700 mb-1">≈ Đồng nghĩa (Synonyms)</p><div class="flex flex-wrap gap-1.5">${syn}</div></div>
      <div><p class="text-xs font-bold text-rose-700 mb-1">≠ Trái nghĩa (Antonyms)</p><div class="flex flex-wrap gap-1.5">${ant}</div></div>
    </div>
    ${item.family ? `<div class="mt-3 rounded-2xl bg-violet-50 border border-violet-100 p-3">
      <p class="text-xs font-bold text-violet-700 mb-1">🌳 Họ từ (Word family) – hay gặp ở dạng bài biến đổi từ</p>
      <div class="flex flex-wrap gap-1.5">${String(item.family).split('·').map((s) => s.trim()).filter(Boolean).map((s) => chip(s, 'bg-white text-violet-800 border border-violet-200')).join(' ')}</div>
    </div>` : ''}
    ${verbFormsHtml(item)}`;
}

/* ------------------------- Kết quả chấm của AI ------------------------- */
export function aiGradeHtml(r) {
  const ok = !!r.correct;
  return `<div class="rounded-2xl border ${ok ? 'border-emerald-200 bg-emerald-50' : 'border-rose-200 bg-rose-50'} p-4 pop">
    <div class="flex items-center justify-between"><p class="font-bold ${ok ? 'text-emerald-700' : 'text-rose-700'}">${ok ? '✓ AI: Chính xác!' : '✗ AI: Chưa đúng'}</p>
    <span class="text-sm font-bold ${ok ? 'text-emerald-700' : 'text-rose-700'}">${esc(r.score ?? '?')}/10</span></div>
    ${r.corrected ? `<p class="mt-2 text-sm text-slate-600">Câu đúng: <b class="text-slate-900">${esc(r.corrected)}</b></p>` : ''}
    ${Array.isArray(r.errors) && r.errors.length ? `<ul class="mt-2 space-y-1.5 text-sm">${r.errors.map((e) => `<li class="bg-white/70 rounded-xl p-2"><s class="text-rose-600">${esc(e.part)}</s> → <b class="text-emerald-700">${esc(e.fix)}</b><br><span class="text-slate-600">${esc(e.issue)}</span></li>`).join('')}</ul>` : ''}
    ${r.explanation ? `<p class="mt-2 text-sm text-slate-700">${richText(r.explanation)}</p>` : ''}
    <p class="mt-2 text-[11px] text-slate-400">Chấm bởi Gemini</p></div>`;
}
export function aiGradeText(r) {
  const errs = (r.errors || []).map((e) => `- "${e.part}" → "${e.fix}": ${e.issue}`).join('\n');
  return `**Điểm AI: ${r.score ?? '?'}/10**\nCâu đúng: ${r.corrected || ''}\n${errs}\n${r.explanation || ''}`.trim();
}

/* --------------------------- Khung chấm phát âm ---------------------------
 * Người dùng đọc theo mẫu. Nếu độ khớp < ngưỡng → báo lỗi, BẮT BUỘC đọc lại.
 * onResult({pass, score, heard, attempts}) được gọi sau mỗi lần thử.
 * ------------------------------------------------------------------------- */
export function mountPronounce(el, { text, meaning = '', ipa = '', onResult }) {
  const cfg = S.langCfg();
  let attempts = 0, passed = false, busy = false;
  const threshold = S.settings().passThreshold;
  el.innerHTML = `
    <div class="text-center">
      <p class="text-3xl font-bold text-slate-900 leading-snug break-words">${esc(text)}</p>
      ${ipa ? `<p class="text-slate-500 mt-1">${esc(ipa)}</p>` : ''}
      ${meaning ? `<p class="text-indigo-700 font-medium mt-1">${esc(meaning)}</p>` : ''}
      <div class="flex justify-center gap-2 mt-4">${speakBtn(text, { label: 'Nghe mẫu' })}${speakBtn(text, { label: 'Chậm', rate: 0.6 })}</div>
      <button type="button" data-mic class="mt-6 w-24 h-24 rounded-full bg-indigo-600 text-white text-4xl shadow-lg active:scale-95 transition">🎤</button>
      <p data-status class="mt-3 text-sm text-slate-500">Chạm micro và đọc to, rõ ràng (cần ≥ ${threshold}% để đạt)</p>
      <div data-result class="mt-3"></div>
      ${sttSupported() ? '' : `<div class="mt-4 text-left text-sm rounded-2xl bg-amber-50 border border-amber-200 p-3 text-amber-800">
        Trình duyệt này không hỗ trợ nhận dạng giọng nói. Hãy mở ứng dụng bằng <b>Google Chrome trên Android</b>.
        <button type="button" data-self class="mt-2 block w-full h-10 rounded-xl bg-white border border-amber-300 font-semibold">Tôi đã tự đọc đúng (tự đánh giá)</button></div>`}
    </div>`;
  const mic = el.querySelector('[data-mic]');
  const status = el.querySelector('[data-status]');
  const result = el.querySelector('[data-result]');

  el.querySelector('[data-self]')?.addEventListener('click', () => {
    if (passed) return;
    attempts++; passed = true;
    result.innerHTML = '<p class="text-emerald-600 font-semibold">✓ Đã ghi nhận (tự đánh giá)</p>';
    onResult?.({ pass: true, score: 100, heard: '', attempts, selfAssessed: true });
  });

  mic.addEventListener('click', async () => {
    if (busy || passed) return;
    busy = true;
    mic.classList.add('mic-on');
    status.className = 'mt-3 text-sm text-slate-500';
    status.textContent = 'Đang nghe... hãy đọc ngay';
    try {
      const { transcripts } = await listen(cfg.stt);
      let best = { t: transcripts[0] || '', s: -1 };
      for (const t of transcripts) { const s = similarity(text, t, cfg.code); if (s > best.s) best = { t, s }; }
      attempts++;
      const pass = best.s >= threshold;
      const diff = wordDiff(text, best.t, cfg.code);
      result.innerHTML = `
        <div class="rounded-2xl p-4 pop ${pass ? 'bg-emerald-50 border border-emerald-200' : 'bg-rose-50 border border-rose-200'}">
          <p class="text-4xl font-extrabold ${pass ? 'text-emerald-600' : 'text-rose-600'}">${best.s}%</p>
          <p class="font-bold mt-1 ${pass ? 'text-emerald-700' : 'text-rose-700'}">${pass ? '✓ Đạt! Phát âm tốt.' : `✗ Chưa đạt – BẮT BUỘC đọc lại (lần thử ${attempts})`}</p>
          <div class="mt-2 text-lg">${diffHtml(diff)}</div>
          <p class="mt-2 text-xs text-slate-500">Hệ thống nghe được: “${esc(best.t)}”</p>
          ${pass ? '' : '<p class="mt-2 text-xs text-slate-600">Mẹo: nghe lại mẫu ở tốc độ chậm, chú ý các từ gạch đỏ, rồi chạm micro để đọc lại.</p>'}
        </div>`;
      passed = pass;
      status.textContent = pass ? 'Hoàn thành!' : 'Chạm micro để đọc lại';
      if (pass) mic.classList.replace('bg-indigo-600', 'bg-emerald-600');
      onResult?.({ pass, score: best.s, heard: best.t, attempts, diff });
    } catch (err) {
      status.textContent = err.message;
      status.className = 'mt-3 text-sm text-rose-600';
    } finally {
      busy = false;
      mic.classList.remove('mic-on');
    }
  });
}
