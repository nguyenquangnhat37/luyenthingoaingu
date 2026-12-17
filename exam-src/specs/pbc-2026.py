# Đề tuyển sinh 10 chuyên Anh – THPT chuyên Phan Bội Châu (Nghệ An), năm học 2026–2027. Lời giải: Claude.
# Đề không ghi điểm → app tính mỗi câu 1 điểm, thư 15, luận 20 (giả định). Đề đánh số lại theo từng phần → app đánh số liên tục.
exam(id='pbc-2026', title='Chuyên Anh Phan Bội Châu (Nghệ An) 2026–2027', school='THPT chuyên Phan Bội Châu', province='Nghệ An',
     year=2026, date='', minutes=150, source='PBC 2026-2027.txt')

def rn(text, base):
    return re.sub(r'\((\d{1,2})(?=[.)])', lambda m: f'({int(m.group(1)) + base}', text)

NOTE = 'Đề không ghi điểm từng phần: app tính mỗi câu 1 điểm.'

section('SECTION A: LISTENING')
listening('Part 1–3. Listening (25 câu)', 25, 1, 25)

section('SECTION B: LEXICO-GRAMMAR')
mcq('Part 1. Choose the best option (câu 26–35 = câu 1–10 trong đề).', 10, 168, 262, 'DACCCBDACB', renum=25, instr=NOTE, stems={
    33: ul('Choose the words CLOSEST in meaning to the underlined word: The board of directors holds a strategic meeting [semiannually] to review the company’s financial progress.'),
    34: ul('Choose the words OPPOSITE in meaning to the underlined words: When the major project completely failed, the lead architect was [down in the dumps] for weeks.'),
}, ex={
    26: 'It was the first time (in the past) that + S + had V3.',
    27: 'Not until + mệnh đề + trợ động từ + S + V (đảo ngữ ở mệnh đề chính).',
    28: 'go off = (chuông báo) reo.',
    29: 'exhausting schedule = lịch trình gây kiệt sức.',
    30: 'even though + mệnh đề (despite/regardless of + danh từ).',
    31: 'require that + S + (should) be V3.',
    32: 'out of the blue = bất ngờ.',
    33: 'semiannually = hai lần một năm.',
    34: 'down in the dumps = buồn chán ↔ on top of the world = vô cùng hạnh phúc.',
    35: 'Đồng tình mạnh và đưa dẫn chứng → You took the words right out of my mouth.',
})
errors('Part 2. The passage contains 10 mistakes (câu 36–45).', 10, 36, 10, list(zip(range(1, 19), raw(298, 315))), [
    (2, 'affect', 'effect'),
    (3, 'in', 'on'),
    (5, 'benefiting', 'beneficial'),
    (8, 'an', 'a'),
    (9, 'Despite', 'Although'),
    (11, 'professions', 'professionals'),
    (13, 'which', 'when'),
    (14, 'to control', 'control'),
    (16, 'commits', 'commit'),
    (18, 'mindfully', 'mindful'),
    (9, 'Despite', 'Though'),
    (13, 'which', 'in which'),
    (9, 'Despite', 'Even though'),
], instr=NOTE, ex={
    'effect': 'have an effect on (danh từ) – affect là động từ.',
    'on': 'reliance on = sự phụ thuộc vào.',
    'beneficial': 'be beneficial = có lợi (tính từ).',
    'a': 'unique /juː/ bắt đầu bằng phụ âm → a unique.',
    'Although': 'Despite + N/V-ing; trước mệnh đề dùng Although/Though.',
    'Though': 'Cũng chấp nhận Though.',
    'Even though': 'Cũng chấp nhận Even though.',
    'professionals': 'Health professionals = nhân viên y tế (người).',
    'when': 'at a time when = vào lúc mà.',
    'in which': 'Cũng chấp nhận in which.',
    'control': 'let sb/sth + V nguyên thể (không "to").',
    'commit': 'teenagers (số nhiều) → commit.',
    'mindful': 'in a highly mindful and balanced way (tính từ bổ nghĩa cho way, song song với balanced).',
})
gaps('Part 3. Use the word in capitals to form a word that fits (câu 46–55 = câu 1–10).', 10, {
    46: 'stimulating', 47: 'global', 48: 'widespread', 49: 'emergence', 50: 'capability|capabilities|capacity',
    51: 'recommendation|recommendations', 52: 'expectations', 53: 'criticism|criticisms', 54: 'misunderstanding|misunderstandings', 55: 'extensive',
}, bases={46: 'stimulate', 47: 'globe', 48: 'wide', 49: 'emerge', 50: 'capable', 51: 'recommend', 52: 'expect', 53: 'critical', 54: 'understand', 55: 'extend'},
    passage=rn(P(T(356, 356), T(357, 360), T(361, 366), T(367, 368) + ' ' + T(385, 386), T(387, 391)), 45), instr=NOTE, ex={
    46: 'stimulating content = nội dung hấp dẫn, kích thích.',
    47: 'a global phenomenon = hiện tượng toàn cầu.',
    48: 'increasingly widespread = ngày càng phổ biến.',
    49: 'the emergence of digital educators = sự xuất hiện.',
    50: 'its capability to foster … = khả năng.',
    51: 'course recommendation feature = tính năng gợi ý khóa học.',
    52: 'career goals and expectations (song song với goals).',
    53: 'not without criticism = không tránh khỏi chỉ trích.',
    54: 'repeated misunderstandings = những hiểu lầm lặp lại.',
    55: 'be in extensive use = được sử dụng rộng rãi.',
})

