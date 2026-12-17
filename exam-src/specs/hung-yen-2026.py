# Đề tuyển sinh 10 chuyên Anh (và chuyên Pháp, Trung, Hàn) – Hưng Yên, năm học 2026–2027. Lời giải: Claude.
exam(id='hung-yen-2026', title='Chuyên Anh Hưng Yên 2026–2027', school='THPT chuyên Hưng Yên', province='Hưng Yên',
     year=2026, date='', minutes=150, source='Đề Chuyên Anh Hưng Yên 2026.txt')

section('SECTION I. LISTENING')
listening('Part 1–4. Listening (Q1–25)', 2.5, 1, 25)

section('SECTION II. VOCABULARY AND GRAMMAR')
mcq('Part 1. Choose the best word or phrase.', 1.0, 129, 186, 'CBDDBCBDBB', ex={
    26: 'be above the law = đứng trên pháp luật.',
    27: 'as if = như thể (anh ta không hề biết gì về vụ việc).',
    28: "needn't have + V3 = lẽ ra không cần làm (nhưng đã làm): đằng nào tàu cũng đã chạy.",
    29: 'Cụm phân từ đầu câu phải cùng chủ ngữ với mệnh đề chính → chủ ngữ là Le Corbusier (D). C sai vì chủ ngữ là "influence".',
    30: 'irreparably damaged = bị tổn hại không thể cứu vãn.',
    31: 'demand that + S + V(nguyên mẫu) → be verified (giả định cách, bị động).',
    32: 'get round to sth = rốt cuộc cũng thu xếp được để làm việc gì.',
    33: 'concrete proof = bằng chứng xác thực.',
    34: 'strike a chord with sb = chạm đến cảm xúc của ai.',
    35: '"Tell me about it" = Tôi cũng thấy y như vậy (đồng cảm).',
})
gaps('Part 2. Give the correct form of the capital words.', 0.5, {
    36: 'involuntarily', 37: 'constriction', 38: 'resilient', 39: 'triumphant', 40: 'comeback',
}, bases={36: 'voluntary', 37: 'constrict', 38: 'resilience', 39: 'triumph', 40: 'come'},
    passage=T(190, 197), ex={
    36: 'Trạng từ bổ nghĩa cho "absent"; vắng mặt do bệnh, ngoài ý muốn → involuntarily.',
    37: 'significant + danh từ: constriction = sự co thắt.',
    38: 'remain + tính từ: resilient = kiên cường.',
    39: 'be + tính từ: triumphant = thắng lợi vang dội.',
    40: 'her + danh từ: comeback = sự trở lại.',
})
errors('Part 3. Identify the 5 mistakes and correct them.', 0.5, 41, 5, numbered_sentences(201, 210), [
    (2, 'necessity', 'necessary'),
    (3, 'play', 'playing'),
    (4, 'are', 'is'),
    (6, 'reserve', 'reverse'),
    (7, 'to pose', 'pose'),
    (3, 'play', 'which play'),
], unit='Câu', instr='Ví dụ: Sentence 0: vital → vitally', ex={
    'necessary': 'genes (which are) necessary for good health – cần tính từ.',
    'playing': 'many of them playing a crucial role (rút gọn mệnh đề) – hoặc many of which play.',
    'is': 'Every mechanism + động từ số ít.',
    'reverse': 'harder to reverse = khó đảo ngược (reserve = đặt trước – sai nghĩa).',
    'pose': 'whether these changes are temporary or pose a threat – song song hai động từ chia thì.',
    'which play': 'many of which play a crucial role (cũng chấp nhận).',
})

