/* =========================================================================
 * util.js — Hàm tiện ích: escape HTML, chuẩn hóa & so sánh văn bản,
 * suy luận dạng động từ (V2/V3/P3), ngày tháng.
 * ========================================================================= */

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/** Escape chuỗi trước khi chèn vào HTML (chống XSS từ dữ liệu AI/nhập file). */
export function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

export const uid = (prefix = 'id') => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

export function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ----------------------------- Ngày tháng ----------------------------- */
export const DAY = 86400000;
export const todayKey = (d = new Date()) => {
  const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return z.toISOString().slice(0, 10);
};
export const endOfToday = () => { const d = new Date(); d.setHours(23, 59, 59, 999); return d.getTime(); };
export function relativeDue(ts) {
  const diff = ts - Date.now();
  if (diff <= 0) return 'đến hạn';
  const mins = Math.round(diff / 60000);
  if (mins < 60) return `${mins} phút nữa`;
  const hours = Math.round(diff / 3600000);
  if (hours < 24) return `${hours} giờ nữa`;
  return `${Math.round(diff / DAY)} ngày nữa`;
}
export const fmtDate = (ts) => new Date(ts).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });

/* ----------------------- Chuẩn hóa & so sánh văn bản ----------------------- */
const EN_CONTRACTIONS = [
  [/\bcan't\b/g, 'can not'], [/\bcannot\b/g, 'can not'], [/\bwon't\b/g, 'will not'], [/\bshan't\b/g, 'shall not'],
  [/n't\b/g, ' not'], [/'m\b/g, ' am'], [/'re\b/g, ' are'], [/'ve\b/g, ' have'], [/'ll\b/g, ' will'], [/'d\b/g, ' would'],
  [/\b(it|he|she|that|what|there|here|who|where)'s\b/g, '$1 is'], [/\blet's\b/g, 'let us'],
];

/**
 * Chuẩn hóa câu để so sánh: bỏ dấu trọng âm tiếng Nga (´), ё→е, chữ thường,
 * bỏ dấu câu, mở rộng dạng viết tắt tiếng Anh, gộp khoảng trắng.
 */
export function normalize(text, lang = 'en') {
  let s = String(text ?? '').normalize('NFD').replace(/́/g, '').normalize('NFC').toLowerCase();
  s = s.replace(/[’‘`´]/g, "'");
  if (lang === 'ru') s = s.replace(/ё/g, 'е');
  if (lang === 'en') for (const [re, rep] of EN_CONTRACTIONS) s = s.replace(re, rep);
  if (lang === 'de') s = s.replace(/ß/g, 'ss');
  s = s.replace(/[«»"“”„]/g, ' ').replace(/[^\p{L}\p{N}'\s]/gu, ' ');
  if (lang !== 'fr' && lang !== 'en') s = s.replace(/'/g, '');
  return s.replace(/\s+/g, ' ').trim();
}

export function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[b.length];
}

/** Độ giống nhau 0..100 giữa hai chuỗi (sau chuẩn hóa). */
export function similarity(a, b, lang) {
  const x = normalize(a, lang), y = normalize(b, lang);
  if (!x && !y) return 100;
  const d = levenshtein(x, y);
  return Math.max(0, Math.round((1 - d / Math.max(x.length, y.length)) * 100));
}

/** So khớp đáp án với danh sách đáp án đúng. */
export function matchesAny(answer, accepted, lang) {
  const a = normalize(answer, lang);
  return accepted.some((x) => normalize(x, lang) === a);
}

/** Đáp án gần nhất (để hiển thị so sánh khi sai). */
export function closest(answer, accepted, lang) {
  let best = accepted[0], score = -1;
  for (const x of accepted) {
    const s = similarity(answer, x, lang);
    if (s > score) { score = s; best = x; }
  }
  return { text: best, score };
}

/**
 * So sánh từng từ: trả về danh sách từ của câu mẫu kèm cờ ok (đúng/sai)
 * dựa trên dãy con chung dài nhất (LCS), cùng các từ thừa người dùng thêm vào.
 */
export function wordDiff(target, actual, lang) {
  const tTokens = String(target).split(/\s+/).filter(Boolean);
  const tNorm = tTokens.map((w) => normalize(w, lang)).map((w) => w.replace(/\s+/g, ''));
  const aNorm = normalize(actual, lang).split(' ').filter(Boolean);
  const n = tNorm.length, m = aNorm.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] = tNorm[i] === aNorm[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const words = [], extra = [];
  let i = 0, j = 0;
  while (i < n && j < m) {
    if (tNorm[i] === aNorm[j]) { words.push({ word: tTokens[i], ok: true }); i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) { words.push({ word: tTokens[i], ok: !tNorm[i] }); i++; }
    else { extra.push(aNorm[j]); j++; }
  }
  while (i < n) { words.push({ word: tTokens[i], ok: !tNorm[i] }); i++; }
  while (j < m) { extra.push(aNorm[j]); j++; }
  return { words, extra, correctCount: words.filter((w) => w.ok).length, total: words.length };
}

export function diffHtml(diff) {
  const parts = diff.words.map((w) => `<span class="${w.ok ? 'text-emerald-600' : 'text-rose-600 underline decoration-wavy'} font-medium">${esc(w.word)}</span>`);
  let out = parts.join(' ');
  if (diff.extra.length) out += `<div class="text-xs text-slate-500 mt-1">Từ thừa/sai: ${diff.extra.map((x) => `<s class="text-rose-500">${esc(x)}</s>`).join(', ')}</div>`;
  return out;
}

/* ---------------------- Suy luận dạng động từ (V3/P3) ---------------------- */
function enPast(word) {
  const w = word.toLowerCase();
  if (w.endsWith('e')) return w + 'd';
  if (/[^aeiou]y$/.test(w)) return w.slice(0, -1) + 'ied';
  const syllables = (w.match(/[aeiouy]+/g) || []).length;
  if (syllables === 1 && /(^|[^aeiou])[aeiou][bdgklmnprt]$/.test(w)) return w + w.slice(-1) + 'ed';
  return w + 'ed';
}
const DE_INSEPARABLE = /^(be|ge|er|ver|zer|ent|emp|miss)/;
function deStem(w) { return w.replace(/(e?n)$/, ''); }
function deWeakPast(w) { const s = deStem(w); return /[td]$/.test(s) ? s + 'ete' : s + 'te'; }
function deWeakParticiple(w) {
  const s = deStem(w);
  const end = /[td]$/.test(s) ? 'et' : 't';
  if (w.endsWith('ieren') || DE_INSEPARABLE.test(w)) return s + end;
  return 'ge' + s + end;
}

/**
 * Trả về danh sách [nhãn, giá trị, tựSuyLuận] của các dạng động từ.
 * Dữ liệu có sẵn được ưu tiên; nếu thiếu thì suy theo quy tắc của ngôn ngữ.
 */
export function verbForms(langCfg, item) {
  if (item.pos !== 'verb') return [];
  const given = item.forms || {};
  const word = String(item.word).trim().toLowerCase();
  const out = [];
  for (const [key, label] of langCfg.verbForms || []) {
    let value = given[key], derived = false;
    if (!value) {
      derived = true;
      if (langCfg.code === 'en' && /^[a-z]+$/.test(word)) value = enPast(word);
      // Cụm động từ (phrasal verb) có quy tắc: chia động từ chính, giữ tiểu từ: carry out → carried out
      else if (langCfg.code === 'en' && /^[a-z]+( [a-z]+)+$/.test(word)) value = word.replace(/^[a-z]+/, enPast);
      else if (langCfg.code === 'fr') {
        if (key === 'p3') value = word.endsWith('er') ? word.slice(0, -2) + 'é' : word.endsWith('ir') ? word.slice(0, -2) + 'i' : word.endsWith('re') ? word.slice(0, -2) + 'u' : '';
        if (key === 'aux') value = 'avoir';
      } else if (langCfg.code === 'de' && /en$|ln$|rn$/.test(word)) {
        if (key === 'v2') value = deWeakPast(word);
        if (key === 'p3') value = deWeakParticiple(word);
        if (key === 'aux') value = 'haben';
      }
    }
    out.push([label, value || '—', derived && !!value]);
  }
  return out;
}

/* ------------------------------ Khác ------------------------------ */
export function download(filename, text, type = 'application/json') {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 500);
}

/** Định dạng văn bản AI đơn giản (**đậm**, xuống dòng, gạch đầu dòng) an toàn. */
export function richText(text) {
  return esc(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/^\s*[-•]\s+(.*)$/gm, '<li class="ml-4 list-disc">$1</li>')
    .replace(/\n/g, '<br>');
}