section('SECTION C: READING')
mcq('Part 1. Choose the best answer for each blank (câu 56–65 = câu 1–10).', 10, 429, 516, 'AABDBACBDC', renum=55,
    passage=rn(P(T(413, 416), T(417, 421), T(422, 425), T(426, 428)), 55), instr=NOTE, ex={
    56: 'a wealth of opportunities = vô số cơ hội (a multitude of cũng dùng được, nhưng "a wealth of" là kết hợp tự nhiên nhất).',
    57: 'take a toll on = gây tổn hại cho.',
    58: 'prone to stress = dễ bị căng thẳng.',
    59: 'overwhelming = choáng ngợp, quá tải.',
    60: 'isolated and anonymous = cô lập và vô danh (giữa hàng triệu người lạ).',
    61: 'combat the negative effects = chống lại tác động tiêu cực.',
    62: 'an escape from the concrete jungle = lối thoát khỏi rừng bê tông.',
    63: 'In response to these findings = Để đáp lại những phát hiện này.',
    64: 'Although + mệnh đề, … (While cũng được).',
    65: 'provided (that) = miễn là.',
})
gaps('Part 2. Fill each space with ONE word (câu 66–75 = câu 1–10).', 10, {
    66: 'myth|illusion|notion|allure', 67: 'wedded|attached|committed|devoted|clinging|tied', 68: 'Much|Try', 69: 'to', 70: 'null',
    71: 'extent|degree', 72: 'gives|gave', 73: 'nothing|no', 74: 'To|For', 75: 'anything',
}, passage=rn(P(T(534, 534), T(535, 539), T(540, 543), T(544, 546), T(547, 550)), 65), instr=NOTE, ex={
    66: 'the seductive myth of infallibility = huyền thoại quyến rũ về sự không thể sai.',
    67: 'narratives to which they have long been wedded = gắn bó chặt chẽ.',
    68: 'Much as we might wish … = Dù rất muốn …',
    69: 'liken A to B = ví A với B.',
    70: 'render sth null and void = làm vô hiệu.',
    71: 'the extent to which = mức độ mà.',
    72: 'give the lie to = chứng minh là sai.',
    73: 'necessitates nothing less than = đòi hỏi không gì khác hơn.',
    74: 'To/For all intents and purposes = xét về mọi mặt thực tế.',
    75: 'anything but = hoàn toàn không phải.',
})
mcq('Part 3. Choose the answer that fits best (câu 76–83 = câu 1–8).', 8, 617, 660, 'BCDACDAB', renum=75,
    passage=P(T(564, 564), T(565, 571), T(572, 578), T(579, 584), T(585, 590), T(591, 596), T(597, 604), T(605, 606), T(607, 611), T(612, 616)), instr=NOTE, ex={
    76: '"Yet chronobiology complicates that moral story" – sự chậm pha sinh học bị đạo đức hóa thành thiếu kỷ luật.',
    77: '"the repeated wrenching of the body clock between competing schedules" → bất ổn gây tốn kém.',
    78: '"it undercuts the claim that teenage nocturnality is a recent moral decay".',
    79: '"Yet mitigation is not eradication".',
    80: '"a biologically ordinary phase becomes costly when institutions systematically require…".',
    81: 'Xuyên suốt: nhịp sinh học vs. cách thể chế định nghĩa "bình thường".',
    82: '"they show that the early timetable is not a law of nature".',
    83: '"nor do they abolish the adolescent phase delay itself… the early timetable is not a law of nature".',
})
choice('Part 4. Questions 1–6 (câu 84–89). Choose the correct heading for sections A–F.', 6,
    [(84, 'Section A'), (85, 'Section B'), (86, 'Section C'), (87, 'Section D'), (88, 'Section E'), (89, 'Section F')],
    ['Commercialising neurochemical vulnerability through attention capture', 'Critical agency as an alternative to protective prohibition',
     'Selfhood made accountable to an enduring digital audience', 'Evolved belonging translated into visible, revisable metrics',
     'The authenticity paradox of curated self-presentation', 'Autonomy restored by limiting dependence on digital platforms',
     'Abundant contact as a substitute for mutual vulnerability', 'Neurochemical reinforcement as a sufficient account of compulsion'],
    ['iii', 'iv', 'v', 'vii', 'i', 'ii'], labels=['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii'], instr=NOTE,
    passage=P(T(675, 675), 'A. ' + T(677, 684), 'B. ' + T(686, 692), 'C. ' + T(694, 700), 'D. ' + T(702, 708), 'E. ' + T(710, 716), 'F. ' + T(718, 724)), ex={
    84: 'A: bản ngã bị lưu trữ, đánh giá lâu dài trước khán giả số ("archived, circulated and judged").',
    85: 'B: nhu cầu thuộc về (tiến hóa) được chuyển thành chỉ số đo đếm, có thể thay đổi.',
    86: 'C: "must seem authentic while suppressing…" – nghịch lý chân thực.',
    87: 'D: tiếp xúc dồi dào thay cho sự gần gũi, dám bộc lộ.',
    88: 'E: mô hình thương mại kiếm lời từ điểm yếu thần kinh (viii sai vì bài nói "not the whole explanation").',
    89: 'F: thay vì cấm đoán, cần năng lực thuật toán và tác nhân số có đạo đức.',
})
tf('Part 4. Questions 7–12 (câu 90–95). TRUE / FALSE / NOT GIVEN', 6, [(n + 83, t) for n, t in numbered_items(772, 783, 7, 6)], 'TFNFTN', instr=NOTE, ex={
    90: 'B: "not create this need ex nihilo, but translate it into quantifiable signals… instantly visible and endlessly revisable".',
    91: 'C: tác hại là sự bất hòa ("not simple vanity") giữa avatar và con người thật, không phải cố ý giả mạo để thống trị.',
    92: 'Bài không so sánh người có quan hệ ngoài đời mạnh với người chủ yếu giao tiếp trực tuyến.',
    93: 'E: "These neurochemical mechanisms matter, but they are not the whole explanation".',
    94: 'F: "Strict bans may reduce exposure in the short term, but they do little to teach…".',
    95: 'Bài không báo cáo kết quả so sánh giữa các trường.',
})

