/* =========================================================================
 * app.js — Khởi động ứng dụng, router (hash), và toàn bộ các màn hình.
 * ========================================================================= */
import { LANGUAGES, POS_LABELS, EXAM_PREFIX } from './data.js';
import * as S from './store.js';
import * as AI from './gemini.js';
import { viewExamList, viewExam } from './exam.js';
import { $, $$, esc, relativeDue, fmtDate, download, richText, uid, todayKey, shuffle } from './util.js';
import { stopSpeaking, stopListening, sttSupported, ttsSupported, voicesFor } from './speech.js';
import {
  toast, openSheet, say, speakBtn, spinner, emptyState, chip, btn, progressBar,
  KIND_LABELS, KIND_COLORS, vocabDetailHtml, mountPronounce,
} from './ui.js';
import {
  renderRewriteItem, renderListenItem, renderReadQuestion, renderVocabQuiz, renderSpeakItem,
  relearnHtml, readMistake, speakMistake, renderWordFormItem, clozeText,
} from './exercises.js';

const APP_VERSION = '1.4.0';
const view = $('#view');
let cleanups = [];
const onCleanup = (fn) => cleanups.push(fn);
let deferredInstall = null;

/* =============================== ROUTER =============================== */
const ROUTES = {
  home: { title: 'Polyglot', tab: 'home', root: true, render: viewHome },
  learn: { title: 'Học', tab: 'learn', root: true, render: viewLearn },
  practice: { title: 'Luyện tập', tab: 'practice', root: true, render: viewPractice },
  review: { title: 'Ôn tập', tab: 'review', root: true, render: viewReview },
  mistakes: { title: 'Tổng hợp lỗi sai', tab: 'mistakes', root: true, render: viewMistakes },
  settings: { title: 'Cài đặt', tab: null, render: viewSettings },
  alphabet: { title: 'Bảng chữ cái & phát âm', tab: 'learn', render: viewAlphabet },
  flashcards: { title: 'Flashcards', tab: 'learn', render: viewFlashcards },
  grammar: { title: 'Ngữ pháp', tab: 'learn', render: viewGrammar },
  rewrite: { title: 'Viết lại câu', tab: 'learn', render: viewRewrite },
  wordform: { title: 'Biến đổi từ (Word formation)', tab: 'learn', render: viewWordForm },
  speak: { title: 'Luyện phát âm', tab: 'practice', render: viewSpeak },
  listen: { title: 'Luyện nghe', tab: 'practice', render: viewListen },
  read: { title: 'Đọc hiểu', tab: 'practice', render: viewRead },
  ai: { title: 'Tạo bài bằng AI', tab: 'practice', render: viewAI },
  exams: { title: 'Luyện đề thi chuyên', tab: 'practice', render: (el) => viewExamList(el) },
  exam: { title: 'Đề thi', tab: 'practice', render: (el, id) => viewExam(el, id, { setTitle, onCleanup, updateHeader }) },
};
let currentRoute = { name: 'home', params: [] };

function parseHash() {
  const [name, ...params] = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
  return { name: ROUTES[name] ? name : 'home', params: params.filter(Boolean) };
}

function router() {
  cleanups.forEach((fn) => { try { fn(); } catch { /* bỏ qua */ } });
  cleanups = [];
  stopSpeaking();
  stopListening();
  $('#sheet-root').innerHTML = '';
  currentRoute = parseHash();
  const route = ROUTES[currentRoute.name];
  setTitle(route.title);
  $('#back-btn').classList.toggle('hidden', !!route.root);
  $$('.nav-tab').forEach((a) => a.classList.toggle('active', a.dataset.tab === route.tab));
  updateHeader();
  view.innerHTML = '';
  window.scrollTo(0, 0);
  route.render(view, ...currentRoute.params);
}

const setTitle = (t) => { $('#page-title').textContent = t; };
const rerender = () => router();

function updateHeader() {
  const cfg = S.langCfg();
  $('#lang-flag').textContent = cfg.flag;
  const due = S.dueKeys().length;
  const badge = $('#due-badge');
  badge.textContent = due > 99 ? '99+' : due;
  badge.classList.toggle('hidden', !due);
  $('#offline-badge').classList.toggle('hidden', navigator.onLine);
}

function goBack() {
  const { name, params } = currentRoute;
  const route = ROUTES[name];
  location.hash = params.length ? `#/${name}` : `#/${route.tab || 'home'}`;
}

/* =============================== KHỞI ĐỘNG =============================== */
function init() {
  // Nút loa dùng chung: mọi phần tử có data-say
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-say]');
    if (!b) return;
    e.preventDefault();
    if (!ttsSupported()) return toast('Trình duyệt không hỗ trợ đọc văn bản (TTS).', 'error');
    say(b.dataset.say, b.dataset.rate ? Number(b.dataset.rate) : undefined);
  });
  $('#back-btn').addEventListener('click', goBack);
  $('#lang-btn').addEventListener('click', openLanguageSheet);
  window.addEventListener('hashchange', router);
  window.addEventListener('online', updateHeader);
  window.addEventListener('offline', updateHeader);
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstall = e;
    $('#install-slot')?.replaceChildren(installCard());
  });
  window.addEventListener('gemini-model-changed', (e) => {
    toast(`Model "${e.detail.from}" không còn khả dụng – đã tự chuyển sang ${e.detail.to}`, 'warn', 5000);
  });
  window.addEventListener('appinstalled',() => { deferredInstall = null; toast('Đã cài ứng dụng lên màn hình chính!', 'success'); });

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('./sw.js').catch((err) => console.warn('SW lỗi:', err));
  }
  if (!location.hash) location.replace('#/home');
  router();
}

function openLanguageSheet() {
  const cur = S.currentLang();
  openSheet(`
    <h3 class="text-lg font-bold mb-3">Chọn ngôn ngữ học</h3>
    <div class="grid gap-2">${Object.values(LANGUAGES).map((l) => `
      <button type="button" data-lang="${l.code}" class="flex items-center gap-3 rounded-2xl border ${l.code === cur ? 'border-indigo-400 bg-indigo-50' : 'border-slate-200 bg-white'} p-3 text-left active:bg-slate-50">
        <span class="text-3xl">${l.flag}</span>
        <span class="flex-1"><b class="block">${esc(l.name)}</b><span class="text-sm text-slate-500">${esc(l.native)} · ${S.dueKeys(l.code).length} mục cần ôn</span></span>
        ${l.code === cur ? '<span class="text-indigo-600 font-bold">✓</span>' : ''}
      </button>`).join('')}
    </div>
    <p class="text-xs text-slate-400 mt-3">Tiến độ, lỗi sai và lịch ôn tập được lưu riêng cho từng ngôn ngữ.</p>`,
  (root, close) => {
    root.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => {
      S.setSetting('lang', b.dataset.lang);
      reviewSession = null;
      close();
      toast(`Đã chuyển sang ${LANGUAGES[b.dataset.lang].name}`, 'success');
      rerender();
    }));
  });
}

function installCard() {
  const div = document.createElement('div');
  div.innerHTML = `<button type="button" class="mt-4 w-full flex items-center gap-3 rounded-3xl bg-slate-900 text-white p-4 text-left active:bg-slate-800">
    <span class="text-3xl">📲</span><span class="flex-1"><b class="block">Cài ứng dụng lên điện thoại</b><span class="text-sm text-slate-300">Mở nhanh từ màn hình chính, dùng cả khi ngoại tuyến</span></span></button>`;
  div.querySelector('button').addEventListener('click', async () => {
    if (!deferredInstall) return toast('Trên Chrome: mở menu ⋮ → "Thêm vào màn hình chính".', 'info', 4000);
    deferredInstall.prompt();
    await deferredInstall.userChoice;
    deferredInstall = null;
    div.remove();
  });
  return div;
}

/* =============================== THÀNH PHẦN NHỎ =============================== */
const rowCard = (href, icon, title, sub, color) => `
  <a href="${href}" class="flex items-center gap-4 rounded-3xl bg-white p-4 shadow-sm border border-slate-100 active:bg-slate-50">
    <div class="w-14 h-14 shrink-0 rounded-2xl ${color} grid place-items-center text-2xl">${icon}</div>
    <div class="flex-1 min-w-0"><p class="font-bold text-slate-800">${esc(title)}</p><p class="text-sm text-slate-500 truncate">${esc(sub)}</p></div>
    <svg class="w-5 h-5 text-slate-300" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
  </a>`;

const tile = (href, icon, title, color) => `
  <a href="${href}" class="rounded-3xl bg-white p-3 shadow-sm border border-slate-100 flex flex-col items-center gap-2 active:bg-slate-50">
    <span class="w-12 h-12 rounded-2xl ${color} grid place-items-center text-2xl">${icon}</span>
    <span class="text-xs font-semibold text-slate-700 text-center leading-tight">${esc(title)}</span>
  </a>`;

const section = (icon, title, body) => `
  <section class="mt-3 rounded-3xl bg-white p-4 shadow-sm border border-slate-100">
    <h3 class="font-bold text-slate-800 mb-2">${icon} ${esc(title)}</h3><div class="text-[15px] text-slate-700 leading-relaxed">${body}</div>
  </section>`;

const segmented = (options, active, attr) => `
  <div class="grid grid-cols-${options.length} gap-1 p-1 rounded-2xl bg-slate-200/70 mb-3">
    ${options.map(([v, label]) => `<button type="button" ${attr}="${v}" class="h-10 rounded-xl text-sm font-semibold ${v === active ? 'bg-white shadow text-indigo-700' : 'text-slate-600'}">${label}</button>`).join('')}
  </div>`;

const keyOf = (kind, id) => S.makeKey(S.currentLang(), kind, id);

/* =============================== TRANG CHỦ =============================== */
function viewHome(el) {
  const cfg = S.langCfg();
  const c = S.content();
  const due = S.dueKeys().length;
  const st = S.srsStats();
  const open = S.mistakesFor().filter((m) => !m.resolved).length;
  const prog = S.langProgress();
  const grammarDone = c.grammar.filter((g) => prog.grammar[g.id]).length;
  const stat = (v, l) => `<div class="rounded-2xl bg-white/15 py-2"><p class="text-lg font-bold">${v}</p><p class="text-[11px] text-indigo-100">${l}</p></div>`;
  el.innerHTML = `
    <section class="rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white p-5 shadow-lg shadow-indigo-200">
      <div class="flex items-start justify-between">
        <div><p class="text-indigo-100 text-sm">Đang học</p><h2 class="text-2xl font-bold mt-0.5">${cfg.flag} ${esc(cfg.name)}</h2><p class="text-indigo-100 text-sm">${esc(cfg.native)}</p></div>
        <div class="text-right"><p class="text-3xl font-extrabold">🔥 ${S.streak()}</p><p class="text-xs text-indigo-100">ngày liên tiếp</p></div>
      </div>
      <div class="mt-5 grid grid-cols-3 gap-2 text-center">
        ${stat(S.todayCount(), 'lượt học hôm nay')}${stat(`${st.vocabLearned}/${c.vocab.length}`, 'từ đã học')}${stat(`${grammarDone}/${c.grammar.length}`, 'chủ điểm NP')}
      </div>
    </section>

    <a href="#/review" class="mt-4 flex items-center gap-4 rounded-3xl bg-white p-4 shadow-sm border border-slate-100 active:bg-slate-50">
      <div class="w-14 h-14 rounded-2xl ${due ? 'bg-rose-100' : 'bg-emerald-100'} grid place-items-center text-2xl">${due ? '⏰' : '✅'}</div>
      <div class="flex-1"><p class="font-bold">${due ? `${due} mục cần ôn hôm nay` : 'Không có mục đến hạn'}</p>
      <p class="text-sm text-slate-500">${due ? 'Ôn đúng lúc để nhớ lâu (thuật toán SM-2)' : 'Học thêm từ mới để tạo lịch ôn tập'}</p></div>
      ${due ? '<span class="text-indigo-600 font-semibold text-sm">Ôn ngay →</span>' : ''}
    </a>
    ${open ? `<a href="#/mistakes" class="mt-3 flex items-center gap-4 rounded-3xl bg-amber-50 p-4 border border-amber-100 active:bg-amber-100">
      <div class="w-14 h-14 rounded-2xl bg-amber-100 grid place-items-center text-2xl">⚠️</div>
      <div class="flex-1"><p class="font-bold text-amber-900">${open} lỗi chưa khắc phục</p><p class="text-sm text-amber-700">Xem nhận xét & cách sửa chi tiết</p></div></a>` : ''}

    <h3 class="mt-6 mb-2 font-bold text-slate-700">Học nhanh</h3>
    <div class="grid grid-cols-3 gap-3">
      ${tile('#/flashcards', '🗂️', 'Flashcards', 'bg-indigo-100')}
      ${tile('#/alphabet', '🔤', 'Bảng chữ cái', 'bg-sky-100')}
      ${tile('#/grammar', '📘', 'Ngữ pháp', 'bg-amber-100')}
      ${tile('#/speak', '🎤', 'Phát âm', 'bg-rose-100')}
      ${tile('#/listen', '🎧', 'Nghe', 'bg-cyan-100')}
      ${tile('#/read', '📖', 'Đọc hiểu', 'bg-emerald-100')}
    </div>
    ${AI.hasKey() ? '' : `<a href="#/settings" class="mt-4 flex items-center gap-3 rounded-3xl bg-violet-50 border border-violet-100 p-4 active:bg-violet-100">
      <span class="text-3xl">🤖</span><span class="flex-1"><b class="block text-violet-900">Kích hoạt trợ lý AI Gemini</b><span class="text-sm text-violet-700">Dán API Key để AI chấm bài, phân tích lỗi, tạo bài mới</span></span></a>`}
    <div id="install-slot"></div>`;
  const standalone = matchMedia('(display-mode: standalone)').matches;
  if (deferredInstall && !standalone) $('#install-slot', el).replaceChildren(installCard());
}

