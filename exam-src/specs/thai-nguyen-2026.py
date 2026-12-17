# Đề tuyển sinh 10 chuyên Anh – Thái Nguyên, năm học 2026–2027 (mã đề 214, 70 câu trắc nghiệm, 90 phút). Lời giải: Claude.
exam(id='thai-nguyen-2026', title='Chuyên Anh Thái Nguyên 2026–2027', school='THPT chuyên Thái Nguyên', province='Thái Nguyên',
     year=2026, date='', minutes=90, source='Đề Chuyên Anh Thái Nguyên 2026.txt')
Q = 10 / 70  # mỗi câu

section('PREPOSITIONS & PARTICLES')
mcq('Choose the correct preposition or adverb particle.', 10 * Q, 20, 69, 'CACBCDDCAD', ex={
    1: 'little by little = từng chút một.',
    2: 'meet up = gặp gỡ.',
    3: 'run into sb = tình cờ gặp ai.',
    4: 'at sixes and sevens = lộn xộn, rối tung.',
    5: 'be capable of + V-ing.',
    6: 'off the beaten track = hẻo lánh, ít người qua lại.',
    7: 'bring about = mang lại, gây ra.',
    8: 'be for or against sth = ủng hộ hay phản đối.',
    9: 'in expectation of = trong sự mong chờ.',
    10: 'be mad for sth = thèm khát, cuồng cái gì.',
})

section('READING – CLOZE')
TN = column_opts(95, 10)
mcq_list('Choose the word that best fits each blank (11–20).', 10 * Q, [(11 + i, '', TN[i]) for i in range(10)], 'ADDBACCADA',
    passage=P(T(72, 72), T(73, 74), T(75, 76), T(77, 81), T(82, 89), T(90, 93)), ex={
    11: 'extraordinary canals = những con kênh phi thường.',
    12: 'be dazzled by = bị choáng ngợp, lóa mắt bởi.',
    13: 'get through = đi qua được (những con kênh hẹp).',
    14: 'truly enjoy = thực sự thưởng thức.',
    15: 'with great ability = với tài năng tuyệt vời (câu sau: impressive skills).',
    16: 'vividly recall = nhớ lại rõ ràng.',
    17: 'so much traffic (traffic không đếm được).',
    18: 'perish = bị hủy diệt, biến mất.',
    19: 'reassure sb that … = trấn an ai rằng.',
    20: 'thrive = phát triển thịnh vượng (and do well).',
})

section('ERROR IDENTIFICATION')
mcq('Choose the underlined part that needs correction.', 10 * Q, 138, 196, 'DCACDBBBAC', ex={
    21: 'Song song: a serious attitude, good team spirit and hard work (danh từ).',
    22: 'Chủ ngữ "A balance" số ít → has been.',
    23: 'do damage to sth (không dùng make) → are doing.',
    24: 'order that + S + (should) V → that we not open.',
    25: 'Sách được xuất bản → Published in the UK (bị động).',
    26: 'wish + quá khứ (ước ở hiện tại) → were aware.',
    27: 'sheep số nhiều không thêm -s → sheep and goats.',
    28: 'Tính từ ghép có số: a five-speed bicycle (danh từ không thêm -s).',
    29: 'Bị động: was … written.',
    30: 'Chuyến bay được thông báo → to be announced.',
})

section('PRONUNCIATION')
PR = column_opts(199, 5)
UL = [['[a]menity', '[a]stronaut', 'm[a]gnificent', 'f[a]ttening'],
      ['transla[t]ion', 'pollu[t]ion', 'correc[t]ion', 'sugges[t]ion'],
      ['crook[ed]', 'ragg[ed]', 'pick[ed]', 'plant[ed]'],
      ['per[h]aps', '[h]onour', '[h]umane', 'en[h]ance'],
      ['ar[ou]nd', 'c[ou]nsellor', 'undergr[ou]nd', 't[ou]rist']]
