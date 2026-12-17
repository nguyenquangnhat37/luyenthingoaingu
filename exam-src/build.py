"""
build.py — Chuyển "spec" đề thi (specs/*.py) thành JSON cho app (polyglot-pwa/exams/).

Mỗi spec là một file Python gọi các hàm dưới đây; câu hỏi và bài đọc được lấy thẳng
từ văn bản trích từ PDF (text/*.txt) theo số dòng, để không gõ lại đề.

Chạy:  python build.py            (dựng tất cả)
       python build.py hp-2026    (dựng một đề)
"""
import json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'polyglot-pwa', 'exams')
WARN = []

# ----------------------------------------------------------------- văn bản
_lines = []
FOOTER = re.compile(r'^(?:Trang|Page|Tr\.)\s*\d+\s*(?:/\s*\d+)?$|^-?\s*\d+\s*-?$|^-+\s*HẾT\s*-+$', re.I)

def source(filename):
    global _lines
    _lines = open(os.path.join(HERE, 'text', filename), encoding='utf-8').read().split('\n')

def clean(s):
    s = s.replace('\u200b', ' ').replace('\xa0', ' ').replace('﻿', '').replace('\t', ' ')
    s = re.sub(r'[ ]{2,}', ' ', s)
    return s.strip()

def raw(a, b):
    """Các dòng a..b (đánh số từ 1 như khi Read), bỏ dòng trống và dòng ===== PAGE."""
    out = []
    for ln in _lines[a - 1:b]:
        if ln.startswith('===== PAGE'):
            continue
        c = clean(ln)
        if c and not FOOTER.match(c):
            out.append(c)
    return out

def T(a, b):
    """Một đoạn văn: nối các dòng a..b thành một đoạn."""
    s = ' '.join(raw(a, b))
    s = re.sub(r'\s+([,.;:!?])', r'\1', s)
    return re.sub(r'\s{2,}', ' ', s).strip()

def P(*paras):
    """Nhiều đoạn văn, ngăn bằng dòng trống."""
    return '\n\n'.join(p for p in paras if p)

# ----------------------------------------------------------------- tách câu hỏi
QRE = re.compile(r'(?:Question|Câu)\s*(\d+)\s*[.:]?\s*', re.I)
ORE = re.compile(r'(?:(?<=\s)|^)([A-D])\s*[.)]\s+')

def _split_questions(text, first=None, count=None):
    """Tách câu theo số thứ tự liên tiếp: 'Question 21.' / 'Câu 21:' / '21.' ..."""
    if first is None:
        m = re.search(r'(?:Question|Câu)?\s*(\d{1,3})\s*[.:)]', text, re.I)
        first = int(m.group(1))
    pos, starts, n = 0, [], first
    while count is None or len(starts) < count:
        m = re.compile(r'(?:(?:Question|Câu)\s*)?(?<!\d)' + str(n) + r'\s*[.:)](?!\d)', re.I).search(text, pos)
        if not m:
            break
        starts.append((n, m.start(), m.end())); pos = m.end(); n += 1
    res = []
    for i, (n, st, en) in enumerate(starts):
        end = starts[i + 1][1] if i + 1 < len(starts) else len(text)
        res.append((n, text[en:end].strip()))
    if count is not None and len(res) != count:
        WARN.append(f'chỉ tách được {len(res)}/{count} câu từ {first}')
    return res

def _split_options(body, n):
    ms = list(ORE.finditer(body))
    # tìm chuỗi A,B,C,D liên tiếp đầu tiên
    for i in range(len(ms) - 3):
        if [m.group(1) for m in ms[i:i + 4]] == ['A', 'B', 'C', 'D']:
            sel = ms[i:i + 4]
            stem = body[:sel[0].start()].strip()
            opts = []
            for j, m in enumerate(sel):
                end = sel[j + 1].start() if j < 3 else len(body)
                opts.append(body[m.end():end].strip())
            return stem, opts
    WARN.append(f'Q{n}: không tách được 4 phương án: {body[:80]!r}')
    return body, []

LETTERS = 'ABCD'

def _key_map(key, first):
    """key: 'BDDC...' (bắt đầu từ câu first) hoặc dict {21:'B'}"""
    if isinstance(key, dict):
        return {int(k): v for k, v in key.items()}
    key = key.replace(' ', '')
    return {first + i: ch for i, ch in enumerate(key)}

