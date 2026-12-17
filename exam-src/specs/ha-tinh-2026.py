# Đề tuyển sinh 10 chuyên Anh – Hà Tĩnh, năm học 2026–2027 (4 phần × 5 điểm = 20 điểm). Lời giải: Claude.
# Điểm từng phần nhỏ chia đều theo số câu; Writing: viết lại câu 2 điểm, luận 3 điểm (giả định). Đề đánh số lại theo từng phần → app đánh số liên tục.
exam(id='ha-tinh-2026', title='Chuyên Anh Hà Tĩnh 2026–2027', school='THPT chuyên Hà Tĩnh', province='Hà Tĩnh',
     year=2026, date='', minutes=150, source='Đề Chuyên Anh Hà Tĩnh 2026.txt')

def rn(text, base):
    return re.sub(r'\((\d{1,2})(?=[.)])', lambda m: f'({int(m.group(1)) + base}', text)

def prompts(a, b, first, count, base):
    return {n + base: re.sub(r'_{3,}', '___', t) for n, t in numbered_items(a, b, first, count)}

section('I. LISTENING (5 POINTS)')
listening('Part 1–3. Listening (25 câu)', 5, 1, 25)

section('II. GRAMMAR AND LEXICAL ITEMS (5 POINTS)')
mcq('Part 1. Choose the best option (câu 26–45 = câu 1–20 trong đề).', 2.5, 103, 208, 'ADCDDCBDDACABACBCADC', renum=25, ex={
    26: 'Weather permitting = nếu thời tiết cho phép (mệnh đề tuyệt đối).',
    27: 'Trật tự tính từ: ý kiến (expensive) – màu (blue) – nguồn gốc (Japanese).',
    28: 'play it by ear = tùy cơ ứng biến.',
    29: 'be known to have been built (bị động, hoàn thành – xảy ra trước).',
    30: 'use up = dùng cạn kiệt.',
    31: 'I don\'t suppose + mệnh đề → câu hỏi đuôi theo mệnh đề sau, đảo nghĩa: will he?',
    32: 'intangible = mơ hồ, không rõ ràng.',
    33: 'worthless = vô giá trị (priceless/invaluable = vô giá).',
    34: 'a process in which … = một quá trình mà trong đó …',
    35: 'let off steam = xả stress.',
    36: 'cross one\'s mind = chợt nghĩ ra.',
    37: 'The number of + N số nhiều + V số ít.',
    38: 'devote time to V-ing = dành thời gian cho.',
    39: 'Otherwise = Nếu không thì.',
    40: 'an interval = giờ nghỉ giữa hai phần.',
    41: 'However + adj/adv + S + V = dù … đến đâu.',
    42: 'would rather sb had V3 (ước điều trái quá khứ – "last night").',
    43: 'wide awake = hoàn toàn tỉnh táo.',
    44: 'coincidentally = tình cờ (cô ấy bất ngờ khi gặp tôi).',
    45: 'look for a needle in a haystack = mò kim đáy bể.',
})
gaps('Part 2. Write the correct FORM of each capital word (câu 46–55 = câu 21–30).', 1.25, {
    46: 'essential', 47: 'mediators|mediator', 48: 'stability', 49: 'underlying', 50: 'absolutely',
    51: 'rebellious', 52: 'feeling', 53: 'outlooks|outlook', 54: 'weakened|weakening', 55: 'traditional',
}, bases={46: 'essence', 47: 'mediate', 48: 'stable', 49: 'underlie', 50: 'absolute', 51: 'rebel', 52: 'feel', 53: 'look', 54: 'weak', 55: 'tradition'},
    passage=rn(P(T(232, 232), T(233, 237), T(238, 241), T(242, 246), T(247, 254)), 25), ex={
    46: 'the essential part = vai trò thiết yếu.',
    47: 'from advisers or mediators into listeners (danh từ chỉ người, song song với advisers).',
    48: 'offer support and stability = sự ổn định.',
    49: 'the underlying sense of responsibility = ý thức trách nhiệm tiềm ẩn.',
    50: 'absolutely dependable = hoàn toàn đáng tin cậy.',
    51: 'Rebellious children = trẻ nổi loạn.',
    52: 'convey this feeling = truyền đạt cảm giác này.',
    53: 'changing outlooks = quan điểm thay đổi.',
    54: 'has eroded … and weakened … (song song).',
    55: 'traditional belief = niềm tin truyền thống.',
})
gaps('Part 3. Match A with B and use the full phrases (câu 56–65 = câu 31–40).', 1.25, {
    56: 'identity theft', 57: 'safety protocol', 58: 'warranty claim', 59: 'market volatility', 60: 'communication breakdown',
    61: 'subject to approval', 62: 'fit for purpose', 63: 'prone to overheating', 64: 'capable of recovery', 65: 'consistent with the contract',
}, prompts=prompts(296, 307, 31, 10, 25), instr=(
    'Cột A: prone, consistent, fit, identity, market, warranty, communication, safety, capable, subject. '
    'Cột B: of recovery, theft, to approval, protocol, claim, to overheating, with the contract, volatility, for purpose, breakdown.'), ex={
    56: 'identity theft = đánh cắp danh tính.',
    57: 'safety protocol = quy trình an toàn.',
    58: 'file a warranty claim = yêu cầu bảo hành.',
    59: 'market volatility = biến động thị trường.',
    60: 'communication breakdown = đổ vỡ trong giao tiếp.',
    61: 'subject to approval = phải được phê duyệt.',
    62: 'fit for purpose = phù hợp mục đích sử dụng.',
    63: 'prone to overheating = dễ bị quá nhiệt.',
    64: 'capable of recovery = có khả năng hồi phục.',
    65: 'consistent with the contract = phù hợp với hợp đồng.',
})

