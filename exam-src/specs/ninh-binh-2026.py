# Đề tuyển sinh 10 chuyên Anh – Ninh Bình, năm học 2026–2027. Lời giải: Claude.
# Đề gốc đánh số lại từ 1 ở mỗi phần → trong app đánh số liên tục 21–65 (sau 20 câu nghe).
exam(id='ninh-binh-2026', title='Chuyên Anh Ninh Bình 2026–2027', school='THPT chuyên Lương Văn Tụy', province='Ninh Bình',
     year=2026, date='', minutes=150, source='Đề Chuyên Anh Ninh Bình 2026-2027.txt')

def renum(a, b, first, count, base):
    """Tách câu 1..count trong đề gốc, đánh số lại từ base."""
    return [(base + n - first, body) for n, body in numbered_items(a, b, first, count)]

def mcq_renum(a, b, count, base):
    out = []
    for n, body in renum(a, b, 1, count, base):
        stem, opts = _split_options(body, n)
        out.append((n, stem, opts))
    return out

section('A. LISTENING')
listening('Part I–III. Listening (20 câu)', 2.0, 1, 20)

section('B. LEXICO-GRAMMAR')
mcq_list('Part I. Choose the best option to fill in each blank (câu 21–30 = câu 1–10 trong đề).', 1.0, mcq_renum(120, 134, 10, 21), 'CABBDABACB',
    passage=P(T(105, 105), T(106, 110), T(111, 112), T(113, 117), T(118, 119)).replace('(1)', '(21)').replace('(2)', '(22)').replace('(3)', '(23)').replace('(4)', '(24)').replace('(5)', '(25)').replace('(6)', '(26)').replace('(7)', '(27)').replace('(8)', '(28)').replace('(9)', '(29)').replace('(10)', '(30)'), ex={
    21: 'unite = hợp nhất (tuyến đường nối hai công ty).',
    22: 'this made it possible to travel = điều này giúp việc đi lại trở nên khả thi.',
    23: 'endure = chịu đựng (chuyến đi vất vả).',
    24: 'recognize the necessity = nhận ra sự cần thiết.',
    25: 'not … until 1853 = mãi đến 1853 mới …',
    26: 'appalling = tồi tệ, khủng khiếp.',
    27: 'rough-and-tumble = hỗn loạn, bạo lực.',
    28: 'Despite + danh từ.',
    29: 'ahead of schedule = vượt tiến độ.',
    30: 'by + V-ing (building … track).',
})
gaps('Part II. Give the correct form of the words in capital (câu 31–35 = câu 1–5 trong đề).', 0.5, {
    31: 'willingly|wilfully|willfully', 32: 'antiquity', 33: 'customising|customizing', 34: 'extraordinary', 35: 'infinitely',
}, bases={31: 'will', 32: 'antique', 33: 'custom', 34: 'ordinary', 35: 'finite'},
    passage=P(T(148, 148), T(149, 151), T(152, 160)).replace('(1. WILL)', '(31. WILL)').replace('(2. ANTIQUE)', '(32. ANTIQUE)').replace('(3. CUSTOM)', '(33. CUSTOM)').replace('(4. ORDINARY)', '(34. ORDINARY)').replace('(5. FINITE)', '(35. FINITE)'), ex={
    31: 'Tắc kè đổi màu nhưng không phải do chủ ý → not willingly.',
    32: 'the antiquity of body decoration = sự lâu đời của việc trang trí cơ thể.',
    33: 'By + V-ing: customising = tùy biến.',
    34: 'extraordinary techniques = kỹ thuật phi thường.',
    35: 'infinitely less successful = kém thành công hơn rất nhiều.',
})
errors('Part III. There are 5 errors in the passage. Identify and correct them (câu 36–40).', 0.5, 36, 5,
    list(zip(range(1, 16), raw(187, 201))), [
    (1, 'was', 'were'),
    (3, 'forget', 'forgetting'),
    (7, 'inflicting', 'afflicting'),
    (10, 'somewhere', 'anywhere'),
    (13, 'in which', 'as'),
    (7, 'other', 'others'),
    (12, 'infliction', 'affliction'),
    (15, 'it', 'you'),
    (13, 'in which', 'in that'),
], instr='Đoạn văn có thể có nhiều hơn 5 chỗ lệch so với bản gốc; mọi lỗi hợp lệ trong đáp án đều được tính.', ex={
    'were': 'things (số nhiều) → were.',
    'forgetting': 'while + V-ing (song song với "remember…" – rút gọn mệnh đề).',
    'afflicting': 'afflict = gây đau đớn, hành hạ (bệnh tật); inflict = giáng (đòn, hình phạt) lên.',
    'anywhere': 'Câu phủ định (unable) → anywhere.',
    'as': '"in which" sai → as/in that (vì nó có thể khiến bạn lạc quan hơn).',
    'others': 'soldiers and others who … (đại từ số nhiều).',
    'affliction': 'an affliction = một chứng bệnh, nỗi khổ.',
    'you': 'do sb a power of good = rất có lợi cho ai → do you.',
    'in that': 'in that = bởi vì (cũng chấp nhận).',
})

