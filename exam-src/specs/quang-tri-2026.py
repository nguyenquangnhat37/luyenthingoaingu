# Đề tuyển sinh 10 chuyên Anh – Quảng Trị, năm học 2026–2027 (khóa ngày 25/5/2026). Lời giải: Claude.
exam(id='quang-tri-2026', title='Chuyên Anh Quảng Trị 2026–2027', school='THPT chuyên Lê Quý Đôn', province='Quảng Trị',
     year=2026, date='25/5/2026', minutes=150, source='Đề Chuyên Anh Quảng Trị 2026.txt')

section('SECTION ONE: LISTENING')
listening('Part 1–4. Listening (Q1–25)', 2.5, 1, 25)

section('SECTION TWO: LEXICO-GRAMMAR')
mcq('Part 1. Choose the word or phrase which best completes each sentence.', 0.5, 89, 141, 'BCCCBDABAD', ex={
    26: 'Hỏi "chỗ nào ăn trưa ngon nhất" → giới thiệu một nhà hàng.',
    27: 'Rút gọn mệnh đề quan hệ chủ động: who is standing → standing.',
    28: 'Trật tự tính từ: ý kiến (lovely) – tuổi (old) – nguồn gốc (German).',
    29: 'bring about = mang lại, tạo ra (sự thay đổi).',
    30: 'have a chip on one\'s shoulder = mang tâm trạng ấm ức, hằn học.',
    31: 'merchant vessels = tàu buôn.',
    32: 'bitterly + tính từ cảm xúc tiêu cực (bitterly disappointing / unfortunate) = cay đắng, vô cùng.',
    33: 'deter sb = làm ai nản lòng.',
    34: 'muddled instructions = hướng dẫn lộn xộn, rối rắm.',
    35: 'strike the happy medium = tìm được điểm cân bằng.',
})
errors('Part 2. Each sentence contains ONE mistake. Find and correct it.', 0.5, 36, 5, numbered_items(143, 148, 36, 5), [
    (36, 'too', 'so'),
    (37, 'their', 'its'),
    (38, 'had', 'have'),
    (39, 'risen', 'raised'),
    (40, 'facsimile', 'facilitate'),
], unit='Câu', fixed=True, ex={
    'so': 'so many + N + that … (quá … đến nỗi); "too" không đi với "that".',
    'its': 'An octopus số ít → its body.',
    'have': 'Sự thật hiển nhiên → hiện tại đơn: have.',
    'raised': 'raise (ngoại động từ) – issues raised = vấn đề được nêu ra; rise là nội động từ.',
    'facilitate': 'facilitate a transition = tạo điều kiện thuận lợi; facsimile = bản fax (sai nghĩa).',
})
wordform('Part 3. Give the correct form of the words given.', 0.5, 150, 154, {
    41: 'sportsmanship', 42: 'worthless', 43: 'personified', 44: 'unreasonably', 45: 'questionable',
}, ex={
    41: 'the spirit of sportsmanship = tinh thần thể thao cao thượng.',
    42: 'Đá giả, không có giá trị → worthless.',
    43: 'be personified = được nhân cách hóa (bị động).',
    44: 'Bị buộc tội vô lý → unreasonably (trạng từ bổ nghĩa cho "accused").',
    45: 'questionable decisions = những quyết định đáng ngờ, chưa hợp lý.',
})