section('III. READING (5 POINTS)')
mcq('Part 1. Choose the answer that best fits each gap (câu 66–75 = câu 1–10).', 1.25, 347, 386, 'ABCDBACDAB', renum=65,
    passage=rn(P(T(322, 332), T(333, 346)), 65), ex={
    66: 'undergo changes = trải qua thay đổi.',
    67: 'date back to = có từ thời.',
    68: 'newsprint = giấy in báo.',
    69: 'making it affordable = khiến giá phải chăng.',
    70: 'go to press = được đưa đi in.',
    71: 'newspaper subscribers = người đặt báo dài hạn.',
    72: 'the explosion in the users of technology = sự bùng nổ.',
    73: 'in lieu of = thay cho.',
    74: 'adapt to = thích nghi với.',
    75: 'have a niche = có chỗ đứng riêng.',
})
gaps('Part 2. Fill each gap with ONE word (câu 76–85 = câu 11–20).', 1.25, {
    76: 'their', 77: 'pace|rate|growth|spread|progress', 78: 'view', 79: 'for', 80: 'will|can|would|shall',
    81: 'aid|assistance|rescue|help', 82: 'until|till', 83: 'enough|sufficient', 84: 'up', 85: 'being',
}, passage=rn(P(T(400, 405), T(406, 415)), 65), ex={
    76: 'predecessors from their homeland = người đi trước từ quê hương của họ.',
    77: 'the rapid pace of industrialization = tốc độ công nghiệp hóa.',
    78: 'confirm the point of view that … = củng cố quan điểm rằng.',
    79: 'Paid for by … = được chi trả bằng.',
    80: 'ensures that retired persons will get … = đảm bảo người nghỉ hưu sẽ nhận được.',
    81: 'come to sb\'s aid = giúp đỡ ai.',
    82: 'wait until age 65 = chờ đến 65 tuổi.',
    83: 'not have enough money = không đủ tiền.',
    84: 'make up the deficit = bù đắp thâm hụt.',
    85: 'is still being debated = vẫn đang được tranh luận.',
})
choice('Part 3. Questions 21–24 (câu 86–89). Choose the correct heading.', 0.5,
    [(86, 'Paragraph B'), (87, 'Paragraph C'), (88, 'Paragraph E'), (89, 'Paragraph H')],
    [re.sub(r'^[ivx]+\.\s*', '', x) for x in raw(489, 496)], ['ii', 'vii', 'iv', 'i'],
    labels=['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii'],
    passage=P(T(428, 428), T(429, 434), T(435, 444), T(445, 450), T(451, 456), T(457, 463), T(464, 469), T(470, 474), T(475, 481), T(482, 486)), ex={
    86: 'B: không phải chẩn đoán y khoa mà là cách nói chỉ trạng thái đầu óc "crowded", bồn chồn.',
    87: 'C: nội dung khó đoán trước khiến não luôn cảnh giác → bị "móc" sự chú ý.',
    88: 'E: hậu quả học tập – giảm khả năng chú ý bền bỉ ("shrinking appetite for sustained attention").',
    89: 'H: tạo "friction" – tắt thông báo, để điện thoại xa → giảm dùng theo phản xạ.',
})
tf('Part 3. Questions 25–30 (câu 90–95). TRUE / FALSE / NOT GIVEN', 0.75, [(n + 65, t) for n, t in numbered_items(513, 523, 25, 6)], 'FTFTFN', ex={
    90: 'B: "does not refer to a medical diagnosis" → FALSE.',
    91: 'C: "Because the next post might be funnier, stranger…, the brain remains alert" → TRUE.',
    92: 'D nêu lý do là đặc điểm tuổi vị thành niên (bản sắc, não bộ đang phát triển), không phải vì nhiều bài tập hơn người lớn → FALSE (có thể tranh luận NG).',
    93: 'E: "the student\'s tolerance for delay and effort has been reduced" → TRUE.',
    94: 'G: "Not all entertainment is mindless"; H: xóa mọi ứng dụng không phải giải pháp tốt nhất → FALSE.',
    95: 'Bài không nhắc tới việc trường học đưa vào bài học bắt buộc → NOT GIVEN.',
})
mcq('Part 4. Choose the best answer (câu 96–105 = câu 31–40).', 1.25, 603, 659, 'CAABCDDBCB', renum=65,
    passage=P(T(533, 537), T(538, 543), T(544, 549), T(550, 554), T(555, 559), T(560, 569), T(570, 574), T(575, 579), T(580, 584), T(585, 590), T(591, 594), T(595, 598), T(599, 602)), ex={
    96: 'Bài khám phá ý nghĩa nhiều mặt của loài ngựa vượt ra ngoài định kiến quen thuộc.',
    97: 'escort = accompany (đi kèm, hộ tống).',
    98: '"their evolutionary survival depended … on heightened awareness and rapid escape".',
    99: '"communication rather than control… mutual understanding" nhưng ngựa vẫn "under human control" → vừa kiểm soát vừa hợp tác.',
    100: 'subtle = tinh tế, khó nhận ra ≈ indistinct.',
    101: '"they provide immediate feedback" – they = horses.',
    102: 'Tác giả trân trọng và phân tích sâu sắc.',
    103: 'Ngựa = sự kết hợp phức tạp của biểu tượng, lịch sử và sự nhạy cảm.',
    104: '[C] nằm ngay sau đoạn về trị liệu: di sản của ngựa "continues to evolve in unexpected ways".',
    105: '"zodiac traditions may present the horse in simplified terms, the reality is far more complex".',
})

