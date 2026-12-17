/* =========================================================================
 * gemini.js — Gọi Gemini API trực tiếp từ trình duyệt bằng API Key cá nhân.
 * Key chỉ được gửi tới generativelanguage.googleapis.com.
 * ========================================================================= */
import { settings, setSetting, langCfg, DEFAULT_MODEL } from './store.js';

const ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models';

export const hasKey = () => !!settings().apiKey?.trim();

/* ------------------------- Danh sách model khả dụng -------------------------
 * Google thường xuyên ngừng model cũ (vd: gemini-2.5-flash ngừng 01/12/2026),
 * nên app hỏi trực tiếp API xem key hiện tại dùng được model nào.
 * --------------------------------------------------------------------------- */
const EXCLUDE = /(tts|image|imagen|embedding|embed|audio|live|robotics|computer-use|aqa|veo|learnlm|gemma|nano)/i;
const versionOf = (id) => Number((id.match(/gemini-(\d+(?:\.\d+)?)/) || [])[1] || 0);
function rank(id) {
  if (id === 'gemini-flash-latest') return 0;
  if (id === 'gemini-flash-lite-latest') return 1;
  if (/flash/.test(id) && !/lite/.test(id)) return 2;
  if (/flash-lite/.test(id)) return 3;
  return 4;
}

let modelCache = null;