# ----------------------------------------------------------------- các loại phần thi
EXAM = None

def exam(**meta):
    global EXAM
    EXAM = dict(meta, sections=[])
    if 'source' in meta:
        source(meta['source'])

def section(title):
    EXAM['sections'].append({'title': title, 'parts': []})

def _part(kind, title, points, items, **extra):
    p = {'type': kind, 'title': title, 'points': points, 'items': items}
    p.update({k: v for k, v in extra.items() if v not in (None, '', [])})
    EXAM['sections'][-1]['parts'].append(p)
    return p

def listening(title, points, first, last, note=''):
    """Phần nghe: không có file âm thanh → hiện đề để tham khảo, không chấm."""
    _part('listening', title, points, [], graded=False, range=[first, last],
          note=note or 'Không có file nghe đi kèm đề nên phần này không chấm tự động.')

def mcq(title, points, a, b, key, ex=None, passage=None, instr=None, opts=None, stems=None, renum=0):
    """Trắc nghiệm A–D, câu hỏi lấy từ dòng a..b. opts: sửa tay {n: [A,B,C,D]}."""
    if isinstance(key, str):
        qs = [(n + renum, t) for n, t in _split_questions(' '.join(raw(a, b)), count=len(key.replace(' ', '')))]
        km = _key_map(key, qs[0][0] if qs else 0)
    else:
        km = _key_map(key, 0)
        qs = [(n + renum, t) for n, t in _split_questions(' '.join(raw(a, b)), min(km) - renum, len(km))]
    items = []
    for n, body in qs:
        if opts and n in opts:
            stem, options = body.split(' A.')[0] if ' A.' in body else '', opts[n]
        else:
            stem, options = _split_options(body, n)
        if stems and n in stems:
            stem = stems[n]
        if n not in km:
            WARN.append(f'Q{n}: thiếu đáp án')
            continue
        items.append({'n': n, 'q': stem, 'options': options, 'answer': LETTERS.index(km[n]),
                      'explain': (ex or {}).get(n, '')})
    if len(km) != len(items):
        WARN.append(f'{title}: {len(items)} câu nhưng key có {len(km)}')
    return _part('mcq', title, points, items, passage=passage, instr=instr)

def tf(title, points, items, key, ex=None, passage=None, labels=('True', 'False', 'Not Given'), instr=None):
    """items: [(n, câu nhận định)], key: 'TFN...'"""
    first = items[0][0]
    km = _key_map(key, first)
    idx = {'T': 0, 'F': 1, 'N': 2, 'Y': 0}
    out = [{'n': n, 'q': s, 'options': list(labels), 'answer': idx[km[n]], 'explain': (ex or {}).get(n, '')} for n, s in items]
    return _part('mcq', title, points, out, passage=passage, instr=instr)

def gaps(title, points, key, ex=None, passage=None, instr=None, prompts=None, bases=None):
    """Điền từ tự do. key: {n: 'đáp án|đáp án khác'}; prompts: {n: 'câu có ___'}; bases: {n: 'TỪ GỐC'}"""
    items = []
    for n, ans in key.items():
        it = {'n': int(n), 'answers': [x.strip() for x in ans.split('|')], 'explain': (ex or {}).get(n, '')}
        if prompts and n in prompts:
            it['q'] = prompts[n]
        if bases and n in bases:
            it['base'] = bases[n].upper()
        items.append(it)
    return _part('gap', title, points, items, passage=passage, instr=instr)

WF = re.compile(r'\(\(?\s*([A-Z][A-Z\-]+)\s*\)?\)')

def wordform(title, points, a, b, key, ex=None, instr=None, renum=0):
    """Biến đổi từ dạng câu: 'Question N. ... ((BASE)) _____ ...'"""
    qs = [(n + renum, t) for n, t in _split_questions(' '.join(raw(a, b)), min(key) - renum, len(key))]
    items = []
    for n, body in qs:
        m = WF.search(body)
        base = m.group(1) if m else ''
        q = WF.sub('', body).strip()
        if not m:
            m2 = re.search(r'\s([A-Z]{3,}(?:[ -][A-Z]{2,})?)\s*$', body)
            if m2:
                base = m2.group(1); q = body[:m2.start()].strip()
        q = re.sub(r'\s*\d{1,3}\s*\.\s*$', '', q)
        q = re.sub(r'_{3,}', '___', q)
        q = re.sub(r'\s{2,}', ' ', q)
        if '___' not in q:
            WARN.append(f'Q{n}: không thấy chỗ trống')
        items.append({'n': n, 'q': q, 'base': base, 'answers': [x.strip() for x in key[n].split('|')], 'explain': (ex or {}).get(n, '')})
    return _part('gap', title, points, items, instr=instr)

