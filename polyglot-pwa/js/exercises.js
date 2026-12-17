/* =========================================================================
 * exercises.js — Bộ hiển thị & chấm bài dùng chung cho màn luyện tập và
 * phiên ôn tập SRS: từ vựng, viết lại câu, nghe, đọc hiểu, nội dung "học lại".
 * Mỗi renderer gọi done(ok, info) đúng MỘT lần khi người dùng trả lời xong.
 * info.mistake: bản ghi lỗi (nếu sai) để lưu vào trang Lỗi sai.
 * ========================================================================= */
import * as S from './store.js';
import * as AI from './gemini.js';
import { esc, shuffle, matchesAny, closest, wordDiff, diffHtml, similarity, normalize } from './util.js';
import { say, speakBtn, btn, spinner, toast, vocabDetailHtml, aiGradeHtml, aiGradeText, mountPronounce, chip } from './ui.js';
import { POS_LABELS } from './data.js';

const cleanWord = (w) => String(w).replace(/^[«"“„(¿¡]+|[.,!?;:…»"”)]+$/g, '');
const optionCls ='w-full text-left rounded-2xl border border-slate-200 bg-white px-4 py-3 text-[15px] font-medium active:bg-slate-50 transition disabled:active:bg-white';
function markOptions(container, correctIdx, chosenIdx) {
  container.querySelectorAll('[data-opt]').forEach((b) => {
    const i = Number(b.dataset.opt);
    b.disabled = true;
    if (i === correctIdx) b.className = optionCls + ' !border-emerald-400 !bg-emerald-50 text-emerald-800';
    else if (i === chosenIdx) b.className = optionCls + ' !border-rose-400 !bg-rose-50 text-rose-700';
    else b.className = optionCls + ' opacity-60';
  });
}

/* ------------------------------ Viết lại câu ------------------------------ */
export function rewriteAnswersHtml(item) {
  return `<div class="mt-3 rounded-2xl bg-white/80 p-3">
    <p class="text-xs font-bold text-slate-500 uppercase">Đáp án đúng</p>
    <ul class="mt-1 space-y-1">${item.answers.map((a) => `<li class="font-semibold text-emerald-700">✓ ${esc(a)}</li>`).join('')}</ul>
    ${item.explanation ? `<p class="mt-2 text-sm text-slate-700">💡 ${esc(item.explanation)}</p>` : ''}</div>`;
}

export function rewriteMistakeNote(item) {
  return [item.explanation && `Giải thích: ${item.explanation}`, item.hint && `Gợi ý: ${item.hint}`, `Yêu cầu: ${item.instruction}`].filter(Boolean).join('\n');
}

/**
 * Chấm bài viết lại câu: khớp đáp án có sẵn → đúng; nếu không và có API Key → Gemini chấm;
 * không có key → so sánh với đáp án gần nhất.
 */
export async function evaluateRewrite(item, answer) {
  const lang = S.currentLang();
  if (matchesAny(answer, item.answers, lang)) {
    return { correct: true, html: `<div class="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 pop"><p class="font-bold text-emerald-700">✓ Chính xác!</p>${item.explanation ? `<p class="text-sm mt-1 text-slate-700">💡 ${esc(item.explanation)}</p>` : ''}</div>` };
  }
  const localWrong = () => {
    const best = closest(answer, item.answers, lang);
    return `<div class="rounded-2xl border border-rose-200 bg-rose-50 p-4 pop">
      <p class="font-bold text-rose-700">✗ Chưa đúng</p>
      <p class="text-sm mt-2 text-slate-600">So với đáp án gần nhất (từ gạch đỏ là chỗ bạn viết sai/thiếu):</p>
      <div class="mt-1">${diffHtml(wordDiff(best.text, answer, lang))}</div>
      ${rewriteAnswersHtml(item)}</div>`;
  };
  if (AI.hasKey()) {
    try {
      const r = await AI.gradeRewrite(lang, item, answer);
      return { correct: !!r.correct, html: aiGradeHtml(r) + (r.correct ? '' : rewriteAnswersHtml(item)), ai: aiGradeText(r) };
    } catch (e) {
      toast(e.message, 'error', 4000);
      return { correct: false, html: localWrong() + '<p class="text-xs text-slate-400 mt-1">AI không phản hồi – đã chấm ngoại tuyến.</p>' };
    }
  }
  return { correct: false, html: localWrong() + '<p class="text-xs text-slate-400 mt-2">Mẹo: thêm Gemini API Key trong Cài đặt để AI chấm linh hoạt các cách viết khác.</p>' };
}