section('SECTION III. READING')
gaps('Part 1. Fill in each blank with ONE suitable word.', 0.5, {
    46: 'why', 47: 'with', 48: 'sense|feeling', 49: 'missing', 50: 'loyalty',
}, passage=P(T(220, 220), T(221, 230)), ex={
    46: 'This is why = Đây là lý do vì sao.',
    47: 'associate A with B = gắn A với B.',
    48: 'a sense of urgency = cảm giác cấp bách.',
    49: 'avoid + V-ing; miss out = bỏ lỡ.',
    50: 'brand loyalty = lòng trung thành với thương hiệu.',
})
mcq('Part 2. Choose the best answer to fill in each blank.', 0.5, 245, 269, 'ACACC',
    passage=P(T(233, 239), T(240, 244)), ex={
    51: 'struggle to recall = vật lộn mãi mới nhớ ra.',
    52: 'Máy tính, điện thoại là "ổ cứng ngoài" → lưu thông tin bên ngoài bộ não.',
    53: 'wisdom contained in them … access to IT (danh từ không đếm được, số ít).',
    54: 'Họ trở thành "thư viện di động" → thuộc lòng cả những tác phẩm dài.',
    55: 'Đọc kỹ thay vì đọc nhiều → coi trọng chất lượng hơn số lượng.',
})
mcq('Part 3. Read the passage and choose the best answer.', 1.0, 298, 351, 'BBBDABDACB',
    passage=P(T(272, 277), T(282, 286), T(287, 292), T(293, 297)), ex={
    56: 'Nền tảng được thiết kế để phô bày thành công và che giấu khó khăn → khai thác nhu cầu được thuộc về.',
    57: 'crystallized = trở nên rõ ràng, được định hình rõ.',
    58: 'green-FOMO: thông điệp bền vững khiến người tiêu dùng thấy "thiếu đạo đức" nếu không theo kịp → dùng cảm giác tội lỗi về môi trường để thúc đẩy mua sắm.',
    59: 'Đoạn 2: marketing khai thác cả lo âu xã hội (influencer) lẫn áp lực đạo đức (green-FOMO).',
    60: 'Người tiêu dùng mua để xoa dịu cảm giác "thiếu đạo đức" → vòng tiêu dùng được duy trì.',
    61: '"not simply a matter of personal resolve; it demands … a broader rethinking" → cần thay đổi tư duy rộng hơn.',
    62: '"This trend" = văn hóa "luôn sẵn sàng liên lạc" (constant availability).',
    63: 'Kết nối liên tục khiến tư duy sâu, bền bỉ ngày càng khó.',
    64: 'Công cụ số dùng để tăng hiệu quả lại vô tình làm khó làm việc sâu → C.',
    65: 'Bài nói về việc cấu trúc số khai thác FOMO và sự xuất hiện của JOMO.',
})
choice('Part 4. Choose the correct sentences (A–E) to fill in the gaps.', 0.5,
    [(66, ''), (67, ''), (68, ''), (69, ''), (70, '')],
    [T(373, 373)[3:], T(374, 374)[3:], T(375, 375)[3:], T(376, 376)[3:], T(377, 377)[3:]], 'CEBAD',
    passage=P(T(354, 354), T(355, 357), T(358, 361), T(362, 364), T(365, 367), T(368, 371)), ex={
    66: 'Sau "creates serious environmental problems" → cái giá thật của quần áo rẻ do hành tinh gánh.',
    67: 'Đoạn về sợi tổng hợp → Furthermore, giặt đồ tổng hợp thải vi nhựa ra đại dương.',
    68: 'Đoạn về ô nhiễm nước → hại sinh vật thủy sinh và người dùng nguồn nước.',
    69: 'Quần áo bị vứt bỏ nhiều → Consequently, hàng triệu tấn rác dệt may ra bãi rác.',
    70: 'Đoạn kết về tín hiệu tích cực → If these efforts continue …',
})
choice('Part 5. Choose the most suitable heading for each paragraph.', 0.5,
    [(71, 'Paragraph B'), (72, 'Paragraph C'), (73, 'Paragraph D'), (74, 'Paragraph E'), (75, 'Paragraph F')],
    ['Other experiments following Calhoun’s experiment offering a clearer indication', 'The effects of crowding on people in the social scope',
     'Extreme psychological reaction to crowding', 'Problems that result in crowding', 'Responsibility does not work',
     'What causes the upset feel of crowding', 'Definitions of crowding and density', 'Nature and results of Calhoun’s experiment'],
    ['vii', 'viii', 'i', 'vi', 'ii'], labels=['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii'],
    passage=P(T(401, 406), T(407, 413), T(414, 421), T(422, 426), T(427, 432), T(437, 447)),
    instr='Ví dụ: Paragraph A: iv. Có hai tiêu đề thừa.', ex={
    71: 'Đoạn B phân biệt density và crowding → định nghĩa.',
    72: 'Đoạn C mô tả thí nghiệm của Calhoun và kết quả.',
    73: 'Đoạn D: các nghiên cứu tiếp theo trên người cho thấy rõ hơn (social density).',
    74: 'Đoạn E: lý do đông đúc khiến ta khó chịu (quá tải kích thích, thiếu riêng tư).',
    75: 'Đoạn F: nghiên cứu thực địa về tác động của mật độ xã hội lên con người.',
})