def rewrite(title, points, a, b, key, ex=None, instr=None, mode='complete', manual=None, renum=0):
    """Viết lại câu. Mỗi câu: 'Question N. câu gốc (TỪ)\n→ phần đầu ____ phần cuối'.
    key: {n: 'phần cần điền|biến thể'}. manual: {n: (câu gốc, khung)} để sửa tay."""
    txt = '\n'.join(raw(a, b))
    items = []
    for n, body in [(n + renum, t) for n, t in _split_questions(txt, min(key) - renum, len(key))]:
        if manual and n in manual:
            orig, frame = manual[n]
        else:
            seg = re.split(r'\s*(?:→|->|=>|⇒|➔|➜)\s*', body, maxsplit=1)
            if len(seg) == 1:
                ls = body.split('\n')
                k = next((i for i, x in enumerate(ls) if i and re.search(r'[_.…]{4,}', x)), None)
                if k is not None:
                    seg = [' '.join(ls[:k]), ' '.join(ls[k:])]
            orig = seg[0].replace('\n', ' ').strip()
            frame = seg[1].replace('\n', ' ').strip() if len(seg) > 1 else ''
        frame = re.sub(r'^[>»➢➤►•]\s*', '', frame)
        frame = re.sub(r'\s*[_.…]{4,}\s*', ' ___ ', frame)
        frame = re.sub(r'\s{2,}', ' ', frame).strip()
        frame = re.sub(r'___ ([,.;:?!])', r'___\1', frame)
        word = ''
        m = re.search(r'\(([A-Z][A-Z ]+)\)\s*$', orig) or re.search(r'\s([A-Z]{2,}(?: [A-Z]{2,})?)\s*$', orig)
        if m:
            word = m.group(1).strip(); orig = orig[:m.start()].strip()
        if frame and '___' not in frame:
            frame = frame.rstrip('.') + ' ___'
        items.append({'n': n, 'q': orig, 'word': word, 'frame': frame or '___',
                      'answers': [x.strip() for x in key[n].split('|')], 'explain': (ex or {}).get(n, '')})
    return _part('rewrite', title, points, items, instr=instr)

def ul(s):
    """'[a]menity' → a̲menity (gạch chân bằng ký tự U+0332)."""
    return re.sub(r'\[([^\]]+)\]', lambda m: ''.join(ch + '\u0332' for ch in m.group(1)), s)

def mcq_list(title, points, items, key, ex=None, passage=None, instr=None):
    """Trắc nghiệm nhập tay: items [(n, câu hỏi, [A, B, C, D])], key 'ACDB...'"""
    out = [{'n': n, 'q': q, 'options': [ul(o) for o in opts], 'answer': LETTERS.index(k), 'explain': (ex or {}).get(n, '')}
           for (n, q, opts), k in zip(items, key.replace(' ', ''))]
    if len(out) != len(items):
        WARN.append(f'{title}: key thiếu')
    return _part('mcq', title, points, out, passage=passage, instr=instr)

def column_opts(a, n):
    """Phương án in theo cột: n dòng 'Question k: A. …', rồi n dòng B, n dòng C, n dòng D."""
    L = [re.sub(r'^(?:(?:Question\s*)?\d+\s*[:.]\s*)?[A-D]\.\s*', '', x) for x in raw(a, a + 4 * n + 3)][:4 * n]
    return [[L[i], L[n + i], L[2 * n + i], L[3 * n + i]] for i in range(n)]

def choice(title, points, items, options, key, labels=None, ex=None, passage=None, instr=None):
    """Chọn trong một danh sách chung (chèn câu A–E, chọn tiêu đề i–viii...).
    items: [(n, câu hỏi)], key: 'CEBAD' hoặc list nhãn ['vii','viii',...]."""
    labels = labels or [chr(65 + i) for i in range(len(options))]
    ks = list(key) if isinstance(key, str) else key
    out = [{'n': n, 'q': q, 'options': options, 'answer': labels.index(k), 'explain': (ex or {}).get(n, '')} for (n, q), k in zip(items, ks)]
    return _part('mcq', title, points, out, passage=passage, instr=instr, labels=labels if labels[0] != 'A' else None, shared=True)