/* =============================== HỌC / LUYỆN TẬP =============================== */
function viewLearn(el) {
  const c = S.content();
  el.innerHTML = `<div class="grid gap-3">
    ${rowCard('#/alphabet', '🔤', 'Bảng chữ cái & phát âm', `${c.alphabetTitle} · ${c.alphabet?.length || 0} mục`, 'bg-sky-100')}
    ${rowCard('#/flashcards', '🗂️', 'Flashcards từ vựng', `${c.vocab.length} từ · đồng nghĩa, trái nghĩa, V3/P3`, 'bg-indigo-100')}
    ${rowCard('#/grammar', '📘', 'Ngữ pháp', `${c.grammar.length} chủ điểm · công thức & dấu hiệu`, 'bg-amber-100')}
    ${rowCard('#/rewrite', '✍️', 'Viết lại câu', `${c.rewrite.length} bài · ${AI.hasKey() ? 'AI chấm bài' : 'chấm theo đáp án'}`, 'bg-orange-100')}
    ${c.wordform.length ? rowCard('#/wordform', '🧬', 'Biến đổi từ (Word formation)', `${c.wordform.length} câu · dạng bài thi chuyên`, 'bg-violet-100') : ''}
  </div>`;
}

function viewPractice(el) {
  const c = S.content();
  el.innerHTML = `<div class="grid gap-3">
    ${S.currentLang() === 'en' ? rowCard('#/exams', '🏆', 'Luyện đề thi chuyên Anh', 'Đề thật các tỉnh 2025–2026 · chấm điểm & lời giải', 'bg-amber-100') : ''}
    ${rowCard('#/speak', '🎤', 'Luyện phát âm', `${c.pronunciation.length} câu mẫu · đọc sai phải làm lại`, 'bg-rose-100')}
    ${rowCard('#/listen', '🎧', 'Luyện nghe', `${c.listening.length} bài · chọn đáp án & chép chính tả`, 'bg-cyan-100')}
    ${rowCard('#/read', '📖', 'Đọc hiểu', `${c.reading.length} bài đọc · câu hỏi trắc nghiệm`, 'bg-emerald-100')}
    ${c.wordform.length ? rowCard('#/wordform', '🧬', 'Biến đổi từ (Word formation)', `${c.wordform.length} câu · điền dạng đúng của từ`, 'bg-violet-100') : ''}
    ${rowCard('#/ai', '🤖', 'Tạo bài mới bằng AI', AI.hasKey() ? 'Flashcard, bài đọc, bài nghe theo chủ đề' : 'Cần Gemini API Key', 'bg-violet-100')}
  </div>
  ${sttSupported() ? '' : '<p class="mt-4 text-sm rounded-2xl bg-amber-50 border border-amber-100 p-3 text-amber-800">⚠️ Trình duyệt này không hỗ trợ nhận dạng giọng nói. Hãy dùng Google Chrome trên Android để luyện phát âm.</p>'}`;
}

