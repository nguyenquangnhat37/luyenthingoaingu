/* =========================================================================
 * store.js — Trạng thái ứng dụng lưu trong localStorage:
 * cài đặt, thẻ SRS, lỗi sai, nội dung AI tạo, thống kê. Có xuất/nhập JSON.
 * ========================================================================= */
import { LANGUAGES, slug } from './data.js';
import { todayKey, endOfToday, DAY } from './util.js';

const STORAGE_KEY = 'polyglot-pwa-v1';
const SCHEMA_VERSION = 1;

/** Bí danh của Google, luôn trỏ tới model Flash mới nhất → không bị "chết" khi model cũ bị gỡ. */
export const DEFAULT_MODEL = 'gemini-flash-latest';
/** Model đã bị Google ngừng cung cấp (tự chuyển sang DEFAULT_MODEL khi mở app). */
const RETIRED_MODEL = /^gemini-(1\.0|1\.5|2\.0)|^gemini-2\.5-(flash|pro)$|^gemini-pro$/;

const defaults = () => ({
  version: SCHEMA_VERSION,
  settings: {
    lang: 'en',
    apiKey: '',
    model: DEFAULT_MODEL,
    rate: 0.95,          // tốc độ đọc TTS
    passThreshold: 80,   // % độ khớp tối thiểu để đạt bài phát âm
    reviewLimit: 40,     // số thẻ tối đa mỗi phiên ôn
    voices: {},          // giọng TTS người dùng chọn theo ngôn ngữ
  },
  srs: {},          // key "lang|kind|id" → thẻ SM-2
  mistakes: {},     // key "lang|kind|id" → bản ghi lỗi
  custom: {},       // lang → { vocab:[], reading:[], listening:[], rewrite:[] } do AI tạo
  progress: {},     // lang → { grammar:{id:true}, reading:{id:score}, alphabet:{} }
  analysis: {},     // lang → kết quả AI phân tích lỗi gần nhất
  stats: { days: {}, streak: 0, lastDay: null },
});

function deepMerge(base, extra) {
  if (typeof extra !== 'object' || extra === null || Array.isArray(extra)) return extra ?? base;
  const out = { ...base };
  for (const k of Object.keys(extra)) {
    out[k] = typeof base?.[k] === 'object' && base[k] !== null && !Array.isArray(base[k]) ? deepMerge(base[k], extra[k]) : extra[k];
  }
  return out;
}

export let state = load();

function migrate(s) {
  if (!s.settings.model || RETIRED_MODEL.test(s.settings.model)) s.settings.model = DEFAULT_MODEL;
  return s;
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return migrate(raw ? deepMerge(defaults(), JSON.parse(raw)) : defaults());
  } catch (e) {
    console.warn('Không đọc được dữ liệu, dùng mặc định', e);
    return defaults();
  }
}

export function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch (e) { console.error('Lưu thất bại (bộ nhớ đầy?)', e); }
}

export const settings = () => state.settings;
export function setSetting(key, value) { state.settings[key] = value; save(); }
export const currentLang = () => (LANGUAGES[state.settings.lang] ? state.settings.lang : 'en');
export const langCfg = (code = currentLang()) => LANGUAGES[code];
export function langProgress(lang = currentLang()) {
  state.progress[lang] ??= { grammar: {}, reading: {}, alphabet: {} };
  return state.progress[lang];
}

/* ------------------------------ Nội dung ------------------------------ */
/** Gộp dữ liệu mẫu + nội dung AI tạo của ngôn ngữ hiện tại. */
export function content(lang = currentLang()) {
  const base = LANGUAGES[lang];
  const extra = state.custom[lang] || {};
  const uniq = (arr) => { const seen = new Set(); return arr.filter((x) => (seen.has(x.id) ? false : seen.add(x.id))); };
  return {
    ...base,
    vocab: uniq([...base.vocab, ...(extra.vocab || [])]),
    reading: [...base.reading, ...(extra.reading || [])],
    listening: [...base.listening, ...(extra.listening || [])],
    rewrite: [...base.rewrite, ...(extra.rewrite || [])],
    wordform: uniq([...(base.wordform || []), ...(extra.wordform || [])]),
  };
}

export function addCustom(lang, kind, items) {
  state.custom[lang] ??= {};
  state.custom[lang][kind] ??= [];
  state.custom[lang][kind].push(...items);
  save();
}
export function removeCustom(lang, kind, id) {
  const list = state.custom[lang]?.[kind];
  if (!list) return;
  state.custom[lang][kind] = list.filter((x) => x.id !== id);
  for (const key of Object.keys(state.srs)) if (key.startsWith(`${lang}|`) && key.includes(id)) delete state.srs[key];
  save();
}