mcq_list('Choose the word whose underlined part is pronounced differently.', 5 * Q,
    [(31 + i, '', UL[i]) for i in range(5)], 'ADCBD',
    instr='Bản PDF gốc không còn gạch chân; phần gạch chân ở đây do Claude xác định lại.', ex={
    31: 'amenity /əˈmiːnəti/ (a đọc /ə/); các từ còn lại a đọc /æ/.',
    32: 'suggestion /səˈdʒestʃən/ (t đọc /tʃ/); các từ còn lại /ʃ/.',
    33: 'picked đọc /t/; crooked, ragged (tính từ), planted đọc /ɪd/.',
    34: 'honour – h câm; các từ còn lại đọc /h/.',
    35: 'tourist /ʊə/; các từ còn lại ou đọc /aʊ/.',
})
section('GRAMMAR & VOCABULARY')
mcq('Choose the correct answer.', 15 * Q, 220, 298, 'BDCAAAACCCBCADB', ex={
    36: 'might have + V3: có lẽ đã (không chắc chắn).',
    37: 'twice as large as = lớn gấp đôi.',
    38: 'a throbbing headache = đau đầu như búa bổ (đau giật từng cơn).',
    39: 'demanding = đòi hỏi cao, vất vả (phải làm xuyên đêm).',
    40: 'Hardly + had + S + V3 … when … (bị động: had he been appointed).',
    41: 'recommend that + S + (should) be V3 (giả định cách).',
    42: 'be + tính từ: selective = kỹ lưỡng khi chọn.',
    43: 'cost an arm and a leg = đắt cắt cổ.',
    44: 'Giới từ "of" + whom (chỉ người, tân ngữ).',
    45: 'Điều kiện hỗn hợp: If + had V3 (quá khứ), S + would V (hiện tại).',
    46: 'till the cows come home = mãi mãi, rất lâu.',
    47: 'walk on air = vui sướng như lên mây.',
    48: 'yet = nhưng (trái ngược).',
    49: 'Adj + as + S + be, … = Dù … đến đâu (nhượng bộ); kids cảm thấy hào hứng → excited.',
    50: 'without being invited = không được mời (bị động).',
})

section('STRESS')
mcq_list('Choose the word whose primary stress differs.', 5 * Q,
    [(51 + i, '', o) for i, o in enumerate(column_opts(301, 5))], 'DCBBA', ex={
    51: 'happen nhấn âm 1; defeat, believe, intrude nhấn âm 2.',
    52: 'exist nhấn âm 2; lavish, catchy, vessel nhấn âm 1.',
    53: 'electronic nhấn âm 3; investigate, sustainable, vocational nhấn âm 2.',
    54: 'deposit nhấn âm 2; paralyse, salary, operate nhấn âm 1.',
    55: 'insomnia nhấn âm 2; maintenance, colonist, pesticide nhấn âm 1.',
})

section('READING COMPREHENSION')
mcq('Read the passage and choose the correct answer.', 7 * Q, 346, 381, 'CDBDBBB',
    passage=P(T(323, 326), T(327, 331), T(332, 336), T(337, 342)), ex={
    56: '"holding onto excess energy has been stimulated to emit it as light" → it = energy.',
    57: 'Maser = thiết bị dùng sự phát xạ kích thích để khuếch đại (vi sóng) → kích thích nguyên tử/phân tử phát xạ.',
    58: 'Vi sóng có bước sóng dài hơn → dễ làm hơn (sau đó mới tìm cách với bước sóng ngắn hơn).',
    59: 'Townes làm với vi sóng, không phải khuếch đại ánh sáng ở Columbia.',
    60: 'Ý tưởng năm 1951, maser hoàn thành "a couple of years later" → khoảng 1953.',
    61: 'outline = phác thảo, tóm lược → summarizing.',
    62: 'Đoạn 4: Townes & Schawlow và Gould cùng có ý tưởng tương tự gần như cùng lúc.',
})

section('PHRASAL VERBS')
mcq('Choose the correct phrasal verb.', 8 * Q, 384, 423, 'DBBAADAB', ex={
    63: 'be booked up = đã kín chỗ.',
    64: 'break into = đột nhập.',
    65: 'catch on = trở nên thịnh hành.',
    66: 'pass down = truyền lại (cho thế hệ sau).',
    67: 'find out = tìm hiểu.',
    68: 'put on = mặc vào.',
    69: 'go down with = bị ốm.',
    70: 'look around = đi tham quan một vòng.',
})
