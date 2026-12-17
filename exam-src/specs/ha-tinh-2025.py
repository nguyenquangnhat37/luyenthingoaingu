# Đề tuyển sinh 10 chuyên Anh – Hà Tĩnh, năm học 2025–2026. Lời giải: Claude.
# Đề không ghi điểm từng phần → app tính mỗi câu 1 điểm, bài luận 15 điểm. Đề đánh số lại theo từng Section → app đánh số liên tục.
exam(id='ha-tinh-2025', title='Chuyên Anh Hà Tĩnh 2025–2026', school='THPT chuyên Hà Tĩnh', province='Hà Tĩnh',
     year=2025, date='', minutes=150, source='Đề Chuyên Anh Hà Tĩnh 2025.txt')

def rn(text, base):
    return re.sub(r'\((\d{1,2})\)', lambda m: f'({int(m.group(1)) + base})', text)

def prompts(a, b, first, count, base):
    return {n + base: re.sub(r'_{3,}', '___', t) for n, t in numbered_items(a, b, first, count)}

NOTE = 'Đề không ghi điểm từng phần: app tính mỗi câu 1 điểm.'

section('SECTION I. LISTENING')
listening('Part 1–4. Listening (25 câu)', 25, 1, 25)

section('SECTION II. GRAMMAR AND LEXICAL ITEMS')
mcq('Part 1. Choose the correct answer (câu 26–45 = câu 1–20 trong đề).', 20, 249, 392, 'BDCDCBBAABADBCDDABAA', renum=25, instr=NOTE, ex={
    26: 'be supposed to be = lẽ ra phải có mặt (nhưng không).',
    27: 'find sb V-ing = bắt gặp ai đang làm gì.',
    28: 'rely on = dựa vào.',
    29: 'provided (that) = miễn là.',
    30: 'Câu hỏi đuôi: You haven\'t … → have you?',
    31: 'bask/bathe in the reflected glory of = hưởng vinh quang lây.',
    32: 'lie through one\'s teeth = nói dối trắng trợn.',
    33: 'It is desirable that + S + (should) + be V3 (giả định cách).',
    34: 'Never before + đảo ngữ hiện tại hoàn thành.',
    35: 'Rút gọn bị động: (Being) discovered … , oil became …',
    36: 'in the nick of time = vừa kịp lúc.',
    37: '"all morning" → hiện tại hoàn thành tiếp diễn; "yesterday" → quá khứ đơn.',
    38: 'Trả lời câu hỏi lựa chọn: Either, please (cái nào cũng được).',
    39: 'play down = giảm nhẹ, xem nhẹ (thành công của mình).',
    40: 'barefaced = trơ trẽn.',
    41: 'disperse the crowd = giải tán đám đông.',
    42: 'Chủ ngữ là Mary (accompanied by… là phần chen) → was.',
    43: 'stand one\'s ground = giữ vững lập trường.',
    44: 'in case of cancellations = trong trường hợp hủy chuyến.',
    45: 'become progressively worse = ngày càng tệ hơn.',
})
gaps('Part 2. Complete the passage with the correct form of the words in capitals (câu 46–55 = câu 21–30).', 10, {
    46: 'breathtaking|breath-taking', 47: 'settlers', 48: 'consistent', 49: 'legendary', 50: 'additionally',
    51: 'realities|reality', 52: 'picturesque', 53: 'unparalleled', 54: 'service|services', 55: 'committed',
}, bases={46: 'breath', 47: 'settle', 48: 'consist', 49: 'legend', 50: 'add', 51: 'real', 52: 'picture', 53: 'parallel', 54: 'serve', 55: 'commit'},
    passage=rn(P(T(418, 418), T(419, 423), T(424, 426), T(427, 432)), 25), instr=NOTE, ex={
    46: 'breathtaking views = cảnh đẹp ngoạn mục.',
    47: 'the settlers = những người định cư.',
    48: 'consistent and reliable = ổn định, đáng tin cậy.',
    49: 'legendary = huyền thoại, nổi tiếng.',
    50: 'Additionally = Ngoài ra (trạng từ đầu câu).',
    51: 'turn dreams into realities = biến giấc mơ thành hiện thực.',
    52: 'picturesque slopes = sườn dốc đẹp như tranh.',
    53: 'unparalleled = vô song, không gì sánh bằng.',
    54: 'friendly service = dịch vụ thân thiện.',
    55: 'be committed to V-ing = cam kết.',
})
gaps('Part 3. Use the idioms (A + B) to fill the gaps (câu 56–65 = câu 31–40).', 10, {
    56: 'face the music', 57: 'make ends meet', 58: 'see eye to eye', 59: 'hit the roof', 60: 'burn the midnight oil',
    61: 'read between the lines', 62: 'pay through the nose', 63: 'split the difference', 64: 'fan the flames of', 65: 'break the ice',
}, prompts=prompts(471, 489, 31, 10, 25), instr=(
    'Cột A: burn, make, face, split, break, read, see, fan, pay, hit. '
    'Cột B: eye to eye, between the lines, the ice, ends meet, the difference, the midnight oil, through the nose, the music, the roof, the flames of. ' + NOTE), ex={
    56: 'face the music = chịu trận, chịu hậu quả.',
    57: 'make ends meet = xoay xở đủ sống.',
    58: 'see eye to eye with sb = đồng quan điểm.',
    59: 'hit the roof = nổi trận lôi đình.',
    60: 'burn the midnight oil = thức khuya học/làm việc.',
    61: 'read between the lines = hiểu ý ngầm.',
    62: 'pay through the nose = trả giá cắt cổ.',
    63: 'split the difference = chia đôi phần chênh lệch (100 và 120 → 110).',
    64: 'fan the flames of = đổ thêm dầu vào lửa.',
    65: 'break the ice = phá vỡ sự ngại ngùng.',
})

