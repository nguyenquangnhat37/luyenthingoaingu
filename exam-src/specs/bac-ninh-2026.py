# Đề tuyển sinh 10 chuyên Anh – Bắc Ninh, năm học 2026–2027 (thang 100 điểm). Lời giải: Claude.
# Đề gốc đánh số lại từ 1 ở mỗi phần → trong app đánh số liên tục.
exam(id='bac-ninh-2026', title='Chuyên Anh Bắc Ninh 2026–2027', school='THPT chuyên Bắc Ninh', province='Bắc Ninh',
     year=2026, date='', minutes=150, source='Đề Chuyên Anh Bắc Ninh 2026-2027.txt')

def rn(text, base):
    """Đổi (1)…(10) trong đoạn văn thành (base+1)…"""
    return re.sub(r'\((\d{1,2})\)', lambda m: f'({int(m.group(1)) + base})', text)

section('PART ONE: LISTENING')
listening('I–III. Listening (20 câu)', 20, 1, 20)

section('PART TWO: LEXICO-GRAMMAR')
mcq('I. Choose the correct answer (câu 21–40 = câu 1–20 trong đề).', 10, 117, 249, 'CBCBDBDACACDABCADABA', renum=20, ex={
    21: 'It is imperative that + S + (should) + V nguyên thể (bị động: be checked).',
    22: 'Cụm danh từ đồng vị: …acres, seven times the area of Manhattan Island.',
    23: 'Chủ ngữ của mệnh đề chính phải là đối tượng "bị suy thoái" → the coastal wetlands.',
    24: 'disturb the delicate balance = phá vỡ thế cân bằng mong manh.',
    25: 'indispensable = không thể thiếu.',
    26: 'occupy a commanding position = chiếm vị trí đắc địa.',
    27: 'Đảo ngữ điều kiện loại 3: Had the company provided … , I would have considered …',
    28: 'Mệnh đề danh từ That + S + V làm chủ ngữ.',
    29: 'Rút gọn mệnh đề kết quả: …, causing … (gây ra).',
    30: 'do away with = loại bỏ.',
    31: 'suggest otherwise = cho thấy điều ngược lại.',
    32: 'time constraints = giới hạn thời gian.',
    33: 'underlying causes = nguyên nhân gốc rễ.',
    34: 'eligible to vote = đủ tư cách bầu cử.',
    35: 'behind the times = lạc hậu.',
    36: 'find it difficult to V.',
    37: 'unveil plans = công bố kế hoạch.',
    38: 'adopt a different approach to sth.',
    39: 'Mandy đồng ý và bổ sung lý do → I couldn\'t agree more.',
    40: 'Đáp lời cảm ơn: Not at all. It\'s a pleasure.',
})
wordform('II. Give the correct form of the given word (câu 41–50 = câu 1–10 trong đề).', 5, 254, 265, {
    41: 'characteristic', 42: 'dedication', 43: 'breathe', 44: 'distance', 45: 'occupant|occupants|occupier|occupiers',
    46: 'unsympathetically', 47: 'designated', 48: 'practitioners', 49: 'climatology', 50: 'counterproductive|counter-productive|unproductive',
}, renum=40, ex={
    41: 'with characteristic generosity = với sự hào phóng vốn có.',
    42: 'your dedication to … = sự tận tụy.',
    43: 'help them + V nguyên thể → breathe.',
    44: 'distance learning = học từ xa.',
    45: 'the previous occupant = người thuê/ở trước.',
    46: 'Câu nói trách móc → nói một cách không thông cảm: unsympathetically.',
    47: 'designated driver = người được chỉ định lái xe (không uống rượu).',
    48: 'medical practitioners = người hành nghề y.',
    49: 'climatology = khí hậu học (một ngành khoa học).',
    50: 'counterproductive = phản tác dụng.',
})
errors('III. There are FIVE mistakes in the text (câu 51–55).', 5, 51, 5, list(zip(range(1, 15), raw(272, 298))), [
    (1, 'wake', 'awake'),
    (5, 'regulate', 'to regulate'),
    (7, 'third', 'second'),
    (13, 'face', 'are faced'),
    (13, 'face with', 'face'),
    (4, 'research', 'study'),
    (4, 'research', 'experiment'),
    (3, 'a', 'an'),
], instr='Example: Line 2: eight-hours → eight-hour. Lỗi ở dòng 3–4 ("conducted a research") có thể sửa thành "a study"/"an experiment" (research là danh từ không đếm được).', ex={
    'awake': 'lie awake = nằm thao thức (awake là tính từ).',
    'to regulate': 'It took some time for sth to V.',
    'second': 'Ngủ 4 tiếng, thức 1–2 tiếng rồi ngủ giấc 4 tiếng thứ HAI (không phải thứ ba).',
    'are faced': 'be faced with = phải đối mặt với (hoặc bỏ "with": problems that doctors face).',
    'face': 'Bỏ "with": the problems that doctors face.',
    'study': 'research không đếm được → không dùng "a research"; đổi thành a study.',
    'experiment': 'Bản gốc Cambridge IELTS 9: "conducted an experiment".',
    'an': 'a research → an experiment.',
})