export function renderRewriteItem(el, item, done) {
  el.innerHTML = `
    <div class="rounded-3xl bg-white p-5 shadow-sm border border-slate-100">
      <p class="text-xs font-bold text-slate-400 uppercase">Câu gốc</p>
      <div class="flex gap-2 items-start mt-1"><p class="flex-1 text-xl font-semibold text-slate-900">${esc(item.prompt)}</p>${speakBtn(item.prompt, { size: 'sm' })}</div>
      <p class="mt-3 rounded-xl bg-amber-50 text-amber-800 text-sm px-3 py-2">📝 ${esc(item.instruction)}</p>
      <textarea data-input rows="3" class="mt-3 w-full rounded-2xl border border-slate-200 p-3 text-[16px] focus:outline-none focus:ring-2 focus:ring-indigo-400" placeholder="Nhập câu viết lại..." autocomplete="off" autocapitalize="sentences" spellcheck="false"></textarea>
      <div data-hint class="hidden mt-2 text-sm text-slate-600 bg-slate-50 rounded-xl p-2">💡 ${esc(item.hint || 'Không có gợi ý')}</div>
      <div class="mt-3 grid grid-cols-[auto_1fr] gap-2">${btn('💡 Gợi ý', 'data-hintbtn', 'ghost')}${btn('Kiểm tra', 'data-check')}</div>
    </div>
    <div data-result class="mt-3"></div>`;
  const input = el.querySelector('[data-input]');
  const check = el.querySelector('[data-check]');
  el.querySelector('[data-hintbtn]').addEventListener('click', () => el.querySelector('[data-hint]').classList.toggle('hidden'));
  check.addEventListener('click', async () => {
    const answer = input.value.trim();
    if (!answer) return toast('Hãy nhập câu trả lời', 'warn');
    check.disabled = true; input.disabled = true;
    const result = el.querySelector('[data-result]');
    result.innerHTML = AI.hasKey() && !matchesAny(answer, item.answers, S.currentLang()) ? spinner('Gemini đang chấm bài...') : '';
    const res = await evaluateRewrite(item, answer);
    result.innerHTML = res.html;
    done(res.correct, {
      userAnswer: answer,
      mistake: res.correct ? null : {
        kind: 'rewrite', itemId: item.id, prompt: `${item.prompt} → ${item.instruction}`, userAnswer: answer,
        correct: item.answers[0], note: rewriteMistakeNote(item), ai: res.ai || null,
      },
    });
  });
}

/* -------------------------- Biến đổi từ (word formation) -------------------------- */
const familyWords = (family) => String(family || '').split('·').map((x) => x.replace(/\(.*?\)/g, '').trim()).filter(Boolean);
const capFirst = (item, w) => (w && item.sentence.trimStart().startsWith('___') ? w.charAt(0).toUpperCase() + w.slice(1) : w);
const sentenceHtml = (item, fill, cls) => (fill = capFirst(item, fill), esc(item.sentence).replace('___',
  fill ? `<b class="${cls} underline decoration-2 underline-offset-4">${esc(fill)}</b>` : '<span class="inline-block min-w-[5rem] border-b-2 border-dashed border-violet-400 mx-0.5">&nbsp;</span>'));