def numbered_sentences(a, b):
    """'(1) câu một. (2) câu hai.' → [(1,'câu một.'), ...] (bỏ câu ví dụ (0))."""
    txt = ' '.join(raw(a, b))
    parts = re.split(r'\((\d{1,2})\)\s*', txt)
    return [(int(parts[i]), parts[i + 1].strip()) for i in range(1, len(parts), 2) if int(parts[i]) > 0]

def numbered_items(a, b, first, count):
    """'36. câu ...' → [(36, 'câu ...'), ...]"""
    return _split_questions(' '.join(raw(a, b)), first, count)

def errors(title, points, first, count, lines, key, ex=None, instr=None, unit='Dòng', fixed=False):
    """Tìm & sửa lỗi: câu first..first+count-1. lines: [(số dòng, nội dung)];
    key: [(dòng, sai, đúng)] — có thể nhiều hơn count (lỗi khác cũng được chấp nhận)."""
    return _part('errors', title, points, [], first=first, count=count, unit=unit, fixed=fixed, lines=[{'no': no, 'text': t} for no, t in lines],
                 key=[{'line': l, 'wrong': w, 'right': r} for l, w, r in key], explain=ex or {}, instr=instr)

def numbered_lines(a, b):
    """Đoạn văn có đánh số dòng kiểu '1\\n nội dung\\n2\\n nội dung' → [(1, '...'), ...]"""
    res, cur = [], None
    for ln in raw(a, b):
        if re.fullmatch(r'\d{1,2}\.?', ln):
            cur = [int(ln.rstrip('.')), '']; res.append(cur)
        elif cur is not None:
            cur[1] = (cur[1] + ' ' + ln).strip()
    return [tuple(x) for x in res]

def essay(title, points, prompt, guide='', words=150):
    _part('essay', title, points, [], graded=False, prompt=prompt, guide=guide, words=words)

# ----------------------------------------------------------------- dựng
def build(spec_path):
    global EXAM, WARN
    EXAM, WARN = None, []
    code = open(spec_path, encoding='utf-8').read()
    exec(compile(code, spec_path, 'exec'), globals())
    e = EXAM
    nums = []
    for s in e['sections']:
        for p in s['parts']:
            if p['type'] in ('mcq', 'gap', 'rewrite'):
                nums += [it['n'] for it in p['items']]
            elif p['type'] == 'errors':
                nums += list(range(p['first'], p['first'] + p['count']))
    dup = sorted({n for n in nums if nums.count(n) > 1})
    if dup:
        WARN.append(f'trùng số câu: {dup}')
    os.makedirs(OUT, exist_ok=True)
    json.dump(e, open(os.path.join(OUT, e['id'] + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    graded = sum(p['points'] for s in e['sections'] for p in s['parts'] if p.get('graded', True))
    total = sum(p['points'] for s in e['sections'] for p in s['parts'])
    print(f"{e['id']}: {total} điểm, chấm tự động {graded}; {len(nums)} câu tự chấm" + (''.join('\n  ⚠ ' + w for w in WARN)))
    return e

def index():
    items = []
    for f in sorted(os.listdir(OUT)):
        if f.endswith('.json') and f != 'index.json':
            e = json.load(open(os.path.join(OUT, f), encoding='utf-8'))
            parts = [p for s in e['sections'] for p in s['parts']]
            items.append({k: e.get(k) for k in ('id', 'title', 'school', 'province', 'year', 'date', 'minutes')} | {
                'total': sum(p['points'] for p in parts),
                'graded': sum(p['points'] for p in parts if p.get('graded', True)),
                'questions': sum(len(p['items']) for p in parts) + sum(p['count'] for p in parts if p['type'] == 'errors'),
            })
    items.sort(key=lambda x: (-x['year'], x['province']))
    json.dump(items, open(os.path.join(OUT, 'index.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(f'index.json: {len(items)} đề')

if __name__ == '__main__':
    specs = os.path.join(HERE, 'specs')
    only = sys.argv[1:]
    for f in sorted(os.listdir(specs)):
        if f.endswith('.py') and (not only or f[:-3] in only):
            build(os.path.join(specs, f))
    index()
