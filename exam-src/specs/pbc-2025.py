# Đề tuyển sinh 10 chuyên Anh – THPT chuyên Phan Bội Châu (Nghệ An), năm học 2025–2026. Lời giải: Claude.
# Đề không ghi điểm → app tính mỗi câu 1 điểm, thư 10, luận 15 (giả định). Đề đánh số lại theo từng phần → app đánh số liên tục.
exam(id='pbc-2025', title='Chuyên Anh Phan Bội Châu (Nghệ An) 2025–2026', school='THPT chuyên Phan Bội Châu', province='Nghệ An',
     year=2025, date='', minutes=150, source='PBC 2025-2026.txt')

def rn(text, base):
    return re.sub(r'\((\d{1,2})(?=[.)])', lambda m: f'({int(m.group(1)) + base}', text)

NOTE = 'Đề không ghi điểm từng phần: app tính mỗi câu 1 điểm.'

section('SECTION A: LISTENING')
listening('Part 1–3. Listening (25 câu)', 25, 1, 25)

section('SECTION B: LEXICO-GRAMMAR')
mcq('Part 1. Choose the best option (câu 26–35 = câu 1–10 trong đề).', 10, 159, 292, 'BCBCDCAADC', renum=25, instr=NOTE, stems={
    33: ul('Choose the word CLOSEST in meaning to the underlined words: Police officers [walk the beat] every night in order to make sure no one is committing a crime.'),
    34: ul('Choose the words OPPOSITE in meaning to the underlined words: Always willing to talk to the media, and skilled in [putting his view across], he reserved most of his energies for negotiations at the highest political levels.'),
}, ex={
    26: 'take sth by storm = gây bão, thành công vang dội.',
    27: 'be lenient with = dễ dãi, khoan dung với.',
    28: 'So sánh tương ứng: life span … greater than that of man.',
    29: 'turn out in force = kéo đến rất đông.',
    30: 'For those with visual impairments, … for them … (chủ ngữ mệnh đề chính là "playing music" nên không dùng phân từ).',
    31: 'a great many + N số nhiều.',
    32: 'It is important that + S + (should) be V3 (giả định cách).',
    33: 'walk the beat = đi tuần tra (patrol).',
    34: 'put one\'s view across = truyền đạt rõ ràng ↔ conveying his view unclearly.',
    35: 'Who wouldn\'t be? = Ai mà chẳng háo hức (đồng tình).',
})
gaps('Part 2. Use the word in capitals to form a word that fits (câu 36–45 = câu 1–10).', 10, {
    36: 'encircled|surrounded', 37: 'derivation|origin', 38: 'immensely', 39: 'aesthetically|esthetically', 40: 'sizeable|sizable',
    41: 'insignificant', 42: 'recreational', 43: 'accumulation', 44: 'concentration|concentrations', 45: 'consumption',
}, bases={36: 'circle', 37: 'derive', 38: 'immense', 39: 'aesthetic', 40: 'size', 41: 'signify', 42: 'recreation', 43: 'accumulate', 44: 'concentrate', 45: 'consume'},
    passage=rn(P(T(306, 306), T(307, 312) + ' ' + T(325, 328), T(329, 335)), 35), instr=NOTE, ex={
    36: 'a body of water encircled by land = được bao quanh bởi đất liền.',
    37: 'the derivation of the word = nguồn gốc của từ.',
    38: 'immensely important = cực kỳ quan trọng.',
    39: 'both aesthetically and from a practical standpoint (trạng từ song song).',
    40: 'Sizeable lakes = hồ lớn.',
    41: 'are not insignificant as transport routes = không hề kém quan trọng.',
    42: 'recreational areas = khu vui chơi giải trí.',
    43: 'the accumulation of water = sự tích tụ nước.',
    44: 'the largest concentration of lakes = nơi tập trung nhiều hồ nhất.',
    45: 'everyday consumption = tiêu dùng hằng ngày.',
})
errors('Part 3. The passage contains 10 mistakes (câu 46–55).', 10, 46, 10, list(zip(range(1, 13), raw(373, 384))), [
    (1, 'is', 'are'),
    (2, 'work', 'to work'),
    (3, 'many', 'much'),
    (4, 'for', 'of'),
    (5, 'later', 'latter'),
    (7, 'academic', 'academically'),
    (8, 'much', 'little'),
    (10, 'Therefore', 'However'),
    (11, 'his', 'their'),
    (12, 'condemn', 'be condemned'),
    (10, 'Therefore', 'Nevertheless'),
    (4, 'performances', 'performance'),
], instr=NOTE, ex={
    'are': 'Cash rewards (số nhiều) → are.',
    'to work': 'encourage sb to V.',
    'much': 'as much as £100 (số tiền) – không dùng many.',
    'of': 'in recognition of = để ghi nhận.',
    'latter': 'the latter approach = cách sau (trong hai cách) – later chỉ thời gian.',
    'academically': 'Bổ nghĩa cho tính từ gifted → trạng từ academically.',
    'little': 'with little hope of obtaining the higher grades = gần như không có hy vọng.',
    'However': 'Câu này đối lập với ý trước (nguy hiểm của phần thưởng theo kết quả) → However.',
    'Nevertheless': 'Cũng chấp nhận Nevertheless.',
    'their': 'parents (số nhiều) → their own judgement.',
    'be condemned': 'Bị động: they should not be condemned for …',
    'performance': 'exam performance (không đếm được) – chấp nhận như một lỗi hợp lệ.',
})