export function wordformAnswerHtml(item) {
  return `<div class="rounded-2xl bg-white p-4">
    <p class="text-[17px] leading-relaxed text-slate-800">${sentenceHtml(item, item.answers[0], 'text-emerald-700')}</p>
    ${item.answers.length > 1 ? `<p class="text-xs text-slate-500 mt-1">Cũng chấp nhận: ${item.answers.slice(1).map(esc).join(', ')}</p>` : ''}
    <p class="mt-2 text-sm"><span class="text-slate-500">Cần điền:</span> <b class="text-violet-700">${esc(item.need)}</b></p>
    <p class="mt-1 text-sm text-slate-700">💡 ${esc(item.rule)}</p>
    ${item.family ? `<div class="mt-2"><p class="text-xs font-bold text-violet-700 mb-1">🌳 Họ từ ${esc(item.base)}</p>
      <div class="flex flex-wrap gap-1.5">${String(item.family).split('·').map((x) => x.trim()).filter(Boolean).map((x) => chip(x, 'bg-violet-50 text-violet-800 border border-violet-100')).join(' ')}</div></div>` : ''}
  </div>`;
}

export function renderWordFormItem(el, item, done) {
  const lang = S.currentLang();
  el.innerHTML = `
    <div class="rounded-3xl bg-white p-5 shadow-sm border border-slate-100">
      <p class="text-xs font-bold text-slate-400 uppercase">Điền dạng đúng của từ</p>
      <p class="mt-3 text-[19px] leading-relaxed font-medium text-slate-900">${sentenceHtml(item)}</p>
      <div class="mt-3 flex items-center gap-2"><span class="text-sm text-slate-500">Từ gốc:</span>
        <span class="rounded-xl bg-slate-900 text-white font-bold tracking-wide px-3 py-1">${esc(item.base)}</span>${speakBtn(item.base.toLowerCase(), { size: 'sm' })}</div>
      <input data-input class="mt-3 w-full h-12 rounded-2xl border border-slate-200 px-3 text-[17px] focus:outline-none focus:ring-2 focus:ring-violet-400" placeholder="Nhập từ đã biến đổi..." autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">
      <div data-hint class="hidden mt-2 text-sm text-violet-800 bg-violet-50 rounded-xl p-2">💡 Cần điền: <b>${esc(item.need)}</b></div>
      <div class="mt-3 grid grid-cols-[auto_1fr] gap-2">${btn('💡 Loại từ', 'data-hintbtn', 'ghost')}${btn('Kiểm tra', 'data-check')}</div>
    </div>
    <div data-result class="mt-3"></div>`;
  const input = el.querySelector('[data-input]');
  const check = el.querySelector('[data-check]');
  el.querySelector('[data-hintbtn]').addEventListener('click', () => el.querySelector('[data-hint]').classList.toggle('hidden'));
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); check.click(); } });
  check.addEventListener('click', () => {
    const answer = input.value.trim();
    if (!answer) return toast('Hãy nhập từ cần điền', 'warn');
    check.disabled = true; input.disabled = true;
    const ok = matchesAny(answer, item.answers, lang);
    const result = el.querySelector('[data-result]');
    if (ok) {
      result.innerHTML = `<div class="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 pop">
        <p class="font-bold text-emerald-700">✓ Chính xác!</p>
        <p class="mt-2 text-[17px] text-slate-800">${sentenceHtml(item, item.answers.find((x) => matchesAny(answer, [x], lang)) || answer, 'text-emerald-700')}</p>
        <p class="mt-2 text-sm text-slate-700">💡 ${esc(item.rule)}</p></div>`;
      say(item.sentence.replace('___', capFirst(item, answer)));
      return done(true, { userAnswer: answer });
    }
    // Phân loại lỗi để nhận xét cụ thể
    const best = closest(answer, item.answers, lang);
    const norm = normalize(answer, lang);
    const sameFamily = familyWords(item.family).some((w) => normalize(w, lang) === norm) || norm === normalize(item.base, lang);
    let note;
    if (sameFamily) note = `Đúng gốc từ nhưng SAI ${lang === 'ru' ? 'DẠNG (giống/số/cách)' : 'LOẠI TỪ'}: vị trí này cần ${item.need.toLowerCase()}.`;
    else if (best.score >= 80) note = `Gần đúng – sai chính tả. Viết đúng là “${best.text}”.`;
    else if (lang === 'ru' && (() => { const b = normalize(best.text, lang); let i = 0; while (i < b.length && b[i] === norm[i]) i++; return i >= Math.max(3, b.length - 3); })())
      note = `Đúng từ nhưng SAI ĐUÔI (giống/số/cách): vị trí này cần ${item.need.toLowerCase()} → “${best.text}”.`;
    else if (lang === 'en' && /^(un|in|im|il|ir|dis|non|mis)/i.test(best.text) && !/^(un|in|im|il|ir|dis|non|mis)/i.test(answer)) note = 'Thiếu tiền tố phủ định – đọc kỹ nghĩa của cả câu.';
    else if (lang === 'en' && /s$/i.test(best.text) && normalize(best.text, lang) === norm + 's') note = 'Thiếu đuôi số nhiều -s – xem từ chỉ số lượng trước chỗ trống.';
    else note = `Chưa đúng. Đáp án: “${best.text}”.`;
    result.innerHTML = `<div class="rounded-2xl border border-rose-200 bg-rose-50 p-4 pop">
      <p class="font-bold text-rose-700">✗ ${esc(note)}</p>
      <p class="mt-1 text-sm text-slate-600">Bạn viết: <s class="text-rose-600">${esc(answer)}</s></p>
      <div class="mt-3">${wordformAnswerHtml(item)}</div></div>`;
    done(false, {
      userAnswer: answer,
      mistake: {
        kind: 'wordform', itemId: item.id, prompt: `${item.sentence} (${item.base})`, userAnswer: answer, correct: item.answers[0],
        note: [note, `Cần điền: ${item.need}.`, `Quy tắc: ${item.rule}`, item.family && `Họ từ: ${item.family}`].filter(Boolean).join('\n'),
      },
    });
  });
  setTimeout(() => input.focus({ preventScroll: true }), 50);
}