/** Tìm item theo khóa SRS "lang|kind|id". */
export function resolveKey(key) {
  const [lang, kind, ...rest] = key.split('|');
  const id = rest.join('|');
  if (!LANGUAGES[lang]) return null;
  const c = content(lang);
  switch (kind) {
    case 'vocab': return c.vocab.find((x) => x.id === id) || null;
    case 'rewrite': return c.rewrite.find((x) => x.id === id) || null;
    case 'wordform': return c.wordform.find((x) => x.id === id) || null;
    case 'listen': return c.listening.find((x) => x.id === id) || null;
    case 'speak': {
      if (id.startsWith('v-')) {
        const v = c.vocab.find((x) => 'v-' + x.id === id);
        return v ? { id, text: v.word, meaning: v.meaning, ipa: v.ipa } : null;
      }
      return c.pronunciation.find((x) => x.id === id) || null;
    }
    case 'read': {
      const [rid, qi] = id.split('#');
      const passage = c.reading.find((x) => x.id === rid);
      const q = passage?.questions?.[Number(qi)];
      return q ? { passage, question: q, qi: Number(qi) } : null;
    }
    default: return null;
  }
}
export const makeKey = (lang, kind, id) => `${lang}|${kind}|${id}`;

/* ------------------------- Lặp lại ngắt quãng (SM-2) -------------------------
 * q (chất lượng trả lời): 1 = Quên/Sai, 3 = Khó, 4 = Nhớ, 5 = Dễ.
 * - q < 3: thẻ về trạng thái "học lại": reps = 0, đến hạn sau 10 phút.
 * - q ≥ 3: khoảng cách 1 → 6 ngày → khoảng trước × EF (điều chỉnh theo q).
 * - EF cập nhật theo công thức SM-2, tối thiểu 1.3.
 * --------------------------------------------------------------------------- */
export function getCard(key) { return state.srs[key] || null; }

/** Hàm thuần: tính trạng thái thẻ mới từ trạng thái cũ và chất lượng q. */
export function schedule(prev, q, now = Date.now()) {
  const c = prev ? { ...prev } : { ef: 2.5, interval: 0, reps: 0, lapses: 0, due: now, created: now };
  if (q < 3) {
    c.reps = 0;
    c.interval = 0;
    c.lapses += 1;
    c.due = now + 10 * 60 * 1000;
  } else {
    c.reps += 1;
    if (c.reps === 1) c.interval = q === 5 ? 3 : 1;
    else if (c.reps === 2) c.interval = q === 3 ? 3 : q === 5 ? 8 : 6;
    else {
      const factor = q === 3 ? 0.85 : q === 5 ? 1.3 : 1;
      c.interval = Math.max(c.interval + 1, Math.round(c.interval * c.ef * factor));
    }
    c.due = now + c.interval * DAY;
  }
  c.ef = Math.max(1.3, +(c.ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))).toFixed(3));
  c.last = now;
  c.lastQ = q;
  return c;
}

/** Chấm thẻ và lưu. */
export function grade(key, q) {
  const c = schedule(state.srs[key], q);
  state.srs[key] = c;
  recordActivity();
  save();
  return c;
}

/** Nhãn khoảng cách ôn tiếp theo nếu chọn q (hiển thị trên nút đánh giá). */
export function previewInterval(key, q) {
  const c = schedule(state.srs[key], q);
  if (q < 3) return '10 phút';
  return c.interval === 1 ? '1 ngày' : `${c.interval} ngày`;
}

/** Đặt thẻ đến hạn ngay (dùng cho nút "Ôn lại ngay" ở trang lỗi sai). */
export function makeDueNow(key) {
  const c = state.srs[key] || { ef: 2.5, interval: 0, reps: 0, lapses: 0, created: Date.now() };
  c.due = Date.now() - 1000;
  state.srs[key] = c;
  save();
}

export function dueKeys(lang = currentLang()) {
  const limit = endOfToday();
  return Object.entries(state.srs)
    .filter(([k, c]) => k.startsWith(`${lang}|`) && c.due <= limit)
    .sort((a, b) => a[1].due - b[1].due)
    .map(([k]) => k);
}

export function srsStats(lang = currentLang()) {
  const entries = Object.entries(state.srs).filter(([k]) => k.startsWith(`${lang}|`));
  const forecast = Array(7).fill(0);
  const start = new Date(); start.setHours(0, 0, 0, 0);
  let mature = 0, learning = 0;
  for (const [, c] of entries) {
    const d = Math.floor((c.due - start.getTime()) / DAY);
    if (d < 7) forecast[Math.max(0, d)] += 1;
    if (c.interval >= 21) mature++; else learning++;
  }
  const vocabLearned = entries.filter(([k]) => k.split('|')[1] === 'vocab').length;
  return { total: entries.length, forecast, mature, learning, vocabLearned };
}

