/* =========================================================================
 * reading-exam.js — Bài đọc theo dạng đề thi vào lớp 10 chuyên ngoại ngữ.
 * Hai dạng:
 *  - type 'reading': đọc hiểu, câu hỏi trắc nghiệm có gắn kỹ năng (Ý chính, Chi tiết,
 *    Từ vựng, Quy chiếu, Suy luận, True/False/Not Given).
 *  - type 'cloze': điền từ vào đoạn văn; chỗ trống ghi {1}, {2}... trong text,
 *    câu hỏi thứ n tương ứng chỗ trống {n}.
 * minutes: thời gian gợi ý cho chế độ bấm giờ.
 * ========================================================================= */

const TFNG = ['True', 'False', 'Not Given'];
const VNH = ['Верно', 'Неверно', 'Нет информации'];
const q = (skill, question, options, answer, explain) => ({ skill, q: question, options, answer, explain });
const tf = (statement, answer, explain) => q('True/False/Not Given', statement, TFNG, answer, explain);
const vn = (statement, answer, explain) => q('Верно / Неверно', statement, VNH, answer, explain);
const gap = (n, options, answer, explain) => q('Điền từ', `Chỗ trống (${n})`, options, answer, explain);

/** Xáo trộn phương án theo hạt giống cố định (mỗi lần mở app đều giống nhau),
 *  giữ nguyên thứ tự True/False/Not Given và Верно/Неверно. */
function seeded(str) {
  let h = 2166136261;
  for (const ch of str) h = Math.imul(h ^ ch.codePointAt(0), 16777619);
  return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296;
}
function shuffleOptions(passages) {
  for (const p of passages) {
    p.questions.forEach((qq, qi) => {
      if (qq.options === TFNG || qq.options === VNH) return;
      const rnd = seeded(`${p.id}#${qi}`);
      const order = qq.options.map((_, i) => i);
      for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
      const correct = qq.options[qq.answer];
      qq.options = order.map((i) => qq.options[i]);
      qq.answer = qq.options.indexOf(correct);
    });
  }
  return passages;
}