/* ------------------------------ Bài nghe ------------------------------ */
export function renderListenItem(el, item, done) {
  const lang = S.currentLang();
  let plays = 0;
  const isMcq = item.type === 'mcq';
  el.innerHTML = `
    <div class="rounded-3xl bg-white p-5 shadow-sm border border-slate-100 text-center">
      <p class="text-sm text-slate-500">${isMcq ? 'Nghe và chọn đáp án đúng' : 'Nghe và chép lại chính xác'}</p>
      <div class="flex items-center justify-center gap-3 mt-4">
        <button type="button" data-play class="w-20 h-20 rounded-full bg-sky-500 text-white text-3xl shadow-lg active:scale-95 transition">▶</button>
        <button type="button" data-slow class="w-14 h-14 rounded-full bg-sky-50 text-sky-700 text-xl active:bg-sky-100" aria-label="Nghe chậm">🐢</button>
      </div>
      <p data-plays class="text-xs text-slate-400 mt-2">Chưa nghe</p>
    </div>
    <div class="mt-3" data-body>
      ${isMcq ? `<p class="font-semibold text-slate-800 mb-2">${esc(item.question)}</p>
        <div class="grid gap-2">${item.options.map((o, i) => `<button type="button" data-opt="${i}" class="${optionCls}">${esc(o)}</button>`).join('')}</div>`
      : `<textarea data-input rows="3" class="w-full rounded-2xl border border-slate-200 p-3 text-[16px] focus:outline-none focus:ring-2 focus:ring-sky-400" placeholder="Gõ lại những gì bạn nghe được..." autocomplete="off" spellcheck="false"></textarea>
         ${btn('Kiểm tra', 'data-check', 'primary', 'w-full mt-2')}`}
    </div>
    <div data-result class="mt-3"></div>`;
  const play = (rate) => { plays++; el.querySelector('[data-plays]').textContent = `Đã nghe ${plays} lần`; say(item.text, rate); };
  el.querySelector('[data-play]').addEventListener('click', () => play());
  el.querySelector('[data-slow]').addEventListener('click', () => play(0.6));
  const result = el.querySelector('[data-result]');
  const transcript = `<div class="mt-2 flex gap-2 items-start rounded-2xl bg-slate-50 p-3"><p class="flex-1 text-sm"><span class="text-slate-500">Nội dung:</span> <b>${esc(item.text)}</b></p>${speakBtn(item.text, { size: 'sm' })}</div>`;

  if (isMcq) {
    el.querySelectorAll('[data-opt]').forEach((b) => b.addEventListener('click', () => {
      const chosen = Number(b.dataset.opt);
      const ok = chosen === item.answer;
      markOptions(el, item.answer, chosen);
      result.innerHTML = `<div class="rounded-2xl p-4 pop ${ok ? 'bg-emerald-50 border border-emerald-200' : 'bg-rose-50 border border-rose-200'}">
        <p class="font-bold ${ok ? 'text-emerald-700' : 'text-rose-700'}">${ok ? '✓ Chính xác!' : '✗ Chưa đúng'}</p>
        ${item.explanation ? `<p class="text-sm mt-1">💡 ${esc(item.explanation)}</p>` : ''}${transcript}</div>`;
      done(ok, {
        userAnswer: item.options[chosen],
        mistake: ok ? null : {
          kind: 'listen', itemId: item.id, prompt: `🎧 ${item.question}`, userAnswer: item.options[chosen], correct: item.options[item.answer],
          note: `Nội dung bài nghe: “${item.text}”.\n${item.explanation || ''}\nMẹo: nghe lại ở tốc độ chậm và chú ý từ khóa trong câu hỏi.`,
        },
      });
    }));
  } else {
    const input = el.querySelector('[data-input]');
    const check = el.querySelector('[data-check]');
    check.addEventListener('click', () => {
      const answer = input.value.trim();
      if (!answer) return toast('Hãy nhập những gì bạn nghe được', 'warn');
      check.disabled = true; input.disabled = true;
      const ok = normalize(answer, lang) === normalize(item.text, lang);
      const score = similarity(item.text, answer, lang);
      const diff = wordDiff(item.text, answer, lang);
      const wrongWords = diff.words.filter((w) => !w.ok).map((w) => cleanWord(w.word));
      result.innerHTML = `<div class="rounded-2xl p-4 pop ${ok ? 'bg-emerald-50 border border-emerald-200' : 'bg-rose-50 border border-rose-200'}">
        <div class="flex justify-between items-center"><p class="font-bold ${ok ? 'text-emerald-700' : 'text-rose-700'}">${ok ? '✓ Chép chính xác!' : '✗ Còn lỗi'}</p><span class="font-bold">${score}%</span></div>
        <p class="text-sm text-slate-500 mt-2">Đối chiếu (đỏ = sai/thiếu):</p><div class="mt-1 text-lg">${diffHtml(diff)}</div>${transcript}</div>`;
      done(ok, {
        userAnswer: answer,
        mistake: ok ? null : {
          kind: 'listen', itemId: item.id, prompt: '🎧 Chép chính tả', userAnswer: answer, correct: item.text,
          note: `Độ chính xác ${score}%. Từ sai/thiếu: ${wrongWords.join(', ') || '(thứ tự hoặc từ thừa)'}.\nHãy nghe lại chậm từng cụm, chú ý âm cuối và từ nối.`,
        },
      });
    });
  }
}