section('SECTION III. READING')
mcq('Part 1. Choose the answer that best fits each gap (câu 66–75 = câu 1–10).', 10, 520, 560, 'BDADABCBCD', renum=65,
    passage=rn(P(T(507, 507), T(508, 514), T(515, 519)), 65), instr=NOTE, ex={
    66: 'date back to = có niên đại từ.',
    67: 'various examples of this art = nhiều ví dụ/tác phẩm.',
    68: 'deep inside = sâu bên trong.',
    69: 'such as = chẳng hạn như.',
    70: 'rival + tân ngữ = sánh ngang với (compare/compete cần giới từ with).',
    71: 'reach the paintings = đến được chỗ các bức vẽ.',
    72: 'missed some other important details = bỏ sót chi tiết quan trọng.',
    73: 'be regarded as = được coi là.',
    74: 'But = Nhưng (đối lập với "insignificant").',
    75: 'cause sb to V = khiến ai làm gì.',
})
gaps('Part 2. Fill each gap with ONE word (câu 76–85 = câu 11–20).', 10, {
    76: 'discover|uncover|establish|learn|find|determine', 77: 'enough', 78: 'have', 79: 'position|posture|place|pose',
    80: 'hearing', 81: 'in', 82: 'at|during', 83: 'these|such|those', 84: 'loud|louder', 85: 'own',
}, passage=rn(P(T(580, 580), T(581, 586), T(587, 591), T(592, 596)), 65), instr=NOTE, ex={
    76: 'discover/uncover the truth = khám phá sự thật.',
    77: 'complex enough to V = đủ phức tạp để.',
    78: 'new studies have shown = nghiên cứu mới đã cho thấy.',
    79: 'a position for sleeping = tư thế ngủ (VD: nằm xuống).',
    80: 'when hearing noises or seeing light (song song).',
    81: 'in response to = để phản ứng với.',
    82: 'at night = vào ban đêm.',
    83: 'At these times = vào những lúc này.',
    84: 'loud noises (đối lập với "quiet noises" ở câu trước).',
    85: 'their own unique kind of sleep = kiểu ngủ riêng.',
})
choice('Part 3. Questions 21–26 (câu 86–91). Choose the correct heading for paragraphs B–G.', 6,
    [(86, 'Paragraph B'), (87, 'Paragraph C'), (88, 'Paragraph D'), (89, 'Paragraph E'), (90, 'Paragraph F'), (91, 'Paragraph G')],
    ['From Seed to Sale', 'Government Agencies Chase Criminals', 'Illegal Use', 'Origins', 'Modern Production', 'Effects',
     'High Profits Cause Conflicts', 'Treating Addiction', 'What is it?', 'Famous Users'],
    ['iv', 'vi', 'i', 'v', 'iii', 'viii'], labels=['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x'],
    instr='Example: Paragraph A – ix. ' + NOTE,
    passage=P(T(610, 610), T(611, 617), T(618, 625), T(626, 632), T(633, 644), T(645, 657), T(658, 665), T(666, 672)), ex={
    86: 'B: lịch sử sử dụng thuốc phiện từ thời đồ đá mới, Ai Cập cổ đại… → Origins.',
    87: 'C: tác hại ngắn hạn và dài hạn → Effects.',
    88: 'D: từ gieo hạt đến bán cho thương lái → From Seed to Sale.',
    89: 'E: trồng hợp pháp, phương pháp thu hoạch hiện đại → Modern Production.',
    90: 'F: dùng để tiêu khiển, nay bị cấm ở hầu hết các nước → Illegal Use.',
    91: 'G: các chương trình điều trị nội trú, ngoại trú → Treating Addiction.',
})
gaps('Part 3. Questions 27–30 (câu 92–95). Complete the sentences with ONE word from the passage.', 4, {
    92: 'remote', 93: 'medicinal', 94: 'recreational', 95: 'derivatives',
}, prompts=prompts(726, 732, 27, 4, 65), instr=NOTE, ex={
    92: 'D: "grown mainly by impoverished farmers on small plots in remote regions".',
    93: 'E: "supplies the world with the raw material needed to make medicinal products".',
    94: 'F: "Opium was used for recreational purposes in China during the fifteenth century…".',
    95: 'G: "people did not worry too much about the physical dependence that opium and its derivatives created".',
})
choice('Part 4. Which cyclist … ? (câu 96–105 = câu 31–40). The cyclists may be chosen more than once.', 10,
    list(zip(range(96, 106), raw(791, 818))), ['Erin', 'Luke', 'Claire', 'Kieran'], 'CADCBBCADB', instr=NOTE,
    passage=P(T(742, 742), T(743, 751), 'B. Luke ' + T(754, 761), T(763, 771), T(773, 779) + ' ' + T(785, 786)), ex={
    96: 'Claire: mũ bảo hiểm vẫn nóng nhưng "you can\'t really do without one".',
    97: 'Erin: "make sure the saddle\'s right before you part with your money".',
    98: 'Kieran: người bán nói xe từng của nhà vô địch "but I think he was making it up".',
    99: 'Claire: bạn bè chê chuông hình bánh burger "but I don\'t really go along with that idea".',
    100: 'Luke: "try and dodge the showers".',
    101: 'Luke: không bị kẹt xe "which can be a pain in a motor vehicle".',
    102: 'Claire: xuống dốc đi học rất nhanh, leo dốc về mất 35 phút.',
    103: 'Erin: "the bike was a good reflection of the real me".',
    104: 'Kieran: "It did get stolen on one occasion".',
    105: 'Luke: "I worked briefly as a cycle courier".',
})

