# Đề tuyển sinh 10 chuyên Anh – Phú Thọ, năm học 2026–2027. Lời giải: Claude.
exam(id='phu-tho-2026', title='Chuyên Anh Phú Thọ 2026–2027', school='THPT chuyên Hùng Vương', province='Phú Thọ',
     year=2026, date='', minutes=150, source='Đề Chuyên Anh Phú Thọ 2026.txt')

section('I. LISTENING')
listening('Part 1–3. Listening (Q1–20)', 2.0, 1, 20)

section('II. LEXICO-GRAMMAR')
mcq('Part 1. Choose the word or phrase that best completes each sentence.', 1.5, 114, 227, 'BDCACDBABACDABD', ex={
    21: 'Chủ ngữ They, mệnh đề phủ định → câu hỏi đuôi khẳng định: did they?',
    22: 'would rather + V nguyên mẫu (sở thích hiện tại).',
    23: 'different from = khác với.',
    24: 'must have + V3: chắc hẳn đã (suy luận chắc chắn về quá khứ).',
    25: 'Vệ tinh "được phóng" → phân từ bị động: Launched.',
    26: 'meanwhile = trong khi đó (hai việc diễn ra song song, tương phản).',
    27: 'ease off (the tension) = làm dịu, giảm bớt căng thẳng.',
    28: 'Cụm phân từ "Designed by…" phải bổ nghĩa cho chủ ngữ the Statue of Liberty.',
    29: 'What makes the project so remarkable is that … (mệnh đề danh từ làm chủ ngữ).',
    30: 'be at loggerheads (over sth) = bất đồng gay gắt.',
    31: 'categorically reject = bác bỏ thẳng thừng.',
    32: 'a prolific writer = nhà văn sáng tác nhiều.',
    33: 'work on the premise that … = làm việc dựa trên giả định rằng.',
    34: 'underestimate = đánh giá thấp.',
    35: 'Trả lời câu hỏi dự đoán: Certainly! (đã có xe không người lái).',
})
gaps('Part 2. Supply the correct form of the words in brackets.', 1.0, {
    36: 'scientists', 37: 'enabled', 38: 'admiration', 39: 'powerful', 40: 'unchanging|changeless',
    41: 'complicated', 42: 'beliefs', 43: 'numerous', 44: 'increasingly', 45: 'unknown',
}, bases={36: 'science', 37: 'able', 38: 'admire', 39: 'power', 40: 'change', 41: 'complicate', 42: 'believe',
          43: 'number', 44: 'increase', 45: 'know'}, passage=T(233, 247), ex={
    36: 'modern scientists = các nhà khoa học hiện đại (chủ ngữ của "possessed").',
    37: 'enable sb to V; quá khứ → enabled.',
    38: 'fear and admiration = sợ hãi và ngưỡng mộ.',
    39: 'more powerful telescopes = kính thiên văn mạnh hơn.',
    40: 'small and unchanging = nhỏ bé và bất biến (trái với "dynamic").',
    41: 'more complicated = phức tạp hơn.',
    42: 'traditional beliefs = những niềm tin truyền thống.',
    43: 'numerous difficulties = vô số khó khăn.',
    44: 'increasingly reliable = ngày càng đáng tin cậy.',
    45: 'the unknown = điều chưa biết.',
})
errors('Part 3. Identify 5 mistakes and correct them.', 0.5, 46, 5, list(zip(range(1, 12), raw(265, 275))), [
    (3, 'number', 'amount'),
    (5, 'by', 'in'),
    (6, 'staying', 'stay'),
    (8, 'However', 'As a result'),
    (10, 'device', 'devices'),
    (8, 'However', 'Consequently'),
], instr='Ví dụ: Line 1: have → has', ex={
    'amount': 'a great amount of + danh từ không đếm được (time).',
    'in': 'in a positive or negative way = theo hướng tích cực hay tiêu cực.',
    'stay': 'allow sb to + V nguyên mẫu.',
    'As a result': 'Câu sau là hệ quả của việc thích nhắn tin → As a result/Consequently thay cho However.',
    'devices': 'electronic devices (danh từ đếm được, số nhiều).',
    'Consequently': 'Cũng chấp nhận Consequently.',
})