/* ------------------------------ Đọc hiểu (1 câu hỏi – dùng khi ôn tập) ------------------------------ */
/** Văn bản bài đọc dạng điền từ: fill=true → điền đáp án đúng; false → hiện (n) ____ */
export function clozeText(passage, fill = false) {
  if (passage.type !== 'cloze') return passage.text;
  return passage.text.replace(/\{(\d+)\}/g, (_, n) => {
    const qq = passage.questions[Number(n) - 1];
    return fill && qq ? qq.options[qq.answer] : `(${n}) ______`;
  });
}

export function renderReadQuestion(el, { passage, question, qi }, done) {
  el.innerHTML = `
    <details ${passage.type === 'cloze' ? 'open' : ''} class="rounded-3xl bg-white p-4 shadow-sm border border-slate-100">
      <summary class="font-semibold text-emerald-700">📖 ${esc(passage.title)} <span class="text-xs text-slate-400">(chạm để xem bài đọc)</span></summary>
      <p class="mt-3 text-[15px] leading-relaxed text-slate-700 whitespace-pre-line">${esc(clozeText(passage))}</p>
    </details>
    <p class="mt-4 font-semibold text-slate-800">${esc(question.q)}</p>
    <div class="grid gap-2 mt-2">${question.options.map((o, i) => `<button type="button" data-opt="${i}" class="${optionCls}">${esc(o)}</button>`).join('')}</div>
    <div data-result class="mt-3"></div>`;
  el.querySelectorAll('[data-opt]').forEach((b) => b.addEventListener('click', () => {
    const chosen = Number(b.dataset.opt);
    const ok = chosen === question.answer;
    markOptions(el, question.answer, chosen);
    el.querySelector('[data-result]').innerHTML = `<div class="rounded-2xl p-3 pop text-sm ${ok ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-800'}">${ok ? '✓ Chính xác!' : '✗ Chưa đúng'} ${esc(question.explain || '')}</div>`;
    done(ok, { userAnswer: question.options[chosen], mistake: ok ? null : readMistake(passage, question, qi, chosen) });
  }));
}

