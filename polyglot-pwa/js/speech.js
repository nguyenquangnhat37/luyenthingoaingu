/* =========================================================================
 * speech.js — Web Speech API:
 *  - SpeechSynthesis (TTS): đọc mẫu, bài nghe.
 *  - SpeechRecognition (STT): chấm phát âm.
 * Không cần thư viện, không tốn phí, chạy tốt trên Chrome Android.
 * ========================================================================= */

const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
let voicesCache = [];

function loadVoices() {
  if (!synth) return [];
  voicesCache = synth.getVoices();
  return voicesCache;
}
if (synth) {
  loadVoices();
  synth.addEventListener?.('voiceschanged', loadVoices);
}

export const ttsSupported = () => !!synth;

/** Danh sách giọng của một ngôn ngữ (vd: 'ru-RU' → mọi giọng 'ru'). */
export function voicesFor(bcp47) {
  const prefix = bcp47.slice(0, 2).toLowerCase();
  const list = (voicesCache.length ? voicesCache : loadVoices()).filter((v) => v.lang.replace('_', '-').toLowerCase().startsWith(prefix));
  return list.sort((a, b) => (b.lang === bcp47) - (a.lang === bcp47) || /google/i.test(b.name) - /google/i.test(a.name));
}

/** Chia văn bản dài thành câu ngắn (tránh lỗi Chrome cắt giọng đọc sau ~15 giây). */
function chunks(text) {
  const parts = String(text).match(/[^.!?…;:]+[.!?…;:]*/g) || [String(text)];
  const out = [];
  for (const p of parts) {
    const t = p.trim();
    if (!t) continue;
    if (t.length <= 200) out.push(t);
    else out.push(...t.split(/,\s*/));
  }
  return out;
}

let speakToken = 0;

/**
 * Đọc văn bản. Trả về Promise hoàn tất khi đọc xong (hoặc bị hủy).
 * @param {string} text
 * @param {string} lang  mã BCP-47, vd 'en-US'
 * @param {{rate?:number, voiceName?:string}} opts
 */
export function speak(text, lang, opts = {}) {
  if (!synth || !text) return Promise.resolve();
  const token = ++speakToken;
  synth.cancel();
  const voices = voicesFor(lang);
  const voice = voices.find((v) => v.name === opts.voiceName) || voices[0] || null;
  const pieces = chunks(text);
  return new Promise((resolve) => {
    let i = 0;
    const next = () => {
      if (token !== speakToken || i >= pieces.length) return resolve();
      const u = new SpeechSynthesisUtterance(pieces[i++]);
      u.lang = voice?.lang || lang;
      if (voice) u.voice = voice;
      u.rate = opts.rate ?? 0.95;
      u.pitch = 1;
      u.onend = next;
      u.onerror = next;
      synth.speak(u);
    };
    // Chrome Android đôi khi cần một nhịp nhỏ sau cancel()
    setTimeout(next, 60);
  });
}

export function stopSpeaking() { speakToken++; synth?.cancel(); }

/* ------------------------- Nhận dạng giọng nói ------------------------- */
const getRecognition = () => (typeof window !== 'undefined' ? (window.SpeechRecognition || window.webkitSpeechRecognition || null) : null);
export const sttSupported = () => !!getRecognition();

const STT_ERRORS = {
  'not-allowed': 'Bạn chưa cho phép dùng micro. Hãy bật quyền micro cho trang web trong Chrome.',
  'service-not-allowed': 'Trình duyệt chặn nhận dạng giọng nói. Hãy dùng Chrome trên Android.',
  'no-speech': 'Không nghe thấy giọng nói. Hãy nói to và rõ hơn.',
  'audio-capture': 'Không tìm thấy micro.',
  network: 'Nhận dạng giọng nói cần kết nối mạng (hoặc gói ngôn ngữ ngoại tuyến của Google).',
  aborted: 'Đã dừng ghi âm.',
  'language-not-supported': 'Thiết bị chưa hỗ trợ nhận dạng ngôn ngữ này.',
};

let activeRec = null;

/**
 * Nghe người dùng nói một lần. Trả về { transcripts: string[], confidence }.
 * Dùng nhiều phương án (maxAlternatives) để chấm điểm công bằng hơn.
 */
export function listen(lang, { onStart } = {}) {
  const Recognition = getRecognition();
  return new Promise((resolve, reject) => {
    if (!Recognition) return reject(new Error('Trình duyệt không hỗ trợ nhận dạng giọng nói. Hãy dùng Google Chrome trên Android.'));
    stopSpeaking();
    activeRec?.abort?.();
    const rec = new Recognition();
    activeRec = rec;
    rec.lang = lang;
    rec.interimResults = false;
    rec.continuous = false;
    rec.maxAlternatives = 5;
    let done = false;
    rec.onstart = () => onStart?.();
    rec.onresult = (e) => {
      done = true;
      const res = e.results[0];
      const transcripts = Array.from(res).map((alt) => alt.transcript);
      resolve({ transcripts, confidence: res[0]?.confidence ?? 0 });
    };
    rec.onerror = (e) => { done = true; reject(new Error(STT_ERRORS[e.error] || `Lỗi nhận dạng: ${e.error}`)); };
    rec.onend = () => { activeRec = null; if (!done) reject(new Error(STT_ERRORS['no-speech'])); };
    try { rec.start(); } catch (err) { reject(err); }
  });
}

export function stopListening() { activeRec?.stop?.(); }
