# Đề tuyển sinh 10 chuyên Anh – Thanh Hoá, năm học 2026–2027 (thi 06/6/2026, thang 100 điểm). Lời giải: Claude.
exam(id='thanh-hoa-2026', title='Chuyên Anh Thanh Hoá 2026–2027', school='THPT chuyên Lam Sơn', province='Thanh Hoá',
     year=2026, date='06/6/2026', minutes=150, source='Đề Chuyên Anh Thanh Hoá 2026.txt')

section('PART A: LISTENING')
listening('Part 1–3. Listening (Q1–20)', 20, 1, 20)

section('PART B: PHONETICS')
mcq_list('I. Choose the word whose underlined part is pronounced differently.', 3, [
    (21, '', ['crook[ed]', 'ragg[ed]', 'jagg[ed]', 'notic[ed]']),
    (22, '', ['ab[oa]rd', 'keyb[oa]rd', 'cupb[oa]rd', 'overb[oa]rd']),
    (23, '', ['encl[ose]', 'supp[ose]', 'comp[ose]', 'purp[ose]']),
], 'DCD', ex={
    21: 'noticed đọc /t/; crooked, ragged, jagged (tính từ) đọc /ɪd/.',
    22: 'cupboard /ˈkʌbəd/ – "oa" đọc /ə/; các từ còn lại /ɔː/.',
    23: 'purpose /ˈpɜːpəs/ – "ose" đọc /əs/; các từ còn lại /əʊz/.',
})
mcq_list('II. Choose the word whose stress pattern is different.', 2, [
    (24, '', ['evaporate', 'mausoleum', 'computerize', 'compulsory']),
    (25, '', ['veterinary', 'preliminary', 'incendiary', 'contemporary']),
], 'BA', ex={
    24: 'mausoleum nhấn âm 3 (mau-so-LE-um); còn lại nhấn âm 2.',
    25: 'veterinary nhấn âm 1 (VET-); còn lại nhấn âm 2.',
})

section('PART C: GRAMMAR AND VOCABULARY')
gaps('I. Supply the correct form of the verbs in brackets.', 5, {
    26: 'to hear', 27: 'Having been convinced', 28: 'had been informed', 29: 'not stay|should not stay', 30: 'to have been living|to have lived',
}, prompts={26: "Dave's mother was the first person in his family ___ the news of his promotion.",
            27: '___ of the advantages of studying overseas several times, the students were determined to apply for the scholarship.',
            28: 'If she ___ earlier about the schedule change, she would not have missed the interview.',
            29: "It's the family doctor's recommendation that he ___ up late for the sake of his health.",
            30: 'The missing scientist is believed ___ in a remote mountainous area for several months.'},
    bases={26: 'hear', 27: 'convince', 28: 'inform', 29: 'not stay', 30: 'live'}, ex={
    26: 'the first + N + to V.',
    27: 'Phân từ hoàn thành bị động: đã được thuyết phục nhiều lần (trước khi quyết tâm).',
    28: 'Điều kiện loại 3, bị động: had been informed.',
    29: 'recommendation that + S + (should) not + V (giả định cách).',
    30: 'S + is believed + to have been V-ing (việc kéo dài đến nay, xảy ra trước thời điểm nói).',
})
gaps('II. Supply the correct form of the words in capital.', 5, {
    31: 'inflexible', 32: 'upskill|reskill', 33: 'unfailingly', 34: 'acid-free', 35: 'cast-offs',
}, prompts={31: 'The committee remained ___ despite mounting pressure from the media and the public.',
            32: 'The program aims at people wanting to ___ or hone their technique in technological field.',
            33: "He is ___ polite and tries desperately to understand other people's views.",
            34: 'The books are printed on ___ paper so that they will last for generations.',
            35: "When I was a child, my family couldn't afford new clothes at Tet. Therefore, I always had to wear my sister's ___."},
    bases={31: 'flex', 32: 'skill', 33: 'fail', 34: 'acid', 35: 'cast'}, ex={
    31: 'remain inflexible = vẫn cứng rắn, không lay chuyển.',
    32: 'upskill/reskill = nâng cao/đào tạo lại kỹ năng (song song với "hone").',
    33: 'unfailingly polite = luôn luôn lịch sự.',
    34: 'acid-free paper = giấy không axit (bền lâu).',
    35: "my sister's cast-offs = quần áo cũ chị bỏ lại.",
})
errors('III. The passage contains mistakes. Find and correct them.', 4, 36, 4, numbered_lines(166, 185), [
    (2, 'remains', 'remain'),
    (3, 'identifying', 'identified'),
    (4, 'than', 'to'),
    (7, 'as if', 'as'),
    (7, 'as if', 'because'),
    (7, 'as if', 'since'),
], instr='Ví dụ: line 1: frequent → frequently. Đề yêu cầu 5 lỗi (câu 36–40) nhưng Claude chỉ xác định chắc chắn được 4 lỗi nên phần này chấm 4 câu.', ex={
    'remain': 'Chủ ngữ "gender differences" số nhiều → remain.',
    'identified': 'Câu cần động từ chính: A review … identified two major trends.',
    'to': 'vulnerable to sth = dễ bị ảnh hưởng bởi.',
    'as': '"as if" (như thể) sai nghĩa → as/because: vì những hành vi đó gắn với hình mẫu nam tính.',
    'because': 'Cũng chấp nhận because.',
    'since': 'Cũng chấp nhận since.',
})
mcq('IV. Choose the word/phrase that best fits the gap.', 10, 217, 314, 'BCDABBACDA', ex={
    41: 'in two years\' time = trong hai năm nữa.',
    42: 'How time flies! = Thời gian trôi nhanh quá!',
    43: 'albeit + adv/adj = mặc dù (miễn cưỡng).',
    44: 'hardly any = hầu như không có.',
    45: 'That + mệnh đề làm chủ ngữ: Việc cuộc sống được hưởng lợi từ AI là không thể phủ nhận.',
    46: 'give unstintingly = cống hiến hết lòng, không tiếc.',
    47: 'convoluted = rắc rối, khó hiểu.',
    48: 'a slap on the wrist = hình phạt nhẹ, cảnh cáo.',
    49: 'entourage = đoàn tùy tùng.',
    50: 'iron out = giải quyết, khắc phục (lỗi).',
})