section('SECTION C: READING')
mcq('Part 1. Choose the best answer for each blank (câu 56–65 = câu 1–10).', 10, 446, 591, 'CADCDBADBA', renum=55,
    passage=rn(P(T(425, 425), T(426, 441), T(442, 445)), 55), instr=NOTE, ex={
    56: 'substitute A with B = thay A bằng B.',
    57: 'a substantial difference = chênh lệch đáng kể.',
    58: 'undoubtedly greater = chắc chắn cao hơn.',
    59: 'intense effort = nỗ lực lớn.',
    60: 'the well-being of livestock = phúc lợi vật nuôi.',
    61: 'optimal living conditions = điều kiện sống tối ưu.',
    62: 'good value for money = đáng đồng tiền.',
    63: 'concerns first surfaced = mối lo ngại lần đầu xuất hiện.',
    64: 'cut out sth from one\'s diet = loại bỏ khỏi chế độ ăn.',
    65: 'account for 5% = chiếm 5%.',
})
gaps('Part 2. Fill each space with ONE word (câu 66–75 = câu 1–10).', 10, {
    66: 'which', 67: 'between|aged', 68: 'contrast|comparison', 69: 'start|enter|reach|attend|begin', 70: 'it',
    71: 'spending', 72: 'low|rare|limited', 73: 'stay|keep|remain', 74: 'on', 75: 'before|near|around|at',
}, passage=rn(P(T(605, 609), T(610, 612), T(613, 616)), 65), instr=NOTE, ex={
    66: 'the age at which = độ tuổi mà.',
    67: 'between 10 and 12 years old.',
    68: 'In contrast = Ngược lại.',
    69: 'until they start high school = đến khi vào cấp 3.',
    70: 'as it is in the US (it = owning a mobile phone).',
    71: 'Mệnh đề rút gọn chủ động: …, spending several hours daily.',
    72: 'remains comparatively low = vẫn tương đối thấp.',
    73: 'stay in touch = giữ liên lạc.',
    74: 'the focus is on V-ing = trọng tâm là.',
    75: 'limiting use before bedtime = hạn chế dùng trước giờ ngủ.',
})
mcq('Part 3. Teenage brains – choose the best answer (câu 76–82 = câu 1–7).', 7, 681, 727, 'DBDCADB', renum=75,
    passage=P(T(630, 632), T(633, 644), T(645, 650), T(651, 658), T(659, 663), T(664, 673), T(674, 680)), instr=NOTE, ex={
    76: '"Until I read … I\'d always assumed…", "It was for people like me" → thừa nhận mình hiểu biết hạn chế.',
    77: '"until 20 years ago, it was assumed… The findings of brain scans… have now revealed" → tiến bộ khoa học còn khá mới.',
    78: 'Nhật ký kể chuyện cá nhân rồi mới nhắc "Man landed on the moon" → chú trọng chuyện bản thân hơn sự kiện lớn.',
    79: 'Thí nghiệm bị "bỏ rơi" trong trò chơi → mức nhạy cảm với việc bị loại trừ.',
    80: '"This seems regrettable" – tiếc vì bà không muốn đưa ra giải pháp cụ thể.',
    81: 'take the mickey out of = chế giễu ≈ sneer at.',
    82: 'Người lớn cảm thấy bị tổn thương, phẫn nộ trước mong muốn độc lập của tuổi teen → không muốn thay đổi quan điểm cũ về tuổi trẻ và quyền uy thế hệ.',
})
tf('Part 4. Questions 1–7 (câu 83–89). TRUE / FALSE / NOT GIVEN', 7, [(n + 82, t) for n, t in numbered_items(796, 802, 1, 7)], 'NFNTTFN',
    passage=P(T(737, 737), T(738, 738), T(739, 744), T(745, 752), T(753, 759), T(760, 763), T(769, 776), T(777, 784)), instr=NOTE, ex={
    83: 'Bài nói bắt tay thể hiện tình bạn, chốt giao dịch… nhưng không nói đến lòng hiếu khách.',
    84: '"there has not been any reliable evidence to prove this assumption".',
    85: 'Chỉ nói "nothing hiding up their sleeve", không nói xắn tay áo.',
    86: '"catch-all utility … makes interpretation difficult… complex and ambiguous motif".',
    87: 'Quakers xem bắt tay là "more democratic form of greeting… regardless of station".',
    88: '"nearly a quarter" chứ không phải đúng 25%.',
    89: 'Nghiên cứu nói phát hiện "chemical signals" để giao tiếp, không nói chất độc.',
})
gaps('Part 4. Questions 8–11 (câu 90–93). Complete the summary (NO MORE THAN THREE WORDS AND/OR A NUMBER).', 4, {
    90: 'religious ceremonies', 91: 'fidelity', 92: 'two kisses|2 kisses', 93: 'swine flu',
}, passage=rn(P(T(814, 814), T(815, 820)), 82), instr=NOTE, ex={
    90: 'D: "used in religious ceremonies".',
    91: 'D: "a kiss was used as a sign of fidelity".',
    92: 'E: "In Paris, two kisses are common".',
    93: 'E: "In 2009, la bise was temporarily paused as swine flu became a concern".',
})
gaps('Part 4. Questions 12–13 (câu 94–95). Answer with NO MORE THAN TWO WORDS.', 2, {
    94: 'the bise|la bise|bise|cheek kisses|cheek kissing|physical contact', 95: 'germs|bacteria',
}, prompts={94: T(828, 828)[4:], 95: T(829, 829)[4:]}, instr=NOTE, ex={
    94: 'E: "The reduction in social contacts of a physical nature is advised… That includes the practice of the bise".',
    95: 'F: "a handshake could easily spread germs".',
})