/* ------------------------------- TIẾNG ANH ------------------------------- */
export const EN_EXAM_READING = shuffleOptions([
  {
    id: 'xr-en-plastic', exam: true, type: 'reading', level: 'B1–B2', minutes: 12,
    title: 'Plastic in Our Oceans',
    text: `Every year, millions of tonnes of plastic end up in the world's oceans. Much of this waste comes from the land: plastic bags, bottles and food packaging are carried by rivers into the sea. Because plastic does not break down easily, it can stay in the water for hundreds of years. Over time, sunlight and waves break it into tiny pieces called microplastics.

Plastic waste is extremely dangerous for sea creatures. Turtles often mistake floating bags for jellyfish, which is their favourite food. Seabirds feed small pieces of plastic to their chicks, and whales have been found with kilograms of plastic in their stomachs. Fish also swallow microplastics, which means these tiny pieces can enter the food chain and finally reach our plates.

Fortunately, people are starting to take action. Many countries have banned or taxed single-use plastic bags, and some supermarkets now let customers bring their own containers. Young people, in particular, are organising beach clean-ups and campaigns on social media. However, experts say that cleaning up is not enough. The most effective solution is to produce and use less plastic in the first place. As one scientist put it, "When your bathtub is overflowing, you don't start by mopping the floor – you turn off the tap."`,
    translation: `Mỗi năm, hàng triệu tấn nhựa đổ ra các đại dương trên thế giới. Phần lớn rác thải này đến từ đất liền: túi ni lông, chai lọ và bao bì thực phẩm bị các dòng sông cuốn ra biển. Vì nhựa không dễ phân hủy, nó có thể tồn tại trong nước hàng trăm năm. Theo thời gian, ánh nắng và sóng biển làm nó vỡ thành những mảnh rất nhỏ gọi là vi nhựa.

Rác thải nhựa cực kỳ nguy hiểm đối với sinh vật biển. Rùa biển thường nhầm túi ni lông trôi nổi với sứa – món ăn ưa thích của chúng. Chim biển mớm những mẩu nhựa nhỏ cho chim non, và người ta đã tìm thấy cá voi có hàng ki-lô-gam nhựa trong dạ dày. Cá cũng nuốt vi nhựa, nghĩa là những mảnh nhỏ này có thể đi vào chuỗi thức ăn và cuối cùng đến đĩa ăn của chúng ta.

May mắn là con người đang bắt đầu hành động. Nhiều quốc gia đã cấm hoặc đánh thuế túi ni lông dùng một lần, và một số siêu thị cho phép khách mang hộp đựng riêng. Đặc biệt, giới trẻ đang tổ chức các buổi dọn rác bãi biển và các chiến dịch trên mạng xã hội. Tuy nhiên, các chuyên gia nói rằng dọn dẹp thôi là chưa đủ. Giải pháp hiệu quả nhất là ngay từ đầu sản xuất và sử dụng ít nhựa hơn. Như một nhà khoa học đã nói: "Khi bồn tắm đang tràn nước, bạn không bắt đầu bằng việc lau sàn – bạn khóa vòi lại."`,
    questions: [
      q('Ý chính', 'What is the passage mainly about?', ['How plastic is produced in factories', 'The problem of plastic in the oceans and how to deal with it', 'Why turtles like eating jellyfish', 'The history of supermarkets'], 1, 'Đoạn 1 nêu vấn đề, đoạn 2 nêu tác hại, đoạn 3 nêu giải pháp → phương án bao quát cả ba đoạn là đúng.'),
      q('Chi tiết', 'According to paragraph 1, how does most plastic reach the sea?', ['It is thrown from ships.', 'Rivers carry it from the land.', 'Sea animals bring it.', 'It is produced in the ocean.'], 1, '"Much of this waste comes from the land ... carried by rivers into the sea."'),
      q('Từ vựng', 'The word "mistake" in paragraph 2 is closest in meaning to ___.', ['confuse', 'avoid', 'prefer', 'catch'], 0, 'mistake A for B = nhầm A với B = confuse A with B.'),
      q('Quy chiếu', 'The word "their" in "which is their favourite food" refers to ___.', ['turtles', 'bags', 'jellyfish', 'seabirds'], 0, 'Món ăn ưa thích của RÙA là sứa → their = turtles.'),
      tf('Plastic can remain in the ocean for hundreds of years.', 0, '"it can stay in the water for hundreds of years" → True.'),
      tf('All countries in the world have banned plastic bags.', 1, 'Bài chỉ nói "Many countries" (nhiều nước), không phải tất cả → False.'),
      tf('Microplastics are more harmful to humans than to fish.', 2, 'Bài không so sánh mức độ hại giữa người và cá → Not Given.'),
      q('Suy luận', 'What does the scientist\'s comparison with the bathtub suggest?', ['We should clean beaches more often.', 'Stopping plastic at its source is more important than cleaning up.', 'People waste too much water at home.', 'Scientists do not care about pollution.'], 1, '"Khóa vòi" = giảm nguồn nhựa; "lau sàn" = dọn rác. Ý: ngăn từ gốc quan trọng hơn.'),
    ],
  },
  {
    id: 'xr-en-beyond-classroom', exam: true, type: 'reading', level: 'B1–B2', minutes: 12,
    title: 'Learning Beyond the Classroom',
    text: `For many Vietnamese students, life is a cycle of school, extra classes and homework. Yet educators increasingly believe that some of the most valuable lessons are learnt outside the classroom.

Extracurricular activities such as clubs, sports and volunteer work help students develop skills that textbooks cannot teach. When students run a school newspaper, for example, they learn how to work in a team, meet deadlines and communicate clearly. Taking part in a debate club builds confidence and the ability to think critically. These so-called "soft skills" are highly valued by universities and employers.

Travel and cultural exchanges are another way of learning. Living with a host family abroad, even for two weeks, forces young people to use a foreign language in real situations and to understand different ways of life. Many students say that such experiences made them more independent and open-minded.

Of course, learning outside school has its limits. Activities take time, and students preparing for important exams may feel they cannot afford it. Some programmes, especially those abroad, are also expensive. The key, therefore, is balance. A student who spends two hours a week in a club is unlikely to fall behind in their studies; on the contrary, they may return to their books feeling refreshed and more motivated.`,
    translation: `Với nhiều học sinh Việt Nam, cuộc sống là một vòng lặp gồm trường học, học thêm và bài tập về nhà. Tuy vậy, các nhà giáo dục ngày càng tin rằng một số bài học quý giá nhất lại được học bên ngoài lớp học.

Các hoạt động ngoại khóa như câu lạc bộ, thể thao và công việc tình nguyện giúp học sinh phát triển những kỹ năng mà sách giáo khoa không dạy được. Chẳng hạn, khi học sinh tự làm tờ báo của trường, các em học cách làm việc nhóm, hoàn thành đúng hạn và giao tiếp rõ ràng. Tham gia câu lạc bộ tranh biện giúp xây dựng sự tự tin và khả năng tư duy phản biện. Những cái gọi là "kỹ năng mềm" này được các trường đại học và nhà tuyển dụng đánh giá rất cao.

Du lịch và giao lưu văn hóa là một cách học khác. Sống cùng một gia đình bản xứ ở nước ngoài, dù chỉ hai tuần, buộc người trẻ phải dùng ngoại ngữ trong tình huống thật và hiểu những lối sống khác nhau. Nhiều học sinh nói rằng những trải nghiệm như vậy giúp các em tự lập và cởi mở hơn.

Tất nhiên, học ngoài nhà trường cũng có giới hạn. Các hoạt động tốn thời gian, và học sinh đang ôn những kỳ thi quan trọng có thể cảm thấy mình không thể dành thời gian cho chúng. Một số chương trình, đặc biệt là ở nước ngoài, cũng đắt đỏ. Vì vậy, chìa khóa là sự cân bằng. Một học sinh dành hai giờ mỗi tuần cho câu lạc bộ khó có thể bị tụt lại trong học tập; ngược lại, các em có thể quay lại với sách vở với tinh thần sảng khoái và có động lực hơn.`,
    questions: [
      q('Ý chính', 'Which of the following is the best title for the passage?', ['Why Extra Classes Are Necessary', 'The Value of Learning Outside the Classroom', 'How to Run a School Newspaper', 'Studying Abroad Is Too Expensive'], 1, 'Câu cuối đoạn 1 nêu luận điểm: bài học quý giá nhất được học ngoài lớp học.'),
      q('Chi tiết', 'According to the passage, running a school newspaper teaches students to ___.', ['write textbooks', 'work in a team and meet deadlines', 'travel abroad', 'pass exams easily'], 1, '"they learn how to work in a team, meet deadlines and communicate clearly."'),
      q('Quy chiếu', 'The phrase "soft skills" in paragraph 2 refers to ___.', ['skills such as teamwork, communication and critical thinking', 'skills in sports', 'computer skills', 'skills taught in textbooks'], 0, '"These so-called soft skills" chỉ các kỹ năng vừa nêu: làm việc nhóm, giao tiếp, tự tin, tư duy phản biện.'),
      q('Từ vựng', 'The word "open-minded" in paragraph 3 is closest in meaning to ___.', ['willing to accept new ideas', 'easily angry', 'very clever', 'shy and quiet'], 0, 'open-minded = cởi mở, sẵn sàng tiếp nhận cái mới.'),
      q('Chi tiết (phủ định)', 'Which of the following is NOT mentioned as a limit of learning outside school?', ['It takes time.', 'Some programmes are expensive.', 'It can be dangerous.', 'Students may need the time for exams.'], 2, 'Đoạn 4 nói về thời gian, chi phí, kỳ thi – không nhắc tới nguy hiểm.'),
      q('Quy chiếu', 'The word "they" in the last sentence refers to ___.', ['books', 'clubs', 'students who spend time in a club', 'exams'], 2, '"A student who spends two hours a week in a club ... they may return to their books" → they = học sinh đó.'),
      q('Suy luận', 'What is the writer\'s attitude towards extracurricular activities?', ['Completely against them', 'In favour of them, as long as there is balance', 'Only interested in exam results', 'Uncertain and confused'], 1, 'Tác giả nêu nhiều lợi ích và kết luận "The key, therefore, is balance."'),
    ],
  },
  {
    id: 'xr-en-smartphones', exam: true, type: 'reading', level: 'B1–B2', minutes: 12,
    title: 'Teenagers and Smartphones',
    text: `Ten years ago, relatively few teenagers owned a smartphone. Today, it is hard to find one who does not. According to surveys in many countries, most teenagers now spend several hours a day looking at their screens – and much of that time is spent on social media and video apps.

There is no doubt that smartphones bring benefits. They allow students to look up information instantly, join online courses and stay in touch with friends and relatives who live far away. During school closures, they even became the classroom itself.

However, doctors and teachers are increasingly worried. Using a phone late at night can reduce both the amount and the quality of sleep, because the light from screens makes it harder for the brain to "switch off". Constant notifications also make it difficult to concentrate; some studies suggest that simply having a phone on the desk, even when it is turned off, can lower students' performance on tests. In addition, comparing themselves with the perfect images they see online may make some young people feel anxious or unhappy.

So what can be done? Most experts do not recommend banning phones completely. Instead, they suggest simple habits: keeping phones out of the bedroom at night, turning off unnecessary notifications, and setting "phone-free" times, for example during meals. As with many things in life, the problem is not the tool itself, but how we use it.`,
    translation: `Mười năm trước, tương đối ít thanh thiếu niên có điện thoại thông minh. Ngày nay, khó tìm được một bạn trẻ không có. Theo các khảo sát ở nhiều nước, phần lớn thanh thiếu niên hiện dành vài giờ mỗi ngày nhìn vào màn hình – và phần lớn thời gian đó dành cho mạng xã hội và ứng dụng video.

Không thể phủ nhận điện thoại thông minh mang lại lợi ích. Chúng cho phép học sinh tra cứu thông tin ngay lập tức, tham gia khóa học trực tuyến và giữ liên lạc với bạn bè, người thân ở xa. Trong thời gian trường học đóng cửa, chúng thậm chí trở thành chính lớp học.

Tuy nhiên, các bác sĩ và giáo viên ngày càng lo ngại. Dùng điện thoại vào đêm khuya có thể làm giảm cả thời lượng lẫn chất lượng giấc ngủ, vì ánh sáng từ màn hình khiến não khó "tắt" hơn. Những thông báo liên tục cũng khiến khó tập trung; một số nghiên cứu cho thấy chỉ cần để điện thoại trên bàn, kể cả khi đã tắt, cũng có thể làm giảm kết quả làm bài kiểm tra của học sinh. Ngoài ra, việc so sánh bản thân với những hình ảnh hoàn hảo trên mạng có thể khiến một số bạn trẻ lo âu hoặc buồn bã.

Vậy có thể làm gì? Hầu hết chuyên gia không khuyên cấm hoàn toàn điện thoại. Thay vào đó, họ gợi ý những thói quen đơn giản: không để điện thoại trong phòng ngủ vào ban đêm, tắt các thông báo không cần thiết và đặt ra những khoảng thời gian "không điện thoại", ví dụ trong bữa ăn. Cũng như nhiều thứ trong cuộc sống, vấn đề không nằm ở bản thân công cụ, mà ở cách chúng ta sử dụng nó.`,
    questions: [
      q('Ý chính', 'What is the main idea of the passage?', ['Smartphones should be banned in schools.', 'Smartphones have both advantages and disadvantages and should be used wisely.', 'Teenagers sleep too much nowadays.', 'Social media is the best way to learn.'], 1, 'Đoạn 2: lợi ích; đoạn 3: tác hại; đoạn 4: cách dùng hợp lý.'),
      q('Suy luận', 'What does the sentence "they even became the classroom itself" suggest?', ['Students used phones to attend lessons online.', 'Phones were sold in classrooms.', 'Classrooms were full of phones.', 'Teachers did not allow phones.'], 0, 'Khi trường đóng cửa, học sinh học trực tuyến qua điện thoại.'),
      q('Chi tiết', 'Why can using a phone late at night be harmful?', ['It makes phones break easily.', 'The light from screens makes it harder for the brain to rest.', 'It costs a lot of money.', 'It makes teenagers eat more.'], 1, '"the light from screens makes it harder for the brain to switch off".'),
      q('Từ vựng', 'The word "notifications" in paragraph 3 is closest in meaning to ___.', ['alerts that appear on the screen', 'school reports', 'phone bills', 'video games'], 0, 'notification = thông báo hiện lên màn hình.'),
      tf('Having a phone on the desk may affect test results even when it is turned off.', 0, '"even when it is turned off, can lower students\' performance on tests" → True.'),
      tf('Most experts advise parents to take their children\'s phones away completely.', 1, '"Most experts do not recommend banning phones completely" → False.'),
      tf('Teenagers in cities use smartphones more than those in the countryside.', 2, 'Bài không so sánh thành thị – nông thôn → Not Given.'),
      q('Suy luận', 'The last sentence of the passage suggests that ___.', ['smartphones are useless tools', 'how we use phones matters more than the phones themselves', 'teenagers should not use any tools', 'phones are better than books'], 1, '"the problem is not the tool itself, but how we use it".'),
    ],
  },
  {
    id: 'xr-en-tet', exam: true, type: 'reading', level: 'B1–B2', minutes: 12,
    title: 'Tet: Old Traditions in a Modern World',
    text: `Tet, or the Lunar New Year, is the most important festival in Viet Nam. It usually falls in late January or February, and for many families the preparations begin weeks in advance. Houses are cleaned from top to bottom to sweep away the bad luck of the old year, and they are decorated with peach blossoms in the north or yellow apricot blossoms in the south.

Food plays a central role. In the past, almost every family wrapped banh chung, the square sticky rice cake, and stayed up all night to cook it over a fire. Today, many busy city families prefer to buy their cakes from shops, but some still make them at home because they see it as a way to bring generations together.

Other customs have also changed. Children still receive lucky money in red envelopes, but some now receive it by bank transfer. Instead of visiting every relative in person, people may send greetings through video calls. And while Tet used to mean that almost all shops closed for a week, many now open again after only two or three days.

Despite these changes, the heart of Tet remains the same. It is a time for people to return to their hometowns, to remember their ancestors and to wish each other health and happiness. As one elderly woman in Ha Noi said, "The way we celebrate may change, but the meaning of Tet will always be family."`,
    translation: `Tết, hay Tết Nguyên đán, là lễ hội quan trọng nhất ở Việt Nam. Tết thường rơi vào cuối tháng Một hoặc tháng Hai, và với nhiều gia đình, việc chuẩn bị bắt đầu từ nhiều tuần trước. Nhà cửa được dọn dẹp từ trên xuống dưới để quét sạch vận xui của năm cũ, và được trang trí bằng hoa đào ở miền Bắc hoặc hoa mai vàng ở miền Nam.

Ẩm thực đóng vai trò trung tâm. Ngày xưa, hầu như gia đình nào cũng gói bánh chưng – loại bánh nếp hình vuông – và thức trắng đêm để nấu bánh trên bếp lửa. Ngày nay, nhiều gia đình bận rộn ở thành phố thích mua bánh ở cửa hàng, nhưng một số vẫn tự làm ở nhà vì họ coi đó là cách gắn kết các thế hệ.

Những phong tục khác cũng đã thay đổi. Trẻ em vẫn nhận tiền lì xì trong phong bao đỏ, nhưng một số em nay nhận bằng chuyển khoản. Thay vì đến thăm từng người họ hàng, mọi người có thể gửi lời chúc qua cuộc gọi video. Và nếu trước đây Tết đồng nghĩa với việc hầu hết cửa hàng đóng cửa cả tuần, thì nay nhiều nơi mở lại chỉ sau hai, ba ngày.

Bất chấp những thay đổi đó, cốt lõi của Tết vẫn như xưa. Đó là dịp để mọi người trở về quê hương, tưởng nhớ tổ tiên và chúc nhau sức khỏe, hạnh phúc. Như một cụ bà ở Hà Nội nói: "Cách chúng ta đón Tết có thể thay đổi, nhưng ý nghĩa của Tết mãi mãi là gia đình."`,
    questions: [
      q('Ý chính', 'What is the passage mainly about?', ['How to make banh chung', 'How Tet customs are changing while its meaning stays the same', 'The weather in January and February', 'Shopping during Tet'], 1, 'Đoạn 2–3 nói về thay đổi; đoạn 4: "the heart of Tet remains the same".'),
      q('Chi tiết', 'Why are houses cleaned before Tet?', ['To welcome tourists', 'To sweep away the bad luck of the old year', 'Because the government asks people to', 'To sell them'], 1, '"to sweep away the bad luck of the old year".'),
      q('Chi tiết', 'Which flowers are typically used in the south?', ['Peach blossoms', 'Yellow apricot blossoms', 'Roses', 'Lotus flowers'], 1, '"peach blossoms in the north or yellow apricot blossoms in the south".'),
      q('Quy chiếu', 'The word "it" in "they see it as a way to bring generations together" refers to ___.', ['buying cakes from shops', 'making banh chung at home', 'staying in the city', 'the fire'], 1, 'Những gia đình vẫn tự làm bánh ở nhà coi VIỆC TỰ LÀM BÁNH là cách gắn kết.'),
      q('Từ vựng', 'The phrase "in advance" in paragraph 1 is closest in meaning to ___.', ['beforehand', 'later', 'quickly', 'carefully'], 0, 'in advance = trước (beforehand).'),
      tf('Some children now receive lucky money by bank transfer.', 0, '"some now receive it by bank transfer" → True.'),
      tf('Nowadays, all shops stay closed for a week during Tet.', 1, '"many now open again after only two or three days" → False.'),
      tf('Most young people prefer celebrating Tet abroad.', 2, 'Bài không nhắc tới việc đón Tết ở nước ngoài → Not Given.'),
    ],
  },
  {
    id: 'xr-en-sleep', exam: true, type: 'reading', level: 'B2', minutes: 12,
    title: 'Why Teenagers Need More Sleep',
    text: `Many parents complain that their teenage children stay up late and are impossible to wake in the morning. It is easy to call this laziness, but scientists say the real reason is biology. During adolescence, the body releases melatonin, the hormone that makes us feel sleepy, later in the evening than it does in younger children. As a result, a typical teenager does not feel tired until quite late at night.

At the same time, teenagers need a lot of sleep – between eight and ten hours a night, according to health experts. Since most schools start early, many students get far less than this. Lack of sleep does not only make them tired. It can weaken memory, reduce concentration and even increase the risk of accidents. It also affects mood: sleepy teenagers are more likely to feel irritable or depressed.

Some schools have responded by starting lessons later. In places where this has been tried, researchers found that students slept longer, were late less often and in some cases got better marks. However, changing school timetables is not always possible, as it affects buses, parents' working hours and after-school activities.

For now, experts advise teenagers to follow a regular routine, avoid caffeine in the afternoon and keep the hour before bed free from screens. Getting enough sleep, they say, is not a waste of time – it is an investment in your health and your results.`,
    translation: `Nhiều phụ huynh than phiền rằng con tuổi teen của họ thức khuya và buổi sáng thì không thể gọi dậy. Dễ gọi đó là lười biếng, nhưng các nhà khoa học nói lý do thật sự là sinh học. Ở tuổi dậy thì, cơ thể tiết ra melatonin – hormone khiến ta buồn ngủ – muộn hơn vào buổi tối so với ở trẻ nhỏ. Kết quả là một thiếu niên bình thường chưa thấy mệt cho tới khá khuya.

Đồng thời, thanh thiếu niên cần ngủ nhiều – từ tám đến mười tiếng mỗi đêm, theo các chuyên gia sức khỏe. Vì phần lớn trường học bắt đầu sớm, nhiều học sinh ngủ ít hơn thế rất nhiều. Thiếu ngủ không chỉ khiến các em mệt mỏi. Nó có thể làm suy giảm trí nhớ, giảm khả năng tập trung và thậm chí tăng nguy cơ tai nạn. Nó còn ảnh hưởng đến tâm trạng: thiếu niên buồn ngủ dễ cáu kỉnh hoặc trầm cảm hơn.

Một số trường đã đáp lại bằng cách vào học muộn hơn. Ở những nơi đã thử, các nhà nghiên cứu thấy học sinh ngủ lâu hơn, đi học muộn ít hơn và trong một số trường hợp đạt điểm cao hơn. Tuy nhiên, thay đổi thời khóa biểu không phải lúc nào cũng khả thi, vì nó ảnh hưởng đến xe buýt, giờ làm của phụ huynh và các hoạt động sau giờ học.

Hiện tại, các chuyên gia khuyên thanh thiếu niên duy trì nếp sinh hoạt đều đặn, tránh caffeine vào buổi chiều và không dùng màn hình trong một giờ trước khi ngủ. Họ nói ngủ đủ giấc không phải là lãng phí thời gian – đó là sự đầu tư cho sức khỏe và kết quả học tập của bạn.`,
    questions: [
      q('Chi tiết', 'According to scientists, why do teenagers often stay up late?', ['They are lazy.', 'Their bodies release the sleep hormone later in the evening.', 'They have too much homework.', 'They drink too much coffee.'], 1, '"the body releases melatonin ... later in the evening".'),
      q('Từ vựng', 'The word "adolescence" in paragraph 1 refers to ___.', ['the period between childhood and adulthood', 'old age', 'early childhood', 'a type of illness'], 0, 'adolescence = tuổi vị thành niên/dậy thì.'),
      q('Chi tiết', 'How much sleep do teenagers need, according to health experts?', ['Six to seven hours', 'Eight to ten hours', 'Eleven to twelve hours', 'About five hours'], 1, '"between eight and ten hours a night".'),
      q('Chi tiết (phủ định)', 'Which of the following is NOT mentioned as an effect of lack of sleep?', ['Weaker memory', 'Poor concentration', 'Weight gain', 'Bad mood'], 2, 'Bài nêu trí nhớ, tập trung, tai nạn, tâm trạng – không nói đến tăng cân.'),
      q('Từ vựng', 'The word "irritable" in paragraph 2 is closest in meaning to ___.', ['easily annoyed', 'very happy', 'extremely tired', 'well-behaved'], 0, 'irritable = dễ cáu.'),
      tf('In schools that started later, students were late less often.', 0, '"students ... were late less often" → True.'),
      tf('Changing school start times is always easy and cheap.', 1, '"changing school timetables is not always possible" → False.'),
      q('Suy luận', 'What is the writer\'s main purpose?', ['To criticise lazy teenagers', 'To explain why teenagers need more sleep and give advice', 'To advertise a new school timetable', 'To compare different hormones'], 1, 'Bài giải thích nguyên nhân, tác hại, giải pháp và lời khuyên.'),
    ],
  },
  {
    id: 'xr-en-cloze-green', exam: true, type: 'cloze', level: 'B1–B2', minutes: 8,
    title: 'Điền từ: Green Schools',
    text: `Across the country, more and more schools are trying to become "green". The idea is simple: schools should not only teach students {1} the environment but also show them how to protect it in daily life.

One school in Da Nang, for example, has {2} solar panels on its roof, which now provide a large part of its electricity. Students take turns to check the panels and record how much energy is {3} each day. In another school, classes compete to collect the most plastic bottles, {4} are then sold to a recycling company. The money is used to plant trees around the playground.

Teachers say the projects have had a positive {5} on students' behaviour. "They used to leave the lights and fans on all the time," said one teacher. "Now they remind each other to turn them {6}." Parents have noticed changes at home, too. Many children now refuse to use plastic bags and {7} their families to save water.

Of course, becoming a green school requires money and effort. But as one headmaster explained, "If we want the next generation to care about the planet, we must start {8} they are young."`,
    translation: `Trên khắp cả nước, ngày càng nhiều trường học cố gắng trở thành trường "xanh". Ý tưởng rất đơn giản: nhà trường không chỉ dạy học sinh VỀ môi trường mà còn chỉ cho các em cách bảo vệ nó trong cuộc sống hằng ngày.

Ví dụ, một trường ở Đà Nẵng đã LẮP ĐẶT tấm pin mặt trời trên mái, hiện cung cấp phần lớn điện năng cho trường. Học sinh thay phiên kiểm tra các tấm pin và ghi lại lượng điện được SẢN XUẤT mỗi ngày. Ở một trường khác, các lớp thi đua thu gom nhiều chai nhựa nhất, những chai MÀ sau đó được bán cho một công ty tái chế. Số tiền được dùng để trồng cây quanh sân trường.

Giáo viên nói các dự án đã có ẢNH HƯỞNG tích cực đến hành vi của học sinh. "Các em từng để đèn và quạt bật suốt," một giáo viên nói. "Giờ các em nhắc nhau TẮT đi." Phụ huynh cũng nhận thấy thay đổi ở nhà. Nhiều em giờ từ chối dùng túi ni lông và KHUYẾN KHÍCH gia đình tiết kiệm nước.

Tất nhiên, trở thành trường xanh cần tiền bạc và công sức. Nhưng như một thầy hiệu trưởng giải thích: "Nếu muốn thế hệ sau quan tâm đến hành tinh, chúng ta phải bắt đầu KHI các em còn nhỏ."`,
    questions: [
      gap(1, ['about', 'with', 'for', 'in'], 0, 'teach sb ABOUT sth = dạy ai về điều gì.'),
      gap(2, ['installed', 'made', 'done', 'taken'], 0, 'install solar panels = lắp đặt tấm pin mặt trời (collocation).'),
      gap(3, ['produced', 'producing', 'production', 'productive'], 0, 'Câu bị động "is + V3": energy is produced (điện được tạo ra).'),
      gap(4, ['which', 'who', 'what', 'where'], 0, 'Mệnh đề quan hệ không xác định (sau dấu phẩy) thay cho vật "bottles" → which.'),
      gap(5, ['effect', 'affect', 'result', 'cause'], 0, 'have a positive effect ON sth (danh từ effect; affect là động từ).'),
      gap(6, ['off', 'up', 'down', 'out'], 0, 'turn off the lights and fans = tắt đèn, quạt.'),
      gap(7, ['encourage', 'make', 'let', 'stop'], 0, 'encourage sb TO do sth; make/let sb do (không có "to"); stop sb from V-ing.'),
      gap(8, ['when', 'until', 'unless', 'although'], 0, 'start WHEN they are young = bắt đầu khi các em còn nhỏ.'),
    ],
  },
  {
    id: 'xr-en-cloze-interview', exam: true, type: 'cloze', level: 'B1', minutes: 8,
    title: 'Điền từ: My First Job Interview',
    text: `Last summer I {1} for a part-time job at a bookshop near my house. I had never been to a job interview before, so I was very nervous. The night before, I {2} the shop's website carefully and prepared answers to some common questions.

When I arrived, the manager, Ms Lan, greeted me with a warm smile, {3} made me feel more relaxed. She asked me why I wanted the job. I told her that I love reading and that I am good {4} talking to people. Then she asked {5} I had any experience. I admitted that I didn't, but I explained that I was a fast learner.

At the end of the interview, she said, "We will call you {6} we make a decision." Two days later, my phone rang. I {7} the job! Working at the bookshop taught me a lot. I learnt how to deal {8} difficult customers and how to manage my time. Most importantly, I realised that confidence comes from preparation.`,
    translation: `Mùa hè năm ngoái tôi ĐÃ NỘP ĐƠN xin một công việc bán thời gian ở hiệu sách gần nhà. Tôi chưa từng đi phỏng vấn xin việc bao giờ nên rất lo lắng. Tối hôm trước, tôi ĐÃ XEM KỸ trang web của cửa hàng và chuẩn bị câu trả lời cho một số câu hỏi thường gặp.

Khi tôi đến, quản lý là chị Lan chào tôi bằng nụ cười ấm áp, ĐIỀU ĐÓ khiến tôi thấy thoải mái hơn. Chị hỏi vì sao tôi muốn làm công việc này. Tôi nói rằng tôi mê đọc sách và GIỎI trò chuyện với mọi người. Sau đó chị hỏi LIỆU tôi có kinh nghiệm không. Tôi thừa nhận là không, nhưng giải thích rằng tôi học rất nhanh.

Cuối buổi phỏng vấn, chị nói: "Chúng tôi sẽ gọi cho em KHI có quyết định." Hai ngày sau, điện thoại tôi đổ chuông. Tôi ĐÃ ĐƯỢC NHẬN! Làm việc ở hiệu sách dạy tôi rất nhiều. Tôi học được cách XỬ LÝ những khách hàng khó tính và cách quản lý thời gian. Quan trọng nhất, tôi nhận ra rằng sự tự tin đến từ sự chuẩn bị.`,
    questions: [
      gap(1, ['applied', 'have applied', 'apply', 'was applying'], 0, '"Last summer" (thời điểm xác định trong quá khứ) → quá khứ đơn. apply for a job.'),
      gap(2, ['studied', 'have studied', 'study', 'will study'], 0, '"The night before" kể lại sự việc quá khứ → quá khứ đơn.'),
      gap(3, ['which', 'who', 'that', 'what'], 0, 'Sau dấu phẩy, thay cho cả mệnh đề phía trước (nụ cười ấm áp) → which. Không dùng that sau dấu phẩy.'),
      gap(4, ['at', 'in', 'on', 'with'], 0, 'be good AT + V-ing = giỏi về việc gì.'),
      gap(5, ['whether', 'that', 'what', 'which'], 0, 'Câu hỏi Yes/No gián tiếp: asked WHETHER/IF + S + V.'),
      gap(6, ['when', 'while', 'during', 'since'], 0, 'Mệnh đề thời gian chỉ tương lai: will call you WHEN we make (hiện tại đơn). during + danh từ.'),
      gap(7, ['got', 'get', 'have got', 'was getting'], 0, 'Chuỗi sự việc quá khứ (my phone rang) → quá khứ đơn: I got the job.'),
      gap(8, ['with', 'to', 'about', 'for'], 0, 'deal WITH sb/sth = xử lý, đối phó với.'),
    ],
  },
]);

