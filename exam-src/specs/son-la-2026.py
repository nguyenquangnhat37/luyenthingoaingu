# Đề tuyển sinh 10 chuyên Anh – Sơn La, năm học 2026–2027 (thi 02/6/2026). Lời giải: Claude.
# Đề không ghi điểm từng phần → tạm tính 0,1 điểm/câu khách quan; viết lại câu 0,5; email 0,5; đoạn văn 1,5.
exam(id='son-la-2026', title='Chuyên Anh Sơn La 2026–2027', school='THPT chuyên Sơn La', province='Sơn La',
     year=2026, date='02/6/2026', minutes=150, source='Đề Chuyên Anh Sơn La 2026.txt')

section('SECTION I: LISTENING')
listening('Part 1–4. Listening (Q1–25)', 2.5, 1, 25, note='Không có file nghe (và tranh của Part 1) đi kèm đề nên phần này không chấm tự động.')

section('SECTION II: LEXICO-GRAMMAR')
mcq('Part 1. Choose the best option to complete the passage.', 0.5, 185, 214, 'ABAAC',
    passage=P(T(172, 172), T(173, 176), T(177, 179), T(180, 184)), ex={
    26: 'which thay cho cả ý "giảm phát thải đáng kể"; A đúng cấu trúc (không thừa tân ngữ như C).',
    27: 'Chủ ngữ là danh động từ: Reducing pollution … has encouraged …',
    28: 'although + mệnh đề (despite + danh từ/V-ing).',
    29: 'Because: nguyên nhân – vấn đề môi trường ngày càng nghiêm trọng nên các thành phố hỗ trợ tài chính.',
    30: 'Đảo ngữ điều kiện loại 1: should the governments encourage … (= if the governments encourage), mệnh đề chính dùng "can".',
})
mcq('Part 2. Choose the best option to complete the passage.', 1.0, 241, 306, 'ABCABAABBD',
    passage=P(T(218, 218), T(219, 224), T(225, 229), T(230, 234), T(235, 240)), ex={
    31: 'Hiện tại hoàn thành: đã dần phát triển thành (từng bị coi là không thực tế).',
    32: 'Điều kiện hỗn hợp: If + had V3 (10 năm trước), S + would be (hiện tại).',
    33: 'less expensive than = rẻ hơn.',
    34: 'reach a milestone = đạt cột mốc.',
    35: 'have often been viewed as = thường được xem là (bị động hiện tại hoàn thành).',
    36: 'look through the data = rà soát, kiểm tra dữ liệu.',
    37: 'ready to be processed = sẵn sàng để được xử lý.',
    38: 'come up against = đối mặt với (khó khăn).',
    39: 'The more …, the more reliable … (càng … càng …).',
    40: 'take sth into account = cân nhắc.',
})
wordform('Part 3. Give the correct form of the CAPITAL word.', 0.5, 310, 323, {
    41: 'dissatisfaction', 42: 'disappearance', 43: 'decisive', 44: 'complaints', 45: 'inconclusive',
}, ex={
    41: 'express + danh từ: dissatisfaction = sự bất mãn.',
    42: 'The sudden + danh từ: disappearance = sự biến mất.',
    43: 'decisive leadership = sự lãnh đạo quyết đoán.',
    44: 'a wide variety of + danh từ số nhiều: complaints.',
    45: 'Dữ liệu cần phân tích thêm → inconclusive = chưa đi đến kết luận.',
})
wordform('Part 4. Fill in each blank with ONE preposition or article.', 0.5, 327, 331, {
    46: 'for', 47: 'of', 48: 'on', 49: 'for|under', 50: 'a',
}, ex={
    46: 'have a talent for = có năng khiếu về.',
    47: 'be aware of = nhận thức được.',
    48: 'concentrate on = tập trung vào.',
    49: 'in the garage for repair = đang ở xưởng để sửa.',
    50: 'a large number of + N số nhiều.',
})