section('C. READING')
gaps('Part I. Fill in each gap with ONE suitable word (câu 41–45 = câu 1–5 trong đề).', 0.5, {
    41: 'from', 42: 'like', 43: 'make', 44: 'instead', 45: 'that|this|the same',
}, passage=P(T(234, 234), T(235, 240), T(241, 246), T(247, 250)).replace('(1)', '(41)').replace('(2)', '(42)').replace('(3)', '(43)').replace('(4)', '(44)').replace('(5)', '(45)'), ex={
    41: 'from … to … (từ thân nhiệt đến tiêu hóa…).',
    42: 'be more like = giống … hơn.',
    43: 'make up = tạo thành.',
    44: 'if instead he gives them … = nếu thay vào đó …',
    45: 'do that for people = làm được điều đó cho con người.',
})
mcq_list('Part II. Choose the best answer (câu 46–55 = câu 1–10 trong đề).', 1.0, mcq_renum(283, 323, 10, 46), 'DBAADBCACB',
    passage=P(T(259, 259), T(260, 265), T(266, 268), T(269, 275), T(276, 282)), ex={
    46: 'Bài trình bày quá trình con người tìm hiểu bề mặt Sao Kim.',
    47: '"the clouds on Venus are so thick that the surface cannot be seen" → radar xuyên qua mây.',
    48: '"these early attempts" = những lần lập bản đồ đầu tiên.',
    49: 'Đoạn 1: "The first direct view of the surface came from probes… in 1975".',
    50: 'furnished with = equipped with (được trang bị).',
    51: 'So sánh với Himalaya để cho thấy độ cao của Maxwell Montes.',
    52: 'appreciably = noticeably (đáng kể).',
    53: 'Hố va chạm được tìm thấy bởi Venera 15 và 16, không phải Pioneer-Venus 1.',
    54: '"the surface is mostly volcanic, with large lava-flooded plains and thousands of volcanoes".',
    55: 'Mật độ hố va chạm giúp ước tính tuổi các vùng.',
})
choice('Part III (câu 56–60). Choose the correct heading for sections B–F.', 0.5,
    [(56, 'Paragraph B'), (57, 'Paragraph C'), (58, 'Paragraph D'), (59, 'Paragraph E'), (60, 'Paragraph F')],
    ['An increasing divergence of attitudes towards AI', 'The advantages of involving users in AI processes',
     'Why decisions by AI do not gain trust as humans’ ones', 'The superiority of AI projections over those made by humans',
     'The importance of mechanism in improving AI functions', 'An unexpectedly high-performing application of AI',
     'Experts’ distrust towards a pioneering AI application', 'Encouraging openness about how AI works'],
    ['vii', 'iii', 'i', 'viii', 'ii'], labels=['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii'],
    instr='Ví dụ: Paragraph A – iv.',
    passage=P(T(340, 340), T(341, 344) + ' ' + T(345, 349), 'B. ' + T(351, 356) + ' ' + T(357, 361), T(362, 367) + ' ' + T(368, 371),
              T(372, 376) + ' ' + T(377, 381), T(382, 384) + ' technology. ' + T(390, 394), T(395, 398) + ' ' + T(399, 400)), ex={
    56: 'B: các bác sĩ nghi ngờ Watson for Oncology – một ứng dụng AI tiên phong.',
    57: 'C: lý do quyết định của AI không được tin như của con người.',
    58: 'D: xem phim khiến thái độ về AI phân cực hơn.',
    59: 'E: công khai thuật toán, báo cáo minh bạch.',
    60: 'F: cho người dùng quyền điều chỉnh thuật toán làm tăng sự tin tưởng.',
})
tf('Part III (câu 61–65). YES / NO / NOT GIVEN', 0.5, renum(430, 435, 6, 5, 61), 'YFNFY', labels=('Yes', 'No', 'Not Given'), ex={
    61: 'C: quy trình ra quyết định của AI quá khó hiểu, gây lo âu và cảm giác mất kiểm soát → YES.',
    62: 'D: phim chỉ làm thái độ sẵn có cực đoan hơn ("regardless of positive or negative light"), không làm đổi ý → NO.',
    63: 'Bài không dự đoán hình ảnh AI trên truyền thông sẽ tích cực hơn → NOT GIVEN.',
    64: 'E: có kinh nghiệm với AI cải thiện đáng kể nhận thức → NO.',
    65: 'F: được chỉnh thuật toán thì hài lòng hơn, dễ dùng hơn → YES.',
})

section('D. WRITING')
essay('Part I. Letter writing (120–150 words)', 1.0, T(444, 449) + ' Begin: "Dear Ann," – End: "Yours, Mark".', words=150, guide=(
    'Dear Ann, → Xin lỗi chân thành vì vắng mặt và không báo trước. '
    'Lý do: (VD) bị ốm đột ngột/việc gia đình khẩn cấp phải về quê, điện thoại hết pin hoặc quá rối nên quên nhắn. '
    'Cách chuộc lỗi: mời Ann đi ăn/xem phim cuối tuần, tặng quà sinh nhật muộn. '
    'Kết: mong Ann thông cảm. Yours, Mark.'))
essay('Part II. Essay writing (200–250 words)', 1.5, T(489, 493), words=230, guide=(
    'Mở bài: giới thiệu hai quan điểm, nêu ý kiến (VD: cần cân bằng, nhưng trẻ nhỏ nên được chơi nhiều hơn). '
    'Đoạn 1 – học chăm từ nhỏ: nền tảng kiến thức, thói quen kỷ luật, lợi thế cạnh tranh. '
    'Đoạn 2 – chơi nhiều hơn: phát triển thể chất, sáng tạo, kỹ năng xã hội; tránh áp lực, kiệt sức. '
    'Kết bài: kết hợp học qua chơi; tùy độ tuổi tăng dần thời lượng học.'))