section('SECTION THREE: READING COMPREHENSION')
gaps('Part 1. Fill in each numbered space with ONE appropriate word.', 0.5, {
    46: 'But|Yet', 47: 'the|basically|essentially', 48: 'reality|practice|fact', 49: 'keep|continue|try|start|begin',
    50: 'in', 51: 'to', 52: 'compete', 53: 'if|when', 54: 'that', 55: 'look|search',
}, passage=P(T(162, 164), T(165, 168), T(169, 171), T(172, 174), T(175, 176)), ex={
    46: 'But = Nhưng (đặt câu hỏi ngược lại với lời quảng cáo).',
    47: 'Greenwashing is the practice of … = là việc …',
    48: 'in reality = trên thực tế.',
    49: 'keep using = liên tục dùng (những từ mơ hồ).',
    50: 'in fact = thực ra.',
    51: 'be committed to sth = cam kết với.',
    52: 'compete with = cạnh tranh với.',
    53: 'if/when they are caught = nếu bị phát hiện.',
    54: 'the problem is that + mệnh đề.',
    55: 'look for = tìm kiếm.',
})
mcq('Part 2. Choose the word or phrase that best fits each blank.', 0.5, 191, 239, 'BBCAADDCBA',
    passage=P(T(178, 181), T(182, 185), T(186, 190)), ex={
    56: 'cope with = đối phó với.',
    57: 'demands that + S + (should) V: đòi hỏi rằng.',
    58: 'basic skills = kỹ năng cơ bản (tính từ trước danh từ).',
    59: 'address a problem = giải quyết vấn đề.',
    60: 'English as a second language = tiếng Anh như ngôn ngữ thứ hai.',
    61: 'other + danh từ số nhiều (other cultures).',
    62: 'nearly 40 percent = gần 40%.',
    63: 'In the words of … = theo lời của …',
    64: 'make a start = khởi đầu.',
    65: 'the success of our business = sự thành công của doanh nghiệp.',
})
mcq('Part 3. Read the passage and choose the correct answer.', 0.5, 264, 290, 'ACBCC',
    passage=P(T(241, 244), T(249, 252), T(253, 262)), ex={
    66: 'Bài cung cấp thông tin (vị trí, diện tích, lợi ích, nạn phá rừng) về rừng mưa nhiệt đới.',
    67: '"The trees grow so closely together that rain doesn\'t always reach the ground."',
    68: 'humid = ẩm ướt = moist.',
    69: 'Rừng mưa chỉ chiếm khoảng 6% bề mặt Trái Đất, không phải 1/6 → C sai.',
    70: 'Phá rừng gây ô nhiễm, ít mưa, ít oxy → rừng càng mất, cuộc sống càng khó khăn.',
})
choice('Part 4. In which section (A–D) does the writer mention …', 0.5,
    numbered_items(338, 347, 71, 10), ['Section A', 'Section B', 'Section C', 'Section D'], 'DBDCADDCAD',
    passage=P(T(293, 295), 'A. ' + T(297, 310), 'B. ' + T(312, 318), 'C. ' + T(320, 326), 'D. ' + T(328, 336)), ex={
    71: 'D: gia đình ổn định, ít con → tự chủ tốt hơn; nhà đông con → phải "chộp" ngay.',
    72: 'B: "His findings were extraordinary."',
    73: 'D: các nhà phê bình chỉ ra mẫu nghiên cứu không mang tính đại diện.',
    74: 'C: "Teach children self-control early and you can improve their prospects."',
    75: 'A: "About a third of the children … managed to wait."',
    76: 'D: khó chờ đợi khi xếp hàng ở ngân hàng.',
    77: 'D: "no single characteristic … can explain success or failure."',
    78: 'C: chuyển từ trung lưu sang nghèo khó đã định hình quan điểm của ông.',
    79: 'A: che mắt, hát, ngọ nguậy… để cưỡng lại cám dỗ.',
    80: 'D: môi trường và di truyền.',
})
choice('Part 5. Choose the correct heading for each paragraph (i–vii).', 0.5,
    [(81, 'Paragraph A'), (82, 'Paragraph B'), (83, 'Paragraph C'), (84, 'Paragraph D'), (85, 'Paragraph E')],
    ['An increasing divergence of attitudes towards AI', 'Reasons why we have more faith in human judgement than in AI',
     'The superiority of AI projections over those made by humans', 'The process by which AI can help us make good decision',
     'The advantages of involving users in AI processes', 'Widespread distrust of an AI innovation', 'Encouraging openness about how AI functions'],
    ['iii', 'vi', 'ii', 'i', 'vii'], labels=['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii'],
    passage=P(T(366, 366), 'A. ' + T(368, 370) + ' ' + T(375, 379), 'B. ' + T(381, 391), 'C. ' + T(393, 402), 'D. ' + T(404, 411), 'E. ' + T(413, 415) + ' ' + T(420, 423)), ex={
    81: 'A: AI dự báo giỏi hơn con người (crime, heart attack…) – "AI is almost always better at forecasting than we are".',
    82: 'B: Watson for Oncology bị các bác sĩ nghi ngờ, bỏ qua.',
    83: 'C: ta tin người vì hiểu cách họ nghĩ; AI khó hiểu, thất bại được truyền thông phóng đại.',
    84: 'D: xem phim về AI làm thái độ phân cực hơn (optimists vs sceptics).',
    85: 'E: công bố thuật toán, báo cáo minh bạch → khuyến khích sự cởi mở.',
})

section('SECTION FOUR: WRITING')
rewrite('Part 1. Complete the second sentence using the word given (max. 6 words).', 0.5, 428, 437, {
    86: 'such a great demand|such great demand|such a high demand|such high demand|such a big demand',
    87: 'found it hard to accept|found it hard to come to terms with|found it hard to get over|found it hard to deal with',
    88: 'a decision, take all the options|a decision, take all options|any decision, take all the options|a decision, take every option',
    89: 'was postponed because of|had to be postponed because of|was put off because of|was delayed because of',
    90: 'making a name for himself|making quite a name for himself|making himself a name',
}, ex={
    86: 'such + (a) + adj + N + that … (quá … đến nỗi).',
    87: 'find it hard to + V = thấy khó làm gì.',
    88: 'take sth into account = cân nhắc, tính đến.',
    89: 'Bị động + because of + N.',
    90: 'make a name for oneself = tạo dựng tên tuổi.',
})
essay('Part 2. Essay (about 250 words)', 2.0, T(439, 441), words=250, guide=(
    'Nêu rõ mức độ đồng ý (VD: đồng ý phần lớn). '
    'Lý do ủng hộ: trẻ nhỏ tiếp thu ngôn ngữ tự nhiên, phát âm chuẩn hơn; tiếp xúc sớm giúp tự tin, mở mang hiểu biết văn hóa; lợi thế học tập & nghề nghiệp sau này. '
    'Hạn chế cần lưu ý: có thể quá tải, ảnh hưởng tiếng mẹ đẻ nếu dạy sai cách; thiếu giáo viên giỏi ở vùng khó khăn. '
    'Giải pháp/điều kiện: học qua trò chơi, bài hát; thời lượng hợp lý; giáo viên đạt chuẩn. Ví dụ: chương trình tiếng Anh từ lớp 1 ở Việt Nam. '
    'Kết luận: nên bắt đầu sớm nếu phương pháp phù hợp.'))