section('SECTION III: READING')
gaps('Part 1. Fill each blank with ONE correct word.', 0.5, {
    51: 'who|that', 52: 'enables|allows|helps|equips', 53: 'into', 54: 'as|because|since', 55: 'fully|well|better',
}, passage=P(T(336, 340), T(341, 344), T(345, 349)), ex={
    51: 'students who have mastered … (đại từ quan hệ chỉ người).',
    52: 'enable sb to V = giúp ai có thể làm gì.',
    53: 'put sth into practice = áp dụng vào thực tế.',
    54: 'as/because: nêu lý do khó khăn.',
    55: 'fully prepared = được chuẩn bị đầy đủ.',
})
choice('Part 2. Which section (A–D) contains the following information?', 0.5, numbered_items(387, 396, 56, 5),
    ['Section A', 'Section B', 'Section C', 'Section D'], 'CBCAD',
    passage=P(T(354, 354), T(355, 357), T(358, 364), T(365, 371), T(372, 378), T(379, 385)), ex={
    56: 'C: đốt rơm rạ, phụ phẩm nông nghiệp là nguyên nhân chính.',
    57: 'B: du lịch, nhà hàng sụt giảm khách vì không khí ô nhiễm.',
    58: 'C: dùng ảnh vệ tinh để giám sát đốt lộ thiên và xử phạt.',
    59: 'A: khuyên trẻ em và người già tránh ra ngoài.',
    60: 'D: chiến dịch giúp cộng đồng tự theo dõi chỉ số chất lượng không khí.',
})
mcq('Part 3. Choose the best option to answer the questions.', 0.7, 428, 471, 'BCCDABB',
    passage=P(T(400, 400), T(401, 408), T(409, 414), T(415, 420), T(421, 426)), ex={
    61: 'shatter = phá vỡ → destroyed.',
    62: '"these technological advancements" = các ứng dụng, nền tảng AI đã nêu.',
    63: '"suggesting sophisticated alternatives that enhance a user\'s writing style".',
    64: 'Bài nêu lợi ích, hạn chế và cách dùng AI cân bằng.',
    65: 'Ngôn ngữ gắn với xã hội, văn hóa nên máy móc thường không hiểu đúng các sắc thái cảm xúc, thành ngữ.',
    66: 'Bài không nhắc đến chi phí đăng ký cao.',
    67: '"a harmonious partnership between human empathy and technological precision".',
})
choice('Part 4 (68–71). Choose the correct heading for each paragraph (i–vi).', 0.4,
    [(68, 'Paragraph A'), (69, 'Paragraph B'), (70, 'Paragraph C'), (71, 'Paragraph D')],
    ['The role of chemical and physical signals', 'Why individual sacrifice ensures group survival', 'The evolution of different ant species',
     'A decentralized approach to task management', 'Collective intelligence versus individual limitations', 'The impact of diet on colony hierarchy'],
    ['v', 'iv', 'i', 'ii'], labels=['i', 'ii', 'iii', 'iv', 'v', 'vi'],
    passage=P(T(475, 475), T(476, 482), T(483, 489), T(490, 496), T(497, 504)), ex={
    68: 'A: cá thể kiến hạn chế nhưng tập thể có "swarm intelligence".',
    69: 'B: phân công lao động không do thủ lĩnh trung tâm mà tự hình thành.',
    70: 'C: pheromone (hóa học), tín hiệu xúc giác và rung động (vật lý).',
    71: 'D: hy sinh cá nhân vì sự tồn tại của đàn.',
})
tf('Part 4 (72–75). TRUE / FALSE / NOT GIVEN', 0.4, numbered_items(528, 531, 72, 4), 'FTTN', ex={
    72: '"roles are not assigned by a central leader" → FALSE.',
    73: '"The strength of the trail is reinforced as more ants use it" → TRUE.',
    74: 'Robotics, khoa học máy tính đang phát triển thuật toán dựa trên cơ chế này → TRUE.',
    75: 'Bài chỉ nói đầu của chúng có hình dạng để bịt cửa tổ, không nói hung hăng nhất → NOT GIVEN.',
})

section('SECTION IV: WRITING')
rewrite('Part 1. Finish each sentence so that it means the same.', 0.5, 536, 546, {
    76: 'her friend called her did Mai remember that she had had the English club meeting|her friend had called her did Mai remember that she had had the English club meeting|her friend called her did Mai remember the English club meeting|her friend called her did Mai remember that she had the English club meeting|her friend called did Mai remember that she had had the English club meeting',
    77: 'dedication inspired the whole class, developed a revolutionary app',
    78: 'expected to announce the winner of the STEM Contest tomorrow',
    79: 'trying to memorize the entire textbook the night before the final exam|in trying to memorize the entire textbook the night before the final exam|trying to memorise the entire textbook the night before the final exam|in trying to memorise the entire textbook the night before the final exam',
    80: 'interacted with her pen pal from France for two months|interacted with her French pen pal for two months',
}, ex={
    76: 'Only after + mệnh đề + trợ động từ + S + V (đảo ngữ).',
    77: 'Mệnh đề quan hệ không xác định với whose + N.',
    78: 'Bị động với động từ tường thuật: S + is expected + to V.',
    79: 'There is no point (in) + V-ing = làm … là vô ích.',
    80: 'The last time … was + khoảng thời gian ago = S + has not V3 + for + khoảng thời gian.',
})
essay('Part 2. Email writing (70–80 words)', 0.5, T(549, 551), words=80, guide=(
    'Bố cục email: Hi David, → mở đầu hỏi thăm ngắn. Nội dung: tên khóa học (VD: khóa luyện nói tiếng Anh/khóa lập trình), '
    'học bao lâu/mấy buổi; lý do thích: giáo viên nhiệt tình, bài học tương tác, linh hoạt thời gian, có bạn học khắp nơi. '
    'Rủ David cùng tham gia. Kết: Best wishes, Minh. Đảm bảo 70–80 từ.'))
essay('Part 3. Paragraph writing (140–160 words)', 1.5, T(555, 558), words=150, guide=(
    'Câu chủ đề: hoạt động tình nguyện mang lại nhiều lợi ích cho cá nhân và xã hội. '
    'Lợi ích 1 – phát triển sự thấu cảm: tiếp xúc với người già, trẻ em khó khăn → hiểu và chia sẻ. '
    'Lợi ích 2 – kỹ năng sống: làm việc nhóm, tổ chức, giao tiếp, giải quyết vấn đề. '
    'Lợi ích 3 – gắn kết cộng đồng: mọi người cùng hướng tới mục tiêu chung, tin tưởng nhau hơn. '
    'Câu kết: khuyến khích học sinh tham gia tình nguyện thường xuyên.'))