/* =============================== BẢNG CHỮ CÁI =============================== */
function viewAlphabet(el) {
  const c = S.content();
  const prog = S.langProgress();
  if (!c.alphabet?.length) { el.innerHTML = emptyState('🔤', 'Chưa có dữ liệu bảng chữ cái cho ngôn ngữ này'); return; }
  setTitle(c.alphabetTitle);
  el.innerHTML = `
    <div id="al-detail" class="rounded-3xl bg-white p-5 shadow-sm border border-slate-100 mb-4"></div>
    <p class="text-sm text-slate-500 mb-2">Chạm vào chữ để nghe · Đã học <span id="al-count">${c.alphabet.filter((a) => prog.alphabet[a.letter]).length}</span>/${c.alphabet.length}</p>
    <div class="grid grid-cols-4 gap-2">${c.alphabet.map((a, i) => `
      <button type="button" data-i="${i}" class="relative aspect-square rounded-2xl bg-white border border-slate-200 shadow-sm font-bold ${a.letter.length > 4 ? 'text-sm' : 'text-xl'} active:bg-indigo-50">
        ${esc(a.letter)}${prog.alphabet[a.letter] ? '<span class="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-500"></span>' : ''}
      </button>`).join('')}
    </div>
    ${c.alphabetNotes?.length ? `<section class="mt-5 rounded-3xl bg-amber-50 border border-amber-100 p-4">
      <h3 class="font-bold text-amber-800 mb-2">📌 Quy tắc phát âm cơ bản</h3>
      <ul class="space-y-2 text-sm text-amber-900">${c.alphabetNotes.map((n) => `<li class="flex gap-2"><span>•</span><span>${esc(n)}</span></li>`).join('')}</ul></section>` : ''}`;

  const show = (i) => {
    const a = c.alphabet[i];
    $('#al-detail', el).innerHTML = `
      <div class="flex items-center gap-4">
        <div class="w-24 h-24 shrink-0 rounded-3xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white grid place-items-center font-extrabold ${a.letter.length > 4 ? 'text-xl' : 'text-4xl'}">${esc(a.letter)}</div>
        <div class="min-w-0">
          <p class="text-sm text-slate-500">Tên: <b class="text-slate-800">${esc(a.name)}</b></p>
          <p class="text-sm text-slate-500">Âm (IPA): <b class="text-slate-800">[${esc(a.sound)}]</b></p>
          <div class="mt-2">${speakBtn(a.say || a.example, { label: 'Nghe' })}</div>
        </div>
      </div>
      <p class="mt-3 text-sm rounded-2xl bg-sky-50 text-sky-900 p-3">💡 ${esc(a.tip)}</p>
      <div class="mt-3 flex items-center gap-2 rounded-2xl bg-slate-50 p-3">
        <div class="flex-1"><p class="text-xl font-bold">${esc(a.example)}</p><p class="text-sm text-slate-500">${esc(a.exampleMeaning)}</p></div>
        ${speakBtn(a.example)}
        <button type="button" data-practice class="w-10 h-10 rounded-full bg-rose-50 text-rose-600 text-lg" aria-label="Luyện đọc">🎤</button>
      </div>`;
    $('[data-practice]', el).addEventListener('click', () => {
      openSheet('<h3 class="font-bold mb-3">Luyện đọc từ ví dụ</h3><div id="sheet-pron"></div>', (root) => {
        mountPronounce(root.querySelector('#sheet-pron'), { text: a.example, meaning: a.exampleMeaning });
      });
    });
  };
  show(0);
  $$('[data-i]', el).forEach((b) => b.addEventListener('click', () => {
    const i = Number(b.dataset.i);
    const a = c.alphabet[i];
    show(i);
    say(a.say || a.example);
    if (!prog.alphabet[a.letter]) {
      prog.alphabet[a.letter] = true;
      S.save();
      b.insertAdjacentHTML('beforeend', '<span class="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-500"></span>');
      $('#al-count', el).textContent = c.alphabet.filter((x) => prog.alphabet[x.letter]).length;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }));
}

/* =============================== FLASHCARDS =============================== */
function viewFlashcards(el) {
  const c = S.content();
  const lang = S.currentLang();
  const topics = [...new Set(c.vocab.map((v) => v.topic))];
  let topic = 'all', onlyNew = false, queue = [], pos = 0, flipped = false;

  const isExam = (v) => String(v.topic).startsWith(EXAM_PREFIX);
  const examCount = c.vocab.filter(isExam).length;
  const inTopic = (v) => topic === 'all' || (topic === '__exam__' ? isExam(v) : topic === '__base__' ? !isExam(v) : v.topic === topic);
  const opt = (t) => `<option value="${esc(t)}">${esc(isExam({ topic: t }) ? t.slice(EXAM_PREFIX.length) : t)} (${c.vocab.filter((v) => v.topic === t).length})</option>`;

  const build = () => {
    let list = c.vocab.filter(inTopic);
    if (onlyNew) list = list.filter((v) => !S.getCard(keyOf('vocab', v.id)));
    queue = list.slice(); pos = 0; flipped = false;
  };

  el.innerHTML = `
    <div class="flex gap-2 mb-3">
      <select id="fc-topic" class="flex-1 min-w-0 h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm">
        <option value="all">Tất cả chủ đề (${c.vocab.length})</option>
        ${examCount ? `<optgroup label="🎯 Ôn thi vào lớp 10 chuyên">
          <option value="__exam__">★ Toàn bộ bộ thi chuyên (${examCount})</option>
          ${topics.filter((t) => isExam({ topic: t })).map(opt).join('')}
        </optgroup>
        <optgroup label="📗 Từ vựng cơ bản & AI tạo">
          <option value="__base__">★ Toàn bộ từ cơ bản (${c.vocab.length - examCount})</option>
          ${topics.filter((t) => !isExam({ topic: t })).map(opt).join('')}
        </optgroup>` : topics.map(opt).join('')}
      </select>
      <label class="flex items-center gap-2 text-sm bg-white border border-slate-200 rounded-xl px-3"><input type="checkbox" id="fc-new" class="w-4 h-4 accent-indigo-600"> Chưa học</label>
    </div>
    <div id="fc-body"></div>`;
  $('#fc-topic', el).addEventListener('change', (e) => { topic = e.target.value; build(); renderCard(); });
  $('#fc-new', el).addEventListener('change', (e) => { onlyNew = e.target.checked; build(); renderCard(); });

  function renderCard() {
    const body = $('#fc-body', el);
    if (!queue.length) {
      body.innerHTML = emptyState('🗂️', 'Không có thẻ nào', onlyNew ? 'Bạn đã học hết thẻ mới của chủ đề này.' : '',
        `<a href="#/ai" class="inline-block mt-4 text-indigo-600 font-semibold">🤖 Tạo thêm thẻ bằng AI →</a>`);
      return;
    }
    if (pos >= queue.length) {
      body.innerHTML = `<div class="text-center py-10"><div class="text-6xl">🎉</div><p class="text-xl font-bold mt-3">Hoàn thành bộ thẻ!</p>
        <p class="text-slate-500 mt-1">Các thẻ đã được xếp lịch ôn theo SM-2.</p>
        <div class="grid gap-2 mt-6">${btn('Học lại từ đầu', 'data-restart', 'soft')}<a href="#/review" class="h-12 rounded-2xl bg-indigo-600 text-white font-semibold grid place-items-center">Đi ôn tập</a></div></div>`;
      $('[data-restart]', body).addEventListener('click', () => { build(); renderCard(); });
      return;
    }
    const item = queue[pos];
    const key = keyOf('vocab', item.id);
    const card = S.getCard(key);
    const status = !card ? chip('Mới', 'bg-sky-100 text-sky-700')
      : card.due <= Date.now() ? chip('Đến hạn ôn', 'bg-rose-100 text-rose-700')
        : chip('Ôn sau ' + relativeDue(card.due), 'bg-emerald-100 text-emerald-700');
    body.innerHTML = `
      <div class="flex items-center justify-between mb-2 text-sm text-slate-500"><span>${pos + 1} / ${queue.length} · ${esc(item.topic)}</span>${status}</div>
      ${progressBar(pos, queue.length)}
      <div id="fc-card" class="flip mt-3 h-[27rem] cursor-pointer select-none ${flipped ? 'flipped' : ''}">
        <div class="flip-inner">
          <div class="face front bg-white shadow-md border border-slate-100 flex flex-col items-center justify-center p-6 text-center">
            ${chip(POS_LABELS[item.pos] || item.pos, 'bg-violet-100 text-violet-700')}
            <p class="mt-4 text-4xl font-extrabold text-slate-900 break-words max-w-full">${esc(item.word)}</p>
            <p class="mt-2 text-slate-500">${esc(item.ipa || '')}</p>
            <div class="mt-5">${speakBtn(item.word, { size: 'lg' })}</div>
            <p class="absolute bottom-5 text-xs text-slate-400">Chạm vào thẻ để lật 🔄</p>
          </div>
          <div class="face back bg-white shadow-md border border-slate-100 p-5 text-left">${vocabDetailHtml(item)}</div>
        </div>
      </div>
      <div id="fc-actions" class="mt-4"></div>`;
    $('#fc-card', body).addEventListener('click', (e) => {
      if (e.target.closest('[data-say]')) return;
      flipped = !flipped;
      $('#fc-card', body).classList.toggle('flipped', flipped);
      renderActions(item, key);
    });
    renderActions(item, key);
  }

  function renderActions(item, key) {
    const a = $('#fc-actions', el);
    if (!flipped) {
      a.innerHTML = `<div class="grid grid-cols-[3.5rem_1fr_3.5rem] gap-2">${btn('‹', 'data-prev', 'ghost')}${btn('Lật thẻ', 'data-flip')}${btn('›', 'data-next', 'ghost')}</div>`;
      $('[data-prev]', a).disabled = pos === 0;
      $('[data-prev]', a).addEventListener('click', () => { pos = Math.max(0, pos - 1); renderCard(); });
      $('[data-next]', a).addEventListener('click', () => { pos++; renderCard(); });
      $('[data-flip]', a).addEventListener('click', () => { $('#fc-card', el).click(); });
      return;
    }
    const opts = [[1, 'Quên', 'bg-rose-500'], [3, 'Khó', 'bg-amber-500'], [4, 'Nhớ', 'bg-emerald-500'], [5, 'Dễ', 'bg-sky-500']];
    a.innerHTML = `<p class="text-center text-xs text-slate-500 mb-2">Bạn nhớ từ này ở mức nào?</p>
      <div class="grid grid-cols-4 gap-2">${opts.map(([q, label, color]) => `
        <button type="button" data-q="${q}" class="h-16 rounded-2xl text-white font-bold ${color} active:opacity-80">${label}<span class="block text-[11px] font-medium opacity-90">${S.previewInterval(key, q)}</span></button>`).join('')}</div>`;
    $$('[data-q]', a).forEach((b) => b.addEventListener('click', () => {
      const q = Number(b.dataset.q);
      S.grade(key, q);
      if (q === 1) {
        queue.splice(Math.min(pos + 4, queue.length), 0, item);
        toast('Thẻ này sẽ quay lại sau 3 thẻ nữa để học lại', 'warn');
      }
      pos++; flipped = false;
      updateHeader();
      renderCard();
    }));
  }

  build();
  renderCard();
}

/* =============================== NGỮ PHÁP =============================== */
function viewGrammar(el, id) {
  const c = S.content();
  const prog = S.langProgress();
  if (!id) {
    el.innerHTML = `<div class="grid gap-3">${c.grammar.map((g) => `
      <a href="#/grammar/${esc(g.id)}" class="flex items-center gap-3 rounded-3xl bg-white p-4 shadow-sm border border-slate-100 active:bg-slate-50">
        <span class="w-12 h-12 shrink-0 rounded-2xl ${prog.grammar[g.id] ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'} grid place-items-center font-bold text-sm">${prog.grammar[g.id] ? '✓' : esc(g.level)}</span>
        <span class="flex-1 min-w-0"><b class="block text-slate-800">${esc(g.title)}</b><span class="text-sm text-slate-500 line-clamp-2">${esc(g.concept)}</span></span>
      </a>`).join('')}</div>`;
    return;
  }
  const g = c.grammar.find((x) => x.id === id);
  if (!g) { el.innerHTML = emptyState('📘', 'Không tìm thấy chủ điểm'); return; }
  setTitle(g.title.split('(')[0].trim());
  const rw = c.rewrite.filter((r) => r.grammar === id);
  const render = () => {
    const done = !!prog.grammar[id];
    el.innerHTML = `
      <div class="rounded-3xl bg-gradient-to-br from-amber-400 to-orange-500 text-white p-5 shadow-md">
        <span class="text-xs font-bold bg-white/25 rounded-full px-2 py-0.5">Trình độ ${esc(g.level)}</span>
        <h2 class="text-xl font-bold mt-2">${esc(g.title)}</h2>
      </div>
      ${section('📘', 'Khái niệm', `<p>${esc(g.concept)}</p>`)}
      ${section('🧮', 'Công thức / Cấu trúc', g.formula.map(([l, f]) => `<div class="mb-2.5"><p class="text-xs font-semibold text-slate-500">${esc(l)}</p><p class="formula mt-1 rounded-xl bg-slate-900 text-emerald-300 px-3 py-2 text-sm">${esc(f)}</p></div>`).join(''))}
      ${section('🎯', 'Cách dùng', `<ul class="space-y-1.5">${g.usage.map((u) => `<li class="flex gap-2"><span class="text-indigo-500 font-bold">•</span><span>${esc(u)}</span></li>`).join('')}</ul>`)}
      ${section('🔎', 'Dấu hiệu nhận biết', `<div class="flex flex-wrap gap-1.5">${g.signals.map((s) => chip(s, 'bg-sky-50 text-sky-700 border border-sky-100')).join('')}</div>`)}
      ${section('💬', 'Ví dụ', g.examples.map(([t, vi]) => `<div class="flex gap-2 items-start py-2 border-b border-slate-100 last:border-0"><div class="flex-1"><p class="font-medium text-slate-900">${esc(t)}</p><p class="text-sm text-slate-500">${esc(vi)}</p></div>${speakBtn(t, { size: 'sm' })}</div>`).join(''))}
      ${g.note ? section('⚠️', 'Lưu ý', `<p>${esc(g.note)}</p>`) : ''}
      <div class="mt-4 grid gap-2">
        ${btn(done ? '✓ Đã học xong chủ điểm này' : 'Đánh dấu đã học', 'data-done', done ? 'success' : 'soft', 'w-full')}
        ${rw.length ? `<a href="#/rewrite/${esc(id)}" class="h-12 rounded-2xl bg-indigo-600 text-white font-semibold grid place-items-center">✍️ Luyện viết lại câu (${rw.length} bài)</a>` : ''}
      </div>`;
    $('[data-done]', el).addEventListener('click', () => {
      prog.grammar[id] = !prog.grammar[id];
      if (prog.grammar[id]) S.recordActivity();
      S.save();
      render();
    });
  };
  render();
}

/* =============================== VIẾT LẠI CÂU =============================== */
function viewRewrite(el, grammarId) {
  const c = S.content();
  const lang = S.currentLang();
  const items = grammarId ? c.rewrite.filter((r) => r.grammar === grammarId) : c.rewrite;
  let pos = 0, correct = 0;
  if (grammarId) setTitle('Viết lại câu – ' + (c.grammar.find((g) => g.id === grammarId)?.title.split('(')[0].trim() || ''));
  const render = () => {
    if (!items.length) { el.innerHTML = emptyState('✍️', 'Chưa có bài tập viết lại câu', '', '<a href="#/ai" class="inline-block mt-4 text-indigo-600 font-semibold">🤖 Tạo bằng AI →</a>'); return; }
    if (pos >= items.length) {
      el.innerHTML = `<div class="text-center py-10"><div class="text-6xl">🏁</div><p class="text-xl font-bold mt-3">Hoàn thành ${items.length} bài</p>
        <p class="text-slate-500 mt-1">Đúng ${correct}/${items.length}. Câu sai đã được lưu vào trang Lỗi sai và lịch ôn tập.</p>
        <div class="grid gap-2 mt-6">${btn('Làm lại', 'data-restart', 'soft')}<a href="#/mistakes" class="h-12 rounded-2xl bg-indigo-600 text-white font-semibold grid place-items-center">Xem lỗi sai</a></div></div>`;
      $('[data-restart]', el).addEventListener('click', () => { pos = 0; correct = 0; render(); });
      return;
    }
    const item = items[pos];
    const g = item.grammar && c.grammar.find((x) => x.id === item.grammar);
    el.innerHTML = `
      <div class="flex items-center justify-between text-sm text-slate-500 mb-2"><span>Bài ${pos + 1}/${items.length}${item.ai ? ' · 🤖 AI' : ''}</span>
        ${g ? `<a href="#/grammar/${esc(g.id)}" class="text-indigo-600 font-medium truncate max-w-[60%]">📘 ${esc(g.title.split('(')[0].trim())}</a>` : ''}</div>
      ${progressBar(pos, items.length, 'bg-amber-500')}
      <div id="rw-item" class="mt-3"></div>
      <div id="rw-next" class="hidden mt-3">${btn('Câu tiếp theo →', 'data-next', 'primary', 'w-full')}</div>
      ${AI.hasKey() ? '<p class="mt-3 text-xs text-slate-400 text-center">🤖 Câu không khớp đáp án mẫu sẽ được Gemini chấm.</p>' : ''}`;
    renderRewriteItem($('#rw-item', el), item, (ok, info) => {
      const key = keyOf('rewrite', item.id);
      if (ok) { correct++; S.grade(key, 4); S.markCorrect(key); }
      else { S.grade(key, 1); S.logMistake(lang, info.mistake); }
      updateHeader();
      $('#rw-next', el).classList.remove('hidden');
    });
    $('[data-next]', el).addEventListener('click', () => { pos++; render(); window.scrollTo(0, 0); });
  };
  render();
}

/* =============================== BIẾN ĐỔI TỪ =============================== */
function viewWordForm(el) {
  const c = S.content();
  const lang = S.currentLang();
  const all = c.wordform;
  const groups = [...new Set(all.map((x) => x.group))];
  let filter = 'all', items = [], pos = 0, correct = 0, wrong = [];

  const pool = () => {
    if (filter === 'all') return all;
    if (filter === '__new') return all.filter((x) => !S.getCard(keyOf('wordform', x.id)));
    if (filter === '__wrong') return all.filter((x) => S.state.mistakes[keyOf('wordform', x.id)] && !S.state.mistakes[keyOf('wordform', x.id)].resolved);
    return all.filter((x) => x.group === filter);
  };
  const start = (list) => { items = shuffle(list.slice()).slice(0, 20); pos = 0; correct = 0; wrong = []; render(); };

  const render = () => {
    if (!all.length) { el.innerHTML = emptyState('🧬', 'Chưa có bài biến đổi từ cho ngôn ngữ này', 'Hãy tạo bằng AI.', '<a href="#/ai" class="inline-block mt-4 text-indigo-600 font-semibold">🤖 Tạo bằng AI →</a>'); return; }
    const cnt = (f) => { const keep = filter; filter = f; const n = pool().length; filter = keep; return n; };
    const head = `
      <div class="flex gap-2 mb-3">
        <select id="wf-filter" class="flex-1 min-w-0 h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm">
          <option value="all">Tất cả (${all.length})</option>
          <option value="__new">Chưa làm (${cnt('__new')})</option>
          <option value="__wrong">Câu đang sai (${cnt('__wrong')})</option>
          <optgroup label="Theo dạng">${groups.map((g) => `<option value="${esc(g)}">${esc(g)} (${all.filter((x) => x.group === g).length})</option>`).join('')}</optgroup>
        </select>
      </div>`;
    if (!items.length) {
      el.innerHTML = head + emptyState('🎉', 'Không còn câu nào trong mục này', 'Chọn mục khác ở trên.');
    } else if (pos >= items.length) {
      el.innerHTML = head + `<div class="text-center py-8"><div class="text-6xl">${correct === items.length ? '🏆' : '🏁'}</div>
        <p class="text-xl font-bold mt-3">Đúng ${correct}/${items.length}</p>
        <p class="text-slate-500 mt-1">${wrong.length ? 'Câu sai đã vào trang Lỗi sai và lịch ôn tập.' : 'Xuất sắc! Không sai câu nào.'}</p>
        ${wrong.length ? `<div class="mt-4 text-left rounded-2xl bg-white border border-slate-100 p-3"><p class="text-xs font-bold text-slate-500 uppercase mb-1">Cần nhớ</p>
          <ul class="space-y-1 text-sm">${wrong.map((x) => `<li><b>${esc(x.base)}</b> → <b class="text-emerald-700">${esc(x.answers[0])}</b> <span class="text-slate-500">(${esc(x.need)})</span></li>`).join('')}</ul></div>` : ''}
        <div class="grid gap-2 mt-6">${wrong.length ? btn(`Làm lại ${wrong.length} câu sai`, 'data-redo', 'primary') : ''}${btn('Lượt mới (20 câu ngẫu nhiên)', 'data-restart', 'soft')}</div></div>`;
      $('[data-redo]', el)?.addEventListener('click', () => start(wrong));
      $('[data-restart]', el).addEventListener('click', () => start(pool()));
    } else {
      const item = items[pos];
      el.innerHTML = head + `
        <div class="flex items-center justify-between text-sm text-slate-500 mb-2"><span>Câu ${pos + 1}/${items.length}${item.ai ? ' · 🤖 AI' : ''}</span><span>✓ ${correct}</span></div>
        ${progressBar(pos, items.length, 'bg-violet-500')}
        <div id="wf-item" class="mt-3"></div>
        <div id="wf-next" class="hidden mt-3">${btn('Câu tiếp theo →', 'data-next', 'primary', 'w-full')}</div>`;
      renderWordFormItem($('#wf-item', el), item, (ok, info) => {
        const key = keyOf('wordform', item.id);
        if (ok) { correct++; S.grade(key, 4); S.markCorrect(key); }
        else { wrong.push(item); S.grade(key, 1); S.logMistake(lang, info.mistake); }
        updateHeader();
        const nx = $('#wf-next', el);
        nx.classList.remove('hidden');
        // Trì hoãn để phím Enter vừa dùng để chấm không "bấm" luôn nút câu tiếp theo
        setTimeout(() => $('[data-next]', nx)?.focus({ preventScroll: true }), 400);
      });
      $('[data-next]', el).addEventListener('click', () => { pos++; render(); window.scrollTo(0, 0); });
    }
    const sel = $('#wf-filter', el);
    sel.value = filter;
    sel.addEventListener('change', (e) => { filter = e.target.value; start(pool()); });
  };
  start(pool());
}

/* =============================== PHÁT ÂM =============================== */
function viewSpeak(el) {
  const c = S.content();
  const lang = S.currentLang();
  let source = 'phrases', pos = 0;
  const getItems = () => (source === 'phrases'
    ? c.pronunciation
    : c.vocab.map((v) => ({ id: 'v-' + v.id, text: v.word, meaning: v.meaning, ipa: v.ipa })));

  const render = () => {
    const items = getItems();
    if (pos >= items.length) pos = 0;
    const item = items[pos];
    el.innerHTML = `
      ${segmented([['phrases', 'Câu mẫu'], ['vocab', 'Từ vựng']], source, 'data-src')}
      <div class="flex items-center justify-between text-sm text-slate-500 mb-2"><span>${pos + 1} / ${items.length}</span><span>Ngưỡng đạt: ${S.settings().passThreshold}%</span></div>
      ${progressBar(pos, items.length, 'bg-rose-500')}
      <div id="sp-box" class="mt-3 rounded-3xl bg-white p-5 shadow-sm border border-slate-100"></div>
      <div class="mt-3 grid grid-cols-[3.5rem_1fr] gap-2">${btn('‹', 'data-prev', 'ghost')}${btn('🔒 Đọc đạt để mở câu tiếp', 'data-next disabled', 'primary')}</div>`;
    $$('[data-src]', el).forEach((b) => b.addEventListener('click', () => { source = b.dataset.src; pos = 0; render(); }));
    const next = $('[data-next]', el);
    $('[data-prev]', el).disabled = pos === 0;
    $('[data-prev]', el).addEventListener('click', () => { pos = Math.max(0, pos - 1); render(); });
    next.addEventListener('click', () => { pos++; render(); });
    const key = keyOf('speak', item.id);
    let logged = false;
    mountPronounce($('#sp-box', el), {
      text: item.text, meaning: item.meaning, ipa: item.ipa,
      onResult: ({ pass, score, heard, attempts, diff }) => {
        if (!pass) {
          if (!logged) { logged = true; S.logMistake(lang, speakMistake(item, score, heard, diff)); }
          next.disabled = true;
          next.textContent = `🔒 Chưa đạt – đọc lại (lần ${attempts})`;
          return;
        }
        S.grade(key, attempts === 1 ? 4 : 2);
        if (attempts === 1) S.markCorrect(key);
        updateHeader();
        next.disabled = false;
        next.textContent = pos + 1 < items.length ? 'Câu tiếp theo →' : 'Làm lại từ đầu ↺';
      },
    });
  };
  render();
}

/* =============================== NGHE =============================== */
function viewListen(el) {
  const c = S.content();
  const lang = S.currentLang();
  let mode = 'mcq', pos = 0, correct = 0;
  const render = () => {
    const items = c.listening.filter((x) => x.type === mode);
    el.innerHTML = segmented([['mcq', '🎧 Chọn đáp án'], ['dictation', '✏️ Chép chính tả']], mode, 'data-mode') + '<div id="ls-body"></div>';
    $$('[data-mode]', el).forEach((b) => b.addEventListener('click', () => { mode = b.dataset.mode; pos = 0; correct = 0; render(); }));
    const body = $('#ls-body', el);
    if (!items.length) { body.innerHTML = emptyState('🎧', 'Chưa có bài nghe dạng này'); return; }
    if (pos >= items.length) {
      body.innerHTML = `<div class="text-center py-10"><div class="text-6xl">🎧</div><p class="text-xl font-bold mt-3">Hoàn thành!</p><p class="text-slate-500">Đúng ${correct}/${items.length}</p>${btn('Làm lại', 'data-restart', 'soft', 'mt-6 w-full')}</div>`;
      $('[data-restart]', body).addEventListener('click', () => { pos = 0; correct = 0; render(); });
      return;
    }
    const item = items[pos];
    body.innerHTML = `<div class="flex justify-between text-sm text-slate-500 mb-2"><span>Bài ${pos + 1}/${items.length}${item.ai ? ' · 🤖 AI' : ''}</span><span>Đúng ${correct}</span></div>
      ${progressBar(pos, items.length, 'bg-sky-500')}<div id="ls-item" class="mt-3"></div>
      <div id="ls-next" class="hidden mt-3">${btn('Bài tiếp theo →', 'data-next', 'primary', 'w-full')}</div>`;
    renderListenItem($('#ls-item', body), item, (ok, info) => {
      const key = keyOf('listen', item.id);
      if (ok) { correct++; S.grade(key, 4); S.markCorrect(key); }
      else { S.grade(key, 1); S.logMistake(lang, info.mistake); }
      updateHeader();
      $('#ls-next', body).classList.remove('hidden');
    });
    $('[data-next]', body).addEventListener('click', () => { pos++; render(); window.scrollTo(0, 0); });
  };
  render();
}

/* =============================== ĐỌC HIỂU =============================== */
function viewRead(el, id) {
  const c = S.content();
  const lang = S.currentLang();
  const prog = S.langProgress();
  if (!id) {
    const card = (r) => {
      const score = prog.reading[r.id];
      return `<a href="#/read/${esc(r.id)}" class="rounded-3xl bg-white p-4 shadow-sm border border-slate-100 active:bg-slate-50 block">
        <div class="flex flex-wrap items-center gap-1.5">${chip(r.level, 'bg-emerald-100 text-emerald-700')}
          ${r.exam ? chip(r.type === 'cloze' ? '✏️ Điền từ' : '📖 Đọc hiểu', r.type === 'cloze' ? 'bg-amber-100 text-amber-800' : 'bg-sky-100 text-sky-700') + chip(`⏱ ${r.minutes} phút · ${r.questions.length} câu`, 'bg-slate-100 text-slate-600') : ''}
          ${r.ai ? chip('🤖 AI', 'bg-violet-100 text-violet-700') : ''}
          ${score !== undefined ? `<span class="ml-auto text-sm font-semibold ${score === 100 ? 'text-emerald-600' : 'text-amber-600'}">${score}%</span>` : ''}</div>
        <p class="font-bold text-slate-800 mt-2">${esc(r.title)}</p>
        <p class="text-sm text-slate-500 line-clamp-2 mt-1">${esc(clozeText(r))}</p></a>`;
    };
    const exam = c.reading.filter((r) => r.exam);
    const rest = c.reading.filter((r) => !r.exam);
    const done = exam.filter((r) => prog.reading[r.id] !== undefined);
    const avg = done.length ? Math.round(done.reduce((a, r) => a + prog.reading[r.id], 0) / done.length) : null;
    el.innerHTML = `
      ${exam.length ? `<div class="flex items-end justify-between mb-2"><h2 class="font-bold text-slate-800">🎯 Đề thi vào 10 chuyên</h2>
        <span class="text-xs text-slate-500">${done.length}/${exam.length} bài${avg !== null ? ` · TB ${avg}%` : ''}</span></div>
        <div class="grid gap-3">${exam.map(card).join('')}</div>
        <h2 class="font-bold text-slate-800 mt-6 mb-2">📗 Bài đọc luyện tập</h2>` : ''}
      <div class="grid gap-3">${rest.map(card).join('')}</div>
      <a href="#/ai" class="mt-4 block text-center text-indigo-600 font-semibold">🤖 Tạo bài đọc mới bằng AI →</a>`;
    return;
  }
  const r = c.reading.find((x) => x.id === id);
  if (!r) { el.innerHTML = emptyState('📖', 'Không tìm thấy bài đọc'); return; }
  setTitle(r.title);
  const isCloze = r.type === 'cloze';
  let answers = {}, submitted = false, showTrans = false, deadline = null, timer = null, timeUp = false;
  const stopTimer = () => { clearInterval(timer); timer = null; };
  onCleanup(stopTimer);

  const fmtLeft = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const tick = () => {
    const left = deadline - Date.now();
    const t = $('#rd-timer', el);
    if (t) { t.textContent = '⏱ ' + fmtLeft(left); t.classList.toggle('text-rose-600', left < 60000); }
    if (left <= 0 && !submitted) { timeUp = true; toast('Hết giờ! Bài đã được nộp tự động.', 'warn'); submit(); }
  };

  // Chia đoạn → câu (để chạm nghe từng câu). Bài điền từ: hiện chỗ trống ngay trong bài.
  const paragraphs = r.text.split(/\n\s*\n/);
  const gapHtml = (n) => {
    const qi = n - 1, qq = r.questions[qi];
    if (!qq) return `(${n})`;
    let cls = 'bg-slate-100 text-slate-500', label = '______';
    if (submitted) {
      const ok = answers[qi] === qq.answer;
      cls = ok ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-700';
      label = ok ? qq.options[qq.answer] : `${answers[qi] !== undefined ? `<s>${esc(qq.options[answers[qi]])}</s> ` : ''}${esc(qq.options[qq.answer])}`;
      return `<a href="#q-${qi}" data-goto="${qi}" class="rounded-md px-1 font-semibold ${cls}">(${n}) ${label}</a>`;
    }
    if (answers[qi] !== undefined) { cls = 'bg-indigo-100 text-indigo-800'; label = esc(qq.options[answers[qi]]); }
    return `<a href="#q-${qi}" data-goto="${qi}" class="rounded-md px-1 font-semibold ${cls}">(${n}) ${label}</a>`;
  };
  const textHtml = () => paragraphs.map((para) => {
    if (isCloze) return `<p class="mb-3 whitespace-pre-line">${esc(para).replace(/\{(\d+)\}/g, (_, n) => gapHtml(Number(n)))}</p>`;
    const sentences = para.match(/[^.!?…]+[.!?…]+["»”]?\s*|[^.!?…]+$/g) || [para];
    return `<p class="mb-3">${sentences.map((s) => `<span data-say="${esc(s.trim())}" class="cursor-pointer rounded hover:bg-yellow-100 active:bg-yellow-200">${esc(s)}</span>`).join('')}</p>`;
  }).join('');

  const scoreOf = () => Math.round((r.questions.filter((q, i) => answers[i] === q.answer).length / r.questions.length) * 100);
  const skillStats = () => {
    const m = {};
    r.questions.forEach((q, i) => { const k = q.skill || 'Khác'; m[k] ??= [0, 0]; m[k][1]++; if (answers[i] === q.answer) m[k][0]++; });
    return Object.entries(m);
  };

  const render = () => {
    const score = submitted ? scoreOf() : 0;
    const answered = Object.keys(answers).length;
    const canListen = !isCloze || submitted;
    const fullText = isCloze ? clozeText(r, true) : r.text;
    el.innerHTML = `
      ${r.exam && !submitted ? `<div class="sticky z-10 -mx-4 px-4 py-2 mb-3 bg-slate-50/95 backdrop-blur border-b border-slate-200 flex items-center gap-2" style="top: calc(57px + env(safe-area-inset-top))">
        ${deadline ? `<span id="rd-timer" class="font-mono font-bold text-lg text-slate-800">⏱ ${fmtLeft(deadline - Date.now())}</span><span class="text-xs text-slate-500">còn lại</span>`
          : btn(`⏱ Làm bài tính giờ (${r.minutes} phút)`, 'data-timer', 'soft', 'h-10 text-sm')}
        <span class="ml-auto text-sm text-slate-500">${answered}/${r.questions.length} câu</span></div>` : ''}
      <article class="rounded-3xl bg-white p-5 shadow-sm border border-slate-100">
        <div class="flex items-center gap-2">${chip(r.level, 'bg-emerald-100 text-emerald-700')}${r.exam ? chip(isCloze ? '✏️ Điền từ' : '📖 Đọc hiểu', 'bg-sky-100 text-sky-700') : ''}<span class="flex-1"></span>
          ${canListen ? `<button type="button" data-say="${esc(fullText)}" class="h-9 px-3 rounded-full bg-indigo-50 text-indigo-700 text-sm font-semibold">🔊 Nghe cả bài</button>
          <button type="button" data-stop class="h-9 w-9 rounded-full bg-slate-100 text-sm">⏹</button>` : ''}</div>
        <h2 class="text-xl font-bold mt-3">${esc(r.title)}</h2>
        ${isCloze && !submitted ? '<p class="mt-1 text-sm text-amber-700">Chọn từ đúng cho mỗi chỗ trống ở phần câu hỏi bên dưới (chạm vào chỗ trống để chuyển tới câu đó).</p>' : ''}
        <div class="mt-3 text-[17px] leading-relaxed text-slate-800">${textHtml()}</div>
        ${!isCloze ? '<p class="text-xs text-slate-400">Mẹo: chạm vào từng câu để nghe riêng câu đó.</p>' : ''}
        ${r.translation && (!r.exam || submitted) ? `<button type="button" data-trans class="mt-3 text-sm font-semibold text-indigo-600">${showTrans ? 'Ẩn bản dịch ▲' : 'Xem bản dịch tiếng Việt ▼'}</button>
          ${showTrans ? `<p class="mt-2 text-sm text-slate-600 bg-slate-50 rounded-2xl p-3 leading-relaxed whitespace-pre-line">${esc(r.translation)}</p>` : ''}` : ''}
        ${r.exam && !submitted ? '<p class="mt-3 text-xs text-slate-400">Bản dịch sẽ hiện sau khi nộp bài, giống như khi đi thi.</p>' : ''}
      </article>
      ${submitted ? `<div class="mt-4 rounded-3xl p-4 ${score === 100 ? 'bg-emerald-50 border border-emerald-200' : 'bg-amber-50 border border-amber-200'}">
        <p class="text-3xl font-extrabold text-center">${score}%</p>
        <p class="text-sm text-slate-600 text-center">${timeUp ? '⏰ Hết giờ – câu bỏ trống tính là sai. ' : ''}Câu sai đã được thêm vào Lỗi sai & lịch ôn tập</p>
        ${r.exam ? `<div class="mt-3 grid gap-1.5">${skillStats().map(([k, [ok, n]]) => `<div class="flex items-center gap-2 text-sm"><span class="w-40 shrink-0 truncate text-slate-700">${esc(k)}</span>
          <div class="flex-1 h-2 rounded-full bg-white overflow-hidden"><div class="h-full ${ok === n ? 'bg-emerald-500' : ok / n >= 0.5 ? 'bg-amber-500' : 'bg-rose-500'}" style="width:${Math.round((ok / n) * 100)}%"></div></div>
          <span class="w-10 text-right font-semibold">${ok}/${n}</span></div>`).join('')}</div>` : ''}</div>` : ''}
      <h3 class="mt-5 mb-2 font-bold text-slate-700">Câu hỏi (${r.questions.length})</h3>
      <div class="grid gap-4">${r.questions.map((q, qi) => `
        <div id="q-${qi}" class="rounded-3xl bg-white p-4 shadow-sm border border-slate-100 scroll-mt-16">
          ${q.skill && !isCloze ? `<p class="mb-1">${chip(q.skill, 'bg-slate-100 text-slate-600')}</p>` : ''}
          <p class="font-semibold text-slate-800">${qi + 1}. ${esc(q.q)}</p>
          <div class="grid ${isCloze || q.options.length === 3 ? 'grid-cols-2' : ''} gap-2 mt-2">${q.options.map((o, oi) => {
            let cls = 'border-slate-200 bg-white';
            if (submitted && oi === q.answer) cls = 'border-emerald-400 bg-emerald-50 text-emerald-800';
            else if (submitted && answers[qi] === oi) cls = 'border-rose-400 bg-rose-50 text-rose-700';
            else if (!submitted && answers[qi] === oi) cls = 'border-indigo-400 bg-indigo-50 text-indigo-800';
            return `<button type="button" data-q="${qi}" data-o="${oi}" ${submitted ? 'disabled' : ''} class="text-left rounded-2xl border ${cls} px-4 py-2.5 text-[15px]">${esc(o)}</button>`;
          }).join('')}</div>
          ${submitted ? `<p class="mt-2 text-sm ${answers[qi] === q.answer ? 'text-emerald-700' : 'text-rose-700'}">${answers[qi] === q.answer ? '✓' : answers[qi] === undefined ? '✗ Bỏ trống.' : '✗'} ${esc(q.explain || '')}</p>` : ''}
        </div>`).join('')}</div>
      <div class="mt-4">${submitted ? btn('Làm lại', 'data-retry', 'soft', 'w-full') : btn(`Nộp bài (${answered}/${r.questions.length})`, `data-submit ${answered < r.questions.length ? 'disabled' : ''}`, 'primary', 'w-full')}</div>`;

    $('[data-stop]', el)?.addEventListener('click', stopSpeaking);
    $('[data-trans]', el)?.addEventListener('click', () => { showTrans = !showTrans; render(); });
    $('[data-timer]', el)?.addEventListener('click', () => { deadline = Date.now() + r.minutes * 60000; timer = setInterval(tick, 1000); render(); });
    $$('[data-goto]', el).forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); $(`#q-${a.dataset.goto}`, el)?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }));
    $$('[data-o]', el).forEach((b) => b.addEventListener('click', () => {
      const y = window.scrollY;
      answers[Number(b.dataset.q)] = Number(b.dataset.o);
      render();
      window.scrollTo(0, y);
    }));
    $('[data-retry]', el)?.addEventListener('click', () => { answers = {}; submitted = false; timeUp = false; deadline = null; showTrans = false; render(); window.scrollTo(0, 0); });
    $('[data-submit]', el)?.addEventListener('click', submit);
  };

  function submit() {
    if (submitted) return;
    stopTimer();
    submitted = true;
    r.questions.forEach((q, qi) => {
      const key = keyOf('read', `${r.id}#${qi}`);
      if (answers[qi] === q.answer) { S.grade(key, 4); S.markCorrect(key); }
      else { S.grade(key, 1); S.logMistake(lang, readMistake(r, q, qi, answers[qi])); }
    });
    prog.reading[r.id] = scoreOf();
    S.save();
    updateHeader();
    render();
    window.scrollTo(0, 0);
  }
  render();
}