section('SECTION D: WRITING')
rewrite('Part 1. Rewrite using the word given (câu 96–100 = câu 1–5).', 5, 841, 885, {
    96: 'He is all fingers and thumbs when it comes to mending anything|He is all thumbs when it comes to mending anything|His fingers are all thumbs when it comes to mending anything',
    97: "Jim felt ill at ease because he didn't know anyone at the party|Jim didn't feel at ease because he didn't know anyone at the party|Jim did not feel at ease because he did not know anyone at the party|Jim was ill at ease because he didn't know anyone at the party",
    98: "I've gone off that program because I've watched it too often|I have gone off that program because I have watched it too often|I've gone off that programme because I've watched it too often",
    99: "Why don't you two bury the hatchet and become friends again|Why don't you two bury the hatchet and make friends again",
    100: 'At your age, you should be able to stand on your own two feet, Henry|At your age, you should be able to stand on your own feet, Henry|At your age, you should have learnt to stand on your own two feet, Henry|At your age, you should have learnt to stand on your own feet, Henry|At your age, you should have learned to stand on your own two feet, Henry',
}, renum=95, instr='Viết lại cả câu. ' + NOTE, manual={
    96: ('He is the clumsiest person in the world when it comes to mending anything. (FINGERS)', '___'),
    97: ('Jim felt uncomfortable because he didn’t know anyone at the party. (EASE)', '___'),
    98: ('I’m sick of that program because I’ve watched it too often. (OFF)', '___'),
    99: ('Why don’t you two forget the differences and become friends again? (HATCHET)', '___'),
    100: ('At your age, you should have learnt to do things for yourself, Henry. (FEET)', '___'),
}, ex={
    96: 'be all fingers and thumbs = vụng về.',
    97: 'feel ill at ease = cảm thấy không thoải mái.',
    98: 'go off sth = không còn thích nữa.',
    99: 'bury the hatchet = làm lành.',
    100: 'stand on one\'s own (two) feet = tự lập.',
})
essay('Part 2. Letter writing (120–150 words)', 10, T(887, 893), words=140, guide=(
    'Dear …, → cảm ơn thư, giới thiệu chủ đề. '
    'Ý 1: 30/4/1975 – giải phóng miền Nam, thống nhất đất nước. '
    'Ý 2: lễ kỷ niệm 50 năm: diễu binh, diễu hành tại TP.HCM, bắn pháo hoa, treo cờ khắp nơi, chương trình nghệ thuật, nhiều người xem trực tiếp/truyền hình. '
    'Ý 3: cảm nghĩ: tự hào, biết ơn thế hệ đi trước, trân trọng hòa bình. '
    'Kết: mời bạn đến Việt Nam. Ký tên: Lan Anh – 75 Le Loi Street, Vinh City, Nghe An Province.'))
essay('Part 3. Essay (at least 250 words)', 15, T(938, 941), words=260, guide=(
    'Mở bài: nêu quan điểm (VD: đồng ý phần lớn – quảng cáo dùng người nổi tiếng gây hại nhiều hơn lợi cho người tiêu dùng). '
    'Thân bài 1: người hâm mộ mua theo thần tượng, không xét chất lượng; giá sản phẩm bị đội lên vì chi phí thuê sao; quảng cáo sai sự thật (VD: các vụ người nổi tiếng quảng cáo thực phẩm chức năng, kẹo rau kém chất lượng). '
    'Thân bài 2 (nhượng bộ): người nổi tiếng uy tín có thể tăng nhận diện, lan tỏa sản phẩm tốt, chiến dịch xã hội. '
    'Kết bài: người tiêu dùng cần tỉnh táo; cần luật chặt chẽ về trách nhiệm của người quảng cáo.'))