section('IV. WRITING (5 POINTS)')
rewrite('Part 1. Finish each sentence so that it means the same (câu 106–110 = câu 1–5).', 1, 674, 683, {
    106: "such a moving film that she couldn't stop herself from shedding tears|such a moving film that she couldn't help shedding tears|such a moving film that she couldn't help but shed tears|such a moving film that she couldn't stop shedding tears",
    107: 'not having studied hard enough to pass the final exam|not studying hard enough to pass the final exam|that I did not study hard enough to pass the final exam|that I had not studied hard enough to pass the final exam',
    108: 'have allowed your 9-year-old son to ride an electric bike|have let your 9-year-old son ride an electric bike|have permitted your 9-year-old son to ride an electric bike',
    109: 'had I finished my speech than the audience broke into applause|had I finished my speech than the audience burst into applause',
    110: 'third of the price of this one|third as expensive as this one|third of the price of this T-shirt|third as expensive as this T-shirt|third the price of this one|third the price of this T-shirt',
}, renum=105, ex={
    106: 'so + adj + that … = such + a + adj + N + that …',
    107: 'If only + quá khứ hoàn thành → regret (not) having V3.',
    108: "shouldn't have V3 = lẽ ra không nên (đã làm).",
    109: 'No sooner had + S + V3 + than + S + V2.',
    110: 'three times as expensive → the other is a third of the price.',
})
rewrite('Part 2. Use the word in CAPITAL (3–6 words) (câu 111–115 = câu 6–10).', 1, 687, 719, {
    111: 'came up with the best',
    112: 'made the greatest impression on|made the biggest impression on|made the strongest impression on|made the most impression on|made the deepest impression on',
    113: 'better keep it under your hat|better keep this under your hat',
    114: 'turn over a new leaf',
    115: 'no stone unturned in',
}, renum=105, ex={
    111: 'come up with = nghĩ ra.',
    112: 'make an impression on sb = gây ấn tượng với ai.',
    113: 'keep sth under one\'s hat = giữ bí mật.',
    114: 'turn over a new leaf = thay đổi, làm lại từ đầu.',
    115: 'leave no stone unturned = tìm mọi cách.',
})
essay('Part 3. Essay writing (about 250 words)', 3, T(721, 725), words=250, guide=(
    'Mở bài: đồng ý phần lớn – biết trả lời là nền tảng, biết đặt câu hỏi cho đáp án là tư duy phản biện. '
    'Thân bài 1: học trả lời câu hỏi giúp nắm kiến thức nền, vượt qua kỳ thi. '
    'Thân bài 2: chất vấn đáp án → tư duy phản biện, tránh tin mù quáng (tin giả, AI có thể sai), thúc đẩy sáng tạo, khám phá khoa học (VD: Galileo, Einstein). '
    'Nhượng bộ: cần nền tảng đủ vững mới đặt câu hỏi có giá trị; giáo viên cần khuyến khích. '
    'Kết bài: cân bằng cả hai kỹ năng.'))