/* =============================== TẠO BÀI BẰNG AI =============================== */
const AI_KINDS = [['vocab', '🗂️ Flashcard từ vựng'], ['reading', '📖 Bài đọc hiểu'], ['listening', '🎧 Bài nghe'], ['rewrite', '✍️ Viết lại câu'], ['wordform', '🧬 Biến đổi từ (word formation)']];
const TOPIC_SUGGESTIONS = ['Ôn thi vào 10 chuyên: Môi trường', 'Ôn thi vào 10 chuyên: Giáo dục', 'Word formation (biến đổi từ)', 'Nhà hàng', 'Sân bay', 'Mua sắm', 'Sức khỏe', 'Công nghệ', 'Phỏng vấn xin việc', 'Thời tiết', 'Gia đình'];

function viewAI(el) {
  const lang = S.currentLang();
  if (!AI.hasKey()) {
    el.innerHTML = emptyState('🤖', 'Cần Gemini API Key', 'Dán API Key cá nhân trong Cài đặt để dùng tính năng tạo bài bằng AI.',
      '<a href="#/settings" class="inline-block mt-4 h-12 leading-[3rem] px-6 rounded-2xl bg-indigo-600 text-white font-semibold">Mở Cài đặt</a>');
    return;
  }
  el.innerHTML = `
    <div class="rounded-3xl bg-white p-5 shadow-sm border border-slate-100">
      <label class="text-sm font-semibold text-slate-600">Loại nội dung</label>
      <select id="ai-kind" class="mt-1 w-full h-12 rounded-xl border border-slate-200 bg-white px-3">${AI_KINDS.map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select>
      <label class="block mt-3 text-sm font-semibold text-slate-600">Chủ đề</label>
      <input id="ai-topic" class="mt-1 w-full h-12 rounded-xl border border-slate-200 px-3 text-[16px]" placeholder="VD: Nhà hàng, thì hiện tại hoàn thành...">
      <div class="flex gap-1.5 overflow-x-auto no-scrollbar mt-2">${TOPIC_SUGGESTIONS.map((t) => `<button type="button" data-topic="${esc(t)}" class="shrink-0 text-xs rounded-full bg-slate-100 px-3 py-1.5">${esc(t)}</button>`).join('')}</div>
      <div class="grid grid-cols-2 gap-2 mt-3">
        <div><label class="text-sm font-semibold text-slate-600">Trình độ</label>
          <select id="ai-level" class="mt-1 w-full h-12 rounded-xl border border-slate-200 bg-white px-3">${['A1', 'A2', 'B1', 'B2', 'C1'].map((l) => `<option ${l === 'A2' ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
        <div id="ai-count-wrap"><label class="text-sm font-semibold text-slate-600">Số thẻ</label>
          <select id="ai-count" class="mt-1 w-full h-12 rounded-xl border border-slate-200 bg-white px-3">${[5, 10, 15, 20].map((n) => `<option ${n === 10 ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
      </div>
      ${btn('✨ Tạo bằng Gemini', 'id="ai-go"', 'primary', 'w-full mt-4')}
    </div>
    <div id="ai-out" class="mt-4"></div>
    <h3 class="mt-6 mb-2 font-bold text-slate-700">Nội dung AI đã tạo (${esc(S.langCfg().name)})</h3>
    <div id="ai-list"></div>`;

  const kindSel = $('#ai-kind', el);
  kindSel.addEventListener('change', () => $('#ai-count-wrap', el).classList.toggle('invisible', kindSel.value !== 'vocab'));
  $$('[data-topic]', el).forEach((b) => b.addEventListener('click', () => { $('#ai-topic', el).value = b.dataset.topic; }));
  const out = $('#ai-out', el);
  const go = $('#ai-go', el);
  const controller = new AbortController();
  onCleanup(() => controller.abort());

  go.addEventListener('click', async () => {
    const kind = kindSel.value;
    const topic = $('#ai-topic', el).value.trim();
    const level = $('#ai-level', el).value;
    if (!topic) return toast('Hãy nhập chủ đề', 'warn');
    go.disabled = true;
    out.innerHTML = spinner('Gemini đang soạn nội dung... (5–20 giây)');
    try {
      let saved = [];
      if (kind === 'vocab') {
        const raw = await AI.generateVocab(lang, topic, level, Number($('#ai-count', el).value));
        saved = (Array.isArray(raw) ? raw : raw.items || raw.cards || []).map((x) => S.normalizeVocabItem(x, `🤖 ${topic}`)).filter((x) => x.word && x.meaning);
        if (!saved.length) throw new Error('AI không trả về thẻ hợp lệ.');
        S.addCustom(lang, 'vocab', saved);
        out.innerHTML = resultBox(`Đã thêm ${saved.length} thẻ vào chủ đề “🤖 ${topic}”`, saved.map((v) => `<li><b>${esc(v.word)}</b> – ${esc(v.meaning)}</li>`).join(''), '#/flashcards', 'Học ngay');
      } else if (kind === 'reading') {
        const raw = await AI.generateReading(lang, topic, level);
        const r = cleanReading(raw, topic, level);
        S.addCustom(lang, 'reading', [r]);
        out.innerHTML = resultBox(`Đã tạo bài đọc “${r.title}”`, `<li>${r.questions.length} câu hỏi trắc nghiệm</li>`, `#/read/${r.id}`, 'Đọc ngay');
      } else if (kind === 'listening') {
        const raw = await AI.generateListening(lang, topic, level);
        saved = (Array.isArray(raw) ? raw : raw.items || []).map(cleanListening).filter(Boolean);
        if (!saved.length) throw new Error('AI không trả về bài nghe hợp lệ.');
        S.addCustom(lang, 'listening', saved);
        out.innerHTML = resultBox(`Đã tạo ${saved.length} bài nghe`, saved.map((x) => `<li>${x.type === 'mcq' ? '🎧' : '✏️'} ${esc(x.text)}</li>`).join(''), '#/listen', 'Luyện nghe');
      } else if (kind === 'wordform') {
        const raw = await AI.generateWordForm(lang, topic, level);
        saved = (Array.isArray(raw) ? raw : raw.items || []).map((x) => cleanWordForm(x, topic)).filter(Boolean);
        if (!saved.length) throw new Error('AI không trả về câu hợp lệ.');
        S.addCustom(lang, 'wordform', saved);
        out.innerHTML = resultBox(`Đã tạo ${saved.length} câu biến đổi từ`, saved.map((x) => `<li>${esc(x.sentence)} (<b>${esc(x.base)}</b>)</li>`).join(''), '#/wordform', 'Làm bài');
      } else {
        const raw = await AI.generateRewrite(lang, topic, level);
        saved = (Array.isArray(raw) ? raw : raw.items || []).map(cleanRewrite).filter(Boolean);
        if (!saved.length) throw new Error('AI không trả về bài tập hợp lệ.');
        S.addCustom(lang, 'rewrite', saved);
        out.innerHTML = resultBox(`Đã tạo ${saved.length} bài viết lại câu`, saved.map((x) => `<li>${esc(x.prompt)}</li>`).join(''), '#/rewrite', 'Làm bài');
      }
      toast('Tạo nội dung thành công!', 'success');
      renderList();
    } catch (e) {
      if (e.name === 'AbortError') return;
      out.innerHTML = `<div class="rounded-2xl bg-rose-50 border border-rose-200 p-4 text-sm text-rose-700">❌ ${esc(e.message)}</div>`;
    } finally {
      go.disabled = false;
    }
  });

  function renderList() {
    const custom = S.state.custom[lang] || {};
    const groups = [['vocab', 'Thẻ từ vựng', (x) => `${x.word} – ${x.meaning}`], ['reading', 'Bài đọc', (x) => x.title], ['listening', 'Bài nghe', (x) => x.text], ['rewrite', 'Viết lại câu', (x) => x.prompt], ['wordform', 'Biến đổi từ', (x) => `${x.sentence} (${x.base})`]];
    const html = groups.filter(([k]) => custom[k]?.length).map(([k, label, fmt]) => `
      <details class="rounded-2xl bg-white border border-slate-100 p-3 mb-2"><summary class="font-semibold text-sm">${label} (${custom[k].length})</summary>
        <ul class="mt-2 divide-y divide-slate-100">${custom[k].map((x) => `<li class="flex items-center gap-2 py-2 text-sm"><span class="flex-1 min-w-0 truncate">${esc(fmt(x))}</span>
          <button type="button" data-del="${k}|${esc(x.id)}" class="w-8 h-8 rounded-full bg-rose-50 text-rose-600">✕</button></li>`).join('')}</ul></details>`).join('');
    $('#ai-list', el).innerHTML = html || '<p class="text-sm text-slate-400">Chưa có nội dung nào.</p>';
    $$('[data-del]', el).forEach((b) => b.addEventListener('click', () => {
      const [k, ...rest] = b.dataset.del.split('|');
      S.removeCustom(lang, k, rest.join('|'));
      renderList();
    }));
  }
  renderList();
}

const resultBox = (title, listHtml, href, cta) => `
  <div class="rounded-3xl bg-emerald-50 border border-emerald-200 p-4 pop">
    <p class="font-bold text-emerald-800">✓ ${esc(title)}</p>
    <ul class="mt-2 text-sm text-slate-700 space-y-1 max-h-60 overflow-y-auto">${listHtml}</ul>
    <a href="${href}" class="mt-3 h-11 rounded-2xl bg-emerald-600 text-white font-semibold grid place-items-center">${esc(cta)} →</a>
  </div>`;

const clampInt = (n, min, max) => Math.min(max, Math.max(min, Number.parseInt(n, 10) || 0));
function cleanQuestions(list) {
  return (Array.isArray(list) ? list : []).filter((q) => q && q.q && Array.isArray(q.options) && q.options.length >= 2).map((q) => ({
    q: String(q.q), options: q.options.slice(0, 4).map(String), answer: clampInt(q.answer, 0, Math.min(3, q.options.length - 1)), explain: String(q.explain || ''),
  }));
}
function cleanWordForm(x, topic) {
  if (!x || typeof x !== 'object') return null;
  let sentence = String(x.sentence || '').trim().replace(/_{2,}/g, '___');
  const answers = (Array.isArray(x.answers) ? x.answers : [x.answer]).map((a) => String(a ?? '').trim()).filter(Boolean).slice(0, 4);
  const base = String(x.base || '').trim().toUpperCase();
  if (!sentence || !base || !answers.length || (sentence.match(/___/g) || []).length !== 1) return null;
  return {
    id: uid('ai-wf'), sentence, base, answers, need: String(x.need || 'Dạng đúng của từ'), rule: String(x.rule || ''),
    family: String(x.family || ''), group: `🤖 ${topic}`, ai: true,
  };
}
function cleanReading(r, topic, level) {
  const questions = cleanQuestions(r?.questions);
  if (!r?.text || !questions.length) throw new Error('AI trả về bài đọc không hợp lệ, hãy thử lại.');
  return { id: uid('ai-r'), title: String(r.title || topic), level: String(r.level || level), text: String(r.text), translation: String(r.translation || ''), questions, ai: true };
}
function cleanListening(x) {
  if (!x?.text) return null;
  if (x.type === 'mcq' && Array.isArray(x.options) && x.options.length >= 2) {
    return { id: uid('ai-l'), type: 'mcq', text: String(x.text), question: String(x.question || 'Chọn đáp án đúng'), options: x.options.slice(0, 4).map(String), answer: clampInt(x.answer, 0, Math.min(3, x.options.length - 1)), explanation: String(x.explanation || ''), ai: true };
  }
  return { id: uid('ai-l'), type: 'dictation', text: String(x.text), ai: true };
}
function cleanRewrite(x) {
  const answers = Array.isArray(x?.answers) ? x.answers.map(String).filter(Boolean) : [];
  if (!x?.prompt || !answers.length) return null;
  return { id: uid('ai-w'), prompt: String(x.prompt), instruction: String(x.instruction || 'Viết lại câu'), answers, hint: String(x.hint || ''), explanation: String(x.explanation || ''), ai: true };
}

/* =============================== ÔN TẬP (SRS) =============================== */
let reviewSession = null;
const REVIEWERS = {
  vocab: (el, item, key, done) => renderVocabQuiz(el, item, key, done),
  rewrite: (el, item, key, done) => renderRewriteItem(el, item, done),
  wordform: (el, item, key, done) => renderWordFormItem(el, item, done),
  listen: (el, item, key, done) => renderListenItem(el, item, done),
  read: (el, item, key, done) => renderReadQuestion(el, item, done),
  speak: (el, item, key, done) => renderSpeakItem(el, item, done),
};

function viewReview(el) {
  const lang = S.currentLang();
  if (reviewSession && reviewSession.lang !== lang) reviewSession = null;
  if (reviewSession) return renderReviewItem(el);

  const due = S.dueKeys();
  const st = S.srsStats();
  const byKind = due.reduce((acc, k) => { const kd = k.split('|')[1]; acc[kd] = (acc[kd] || 0) + 1; return acc; }, {});
  const maxF = Math.max(1, ...st.forecast);
  const dayLabel = (i) => (i === 0 ? 'Nay' : i === 1 ? 'Mai' : new Date(Date.now() + i * 86400000).toLocaleDateString('vi-VN', { weekday: 'short' }));
  el.innerHTML = `
    <section class="rounded-3xl bg-gradient-to-br from-rose-500 to-orange-500 text-white p-5 shadow-lg shadow-rose-200 text-center">
      <p class="text-sm text-rose-100">Cần ôn hôm nay</p>
      <p class="text-6xl font-extrabold mt-1">${due.length}</p>
      <div class="flex flex-wrap justify-center gap-1.5 mt-3">${Object.entries(byKind).map(([k, n]) => `<span class="text-xs bg-white/20 rounded-full px-2.5 py-1">${KIND_LABELS[k] || k}: ${n}</span>`).join('')}</div>
      <button type="button" id="rv-start" ${due.length ? '' : 'disabled'} class="mt-5 w-full h-12 rounded-2xl bg-white text-rose-600 font-bold disabled:opacity-60">${due.length ? `Bắt đầu ôn (${Math.min(due.length, S.settings().reviewLimit)} mục)` : 'Chưa có mục đến hạn'}</button>
    </section>
    <section class="mt-4 rounded-3xl bg-white p-4 shadow-sm border border-slate-100">
      <h3 class="font-bold text-slate-700">📅 Dự báo 7 ngày</h3>
      <div class="mt-3 flex items-end gap-2 h-32">${st.forecast.map((n, i) => `
        <div class="flex-1 flex flex-col items-center justify-end h-full gap-1"><span class="text-xs font-semibold text-slate-600">${n || ''}</span>
          <div class="w-full rounded-t-lg ${i === 0 ? 'bg-rose-400' : 'bg-indigo-300'}" style="height:${Math.max(4, (n / maxF) * 90)}%"></div>
          <span class="text-[11px] text-slate-500">${dayLabel(i)}</span></div>`).join('')}</div>
      <div class="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
        <div class="rounded-2xl bg-slate-50 py-2"><b class="block text-lg">${st.total}</b><span class="text-slate-500 text-xs">tổng mục</span></div>
        <div class="rounded-2xl bg-amber-50 py-2"><b class="block text-lg">${st.learning}</b><span class="text-slate-500 text-xs">đang học</span></div>
        <div class="rounded-2xl bg-emerald-50 py-2"><b class="block text-lg">${st.mature}</b><span class="text-slate-500 text-xs">đã thuộc (≥21 ngày)</span></div>
      </div>
    </section>
    <details class="mt-4 rounded-3xl bg-white p-4 border border-slate-100 text-sm text-slate-600">
      <summary class="font-semibold text-slate-700">ℹ️ Cách hoạt động</summary>
      <ul class="mt-2 space-y-1.5 list-disc ml-5">
        <li>Mỗi từ/câu bạn học hoặc làm bài sẽ được xếp lịch theo thuật toán SM-2 rút gọn.</li>
        <li>Trả lời đúng → khoảng cách ôn tăng dần (1 → 6 → 15 ngày...).</li>
        <li>Trả lời sai → hiện ngay phần <b>Học lại</b>, câu đó quay lại sau 3 câu và được lưu vào trang Lỗi sai.</li>
      </ul>
    </details>`;
  $('#rv-start', el).addEventListener('click', () => {
    reviewSession = { lang, queue: S.dueKeys().slice(0, S.settings().reviewLimit), pos: 0, ok: 0, bad: 0, failed: new Set() };
    renderReviewItem(el);
  });
}

function renderReviewItem(el) {
  const s = reviewSession;
  const lang = S.currentLang();
  if (s.pos >= s.queue.length) {
    const total = s.ok + s.bad;
    el.innerHTML = `<div class="text-center py-8"><div class="text-6xl">🏆</div><p class="text-2xl font-bold mt-3">Hoàn thành phiên ôn tập!</p>
      <div class="grid grid-cols-2 gap-3 mt-6"><div class="rounded-3xl bg-emerald-50 p-4"><p class="text-3xl font-extrabold text-emerald-600">${s.ok}</p><p class="text-sm text-slate-500">lượt đúng</p></div>
      <div class="rounded-3xl bg-rose-50 p-4"><p class="text-3xl font-extrabold text-rose-600">${s.bad}</p><p class="text-sm text-slate-500">lượt sai (đã học lại)</p></div></div>
      <p class="text-sm text-slate-500 mt-4">Tỉ lệ đúng: ${total ? Math.round((s.ok / total) * 100) : 0}%</p>
      <div class="grid gap-2 mt-6">${btn('Về trang ôn tập', 'data-finish', 'primary', 'w-full')}${s.bad ? '<a href="#/mistakes" class="h-12 rounded-2xl bg-amber-50 text-amber-800 font-semibold grid place-items-center">Xem lỗi sai & cách sửa</a>' : ''}</div></div>`;
    $('[data-finish]', el).addEventListener('click', () => { reviewSession = null; rerender(); });
    updateHeader();
    return;
  }
  const key = s.queue[s.pos];
  const kind = key.split('|')[1];
  const item = S.resolveKey(key);
  if (!item || !REVIEWERS[kind]) { delete S.state.srs[key]; S.save(); s.pos++; return renderReviewItem(el); }

  el.innerHTML = `
    <div class="flex items-center gap-3 mb-2">
      <button type="button" data-quit class="w-9 h-9 rounded-full bg-slate-200 text-slate-600" aria-label="Thoát">✕</button>
      <div class="flex-1">${progressBar(s.pos, s.queue.length, 'bg-rose-500')}</div>
      <span class="text-sm font-semibold text-slate-500">${s.pos + 1}/${s.queue.length}</span>
    </div>
    <div class="flex items-center justify-between mb-3">${chip(KIND_LABELS[kind], KIND_COLORS[kind])}
      <span class="text-xs text-slate-500">✓ ${s.ok} · ✗ ${s.bad}${s.failed.has(key) ? ' · <b class="text-amber-600">đang học lại</b>' : ''}</span></div>
    <div id="rv-item"></div>
    <div id="rv-after" class="mt-3"></div>`;
  $('[data-quit]', el).addEventListener('click', () => {
    if (confirm('Thoát phiên ôn tập? Kết quả các câu đã làm vẫn được lưu.')) { reviewSession = null; rerender(); }
  });

  const after = $('#rv-after', el);
  const next = () => { s.pos++; renderReviewItem(el); window.scrollTo(0, 0); };
  REVIEWERS[kind]($('#rv-item', el), item, key, (ok, info = {}) => {
    if (ok) {
      const q = info.quality ?? (s.failed.has(key) ? 3 : 4);
      S.grade(key, q);
      if (q >= 3) S.markCorrect(key);
      s.ok++;
      after.innerHTML = btn('Tiếp tục →', 'data-next', 'success', 'w-full');
    } else {
      S.grade(key, 1);
      if (info.mistake) S.logMistake(lang, info.mistake);
      s.bad++;
      s.failed.add(key);
      s.queue.splice(Math.min(s.pos + 4, s.queue.length), 0, key);
      after.innerHTML = `
        <div class="rounded-3xl border-2 border-amber-300 bg-amber-50 p-4 pop">
          <p class="font-bold text-amber-800">📚 Học lại ngay phần này</p>
          <p class="text-sm text-amber-700 mb-3">Xem kỹ nội dung dưới đây. Câu này sẽ quay lại sau 3 câu nữa – bạn phải trả lời đúng mới hoàn thành.</p>
          ${relearnHtml(kind, item)}
        </div>
        ${btn('Tôi đã học lại – tiếp tục', 'data-next', 'primary', 'w-full mt-3')}`;
      if (kind === 'vocab') say(item.word);
    }
    updateHeader();
    $('[data-next]', after).addEventListener('click', next);
    after.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

/* =============================== LỖI SAI =============================== */
function viewMistakes(el) {
  const lang = S.currentLang();
  let filter = 'open';
  const render = () => {
    const all = S.mistakesFor(lang);
    const list = all.filter((m) => (filter === 'all' ? true : filter === 'open' ? !m.resolved : m.resolved));
    const analysis = S.state.analysis[lang];
    const openCount = all.filter((m) => !m.resolved).length;
    el.innerHTML = `
      ${segmented([['open', `Chưa sửa (${openCount})`], ['resolved', `Đã sửa (${all.length - openCount})`], ['all', `Tất cả (${all.length})`]], filter, 'data-f')}
      ${all.length ? `<div class="rounded-3xl bg-white p-4 shadow-sm border border-slate-100 mb-3">
        <div class="flex items-center gap-3"><span class="text-3xl">🤖</span>
          <div class="flex-1"><p class="font-bold">Phân tích lỗi bằng AI</p><p class="text-xs text-slate-500">Nhóm lỗi, tìm nguyên nhân & lộ trình khắc phục</p></div></div>
        ${btn(AI.hasKey() ? 'Phân tích ngay' : 'Cần API Key (Cài đặt)', `data-analyze ${AI.hasKey() ? '' : 'disabled'}`, 'soft', 'w-full mt-3')}
        <div id="an-out">${analysis ? analysisHtml(analysis) : ''}</div></div>` : ''}
      <div class="grid gap-3">${list.length ? list.map(mistakeCard).join('') : emptyState(filter === 'open' ? '🎉' : '📭', filter === 'open' ? 'Không còn lỗi nào cần sửa!' : 'Chưa có dữ liệu', 'Lỗi trong bài tập, ôn tập, phát âm sẽ tự động được lưu ở đây.')}</div>`;

    $$('[data-f]', el).forEach((b) => b.addEventListener('click', () => { filter = b.dataset.f; render(); }));
    $('[data-analyze]', el)?.addEventListener('click', async (e) => {
      const b = e.currentTarget;
      const target = all.filter((m) => !m.resolved).length ? all.filter((m) => !m.resolved) : all;
      b.disabled = true;
      $('#an-out', el).innerHTML = spinner('Gemini đang phân tích ' + target.length + ' lỗi...');
      try {
        const data = await AI.analyzeMistakes(lang, target);
        S.state.analysis[lang] = { at: Date.now(), data };
        S.save();
        render();
      } catch (err) {
        $('#an-out', el).innerHTML = `<p class="mt-3 text-sm text-rose-600">❌ ${esc(err.message)}</p>`;
        b.disabled = false;
      }
    });
    $$('[data-act]', el).forEach((b) => b.addEventListener('click', async () => {
      const { act, key } = b.dataset;
      const m = S.state.mistakes[key];
      if (!m) return;
      if (act === 'redo') { S.makeDueNow(key); reviewSession = null; toast('Đã thêm vào lượt ôn tập hôm nay', 'success'); location.hash = '#/review'; return; }
      if (act === 'resolve') { S.updateMistake(key, { resolved: !m.resolved }); render(); return; }
      if (act === 'del') { if (confirm('Xóa lỗi này khỏi danh sách?')) { S.deleteMistake(key); render(); } return; }
      if (act === 'ai') {
        b.disabled = true; b.textContent = '⏳ Đang hỏi AI...';
        try {
          const r = await AI.explainMistake(lang, m);
          const text = [`**Vì sao sai:** ${r.why || ''}`, `**Quy tắc:** ${r.rule || ''}`, `**Mẹo nhớ:** ${r.tip || ''}`, ...(Array.isArray(r.examples) && r.examples.length ? ['**Ví dụ đúng:**', ...r.examples.map((x) => `- ${x}`)] : [])].join('\n');
          S.updateMistake(key, { ai: text });
          render();
        } catch (err) { toast(err.message, 'error', 4000); b.disabled = false; b.textContent = '🤖 Giải thích'; }
      }
    }));
  };
  render();
}

function mistakeCard(m) {
  const sb = (act, label, cls = 'bg-slate-100 text-slate-700') => `<button type="button" data-act="${act}" data-key="${esc(m.key)}" class="h-9 px-3 rounded-xl text-sm font-semibold ${cls} disabled:opacity-50">${label}</button>`;
  return `<article class="rounded-3xl bg-white p-4 shadow-sm border border-slate-100 ${m.resolved ? 'opacity-75' : ''}">
    <div class="flex flex-wrap items-center gap-2 text-xs">${chip(KIND_LABELS[m.kind] || m.kind, KIND_COLORS[m.kind])}
      <span class="text-slate-400">Sai ${m.count} lần · ${fmtDate(m.lastAt)}</span>${m.resolved ? chip('✓ Đã khắc phục', 'bg-emerald-100 text-emerald-700') : ''}</div>
    <p class="mt-2 font-semibold text-slate-900">${esc(m.prompt)}</p>
    <div class="mt-2 grid gap-1 text-sm">
      <p><span class="text-slate-500">Bạn trả lời:</span> <span class="text-rose-600 font-medium line-through decoration-rose-300">${esc(m.userAnswer || '(trống)')}</span></p>
      <p><span class="text-slate-500">Đáp án đúng:</span> <span class="text-emerald-700 font-semibold">${esc(m.correct)}</span></p>
    </div>
    <div class="mt-3 rounded-2xl bg-slate-50 p-3"><p class="text-xs font-bold text-indigo-700 uppercase mb-1">💬 Nhận xét & cách sửa</p><div class="text-sm text-slate-700">${richText(m.note || '')}</div></div>
    ${m.ai ? `<div class="mt-2 rounded-2xl bg-violet-50 border border-violet-100 p-3"><p class="text-xs font-bold text-violet-700 uppercase mb-1">🤖 AI giải thích</p><div class="text-sm text-slate-700">${richText(m.ai)}</div></div>` : ''}
    <div class="mt-3 flex flex-wrap gap-2">
      ${AI.hasKey() ? sb('ai', '🤖 Giải thích', 'bg-violet-50 text-violet-700') : ''}
      ${sb('redo', '🔁 Ôn lại ngay', 'bg-indigo-50 text-indigo-700')}
      ${sb('resolve', m.resolved ? '↺ Chưa sửa' : '✓ Đã hiểu', 'bg-emerald-50 text-emerald-700')}
      ${sb('del', '🗑', 'bg-rose-50 text-rose-600')}
    </div></article>`;
}

function analysisHtml(a) {
  const d = a.data || {};
  const list = (arr) => (Array.isArray(arr) ? arr : []);
  return `<div class="mt-3 rounded-2xl bg-gradient-to-br from-violet-50 to-indigo-50 border border-violet-100 p-3 pop">
    <p class="text-xs text-slate-400">Phân tích lúc ${new Date(a.at).toLocaleString('vi-VN')}</p>
    ${d.summary ? `<p class="mt-1 text-sm text-slate-800">${richText(d.summary)}</p>` : ''}
    ${list(d.patterns).map((p) => `<div class="mt-3 bg-white rounded-2xl p-3">
      <p class="font-semibold text-slate-900">🔸 ${esc(p.title)}</p>
      <p class="text-sm text-slate-600 mt-1">${richText(p.explanation || '')}</p>
      <p class="text-sm text-emerald-700 mt-1">✔ ${richText(p.fix || '')}</p>
      ${list(p.examples).map((e) => `<p class="text-sm text-slate-500 italic">• ${esc(e)}</p>`).join('')}</div>`).join('')}
    ${list(d.tips).length ? `<p class="mt-3 font-semibold text-sm">💡 Mẹo</p><ul class="text-sm list-disc ml-5 text-slate-700">${list(d.tips).map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
    ${list(d.plan).length ? `<p class="mt-3 font-semibold text-sm">🗓️ Lộ trình</p><ul class="text-sm list-disc ml-5 text-slate-700">${list(d.plan).map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
  </div>`;
}

/* =============================== CÀI ĐẶT =============================== */
function viewSettings(el) {
  const st = S.settings();
  const cfg = S.langCfg();
  const storageKB = Math.round((localStorage.getItem('polyglot-pwa-v1') || '').length / 1024);
  el.innerHTML = `
    <section class="rounded-3xl bg-white p-4 shadow-sm border border-slate-100">
      <h3 class="font-bold">🤖 Gemini API</h3>
      <p class="text-xs text-slate-500 mt-1">Lấy key miễn phí tại <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener" class="text-indigo-600 underline">aistudio.google.com/apikey</a>. Key chỉ lưu trên thiết bị này (localStorage) và chỉ gửi tới máy chủ Google.</p>
      <label class="block mt-3 text-sm font-semibold text-slate-600">API Key</label>
      <div class="mt-1 flex gap-2">
        <input id="st-key" type="password" value="${esc(st.apiKey)}" class="flex-1 min-w-0 h-12 rounded-xl border border-slate-200 px-3 text-[16px] font-mono" placeholder="AIza..." autocomplete="off" spellcheck="false">
        <button type="button" id="st-eye" class="w-12 h-12 rounded-xl bg-slate-100">👁</button>
      </div>
      <label class="block mt-3 text-sm font-semibold text-slate-600">Model</label>
      <div class="mt-1 flex gap-2">
        <select id="st-model-sel" class="flex-1 min-w-0 h-12 rounded-xl border border-slate-200 bg-white px-3 text-[15px]"></select>
        <button type="button" id="st-models-load" class="w-12 h-12 rounded-xl bg-slate-100 text-lg" aria-label="Lấy danh sách model">↻</button>
      </div>
      <input id="st-model" value="${esc(st.model)}" class="hidden mt-2 w-full h-12 rounded-xl border border-slate-200 px-3 text-[16px] font-mono" placeholder="Nhập tên model, vd: gemini-3.8-flash" autocomplete="off" spellcheck="false">
      <p id="st-model-note" class="text-xs text-slate-500 mt-1">Mặc định <b>${esc(S.DEFAULT_MODEL)}</b> – bí danh luôn trỏ tới bản Flash mới nhất của Google. Chạm ↻ để lấy danh sách model mà key của bạn dùng được.</p>
      <div class="grid grid-cols-2 gap-2 mt-3">${btn('Lưu', 'id="st-save"')}${btn('Kiểm tra key', 'id="st-test"', 'ghost')}</div>
      ${st.apiKey ? btn('Xóa API Key khỏi thiết bị', 'id="st-clear"', 'danger', 'w-full mt-2') : ''}
    </section>

    <section class="mt-3 rounded-3xl bg-white p-4 shadow-sm border border-slate-100">
      <h3 class="font-bold">🔊 Giọng đọc & phát âm (${cfg.flag} ${esc(cfg.name)})</h3>
      <p class="text-xs mt-1 ${ttsSupported() ? 'text-emerald-600' : 'text-rose-600'}">Đọc văn bản (TTS): ${ttsSupported() ? 'hỗ trợ' : 'không hỗ trợ'} · Nhận dạng giọng nói: <span class="${sttSupported() ? 'text-emerald-600' : 'text-rose-600'}">${sttSupported() ? 'hỗ trợ' : 'không hỗ trợ'}</span></p>
      <label class="block mt-3 text-sm font-semibold text-slate-600">Giọng đọc</label>
      <select id="st-voice" class="mt-1 w-full h-12 rounded-xl border border-slate-200 bg-white px-3"></select>
      <p id="st-voice-note" class="text-xs text-slate-500 mt-1"></p>
      <label class="block mt-3 text-sm font-semibold text-slate-600">Tốc độ đọc: <span id="st-rate-v">${st.rate}</span></label>
      <input id="st-rate" type="range" min="0.5" max="1.3" step="0.05" value="${st.rate}" class="w-full accent-indigo-600">
      <label class="block mt-3 text-sm font-semibold text-slate-600">Ngưỡng đạt phát âm: <span id="st-th-v">${st.passThreshold}%</span></label>
      <input id="st-th" type="range" min="60" max="95" step="5" value="${st.passThreshold}" class="w-full accent-indigo-600">
      ${btn('🔊 Nghe thử', 'id="st-try"', 'soft', 'w-full mt-2')}
    </section>

    <section class="mt-3 rounded-3xl bg-white p-4 shadow-sm border border-slate-100">
      <h3 class="font-bold">🔁 Ôn tập</h3>
      <label class="block mt-2 text-sm font-semibold text-slate-600">Số mục tối đa mỗi phiên</label>
      <select id="st-limit" class="mt-1 w-full h-12 rounded-xl border border-slate-200 bg-white px-3">${[20, 40, 60, 100, 200].map((n) => `<option ${n === st.reviewLimit ? 'selected' : ''}>${n}</option>`).join('')}</select>
    </section>

    <section class="mt-3 rounded-3xl bg-white p-4 shadow-sm border border-slate-100">
      <h3 class="font-bold">💾 Sao lưu dữ liệu</h3>
      <p class="text-xs text-slate-500 mt-1">Dữ liệu đang dùng ~${storageKB} KB trên thiết bị. Hãy sao lưu định kỳ – xóa dữ liệu trình duyệt sẽ mất tiến độ.</p>
      <label class="flex items-center gap-2 mt-3 text-sm"><input id="st-inc-key" type="checkbox" class="w-4 h-4 accent-indigo-600"> Kèm API Key trong file sao lưu</label>
      <div class="grid grid-cols-2 gap-2 mt-3">${btn('⬇️ Xuất JSON', 'id="st-export"', 'soft')}${btn('⬆️ Nhập JSON', 'id="st-import"', 'ghost')}</div>
      <input id="st-file" type="file" accept="application/json,.json" class="hidden">
      ${btn('Xóa toàn bộ tiến độ học', 'id="st-reset"', 'danger', 'w-full mt-2')}
    </section>
    <div id="install-slot"></div>
    <p class="text-center text-xs text-slate-400 mt-6">Polyglot PWA v${APP_VERSION} · Dữ liệu lưu cục bộ, không cần máy chủ</p>`;

  const keyInput = $('#st-key', el);
  $('#st-eye', el).addEventListener('click', () => { keyInput.type = keyInput.type === 'password' ? 'text' : 'password'; });
  // --- Chọn model: danh sách lấy trực tiếp từ Google theo key ---
  const modelSel = $('#st-model-sel', el);
  const modelInput = $('#st-model', el);
  const MANUAL = '__manual__';
  const fillModels = (models = []) => {
    const cur = S.settings().model;
    const ids = models.map((m) => m.id);
    const base = [S.DEFAULT_MODEL, 'gemini-flash-lite-latest'];
    const all = [...new Set([...base, ...ids, ...(cur && !ids.includes(cur) && !base.includes(cur) ? [cur] : [])])];
    const label = (id) => {
      const m = models.find((x) => x.id === id);
      if (id === S.DEFAULT_MODEL) return `${id} (khuyên dùng – Flash mới nhất)`;
      if (id === 'gemini-flash-lite-latest') return `${id} (nhanh, tiết kiệm)`;
      return m?.label ? `${id} – ${m.label}` : id;
    };
    modelSel.innerHTML = all.map((id) => `<option value="${esc(id)}" ${id === cur ? 'selected' : ''}>${esc(label(id))}</option>`).join('')
      + `<option value="${MANUAL}">✏️ Nhập tên model khác...</option>`;
    modelInput.classList.add('hidden');
  };
  const loadModels = async (silent) => {
    if (!keyInput.value.trim()) { if (!silent) toast('Hãy nhập API Key trước', 'warn'); return; }
    S.setSetting('apiKey', keyInput.value.trim());
    const b = $('#st-models-load', el);
    b.disabled = true; b.textContent = '⏳';
    try {
      const models = await AI.listModels({ force: true });
      fillModels(models);
      $('#st-model-note', el).innerHTML = `Key của bạn dùng được <b>${models.length}</b> model. Model đang dùng: <b>${esc(S.settings().model)}</b>.`;
      if (!silent) toast(`Đã tải ${models.length} model khả dụng`, 'success');
    } catch (err) {
      if (!silent) toast(err.message, 'error', 5000);
    } finally { b.disabled = false; b.textContent = '↻'; }
  };
  fillModels();
  if (st.apiKey && navigator.onLine) loadModels(true);
  $('#st-models-load', el).addEventListener('click', () => loadModels(false));
  modelSel.addEventListener('change', () => {
    if (modelSel.value === MANUAL) { modelInput.classList.remove('hidden'); modelInput.value = ''; modelInput.focus(); return; }
    modelInput.classList.add('hidden');
    S.setSetting('model', modelSel.value);
    toast(`Đã chọn model ${modelSel.value}`, 'success');
  });

  const saveAI = () => {
    S.setSetting('apiKey', keyInput.value.trim());
    const manual = !modelInput.classList.contains('hidden') && modelInput.value.trim();
    S.setSetting('model', manual || (modelSel.value !== MANUAL && modelSel.value) || S.DEFAULT_MODEL);
  };
  $('#st-save', el).addEventListener('click', () => { saveAI(); toast('Đã lưu cài đặt AI', 'success'); });
  $('#st-clear', el)?.addEventListener('click', () => { S.setSetting('apiKey', ''); toast('Đã xóa API Key', 'success'); rerender(); });
  $('#st-test', el).addEventListener('click', async (e) => {
    saveAI();
    const b = e.currentTarget; b.disabled = true; b.textContent = '⏳ Đang kiểm tra...';
    try {
      const r = await AI.testKey();
      fillModels(r.models);
      toast(r.switchedFrom
        ? `✓ Key hoạt động! Model "${r.switchedFrom}" không còn – đã chuyển sang ${r.model}`
        : `✓ Key hoạt động với model ${r.model}`, 'success', 5000);
    } catch (err) { toast(err.message, 'error', 6000); }
    finally { b.disabled = false; b.textContent = 'Kiểm tra key'; }
  });

  const voiceSel = $('#st-voice', el);
  const fillVoices = () => {
    const voices = voicesFor(cfg.tts);
    voiceSel.innerHTML = `<option value="">Tự động (giọng tốt nhất)</option>` + voices.map((v) => `<option value="${esc(v.name)}" ${st.voices?.[cfg.code] === v.name ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('');
    $('#st-voice-note', el).textContent = voices.length ? `${voices.length} giọng khả dụng.` : `Chưa thấy giọng ${cfg.name}. Trên Android: Cài đặt → Hệ thống → Ngôn ngữ → Đầu ra chuyển văn bản thành giọng nói → Google → cài dữ liệu giọng nói.`;
  };
  fillVoices();
  if (window.speechSynthesis) {
    speechSynthesis.addEventListener('voiceschanged', fillVoices);
    onCleanup(() => speechSynthesis.removeEventListener('voiceschanged', fillVoices));
  }
  voiceSel.addEventListener('change', () => { st.voices = { ...(st.voices || {}), [cfg.code]: voiceSel.value }; S.save(); });
  $('#st-rate', el).addEventListener('input', (e) => { $('#st-rate-v', el).textContent = e.target.value; S.setSetting('rate', Number(e.target.value)); });
  $('#st-th', el).addEventListener('input', (e) => { $('#st-th-v', el).textContent = e.target.value + '%'; S.setSetting('passThreshold', Number(e.target.value)); });
  $('#st-try', el).addEventListener('click', () => say(cfg.pronunciation[0]?.text || cfg.vocab[0]?.word || 'Hello'));
  $('#st-limit', el).addEventListener('change', (e) => S.setSetting('reviewLimit', Number(e.target.value)));

  $('#st-export', el).addEventListener('click', () => {
    download(`polyglot-backup-${todayKey()}.json`, S.exportData($('#st-inc-key', el).checked));
    toast('Đã xuất file sao lưu', 'success');
  });
  $('#st-import', el).addEventListener('click', () => $('#st-file', el).click());
  $('#st-file', el).addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      S.importData(await file.text());
      reviewSession = null;
      toast('Đã khôi phục dữ liệu!', 'success');
      rerender();
    } catch (err) { toast('Nhập thất bại: ' + err.message, 'error', 5000); }
  });
  $('#st-reset', el).addEventListener('click', () => {
    if (!confirm('Xóa TOÀN BỘ tiến độ, lịch ôn, lỗi sai và nội dung AI đã tạo? (API Key được giữ lại). Không thể hoàn tác – hãy xuất sao lưu trước.')) return;
    S.resetAll();
    reviewSession = null;
    toast('Đã xóa dữ liệu học tập', 'success');
    rerender();
  });
  const standalone = matchMedia('(display-mode: standalone)').matches;
  if (!standalone) $('#install-slot', el).replaceChildren(installCard());
}

init();