/* ------------------------------- TIẾNG NGA ------------------------------- */
export const RU_EXAM_READING = shuffleOptions([
  {
    id: 'xr-ru-drug', exam: true, type: 'reading', level: 'A2', minutes: 10,
    title: 'Мой лучший друг',
    text: `Моего лучшего друга зовут Минь. Мы учимся в одном классе уже пять лет. Минь высокий, весёлый и очень добрый. Он хорошо знает математику и всегда помогает мне, когда я не понимаю задачу. А я помогаю ему с русским языком, потому что он начал изучать его только в этом году.

В свободное время мы любим играть в футбол и кататься на велосипеде по городу. Летом мы вместе ездили на море в Нячанг. Мы плавали, загорали и фотографировали красивые места.

Через месяц у нас будут экзамены. Мы хотим поступить в специализированную школу, поэтому каждый вечер занимаемся вместе в библиотеке. Я думаю, что настоящий друг – это человек, который всегда рядом: и в радости, и в трудную минуту.`,
    translation: `Bạn thân nhất của tôi tên là Minh. Chúng tôi học cùng lớp đã năm năm. Minh cao, vui tính và rất tốt bụng. Cậu ấy giỏi toán và luôn giúp tôi khi tôi không hiểu bài. Còn tôi giúp cậu ấy học tiếng Nga, vì cậu ấy mới bắt đầu học từ năm nay.

Lúc rảnh, chúng tôi thích chơi bóng đá và đạp xe quanh thành phố. Mùa hè, chúng tôi cùng đi biển ở Nha Trang. Chúng tôi bơi, tắm nắng và chụp ảnh những nơi đẹp.

Một tháng nữa chúng tôi sẽ thi. Chúng tôi muốn vào trường chuyên, vì vậy tối nào cũng cùng học ở thư viện. Tôi nghĩ bạn thật sự là người luôn ở bên: cả lúc vui lẫn lúc khó khăn.`,
    questions: [
      q('Chi tiết', 'Сколько лет друзья учатся вместе?', ['Три года', 'Четыре года', 'Пять лет', 'Шесть лет'], 2, '«Мы учимся в одном классе уже пять лет.»'),
      q('Chi tiết', 'Чем Минь помогает автору?', ['Русским языком', 'Математикой', 'Футболом', 'Английским языком'], 1, '«Он хорошо знает математику и всегда помогает мне...»'),
      q('Chi tiết', 'Почему автор помогает Миню с русским языком?', ['Минь не любит русский язык.', 'Минь начал изучать его только в этом году.', 'Минь хочет поехать в Москву.', 'Учитель попросил его.'], 1, '«...потому что он начал изучать его только в этом году.»'),
      q('Chi tiết', 'Куда друзья ездили летом?', ['В Ханой', 'На море в Нячанг', 'В Москву', 'В деревню'], 1, '«Летом мы вместе ездили на море в Нячанг.»'),
      q('Chi tiết', 'Где друзья занимаются каждый вечер?', ['Дома', 'В школе', 'В библиотеке', 'В парке'], 2, '«...каждый вечер занимаемся вместе в библиотеке.»'),
      vn('Минь – ленивый и злой человек.', 1, 'Bài nói Minh «весёлый и очень добрый» → Неверно.'),
      vn('Родители Миня работают в больнице.', 2, 'Bài không nhắc đến bố mẹ của Minh → Нет информации.'),
      q('Ý chính', 'Как автор понимает настоящую дружбу?', ['Друг – это человек, который всегда рядом.', 'Друг – это одноклассник.', 'Друг должен хорошо знать математику.', 'Друг – это сосед.'], 0, '«настоящий друг – это человек, который всегда рядом».'),
    ],
  },
  {
    id: 'xr-ru-moskva', exam: true, type: 'reading', level: 'A2–B1', minutes: 12,
    title: 'Москва – столица России',
    text: `Москва – столица России и самый большой город страны. В ней живёт более двенадцати миллионов человек. Впервые Москва упоминается в летописи в 1147 году.

Сердце Москвы – Красная площадь. Рядом с ней находятся Кремль и знаменитый храм Василия Блаженного с разноцветными куполами. Каждый год сюда приезжают миллионы туристов из разных стран.

В Москве много театров и музеев. Самый известный театр – Большой театр, где можно посмотреть балет и оперу. В Третьяковской галерее хранятся картины русских художников.

Московское метро открылось в 1935 году. Многие станции похожи на подземные дворцы: в них есть мозаики, статуи и красивые люстры. Метро – самый быстрый и удобный транспорт в городе.

Зимой в Москве холодно и часто идёт снег, а летом бывает тепло и солнечно. Многие считают, что лучшее время для поездки – конец весны или начало осени.`,
    translation: `Moskva là thủ đô của Nga và là thành phố lớn nhất nước. Ở đây có hơn mười hai triệu người sinh sống. Moskva được nhắc tới lần đầu trong biên niên sử vào năm 1147.

Trái tim của Moskva là Quảng trường Đỏ. Bên cạnh là Điện Kremlin và nhà thờ Thánh Basil nổi tiếng với những mái vòm nhiều màu sắc. Mỗi năm có hàng triệu du khách từ nhiều nước đến đây.

Ở Moskva có nhiều nhà hát và bảo tàng. Nhà hát nổi tiếng nhất là Nhà hát Bolshoi, nơi có thể xem ba lê và opera. Phòng tranh Tretyakov lưu giữ tranh của các họa sĩ Nga.

Tàu điện ngầm Moskva mở cửa năm 1935. Nhiều nhà ga giống như những cung điện dưới lòng đất: có tranh khảm, tượng và đèn chùm đẹp. Tàu điện ngầm là phương tiện nhanh và tiện lợi nhất trong thành phố.

Mùa đông ở Moskva lạnh và thường có tuyết, còn mùa hè thì ấm áp và nắng. Nhiều người cho rằng thời điểm tốt nhất để đến là cuối mùa xuân hoặc đầu mùa thu.`,
    questions: [
      q('Chi tiết', 'Сколько человек живёт в Москве?', ['Около двух миллионов', 'Более двенадцати миллионов', 'Около пяти миллионов', 'Более ста миллионов'], 1, '«В ней живёт более двенадцати миллионов человек.»'),
      q('Chi tiết', 'Когда Москва впервые упоминается в летописи?', ['В 1147 году', 'В 1935 году', 'В 1714 году', 'В 1471 году'], 0, '«Впервые Москва упоминается в летописи в 1147 году.»'),
      q('Chi tiết', 'Что находится рядом с Красной площадью?', ['Большой театр', 'Кремль и храм Василия Блаженного', 'Третьяковская галерея', 'Станция метро'], 1, '«Рядом с ней находятся Кремль и знаменитый храм Василия Блаженного».'),
      q('Chi tiết', 'Что можно посмотреть в Большом театре?', ['Футбольный матч', 'Картины', 'Балет и оперу', 'Фильмы'], 2, '«...где можно посмотреть балет и оперу».'),
      q('Từ vựng', 'Что значит выражение «подземные дворцы»?', ['Красивые станции под землёй', 'Старые дома', 'Музеи в Кремле', 'Магазины'], 0, 'подземный = dưới lòng đất; дворец = cung điện → nhà ga đẹp như cung điện dưới đất.'),
      vn('Московское метро открылось в 1935 году.', 0, '«Московское метро открылось в 1935 году.» → Верно.'),
      vn('Билет в московском метро стоит очень дорого.', 2, 'Bài không nói gì về giá vé → Нет информации.'),
      q('Chi tiết', 'Когда, по мнению многих, лучше ехать в Москву?', ['Зимой', 'В середине лета', 'В конце весны или в начале осени', 'В январе'], 2, '«лучшее время для поездки – конец весны или начало осени».'),
    ],
  },
  {
    id: 'xr-ru-ekologiya', exam: true, type: 'reading', level: 'B1', minutes: 12,
    title: 'Экология и мы',
    text: `Сегодня экология – одна из самых серьёзных проблем современного мира. Воздух в больших городах становится грязнее, реки и моря загрязняются, а леса исчезают. Многие учёные считают, что главная причина этих проблем – деятельность человека.

Что может сделать каждый из нас? Оказывается, довольно много. Во-первых, можно меньше пользоваться пластиком: ходить в магазин со своей сумкой и не покупать воду в пластиковых бутылках. Во-вторых, нужно экономить воду и электричество: выключать свет, когда выходишь из комнаты, и не оставлять воду открытой. В-третьих, полезно сортировать мусор, чтобы бумагу, стекло и пластик можно было переработать.

В нашей школе ученики каждую весну сажают деревья во дворе и убирают мусор в парке. Сначала некоторые ребята не хотели участвовать, но потом поняли, что это интересно и полезно. Учитель биологии говорит: «Природа – наш общий дом. Если мы не будем о нём заботиться, никто не сделает этого за нас».`,
    translation: `Ngày nay, môi trường là một trong những vấn đề nghiêm trọng nhất của thế giới hiện đại. Không khí ở các thành phố lớn ngày càng bẩn hơn, sông và biển bị ô nhiễm, còn rừng thì biến mất. Nhiều nhà khoa học cho rằng nguyên nhân chính của những vấn đề này là hoạt động của con người.

Mỗi chúng ta có thể làm gì? Hóa ra là khá nhiều. Thứ nhất, có thể dùng ít đồ nhựa hơn: đi chợ mang túi riêng và không mua nước đóng chai nhựa. Thứ hai, cần tiết kiệm nước và điện: tắt đèn khi ra khỏi phòng và không để nước chảy. Thứ ba, nên phân loại rác để giấy, thủy tinh và nhựa có thể được tái chế.

Ở trường chúng tôi, mỗi mùa xuân học sinh trồng cây trong sân và nhặt rác ở công viên. Lúc đầu một số bạn không muốn tham gia, nhưng sau đó hiểu ra rằng việc này thú vị và có ích. Thầy dạy sinh học nói: «Thiên nhiên là ngôi nhà chung của chúng ta. Nếu chúng ta không chăm lo cho nó, sẽ không ai làm thay chúng ta.»`,
    questions: [
      q('Chi tiết', 'Что, по мнению учёных, главная причина экологических проблем?', ['Погода', 'Деятельность человека', 'Животные', 'Вулканы'], 1, '«главная причина этих проблем – деятельность человека».'),
      q('Chi tiết (phủ định)', 'Что НЕ советует текст?', ['Ходить в магазин со своей сумкой', 'Экономить воду', 'Каждый день ездить в школу на машине', 'Сортировать мусор'], 2, 'Bài không khuyên đi ô tô; các phương án còn lại đều có trong đoạn 2.'),
      q('Chi tiết', 'Зачем нужно сортировать мусор?', ['Чтобы его можно было переработать', 'Чтобы его было меньше видно', 'Чтобы его продать туристам', 'Чтобы сжечь его'], 0, '«...чтобы бумагу, стекло и пластик можно было переработать».'),
      q('Chi tiết', 'Что делают ученики каждую весну?', ['Ездят на море', 'Сажают деревья и убирают мусор', 'Пишут экзамены', 'Покупают воду в бутылках'], 1, '«ученики каждую весну сажают деревья во дворе и убирают мусор в парке».'),
      q('Từ vựng', 'Слово «исчезают» (леса исчезают) значит:', ['становятся больше', 'пропадают, их становится меньше', 'становятся красивее', 'растут быстрее'], 1, 'исчезать = biến mất.'),
      vn('Все ученики сразу захотели участвовать.', 1, '«Сначала некоторые ребята не хотели участвовать» → Неверно.'),
      vn('Учитель биологии работает в школе двадцать лет.', 2, 'Bài không nói thầy dạy bao lâu → Нет информации.'),
      q('Suy luận', 'Что значат слова «Природа – наш общий дом»?', ['Все люди вместе отвечают за природу.', 'Люди должны жить в лесу.', 'Дома нужно строить из дерева.', 'Природа принадлежит учителю.'], 0, 'Thiên nhiên là nhà chung → mọi người cùng có trách nhiệm.'),
    ],
  },
  {
    id: 'xr-ru-cloze-pismo', exam: true, type: 'cloze', level: 'A2–B1', minutes: 8,
    title: 'Điền từ: Письмо другу',
    text: `Дорогой Саша!

Спасибо {1} твоё письмо. Я очень рад, что у тебя всё хорошо.

У меня новости: в сентябре я {2} в специализированную школу! Теперь я изучаю русский язык шесть часов в неделю. Наш {3} – очень добрая женщина из Москвы. Она много рассказывает нам о России.

Каждое утро я {4} в школу на автобусе, а вечером делаю домашнее задание. Вчера я {5} всё задание за два часа, а потом смотрел русский фильм. В субботу мы с {6} ходили в музей. Там было очень интересно.

Летом я хочу {7} в Россию. Я мечтаю {8} Красную площадь своими глазами.

Пиши мне!
Твой друг Нам`,
    translation: `Sasha thân mến!

Cảm ơn bạn VÌ lá thư. Mình rất vui vì mọi việc của bạn đều tốt.

Mình có tin mới: tháng Chín mình ĐÃ VÀO trường chuyên! Giờ mình học tiếng Nga sáu tiết mỗi tuần. CÔ GIÁO của bọn mình là một người phụ nữ rất tốt bụng đến từ Moskva. Cô kể cho bọn mình nhiều điều về nước Nga.

Sáng nào mình cũng ĐI xe buýt đến trường, còn buổi tối thì làm bài tập. Hôm qua mình ĐÃ LÀM XONG toàn bộ bài tập trong hai tiếng, sau đó xem một bộ phim Nga. Thứ Bảy mình và ANH TRAI đã đi bảo tàng. Ở đó rất thú vị.

Mùa hè mình muốn ĐI sang Nga. Mình mơ được tận mắt NHÌN THẤY Quảng trường Đỏ.

Viết thư cho mình nhé!
Bạn của bạn, Nam`,
    questions: [
      gap(1, ['за', 'о', 'на', 'для'], 0, 'Спасибо ЗА + cách 4 (cảm ơn vì điều gì).'),
      gap(2, ['поступил', 'поступаю', 'поступлю', 'поступать'], 0, '«в сентябре» đã xảy ra, kết quả là «теперь я изучаю» → quá khứ, thể hoàn thành: поступил.'),
      gap(3, ['преподаватель', 'преподавателя', 'преподавателем', 'преподавателю'], 0, 'Chủ ngữ của câu «Наш ___ – ...» → cách 1: преподаватель.'),
      gap(4, ['езжу', 'еду', 'хожу', 'иду'], 0, 'Hành động lặp lại («каждое утро») bằng phương tiện («на автобусе») → động từ nhiều chiều ездить: езжу.'),
      gap(5, ['сделал', 'делал', 'делаю', 'сделаю'], 0, 'Hoàn thành trọn vẹn có kết quả («за два часа») → thể hoàn thành quá khứ: сделал.'),
      gap(6, ['братом', 'брат', 'брата', 'брату'], 0, '«мы с ...» + cách 5 (с кем?): мы с братом.'),
      gap(7, ['поехать', 'пойти', 'ходить', 'ехать'], 0, 'Đi sang nước khác bằng phương tiện, một lần, hướng tới đích → поехать.'),
      gap(8, ['увидеть', 'видеть', 'видел', 'увижу'], 0, 'мечтать + động từ nguyên mẫu; hành động một lần, có kết quả → thể hoàn thành: увидеть.'),
    ],
  },
]);