section('PART THREE: READING')
gaps('I. Fill in each gap with ONE suitable word (câu 56–60).', 5, {
    56: 'was|were', 57: 'once|traditionally|always|previously|formerly', 58: 'social|community|neighbourly|neighborly|communal',
    59: 'that|because', 60: 'prevention|prevent|reduction',
}, passage=rn(P(T(302, 306), T(307, 312), T(313, 316)), 55), ex={
    56: 'The sight … was common in the 1950s (chủ ngữ số ít, quá khứ).',
    57: 'Poor neighbourhoods once had strong kinship = từng có tình làng nghĩa xóm.',
    58: 'social activity = hoạt động giao tiếp xã hội.',
    59: 'complaints that … = những lời phàn nàn rằng …',
    60: 'crime prevention schemes = chương trình phòng chống tội phạm.',
})
mcq_list('II. Choose the option that best fits each blank (câu 61–70).', 10,
    [(61 + i, '', o) for i, o in enumerate(column_opts(342, 10))], 'BADDCDACBA',
    passage=rn(P(T(323, 328), T(329, 334), T(335, 341)), 60), ex={
    61: 'the predominant indicator = chỉ số chủ đạo.',
    62: 'measurable outcomes (đối lập với "less visible" dimensions).',
    63: 'the conditions under which … = điều kiện mà trong đó …',
    64: 'attention has shifted toward … = sự chú ý đã chuyển sang …',
    65: 'less apparent challenges = những thách thức ít lộ rõ (stress, mất hứng thú).',
    66: 'diminishing motivation over time = động lực giảm dần.',
    67: 'interventions intended to mitigate … = biện pháp nhằm giảm thiểu.',
    68: 'aimed at fostering social integration = thúc đẩy hòa nhập.',
    69: 'their effectiveness is, however, not uniform = tuy nhiên.',
    70: 'be attributed to = được quy cho.',
})
mcq('III. Read the passage and choose the correct answer (câu 71–80).', 10, 420, 470, 'DDBDBDCABD', renum=70,
    passage=P(T(386, 391), T(392, 399), T(400, 410), T(411, 417)), ex={
    71: 'Bài nói về lợi ích (cá nhân hóa, linh hoạt, dân chủ hóa) và tiềm năng tương lai của e-learning.',
    72: '"this shift" nối tiếp "this transition" ở câu [III] và khép lại đoạn mở bài trước khi chuyển sang lợi ích.',
    73: 'marginalized = bị gạt ra lề, không được coi trọng ≈ insignificant.',
    74: '"not to replace the human element of teaching, but to augment it".',
    75: 'Học sinh hướng nội tự tin hơn trên diễn đàn → minh họa lợi ích của e-learning.',
    76: '"the ability to study at one\'s own pace is indispensable".',
    77: 'MOOCs "democratized elite education" – tiếp cận chứng chỉ từ các tổ chức danh tiếng.',
    78: '"not without its skeptics" = vẫn còn những người hoài nghi.',
    79: '"augment it through technology" → công nghệ hỗ trợ chứ không thay thế giáo viên.',
    80: 'Các trường "were compelled" (buộc phải) chuyển sang trực tuyến, không phải "willing".',
})
choice('IV. Questions 1–4 (câu 81–84). Match paragraphs A–D with the headings.', 4,
    [(81, 'Paragraph A'), (82, 'Paragraph B'), (83, 'Paragraph C'), (84, 'Paragraph D')],
    [T(537, 537)[3:], T(538, 538)[4:], T(539, 539)[5:], T(540, 540)[4:], T(541, 541)[3:], T(542, 542)[4:]],
    ['iv', 'vi', 'v', 'ii'], labels=['i', 'ii', 'iii', 'iv', 'v', 'vi'],
    passage=P(T(476, 476), T(477, 485), T(486, 493), T(494, 500), T(501, 507), T(508, 515), T(516, 522), T(523, 525) + ' ' + T(529, 533)), ex={
    81: 'A: lựa chọn nhiều được coi là tiến bộ, nhưng thực ra phức tạp hơn vẻ ngoài → nghịch lý lựa chọn thoạt nhìn.',
    82: 'B: "decision fatigue" → chất lượng quyết định giảm, dựa vào lối tắt, kết quả không tối ưu.',
    83: 'C: hối tiếc, nghi ngờ bản thân sau khi chọn (counterfactual thinking).',
    84: 'D: có một ngưỡng tối ưu, ngưỡng này phụ thuộc kinh nghiệm, năng lực… của mỗi người.',
})
tf('IV. Questions 5–8 (câu 85–88). True / False / Not Given', 4, [(n + 80, t) for n, t in numbered_items(548, 551, 5, 4)], 'FTNN', ex={
    85: 'Bài nói "hundreds of variations of similar products" – không phải hàng giống hệt nhau; mục đích "thu hút khách" cũng không được nêu → chọn False (có thể tranh luận NG).',
    86: '"a larger assortment may overwhelm an individual\'s decision-making capacity. As a result, people often experience decision fatigue".',
    87: 'C chỉ nói sự hài lòng với lựa chọn giảm đi, không nói đó là lựa chọn kém ưa thích nhất.',
    88: 'Bài không đề cập số lựa chọn giữ ổn định.',
})
gaps('IV. Questions 9–10 (câu 89–90). Complete the summary (NO MORE THAN THREE WORDS).', 2, {
    89: 'cognitive burden', 90: 'navigate and compare|navigate|compare',
}, passage=rn(T(554, 557), 80), ex={
    89: 'E: "delegate decisions to others simply to avoid the cognitive burden involved".',
    90: 'F: "curate selections that are easier to navigate and compare".',
})