/** Lấy danh sách model hỗ trợ generateContent, sắp xếp: Flash mới nhất lên đầu. */
export async function listModels({ force = false } = {}) {
  const { apiKey } = settings();
  if (!apiKey) throw new Error('Chưa có Gemini API Key.');
  if (modelCache && !force) return modelCache;
  const res = await fetch(`${ENDPOINT}?pageSize=1000`, { headers: { 'x-goog-api-key': apiKey.trim() } });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(friendlyError(res.status, data?.error?.message || res.statusText, ''));
  modelCache = (data.models || [])
    .filter((m) => (m.supportedGenerationMethods || []).includes('generateContent'))
    .map((m) => ({ id: m.name.replace(/^models\//, ''), label: m.displayName || '' }))
    .filter((m) => m.id.startsWith('gemini') && !EXCLUDE.test(m.id))
    .sort((a, b) => rank(a.id) - rank(b.id)
      || /preview|exp/.test(a.id) - /preview|exp/.test(b.id)
      || versionOf(b.id) - versionOf(a.id)
      || a.id.localeCompare(b.id));
  return modelCache;
}

/** Chọn model tốt nhất (ưu tiên Flash ổn định mới nhất) từ danh sách. */
export function pickBestModel(models) {
  const ids = models.map((m) => m.id);
  if (ids.includes(DEFAULT_MODEL)) return DEFAULT_MODEL;
  return ids.find((id) => /flash/.test(id) && !/lite|preview|exp/.test(id))
    || ids.find((id) => /flash/.test(id))
    || ids[0] || null;
}

function friendlyError(status, msg, model) {
  if (status === 400 && /api key/i.test(msg)) return 'API Key không hợp lệ. Kiểm tra lại trong Cài đặt.';
  if (status === 403) return 'API Key không có quyền dùng Gemini API (403).';
  if (status === 404) return `Model "${model}" không còn khả dụng. Vào Cài đặt → "Lấy danh sách model" để chọn model khác.`;
  if (status === 429) return 'Đã vượt giới hạn gọi API (429). Đợi một lúc rồi thử lại.';
  return `Gemini lỗi ${status}: ${msg}`;
}
const isModelGone = (status, msg) => status === 404 || (status === 400 && /model|not (found|supported)/i.test(msg) && !/api key/i.test(msg));

function parseJSON(text) {
  const cleaned = String(text).trim().replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '');
  try { return JSON.parse(cleaned); } catch { /* thử cắt phần JSON */ }
  const start = cleaned.search(/[[{]/);
  const end = Math.max(cleaned.lastIndexOf('}'), cleaned.lastIndexOf(']'));
  if (start >= 0 && end > start) return JSON.parse(cleaned.slice(start, end + 1));
  throw new Error('AI trả về dữ liệu không đúng định dạng JSON. Hãy thử lại.');
}

/**
 * Gọi Gemini. json=true sẽ yêu cầu trả về JSON và tự parse.
 */
export async function callGemini(prompt, { json = true, temperature = 0.4, signal } = {}) {
  const { apiKey } = settings();
  if (!apiKey) throw new Error('Chưa có Gemini API Key. Vào Cài đặt để thêm.');
  if (!navigator.onLine) throw new Error('Thiết bị đang ngoại tuyến. Tính năng AI cần kết nối mạng.');
  const body = JSON.stringify({
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: { temperature, ...(json ? { responseMimeType: 'application/json' } : {}) },
  });
  const send = (model) => fetch(`${ENDPOINT}/${encodeURIComponent(model)}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey.trim() },
    body,
    signal,
  });

  let model = settings().model || DEFAULT_MODEL;
  let res, data;
  for (let attempt = 0; attempt < 2; attempt++) {
    try { res = await send(model); } catch (e) {
      if (e.name === 'AbortError') throw e;
      throw new Error('Không kết nối được tới Gemini: ' + e.message);
    }
    data = await res.json().catch(() => ({}));
    if (res.ok || attempt > 0 || !isModelGone(res.status, data?.error?.message || '')) break;
    // Model đã bị Google gỡ/đổi tên → tự chọn model khả dụng và thử lại một lần.
    const best = await listModels({ force: true }).then(pickBestModel).catch(() => null);
    if (!best || best === model) break;
    const oldModel = model;
    model = best;
    setSetting('model', best);
    window.dispatchEvent(new CustomEvent('gemini-model-changed', { detail: { from: oldModel, to: best } }));
  }
  if (!res.ok) throw new Error(friendlyError(res.status, data?.error?.message || res.statusText, model));
  const cand = data?.candidates?.[0];
  const text = cand?.content?.parts?.map((p) => p.text || '').join('') || '';
  if (!text) throw new Error(cand?.finishReason === 'SAFETY' ? 'Nội dung bị chặn bởi bộ lọc an toàn.' : 'Gemini không trả về nội dung.');
  return json ? parseJSON(text) : text;
}

/**
 * Kiểm tra key: lấy danh sách model, nếu model đang chọn không còn thì tự đổi,
 * rồi gửi một yêu cầu nhỏ. Trả về { model, models, switchedFrom }.
 */
export async function testKey() {
  const models = await listModels({ force: true });
  if (!models.length) throw new Error('Key hợp lệ nhưng không có model Gemini nào dùng được.');
  const current = settings().model || DEFAULT_MODEL;
  let switchedFrom = null;
  if (!models.some((m) => m.id === current)) {
    const best = pickBestModel(models);
    switchedFrom = current;
    setSetting('model', best);
  }
  await callGemini('Trả về JSON {"ok": true}', { json: true, temperature: 0 });
  return { model: settings().model, models, switchedFrom };
}

const langName = (code) => { const c = langCfg(code); return `${c.name} (${c.native})`; };

/* ---------------- 1. Chấm bài viết lại câu ---------------- */
export function gradeRewrite(lang, item, userAnswer) {
  const prompt = `Bạn là giáo viên ${langName(lang)} giàu kinh nghiệm, chấm bài cho học viên người Việt.
Bài tập VIẾT LẠI CÂU:
- Câu gốc: "${item.prompt}"
- Yêu cầu: ${item.instruction}
- Đáp án tham khảo: ${item.answers.map((a) => `"${a}"`).join(' | ')}
- Bài làm của học viên: "${userAnswer}"

Quy tắc chấm:
1. Chấp nhận mọi câu đúng ngữ pháp, giữ nguyên nghĩa câu gốc và đúng yêu cầu đề, kể cả khi khác đáp án tham khảo.
2. Bỏ qua khác biệt nhỏ về viết hoa và dấu câu.
3. Nếu sai, chỉ ra từng lỗi cụ thể và cách sửa.

Trả về JSON đúng cấu trúc:
{"correct": boolean, "score": số 0-10, "corrected": "câu đúng gần nhất với bài làm của học viên", "errors": [{"part": "phần sai", "issue": "lỗi gì (tiếng Việt)", "fix": "sửa thành"}], "explanation": "giải thích ngắn gọn bằng tiếng Việt, kèm quy tắc ngữ pháp liên quan"}`;
  return callGemini(prompt, { temperature: 0.2 });
}

/* ---------------- 2. Giải thích một lỗi ---------------- */
export function explainMistake(lang, m) {
  const prompt = `Bạn là giáo viên ${langName(lang)}. Học viên người Việt mắc lỗi sau (dạng bài: ${m.kind}):
- Đề/Câu mẫu: "${m.prompt}"
- Học viên trả lời: "${m.userAnswer || '(trống)'}"
- Đáp án đúng: "${m.correct}"
Hãy giải thích bằng tiếng Việt: vì sao sai, quy tắc cần nhớ, mẹo ghi nhớ, và 2 ví dụ đúng.
Trả về JSON: {"why": "...", "rule": "...", "tip": "...", "examples": ["...", "..."]}`;
  return callGemini(prompt, { temperature: 0.3 });
}

/** Chấm bài viết đoạn văn trong đề thi chuyên Anh. */
export function gradeEssay(promptText, essay, points, words = 150) {
  const prompt = `Bạn là giám khảo chấm thi tuyển sinh lớp 10 chuyên Tiếng Anh ở Việt Nam. Hãy chấm bài viết đoạn văn sau (thang ${points} điểm, yêu cầu khoảng ${words} từ).
ĐỀ BÀI: "${promptText}"
BÀI LÀM CỦA HỌC SINH:
"""${essay}"""

Tiêu chí (như đề chuyên): bám sát yêu cầu & phát triển ý; bố cục, mạch lạc, liên kết; từ vựng (đa dạng, chính xác, collocation); ngữ pháp (đa dạng cấu trúc, chính xác); độ dài. Trừ điểm nếu lạc đề hoặc quá ngắn/dài.
Trả về JSON:
{"score": số điểm (0-${points}, có thể lẻ 0.5),
 "criteria": [{"name": "Nội dung", "score": "x/y", "comment": "nhận xét tiếng Việt"}, {"name": "Bố cục & mạch lạc", ...}, {"name": "Từ vựng", ...}, {"name": "Ngữ pháp", ...}],
 "errors": [{"part": "đoạn sai trong bài", "fix": "sửa thành", "issue": "lỗi gì (tiếng Việt)"}],
 "comment": "nhận xét chung và 2-3 gợi ý cải thiện (tiếng Việt)",
 "improved": "một đoạn văn mẫu khoảng ${words} từ dựa trên ý của học sinh nhưng viết tốt hơn"}`;
  return callGemini(prompt, { temperature: 0.3 });
}

/* ---------------- 3. Phân tích tổng hợp lỗi sai ---------------- */
export function analyzeMistakes(lang, mistakes) {
  const list = mistakes.slice(0, 40).map((m, i) => `${i + 1}. [${m.kind}] Đề: "${m.prompt}" | Trả lời: "${m.userAnswer || ''}" | Đúng: "${m.correct}" | Sai ${m.count} lần`).join('\n');
  const prompt = `Bạn là chuyên gia dạy ${langName(lang)} cho người Việt. Dưới đây là danh sách lỗi sai của học viên:
${list}

Hãy phân tích, nhóm lỗi theo dạng (phát âm, chính tả, ngữ pháp, từ vựng...), tìm nguyên nhân gốc và đưa ra lộ trình khắc phục cụ thể. Viết bằng tiếng Việt, ngắn gọn, thực tế.
Trả về JSON: {"summary": "nhận xét tổng quan", "patterns": [{"title": "nhóm lỗi", "explanation": "nguyên nhân", "fix": "cách khắc phục", "examples": ["ví dụ đúng"]}], "tips": ["mẹo 1", "mẹo 2"], "plan": ["Ngày 1-3: ...", "..."]}`;
  return callGemini(prompt, { temperature: 0.4 });
}

/* ---------------- 4. Sinh nội dung mới ---------------- */
function formsSpec(lang) {
  const keys = (langCfg(lang).verbForms || []).map(([k, label]) => `"${k}": "${label}"`).join(', ');
  return keys ? `Nếu là động từ (pos = "verb"), thêm "forms": {${keys}}; nếu không phải động từ thì "forms": null.` : '';
}

export function generateVocab(lang, topic, level, count) {
  const prompt = `Tạo ${count} thẻ từ vựng ${langName(lang)} trình độ ${level} về chủ đề "${topic}" cho người Việt học.
Yêu cầu: từ thông dụng, có cả động từ, danh từ, tính từ. Nghĩa và câu dịch bằng tiếng Việt.
${lang === 'ru' ? 'Trường "ipa" ghi dạng có dấu trọng âm và phiên âm Latin, ví dụ: "[чита́ть] chi-TAT’".' : 'Trường "ipa" ghi phiên âm IPA.'}
${formsSpec(lang)}
Trả về JSON là MẢNG: [{"word": "...", "ipa": "...", "pos": "noun|verb|adjective|adverb|phrase", "meaning": "nghĩa tiếng Việt", "example": "câu ví dụ", "exampleVi": "dịch câu ví dụ", "synonyms": ["..."], "antonyms": ["..."], "forms": {...} hoặc null, "family": "họ từ: các từ cùng gốc kèm từ loại, ngăn bằng dấu ·, ví dụ: protect (v) · protection (n) · protective (adj); để rỗng nếu không có"}]
Trường "family" rất quan trọng vì học sinh ôn thi chuyên hay gặp dạng bài biến đổi từ loại (word formation).`;
  return callGemini(prompt, { temperature: 0.7 });
}

export function generateReading(lang, topic, level) {
  const prompt = `Viết một bài đọc hiểu ${langName(lang)} trình độ ${level} (80–150 từ) về chủ đề "${topic}" cho người Việt học, kèm bản dịch tiếng Việt và 4 câu hỏi trắc nghiệm (câu hỏi và đáp án viết bằng ${langName(lang)}, giải thích bằng tiếng Việt).
Trả về JSON: {"title": "...", "level": "${level}", "text": "...", "translation": "...", "questions": [{"q": "...", "options": ["A", "B", "C", "D"], "answer": chỉ số 0-3, "explain": "..."}]}`;
  return callGemini(prompt, { temperature: 0.7 });
}

export function generateListening(lang, topic, level) {
  const prompt = `Tạo 6 bài nghe ${langName(lang)} trình độ ${level} về chủ đề "${topic}". Bài nghe sẽ được máy đọc (TTS), nên chỉ dùng văn bản tự nhiên, ngắn (1–2 câu).
- 4 bài dạng "mcq": câu hỏi và 4 lựa chọn bằng tiếng Việt, "answer" là chỉ số 0-3, kèm "explanation" tiếng Việt.
- 2 bài dạng "dictation": chỉ cần "text" (1 câu ngắn để nghe chép chính tả).
Trả về JSON là MẢNG: [{"type": "mcq", "text": "...", "question": "...", "options": ["...","...","...","..."], "answer": 0, "explanation": "..."}, {"type": "dictation", "text": "..."}]`;
  return callGemini(prompt, { temperature: 0.7 });
}

export function generateWordForm(lang, topic, level) {
  const prompt = `Tạo 8 câu bài tập BIẾN ĐỔI TỪ (word formation) ${langName(lang)} trình độ ${level}, chủ đề "${topic}", theo dạng đề thi vào lớp 10 chuyên ngoại ngữ ở Việt Nam.
Mỗi câu có đúng MỘT chỗ trống "___" và một TỪ GỐC viết IN HOA; học sinh phải đổi từ gốc sang loại từ/dạng đúng (danh từ, tính từ, trạng từ, động từ, danh từ chỉ người, tiền tố phủ định, số nhiều...).
${lang === 'ru' ? 'Với tiếng Nga, đáp án phải ở đúng giống, số, cách theo câu.' : 'Trộn nhiều dạng: hậu tố, tiền tố phủ định (un-, in-, im-, ir-, il-, dis-, mis-, non-), danh từ số nhiều, -ed/-ing.'}
Đáp án phải là DUY NHẤT về mặt ngữ pháp; nếu có biến thể chính tả (minimise/minimize) thì liệt kê cả hai.
Trả về JSON là MẢNG: [{"sentence": "câu có ___", "base": "TỪ GỐC IN HOA", "answers": ["đáp án"], "need": "loại từ cần điền (tiếng Việt)", "rule": "giải thích ngắn bằng tiếng Việt vì sao", "family": "họ từ, ngăn bằng ·, ví dụ: protect (v) · protection (n) · protective (adj)"}]`;
  return callGemini(prompt, { temperature: 0.6 });
}

export function generateRewrite(lang, topic, level) {
  const prompt = `Tạo 5 bài tập VIẾT LẠI CÂU ${langName(lang)} trình độ ${level}, chủ điểm ngữ pháp/chủ đề: "${topic}".
Mỗi bài có câu gốc, yêu cầu (tiếng Việt), các đáp án đúng chấp nhận được, gợi ý và giải thích (tiếng Việt).
Trả về JSON là MẢNG: [{"prompt": "câu gốc", "instruction": "yêu cầu", "answers": ["đáp án 1", "đáp án 2"], "hint": "...", "explanation": "..."}]`;
  return callGemini(prompt, { temperature: 0.6 });
}