section('SECTION IV. WRITING')
rewrite('Part 1. Finish each sentence so that it means the same.', 0.3, 451, 456, {
    76: 'seeing it on the stage did I understand Hamlet|seeing Hamlet on the stage did I understand it|seeing it on stage did I understand Hamlet|seeing Hamlet on stage did I understand it|I had seen Hamlet on the stage did I understand it|I saw Hamlet on the stage did I understand it|I had seen it on the stage did I understand Hamlet|I saw it on the stage did I understand Hamlet',
    77: "mother's support, the little boy could not have prepared well for the presentation|mother's support, the little boy would not have been able to prepare well for the presentation|mother's support, the little boy could not prepare well for the presentation|mother supporting him, the little boy could not have prepared well for the presentation|mother's support, he could not have prepared well for the presentation",
    78: 'he worked, his efforts were not recognized by his boss|he worked, his efforts were not recognised by his boss|he worked, his boss did not recognize his efforts|he worked, his boss did not recognise his efforts|he worked, his efforts went unrecognized by his boss',
}, ex={
    76: 'Only after + V-ing/mệnh đề + trợ động từ + S + V (đảo ngữ).',
    77: 'Without + danh từ, S + could not have + V3 (điều kiện loại 3).',
    78: 'Adv/Adj + as + S + V, … = Mặc dù … (nhượng bộ đảo).',
})
rewrite('Part 2. Complete the second sentence using the word given.', 0.2, 459, 462, {
    79: 'has no flair for|does not have a flair for|does not have any flair for|has little flair for|lacks a flair for',
    80: 'brush up on her English skills|brush up her English skills|brush up on her English|brush up her English',
}, ex={
    79: 'have a flair for = có năng khiếu về.',
    80: 'brush up (on) sth = trau dồi lại.',
})
essay('Part 3. Essay (about 250 words)', 2.0, T(464, 465), words=250, guide=(
    'Mở bài: giới thiệu xu hướng giới trẻ dành nhiều thời gian cho thế giới ảo hơn đời thực. '
    'Vấn đề: (1) sức khỏe – ít vận động, mỏi mắt, mất ngủ; (2) kỹ năng giao tiếp trực tiếp kém, cô lập; '
    '(3) học tập sa sút, nghiện mạng xã hội/game, so sánh bản thân → lo âu. '
    'Giải pháp: (1) cá nhân tự đặt giới hạn thời gian dùng thiết bị, "digital detox"; (2) gia đình làm gương, tổ chức hoạt động chung; '
    '(3) nhà trường tăng hoạt động ngoại khóa, thể thao, CLB; dạy kỹ năng số an toàn. '
    'Kết bài: thế giới ảo hữu ích nhưng cần cân bằng với đời thực.'))