section('PART FOUR: WRITING')
rewrite('I. Complete the second sentence, beginning as shown (câu 91–98).', 8, 565, 580, {
    91: 'return, there was a letter waiting for him|return, he found a letter waiting for him|return, a letter was waiting for him|returning, there was a letter waiting for him|returning, he found a letter waiting for him',
    92: 'more effort into your construction project|in more effort on your construction project|more effort into the construction project|your back into your construction project',
    93: 'to preventing violent crime, they are employing drastic measures|to preventing violent crime, drastic measures are being employed|to preventing violent crime, they are taking drastic measures',
    94: 'a chance of winning against such an experienced player|any chance of winning against such an experienced player|a chance of beating such an experienced player|a chance against such an experienced player',
    95: 'to decide what action to take to minimize pollution from cars|to decide what action to take to minimise pollution from cars|to decide on what action to take to minimize pollution from cars|to decide on what action to take to minimise pollution from cars',
    96: "as he might, he couldn't get the incident out of his mind|as he would, he couldn't get the incident out of his mind|as he might, he could not get the incident out of his mind",
    97: 'no circumstances should you approach the man|no circumstances must you approach the man',
    98: 'may have been conducted in poor weather conditions|might have been conducted in poor weather conditions|could have been conducted in poor weather conditions',
}, renum=90, ex={
    91: 'On his return = khi anh ấy trở về.',
    92: 'put effort into sth = dồn công sức vào.',
    93: 'With a view to + V-ing = nhằm mục đích.',
    94: "not stand a chance of V-ing = không có cơ hội.",
    95: 'have yet to V = vẫn chưa.',
    96: 'Try as he might, … = dù cố gắng thế nào.',
    97: 'Under no circumstances + trợ động từ + S + V (đảo ngữ).',
    98: 'Phỏng đoán quá khứ: may have been + V3.',
})
rewrite('II. Complete the second sentence using the word in capital (≤ 7 words) (câu 99–105).', 7, 584, 598, {
    99: 'bears no relation to|bears no relation whatsoever to|has no relation to|is in no relation to',
    100: 'was on the brink of collapse|was on the brink of collapsing|was on the brink of going bankrupt',
    101: 'have advised her against saying|advised her against saying|have advised her against telling',
    102: 'free breakfast and evening cocktails on the house|breakfast and evening cocktails on the house',
    103: 'from local businesses saved the school from|from local businesses saved the school from facing|from local businesses has saved the school from',
    104: 'are several questions remaining to be answered|are several remaining questions to be answered|are several questions remaining|are several remaining questions|being several questions remaining to be answered|being several remaining questions',
    105: 'second to last|second from last|second last',
}, renum=98, ex={
    99: 'bear no relation to = không liên quan gì đến.',
    100: 'be on the brink of + N/V-ing = bên bờ vực.',
    101: 'advise sb against V-ing = khuyên ai không nên làm gì.',
    102: 'on the house = miễn phí (do nhà hàng/khách sạn đãi).',
    103: 'save sb/sth from N = cứu ai khỏi …',
    104: 'There are + N + remaining (to be answered).',
    105: 'second to last / second from last = áp chót.',
})
essay('III. Essay writing (200–250 words)', 10, T(600, 603), words=230, guide=(
    'Mở bài: nêu quan điểm (VD: đồng ý phần lớn – thanh thiếu niên ngày nay chịu nhiều áp lực hơn, dù dạng áp lực khác). '
    'Thân bài 1: áp lực học tập, thi cử cạnh tranh gay gắt; kỳ vọng của cha mẹ; định hướng nghề nghiệp sớm. '
    'Thân bài 2: mạng xã hội – so sánh bản thân, hình ảnh hoàn hảo, bắt nạt trực tuyến; thông tin quá tải. '
    'Nhượng bộ: thế hệ trước khó khăn vật chất (chiến tranh, nghèo đói), nay đời sống đầy đủ hơn. '
    'Kết bài: khẳng định quan điểm, đề xuất gia đình – nhà trường hỗ trợ sức khỏe tinh thần.'))