export function readMistake(passage, question, qi, chosen) {
  return {
    kind: 'read', itemId: `${passage.id}#${qi}`, prompt: `📖 ${passage.title}: ${question.q}`,
    userAnswer: question.options[chosen] ?? '(không trả lời)', correct: question.options[question.answer],
    note: `Căn cứ trong bài: ${question.explain || '—'}\nMẹo: tìm từ khóa của câu hỏi trong bài rồi đọc kỹ câu chứa từ khóa đó.`,
  };
}

/* ------------------------------ Từ vựng (ôn tập) ------------------------------ */
const ARTICLES = /^(the|to|a|an|le|la|les|l'|un|une|der|die|das|ein|eine)\s+/;
const stripArticle = (s, lang) => normalize(s, lang).replace(ARTICLES, '').replace(/^l'/, '');

export function renderVocabQuiz(el, item, key, done) {
  const lang = S.currentLang();
  const c = S.content();
  const card = S.getCard(key);
  const typing = card && card.reps >= 2;
  if (!typing) {
    const distractors = shuffle(c.vocab.filter((v) => v.id !== item.id && v.meaning !== item.meaning)).slice(0, 3);
    const options = shuffle([item, ...distractors]);
    el.innerHTML = `
      <div class="rounded-3xl bg-white p-6 shadow-sm border border-slate-100 text-center">
        ${chip(POS_LABELS[item.pos] || item.pos, 'bg-violet-100 text-violet-700')}
        <p class="mt-3 text-4xl font-extrabold text-slate-900">${esc(item.word)}</p>
        <p class="text-slate-500 mt-1">${esc(item.ipa || '')}</p>
        <div class="mt-3">${speakBtn(item.word)}</div>
      </div>
      <p class="mt-4 mb-2 font-semibold text-slate-700">Chọn nghĩa đúng:</p>
      <div class="grid gap-2">${options.map((o, i) => `<button type="button" data-opt="${i}" class="${optionCls}">${esc(o.meaning)}</button>`).join('')}</div>`;
    say(item.word);
    const correctIdx = options.indexOf(item);
    el.querySelectorAll('[data-opt]').forEach((b) => b.addEventListener('click', () => {
      const chosen = Number(b.dataset.opt);
      markOptions(el, correctIdx, chosen);
      const ok = chosen === correctIdx;
      const wrong = options[chosen];
      done(ok, {
        mistake: ok ? null : {
          kind: 'vocab', itemId: item.id, prompt: `${item.word} = ?`, userAnswer: wrong.meaning, correct: item.meaning,
          note: `“${item.word}” nghĩa là “${item.meaning}”. Bạn chọn “${wrong.meaning}” – đó là nghĩa của “${wrong.word}”.\nVí dụ: ${item.example || ''} (${item.exampleVi || ''})`,
        },
      });
    }));
    return;
  }
  el.innerHTML = `
    <div class="rounded-3xl bg-white p-6 shadow-sm border border-slate-100 text-center">
      ${chip(POS_LABELS[item.pos] || item.pos, 'bg-violet-100 text-violet-700')}
      <p class="mt-3 text-2xl font-bold text-indigo-700">${esc(item.meaning)}</p>
      <p class="text-sm text-slate-400 mt-2">Gợi ý: bắt đầu bằng “${esc(item.word.replace(ARTICLES, '').charAt(0))}”, ${item.word.length} ký tự</p>
    </div>
    <input data-input class="mt-4 w-full h-14 rounded-2xl border border-slate-200 px-4 text-xl text-center focus:outline-none focus:ring-2 focus:ring-indigo-400" placeholder="Gõ từ ${esc(S.langCfg().name)}..." autocomplete="off" autocapitalize="none" spellcheck="false">
    ${btn('Kiểm tra', 'data-check', 'primary', 'w-full mt-2')}
    <div data-result class="mt-3"></div>`;
  const input = el.querySelector('[data-input]');
  const check = el.querySelector('[data-check]');
  setTimeout(() => input.focus(), 50);
  const submit = () => {
    const answer = input.value.trim();
    if (!answer) return toast('Hãy nhập từ', 'warn');
    check.disabled = true; input.disabled = true;
    const exact = normalize(answer, lang) === normalize(item.word, lang) || stripArticle(answer, lang) === stripArticle(item.word, lang);
    const near = !exact && similarity(stripArticle(answer, lang), stripArticle(item.word, lang), lang) >= 85;
    const res = el.querySelector('[data-result]');
    res.innerHTML = `<div class="rounded-2xl p-4 pop text-center ${exact || near ? 'bg-emerald-50 border border-emerald-200' : 'bg-rose-50 border border-rose-200'}">
      <p class="font-bold ${exact || near ? 'text-emerald-700' : 'text-rose-700'}">${exact ? '✓ Chính xác!' : near ? '≈ Gần đúng – chú ý chính tả' : '✗ Chưa đúng'}</p>
      <p class="text-2xl font-bold mt-1">${esc(item.word)}</p></div>`;
    say(item.word);
    done(exact || near, {
      quality: exact ? undefined : 3,
      mistake: exact || near ? null : {
        kind: 'vocab', itemId: item.id, prompt: `${item.meaning} → ?`, userAnswer: answer, correct: item.word,
        note: `Từ đúng là “${item.word}” ${item.ipa || ''}. Bạn viết “${answer}”.\nVí dụ: ${item.example || ''}`,
      },
    });
  };
  check.addEventListener('click', submit);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });
}