section('PART D: READING')
gaps('I. Fill in each gap with ONE suitable word.', 8, {
    51: 'installed|placed|fitted|mounted|put', 52: 'transformed|turned|changed', 53: 'from|during|after', 54: 'pairs|twos|tandem',
    55: 'came|stumbled|ran', 56: 'if', 57: 'amount|volume|quantity', 58: 'sites',
}, passage=P(T(320, 320), T(321, 323), T(324, 329), T(332, 334)), ex={
    51: 'Thiết bị internet được lắp đặt trên xe buýt.',
    52: 'be transformed into = biến thành.',
    53: 'got the idea from = nảy ra ý tưởng từ.',
    54: 'go in pairs = đi theo cặp (một người lái, một người làm việc).',
    55: 'come across = tình cờ thấy.',
    56: 'What if …? = Nếu … thì sao?',
    57: 'the amount of homework = lượng bài tập.',
    58: 'social networking sites = mạng xã hội.',
})
mcq('II. Choose the best option to complete the passage.', 8, 351, 393, 'BBDBADCA',
    passage=P(T(338, 338), T(339, 344), T(345, 349)), ex={
    59: 'in which = trong đó (giới từ + which).',
    60: 'Instead: thay vì dùng mỏ (không vừa), chúng ghép que.',
    61: 'otherwise impossible tasks = những việc mà nếu không có công cụ thì không thể làm.',
    62: 'How intelligence evolves = trí thông minh tiến hóa thế nào.',
    63: 'a vending machine = máy bán hàng tự động.',
    64: 'cognitive abilities = khả năng nhận thức.',
    65: 'be presented with = được đưa cho (nhiệm vụ).',
    66: 'instinctual behaviour = hành vi bản năng.',
})
mcq('III. Read the passage and choose the best answer.', 8, 428, 476, 'DBACCDAB',
    passage=P(T(397, 397), T(398, 403), T(404, 410), T(413, 418), T(419, 425)), ex={
    67: 'undermine = làm suy yếu ↔ enhance = tăng cường.',
    68: '"the brain tends to preserve information considered valuable or indispensable".',
    69: '"an augmentation of it" – it = human cognition.',
    70: 'Đoạn 3: giao việc ghi nhớ cho công nghệ giúp giải phóng nguồn lực cho tư duy cao hơn.',
    71: '"Constant notifications … diminished attention spans".',
    72: 'mnemonic = liên quan đến ghi nhớ.',
    73: 'Các hoạt động trí óc chủ động giúp tăng "cognitive resilience" → thiếu chúng có thể làm suy giảm.',
    74: 'Bài trình bày cả mặt lợi và hại → mối quan hệ phức tạp giữa công nghệ và nhận thức.',
})
choice('IV. Choose the most suitable sentence (A–G) for each gap. One extra.', 6, [(75 + i, '') for i in range(6)],
    [T(496, 497)[3:], T(498, 499)[3:], T(500, 501)[3:], T(502, 502)[3:], T(503, 504)[3:], T(505, 506)[3:], T(507, 508)[3:]], 'GAECBD',
    passage=P(T(481, 484), T(485, 490), T(491, 493)), ex={
    75: 'G: ngày càng nhiều người tìm cách "cai" mạng xã hội → câu sau: "But does stepping away … make a difference?"',
    76: 'A: nhiều người nghi mình lướt quá nhiều → "But finding the willpower to cut back is not an easy feat".',
    77: 'E: Lembke giải thích nghiện mạng như nghiện ma túy → câu sau "Based on what we know about how drugs … affect the brain".',
    78: 'C: lướt vô tận phá vỡ "cân bằng" dopamine (teeter-totter).',
    79: 'B: tạm dừng giúp não "reset" – kết đoạn về giải pháp.',
    80: 'D: "There is no one-size-fits-all" → mỗi người hiểu "dùng quá mức" khác nhau.',
})