section('SECTION D: WRITING')
rewrite('Part 1. Rewrite using the word given (3–8 words) (câu 96–100 = câu 1–5).', 5, 798, 829, {
    96: 'He took exception to the way she spoke to him|He took exception to the way she talked to him',
    97: 'Everyone was sound asleep when the fire started|Everybody was sound asleep when the fire started|Everyone was sound asleep when the fire broke out',
    98: "The century-old firm's survival may hang in the balance if the impending economic recession deepens|The survival of the century-old firm may hang in the balance if the impending economic recession deepens|The survival of the century-old firm will hang in the balance if the impending economic recession deepens|The century-old firm's future may hang in the balance if the impending economic recession deepens|The future of the century-old firm may hang in the balance if the impending economic recession deepens|The fate of the century-old firm may hang in the balance if the impending economic recession deepens",
    99: 'They put the blame on John for breaking the window|They put the blame for breaking the window on John|They put the blame for the broken window on John',
    100: 'The dense clouds parted just long enough for me to catch a fleeting glimpse of the majestic comet|The dense clouds parted just long enough for me to get a fleeting glimpse of the majestic comet|I caught a fleeting glimpse of the majestic comet when the dense clouds parted|I caught a fleeting glimpse of the majestic comet as the dense clouds parted',
}, renum=95, instr='Viết lại cả câu. ' + NOTE, manual={
    96: ('He resented the way she spoke to him. (EXCEPTION)', '___'),
    97: ('Everyone was in a deep sleep when the fire started. (SOUND)', '___'),
    98: ('The century-old firm may not survive if the impending economic recession deepens. (BALANCE)', '___'),
    99: ('They accused John of breaking the window. (PUT)', '___'),
    100: ('The dense clouds parted just long enough for me to see the majestic comet briefly. (FLEETING)', '___'),
}, ex={
    96: 'take exception to sth = phật ý, bực bội vì.',
    97: 'sound asleep = ngủ say.',
    98: 'hang in the balance = ở thế ngàn cân treo sợi tóc.',
    99: 'put the blame on sb for sth = đổ lỗi cho ai.',
    100: 'catch a fleeting glimpse of = thoáng thấy.',
})
essay('Part 2. Letter to the Editor (at least 200 words)', 15, T(832, 841), words=220, guide=(
    'Dear Editor, → lý do viết: phản hồi bài xã luận đề xuất cấm AI. '
    'Đoạn 1: cấm hoàn toàn không khả thi và lỗi thời – học sinh vẫn dùng ở nhà; AI là kỹ năng thiết yếu tương lai. '
    'Đoạn 2: giải pháp: dạy dùng AI có trách nhiệm (trích dẫn, kiểm chứng), đổi cách đánh giá (thuyết trình, làm bài tại lớp, quá trình viết, vấn đáp), quy định rõ khi nào được dùng. '
    'Đoạn 3: dùng AI đúng cách giúp tư duy phản biện, tiết kiệm thời gian, chuẩn bị cho đại học và công việc. '
    'Kết: kêu gọi nhà trường "hướng dẫn thay vì cấm". Yours faithfully, Thao Duong.'))
essay('Part 3. Essay (at least 300 words)', 20, T(880, 885), words=320, guide=(
    'Mở bài: giới thiệu hai quan điểm; nêu ý kiến (VD: cần cân bằng – có định hướng nhưng phải chừa thời gian tự do). '
    'Đoạn 1 – lịch trình có tổ chức: kiến thức, kỹ năng, kỷ luật, tránh lãng phí thời gian vào game/mạng xã hội. '
    'Đoạn 2 – thời gian tự do: tự quản lý bản thân, khám phá đam mê, nghỉ ngơi, giảm áp lực, sáng tạo; lịch quá dày → kiệt sức, thiếu tự lập. '
    'Đoạn 3 – ý kiến: cha mẹ cùng con xây dựng lịch, để con tự chọn một số hoạt động; tăng dần quyền tự chủ theo tuổi. '
    'Kết bài: thành công lâu dài cần cả năng lực lẫn khả năng tự định hướng.'))