/* ------------------------------ Lỗi sai ------------------------------ */
/**
 * Ghi lỗi: { kind, itemId, prompt, userAnswer, correct, note, ai }
 * Trùng khóa thì tăng số lần sai, cập nhật câu trả lời mới nhất.
 */
export function logMistake(lang, entry) {
  const key = makeKey(lang, entry.kind, entry.itemId);
  const now = Date.now();
  const old = state.mistakes[key];
  state.mistakes[key] = {
    ...(old || { firstAt: now, count: 0 }),
    ...entry,
    ai: entry.ai || old?.ai || null,
    key, lang, count: (old?.count || 0) + 1, lastAt: now, resolved: false, correctStreak: 0,
  };
  save();
  return state.mistakes[key];
}

/** Trả lời đúng một mục từng sai: 2 lần đúng liên tiếp → coi như đã khắc phục. */
export function markCorrect(key) {
  const m = state.mistakes[key];
  if (!m || m.resolved) return;
  m.correctStreak = (m.correctStreak || 0) + 1;
  if (m.correctStreak >= 2) m.resolved = true;
  save();
}

export function mistakesFor(lang = currentLang()) {
  return Object.values(state.mistakes).filter((m) => m.lang === lang).sort((a, b) => b.lastAt - a.lastAt);
}
export function updateMistake(key, patch) { if (state.mistakes[key]) { Object.assign(state.mistakes[key], patch); save(); } }
export function deleteMistake(key) { delete state.mistakes[key]; save(); }

/* ------------------------------ Thống kê ------------------------------ */
export function recordActivity(n = 1) {
  const today = todayKey();
  const s = state.stats;
  s.days[today] = (s.days[today] || 0) + n;
  if (s.lastDay !== today) {
    const yesterday = todayKey(new Date(Date.now() - DAY));
    s.streak = s.lastDay === yesterday ? s.streak + 1 : 1;
    s.lastDay = today;
  }
}
export function streak() {
  const s = state.stats;
  const yesterday = todayKey(new Date(Date.now() - DAY));
  return s.lastDay === todayKey() || s.lastDay === yesterday ? s.streak : 0;
}
export const todayCount = () => state.stats.days[todayKey()] || 0;

/* --------------------------- Sao lưu JSON --------------------------- */
export function exportData(includeKey) {
  const copy = JSON.parse(JSON.stringify(state));
  if (!includeKey) copy.settings.apiKey = '';
  return JSON.stringify({ app: 'polyglot-pwa', exportedAt: new Date().toISOString(), data: copy }, null, 2);
}

export function importData(text) {
  const parsed = JSON.parse(text);
  const data = parsed?.app === 'polyglot-pwa' ? parsed.data : parsed;
  if (!data || typeof data !== 'object' || !data.settings || !data.srs) throw new Error('File không đúng định dạng sao lưu của ứng dụng.');
  const keepKey = state.settings.apiKey;
  state = migrate(deepMerge(defaults(), data));
  if (!state.settings.apiKey) state.settings.apiKey = keepKey;
  save();
}

export function resetAll() {
  const key = state.settings.apiKey;
  state = defaults();
  state.settings.apiKey = key;
  save();
}

/** Chuẩn hóa item từ vựng (dùng cho dữ liệu AI tạo). */
export function normalizeVocabItem(raw, topic) {
  const arr = (x) => (Array.isArray(x) ? x.map(String).filter(Boolean).slice(0, 6) : []);
  const word = String(raw.word || '').trim();
  return {
    id: 'ai-' + slug(word) + '-' + Math.random().toString(36).slice(2, 6),
    word,
    ipa: String(raw.ipa || ''),
    pos: ['noun', 'verb', 'adjective', 'adverb', 'phrase', 'pronoun', 'preposition'].includes(raw.pos) ? raw.pos : 'other',
    meaning: String(raw.meaning || ''),
    example: String(raw.example || ''),
    exampleVi: String(raw.exampleVi || ''),
    synonyms: arr(raw.synonyms),
    antonyms: arr(raw.antonyms),
    forms: raw.forms && typeof raw.forms === 'object' ? Object.fromEntries(Object.entries(raw.forms).map(([k, v]) => [k, String(v)])) : null,
    family: String(raw.family || ''),
    topic: topic || 'AI tạo',
    ai: true,
  };
}