/* ------------------------------ Phát âm (ôn tập) ------------------------------ */
export function renderSpeakItem(el, item, done) {
  const lang = S.currentLang();
  const box = document.createElement('div');
  box.className = 'rounded-3xl bg-white p-5 shadow-sm border border-slate-100';
  el.innerHTML = '';
  el.appendChild(box);
  let logged = false;
  mountPronounce(box, {
    text: item.text, meaning: item.meaning, ipa: item.ipa,
    onResult: ({ pass, score, heard, attempts, diff }) => {
      if (!pass && !logged) {
        logged = true;
        S.logMistake(lang, speakMistake(item, score, heard, diff));
      }
      if (pass) done(true, { quality: attempts === 1 ? 4 : 2 });
    },
  });
}

export function speakMistake(item, score, heard, diff) {
  const wrong = diff ? diff.words.filter((w) => !w.ok).map((w) => cleanWord(w.word)) : [];
  return {
    kind: 'speak', itemId: item.id, prompt: `🎤 ${item.text}`, userAnswer: heard || '(không nhận được)', correct: item.text,
    note: `Độ khớp ${score}% (cần ≥ ${S.settings().passThreshold}%). Hệ thống nghe thành “${heard}”.\nTừ cần sửa: ${wrong.join(', ') || '—'}.\nCách sửa: nghe mẫu ở tốc độ chậm, đọc tách từng từ rồi ghép cả câu, chú ý trọng âm và âm cuối.`,
  };
}