section('PART E: WRITING')
rewrite('I. Rewrite each sentence, beginning as shown.', 5, 514, 525, {
    81: 'more pressure Jack is under, the more effectively he works|more time pressure Jack is under, the more effectively he works|more pressure of time Jack is under, the more effectively he works|pressure of time makes Jack work effectively|pressure of time helps Jack work effectively',
    82: 'have turned down their job offer|have turned their job offer down',
    83: "as Mr. Pike loves his daughter, he can't tolerate her inappropriate behaviour|as Mr Pike loves his daughter, he can't tolerate her inappropriate behaviour|as he loves his daughter, Mr. Pike can't tolerate her inappropriate behaviour",
    84: 'apologised to Angela for damaging her car|apologized to Angela for damaging her car|apologised to Angela for having damaged her car|apologized to Angela for having damaged her car',
    85: 'happened on that fateful night may never be known|happened on that fateful night might never be known|happened on that fateful night will perhaps never be known',
}, ex={
    81: 'The + so sánh hơn …, the + so sánh hơn … (càng … càng …).',
    82: "shouldn't have + V3: lẽ ra không nên (nhưng đã làm).",
    83: 'Much as + mệnh đề = Mặc dù … rất nhiều.',
    84: 'apologise to sb for (having) V-ing.',
    85: 'Mệnh đề danh từ "What happened…" làm chủ ngữ + may never be known (bị động).',
})
rewrite('II. Rewrite using the given words.', 5, 530, 557, {
    86: 'was astonished at how talented he was as an actor|was astonished by how talented he was as an actor|was astonished at how talented an actor he was|was astonished by how talented an actor he was|was astonished at how good an actor he was|was astonished by how good an actor he was',
    87: 'a last resort does he employ inexperienced staff',
    88: 'confuse the twins|confuse one twin with the other|confuse the twins with each other|confuse one of the twins with the other',
    89: 'was getting on for midday when they reached their destination|was getting close to midday when they reached their destination|was getting near midday when they reached their destination|was getting on for midday before they reached their destination|was getting towards midday when they reached their destination',
    90: 'closer the exam drew, the more nervous the students grew|closer the exam drew, the more nervous the students became|nearer the exam drew, the more nervous the students grew|nearer the exam drew, the more nervous the students became|closer the exam drew, the more nervous the students got',
}, ex={
    86: 'be astonished at/by how + adj + S + be …',
    87: 'Only as a last resort + trợ động từ + S + V (đảo ngữ).',
    88: 'confuse A with B = nhầm lẫn A với B.',
    89: 'be getting on for + thời điểm = gần đến (giữa trưa).',
    90: 'draw near = đến gần; The + so sánh hơn …, the + so sánh hơn …',
})
essay('III. Essay writing (200–220 words)', 10, T(560, 561), words=210, guide=(
    'Mở bài: nêu quan điểm (VD: đồng ý phần lớn – người nổi tiếng có thể ảnh hưởng tích cực nếu là hình mẫu tốt). '
    'Thân bài 1: truyền cảm hứng nỗ lực, theo đuổi đam mê (VD: vận động viên, nghệ sĩ vượt khó); lan tỏa hoạt động thiện nguyện, bảo vệ môi trường. '
    'Thân bài 2 (nhượng bộ): một số người nổi tiếng có lối sống xa hoa, hành vi tiêu cực, quảng cáo sai sự thật → giới trẻ dễ bắt chước, thần tượng mù quáng. '
    'Kết bài: ảnh hưởng tích cực hay tiêu cực tùy vào cách giới trẻ chọn lọc; cần sự định hướng của gia đình, nhà trường.'))