section('SECTION IV. WRITING')
rewrite('Part 1. Rewrite each sentence using the words given (câu 106–110 = câu 1–5).', 5, 835, 844, {
    106: 'allowed to go abroad alone for the first time last year|allowed by my parents to go abroad alone for the first time last year|allowed to go abroad alone for the first time last year by my parents|permitted to go abroad alone for the first time last year',
    107: 'need to call for help after all|have to call for help after all|need to have called for help after all',
    108: 'confirmation of our hotel booking|any confirmation of our hotel booking|a confirmation of our hotel booking|confirmation of our hotel booking yet|any confirmation of our hotel booking yet',
    109: 'fewer people there than I had expected|fewer people there than I expected|fewer people than I had expected',
    110: 'they told me about it later did I realize what I had missed|they told me about it later did I realise what I had missed|they told me about it later did I realize what I missed',
}, renum=105, instr=NOTE, ex={
    106: 'Bị động của let: be allowed to V.',
    107: "didn't need to V = đã không cần (và không làm).",
    108: 'receive confirmation of sth = nhận được xác nhận.',
    109: 'far fewer + N đếm được + than …',
    110: 'Only when + mệnh đề + trợ động từ + S + V (đảo ngữ).',
})
rewrite('Part 2. Use the CAPITAL word (4–7 words) (câu 111–115 = câu 6–10).', 5, 850, 859, {
    111: 'go up the wall|go right up the wall',
    112: 'gone out of business|now gone out of business|gone out of business now',
    113: 'brought home to me|brought it home to me|really brought home to me',
    114: 'not possible to get to|not possible to reach|not possible to access|not possible for anyone to reach|not possible to get into|not possible to visit',
    115: 'was up in arms about|was up in arms over|was up in arms at|threw up his arms in horror at|threw his arms up in horror at|threw up his arms in shock at|threw his arms up in shock at',
}, renum=105, instr=NOTE, ex={
    111: 'go up the wall = nổi điên.',
    112: 'go out of business = phá sản, ngừng kinh doanh.',
    113: 'bring home to sb = làm ai nhận thức rõ.',
    114: 'inaccessible = not possible to get to/reach.',
    115: 'Thành ngữ gần nhất với ARMS: throw up one\'s arms in horror at = kinh hoàng trước; nhiều đáp án tham khảo dùng "was up in arms about" (phẫn nộ) – app chấp nhận cả hai.',
})
essay('Part 3. Essay writing (about 250 words)', 15, T(869, 873), words=250, guide=(
    'Mở bài: giới thiệu hai quan điểm; nêu ý kiến (VD: chăm chỉ và quyết tâm là nền tảng nhưng chưa đủ). '
    'Đoạn 1 – chăm chỉ, quyết tâm: rèn kỹ năng, vượt thất bại (VD: vận động viên, nhà khoa học). '
    'Đoạn 2 – yếu tố khác: cơ hội, may mắn, hoàn cảnh gia đình, giáo dục, các mối quan hệ, năng khiếu, sức khỏe, làm việc thông minh. '
    'Kết bài: thành công = nỗ lực + làm việc đúng hướng + nắm bắt cơ hội.'))