/* ------------------------------ Nội dung "Học lại ngay" ------------------------------ */
export function relearnHtml(kind, item) {
  const c = S.content();
  switch (kind) {
    case 'vocab':
      return `<div class="rounded-2xl bg-white p-4">${vocabDetailHtml(item)}</div>`;
    case 'rewrite': {
      const g = item.grammar && c.grammar.find((x) => x.id === item.grammar);
      return `${rewriteAnswersHtml(item)}
        ${g ? `<div class="mt-3 rounded-2xl bg-white p-3"><p class="text-xs font-bold text-amber-700 uppercase">Ôn lại ngữ pháp: ${esc(g.title)}</p>
          <p class="text-sm mt-1 text-slate-700">${esc(g.concept)}</p>
          ${g.formula.map(([l, f]) => `<p class="text-xs text-slate-500 mt-2">${esc(l)}</p><p class="formula rounded-lg bg-slate-900 text-emerald-300 px-2 py-1 text-xs">${esc(f)}</p>`).join('')}
          <a href="#/grammar/${esc(g.id)}" class="inline-block mt-2 text-sm text-indigo-600 font-semibold">Xem đầy đủ bài ngữ pháp →</a></div>` : ''}`;
    }
    case 'wordform':
      return wordformAnswerHtml(item);
    case 'listen':
      return `<div class="rounded-2xl bg-white p-4">
        <div class="flex gap-2 items-start"><p class="flex-1 text-lg font-semibold">${esc(item.text)}</p>${speakBtn(item.text)}${speakBtn(item.text, { rate: 0.6, size: 'sm' })}</div>
        ${item.type === 'mcq' ? `<p class="text-sm mt-2">Đáp án đúng: <b class="text-emerald-700">${esc(item.options[item.answer])}</b></p><p class="text-sm text-slate-600 mt-1">${esc(item.explanation || '')}</p>` : '<p class="text-sm text-slate-600 mt-2">Nghe lại 2–3 lần và đọc to theo để nhớ cách viết.</p>'}</div>`;
    case 'read':
      return `<div class="rounded-2xl bg-white p-4 text-sm">
        <p class="font-semibold">${esc(item.question.q)}</p>
        <p class="mt-1">Đáp án: <b class="text-emerald-700">${esc(item.question.options[item.question.answer])}</b></p>
        <p class="mt-1 text-slate-600">💡 ${esc(item.question.explain || '')}</p>
        <p class="mt-3 leading-relaxed text-slate-700 whitespace-pre-line">${esc(clozeText(item.passage, true))}</p></div>`;
    default:
      return '';
  }
}