section('III. READING')
mcq('Part 1. Choose the answer that best fits each blank.', 1.0, 306, 373, 'CCBADADDAB',
    passage=P(T(291, 291), T(292, 298), T(299, 305)), ex={
    51: 'small enough + to V (đủ nhỏ để đặt trên bậu cửa sổ).',
    52: 'command a high price = được trả giá cao.',
    53: 'attract the attention of = thu hút sự chú ý của.',
    54: 'at good prices = với giá tốt.',
    55: 'Having lost …: hành động mất cây xảy ra trước hành động quyết định.',
    56: 'look into = tìm hiểu, xem xét.',
    57: 'a grain of rice = một hạt gạo.',
    58: 'which thay cho "information".',
    59: 'prevent sb from V-ing = ngăn ai làm gì.',
    60: 'Therefore: vì gắn chip không ngăn được trộm nên ông lắp thêm hệ thống báo động.',
})
gaps('Part 2. Fill each blank with ONE suitable word.', 1.0, {
    61: 'one', 62: 'meet', 63: 'from', 64: 'gaps', 65: 'and', 66: 'Moreover|Furthermore|Additionally|Importantly|Crucially',
    67: 'scale|level', 68: 'horse', 69: 'long', 70: 'that|which',
}, passage=P(T(376, 383), T(384, 391)), ex={
    61: 'one of the world\'s youngest populations.',
    62: 'meet demands = đáp ứng nhu cầu.',
    63: 'suffer from = chịu, mắc phải.',
    64: 'bridge the gaps = thu hẹp khoảng cách (kỹ năng mềm).',
    65: 'communication, collaboration, and adaptability (liệt kê).',
    66: 'Moreover/Furthermore: bổ sung thêm ưu điểm.',
    67: 'on a regional scale = ở quy mô khu vực.',
    68: 'put the cart before the horse = làm ngược trình tự.',
    69: 'in the long run = về lâu dài.',
    70: 'pipelines that link … (đại từ quan hệ).',
})
mcq('Part 3. Choose the correct answer to each question.', 1.0, 436, 493, 'ACDBACBDAD',
    passage=P(T(396, 396), T(397, 401), T(402, 406), T(407, 410), T(411, 414), T(415, 418), T(419, 422), T(423, 427), T(428, 431), T(432, 435)), ex={
    71: 'Bài bàn về sự suy giảm trò chuyện thực sự trong thời đại số.',
    72: '"even talk is considered too intimate a contact" → người ta ngại nói chuyện với nhau.',
    73: '"alone together … a tribe of one" → kết nối điện tử nhưng cô lập.',
    74: '"The audience … with lit machines in their laps" → their = the audience.',
    75: 'growing = increasing.',
    76: 'Bài nói các chính trị gia ngày càng phân cực, thù ghét nhau – không nói "không có xung đột".',
    77: 'Cái chết của trò chuyện được tuyên bố nhiều như của sách → ví dụ về dự đoán sai.',
    78: 'remarkable = đáng chú ý ↔ minor = nhỏ, không đáng kể.',
    79: '"deep down they, too, still want someone to talk to".',
    80: 'Hiện tượng "post-digital": mọi người vẫn khao khát gặp gỡ thật.',
})

section('IV. WRITING')
rewrite('Part 1 (81–85). Finish each sentence so that it means the same.', 0.5, 498, 509, {
    81: 'would Jane agree to such an unreasonable demand',
    82: 'so rapidly that it opened many new offices abroad|so quickly that it opened many new offices abroad|so fast that it opened many new offices abroad',
    83: 'had very little experience, she managed to solve the problem effectively|had very little experience, she still managed to solve the problem effectively|had little experience, she managed to solve the problem effectively',
    84: 'not been for the high salary, Tony would not have accepted the job|not been for the high salary, he would not have accepted the job',
    85: 'completely mystified by alternative medicine|completely baffled by alternative medicine|totally mystified by alternative medicine|completely puzzled by alternative medicine|completely in the dark about alternative medicine',
}, ex={
    81: 'Never + trợ động từ + S + V (đảo ngữ).',
    82: 'such a + adj + N + that = S + V + so + adv + that.',
    83: 'In spite of + V-ing → Although + mệnh đề.',
    84: 'If it had not been for + N, S + would not have V3 (điều kiện loại 3).',
    85: 'be a mystery to sb = sb be mystified/baffled by sth.',
})
rewrite('Part 1 (86–90). Use the words given (2–6 words).', 0.5, 513, 536, {
    86: 'a fish out of water',
    87: 'on the tip of my tongue',
    88: 'at a loss for words|at a loss for what to say',
    89: 'as a last resort|as a last resort after having tried all methods',
    90: 'turned on the waterworks|switched on the waterworks',
}, ex={
    86: 'feel like a fish out of water = thấy lạc lõng.',
    87: 'on the tip of one\'s tongue = sắp nhớ ra.',
    88: 'be at a loss for words = không biết nói gì.',
    89: 'as a last resort = như phương án cuối cùng.',
    90: 'turn on the waterworks = òa khóc.',
})
essay('Part 2. Paragraph writing (140–160 words)', 1.0, T(538, 539), words=150, guide=(
    'Câu chủ đề: đồng ý – học sinh cần biết dùng AI hiệu quả để tự học. '
    'Lợi ích: giải thích kiến thức theo tốc độ riêng, phản hồi tức thì (chấm bài viết, phát âm), tạo bài luyện tập cá nhân hóa. '
    'Điều kiện "hiệu quả": đặt câu hỏi đúng, kiểm chứng thông tin, dùng AI để hiểu chứ không chép đáp án, tránh phụ thuộc. '
    'Câu kết: AI là trợ thủ đắc lực nếu dùng có trách nhiệm.'))
