/* =========================================================================
 * wordform.js — Bài tập BIẾN ĐỔI TỪ (Word formation / Словообразование)
 * theo dạng đề thi vào lớp 10 chuyên: điền dạng đúng của từ in hoa vào chỗ trống.
 * Mỗi dòng: [câu có ___, TỪ GỐC, đáp án (chuỗi hoặc mảng), loại từ cần điền, quy tắc, họ từ]
 * ========================================================================= */

const slug = (s) => String(s).toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');

function wf(lang, group, rows) {
  return rows.map(([sentence, base, answers, need, rule, family = '']) => ({
    id: 'wf-' + slug(base + '-' + sentence).slice(0, 60),
    sentence, base, answers: Array.isArray(answers) ? answers : [answers], need, rule, family, group,
  }));
}

/* ------------------------------- TIẾNG ANH ------------------------------- */
const EN = [
  ...wf('en', 'Danh từ', [
    ['The ___ of the rainforest is a serious problem.', 'DESTROY', 'destruction', 'Danh từ', 'Sau "The" và trước "of" cần danh từ. destroy → destruction (biến đổi bất quy tắc, không phải *destroyment).', 'destroy (v) · destruction (n) · destructive (adj)'],
    ['Air ___ is getting worse in big cities.', 'POLLUTE', 'pollution', 'Danh từ', '"Air ___" là danh từ ghép: danh từ + danh từ. Hậu tố -tion.', 'pollute (v) · pollution (n) · polluted (adj) · pollutant (n)'],
    ['She showed great ___ during the speaking test.', 'CONFIDENT', 'confidence', 'Danh từ', 'Sau tính từ "great" cần danh từ. Tính từ đuôi -ent → danh từ đuôi -ence.', 'confident (adj) · confidence (n) · confidently (adv)'],
    ['Regular exercise is important for your ___.', 'HEALTHY', 'health', 'Danh từ', 'Sau tính từ sở hữu "your" cần danh từ. healthy (adj) → health (n).', 'health (n) · healthy (adj) · unhealthy (adj) · healthily (adv)'],
    ['We were surprised by his ___ to help us.', 'WILLING', 'willingness', 'Danh từ', 'Sau "his" cần danh từ. Tính từ + -ness → danh từ.', 'willing (adj) · willingness (n) · willingly (adv) · unwilling (adj)'],
    ['Teenagers often want more ___ from their parents.', 'DEPEND', 'independence', 'Danh từ', 'Sau "more" cần danh từ. Nghĩa: thanh thiếu niên muốn TỰ LẬP hơn → dùng tiền tố phủ định in- : independence.', 'depend (v) · dependence (n) · independence (n) · independent (adj)'],
    ['The ___ of the telephone changed the world.', 'INVENT', 'invention', 'Danh từ', 'Sau "The" và trước "of" cần danh từ chỉ VẬT/SỰ VIỆC (không phải người – inventor).', 'invent (v) · invention (n) · inventor (n) · inventive (adj)'],
    ['Can you give me some ___ about choosing a school?', 'ADVISE', 'advice', 'Danh từ', 'Sau "some" cần danh từ. advise (v, đọc /z/) → advice (n, không đếm được, đọc /s/).', 'advise (v) · advice (n) · adviser (n) · advisable (adj)'],
    ['Good ___ between parents and children is very important.', 'COMMUNICATE', 'communication', 'Danh từ', 'Chủ ngữ của câu → danh từ. Hậu tố -ion.', 'communicate (v) · communication (n) · communicative (adj)'],
    ['Nobody can deny the ___ of English in the modern world.', 'IMPORTANT', 'importance', 'Danh từ', 'Sau "the" và trước "of" cần danh từ. -ant → -ance.', 'important (adj) · importance (n) · importantly (adv) · unimportant (adj)'],
    ['His ___ was the main reason why he failed the exam.', 'LAZY', 'laziness', 'Danh từ', 'Sau "His" cần danh từ. Tính từ tận cùng -y → đổi y thành i rồi thêm -ness.', 'lazy (adj) · laziness (n) · lazily (adv)'],
    ['Women are still fighting for ___ in the workplace.', 'EQUAL', 'equality', 'Danh từ', 'Sau giới từ "for" cần danh từ. Hậu tố -ity.', 'equal (adj) · equality (n) · inequality (n) · equally (adv)'],
    ['___ is a big problem for young people in many countries.', 'EMPLOY', 'unemployment', 'Danh từ', 'Chủ ngữ → danh từ. Nghĩa "một vấn đề lớn" → nạn THẤT NGHIỆP: un- + employ + -ment.', 'employ (v) · employment (n) · unemployment (n) · employer (n) · employee (n) · unemployed (adj)'],
    ['Many species of animals are in danger of ___.', 'EXTINCT', 'extinction', 'Danh từ', 'Sau giới từ "of" cần danh từ (in danger of + N/V-ing). Hậu tố -ion.', 'extinct (adj) · extinction (n)'],
    ['The ___ of this city is about two million.', 'POPULAR', 'population', 'Danh từ', 'BẪY: popular (phổ biến) và population (dân số) cùng gốc "popul-" (người dân). Ở đây nói về dân số.', 'popular (adj) · popularity (n) · population (n) · populate (v)'],
    ['We need to find a quick ___ to this problem.', 'SOLVE', 'solution', 'Danh từ', 'Sau mạo từ "a" + tính từ "quick" cần danh từ. solve → solution (đổi -lve thành -lution). Cụm cố định: solution TO a problem.', 'solve (v) · solution (n) · solvable (adj)'],
    ['His ___ for being late was not believable.', 'EXPLAIN', 'explanation', 'Danh từ', 'Sau "His" cần danh từ. explain → explanation (mất chữ i).', 'explain (v) · explanation (n) · explanatory (adj)'],
    ['Children have a natural ___ about the world around them.', 'CURIOUS', 'curiosity', 'Danh từ', 'Sau tính từ "natural" cần danh từ. curious → curiosity (mất chữ u).', 'curious (adj) · curiosity (n) · curiously (adv)'],
    ['Freedom of ___ is a basic human right.', 'EXPRESS', 'expression', 'Danh từ', 'Sau giới từ "of" cần danh từ. Hậu tố -ion.', 'express (v) · expression (n) · expressive (adj)'],
    ['The ___ of the film surprised everyone.', 'SUCCEED', 'success', 'Danh từ', 'Sau "The" cần danh từ. succeed (v) → success (n) → successful (adj).', 'succeed (v) · success (n) · successful (adj) · successfully (adv)'],
    ['There has been a steady ___ in the number of students studying abroad.', 'GROW', 'growth', 'Danh từ', 'Sau "a steady" cần danh từ. grow → growth (hậu tố -th).', 'grow (v) · growth (n) · grown-up (n)'],
    ['My ___ of Russian culture comes from my grandparents.', 'KNOW', 'knowledge', 'Danh từ', 'Sau "My" cần danh từ. know → knowledge.', 'know (v) · knowledge (n) · knowledgeable (adj) · acknowledge (v)'],
    ['Her ___ to the elderly is admirable.', 'KIND', 'kindness', 'Danh từ', 'Sau "Her" cần danh từ. Tính từ + -ness.', 'kind (adj) · kindness (n) · kindly (adv) · unkind (adj)'],
    ['His ___ about the test made him unable to sleep.', 'ANXIOUS', 'anxiety', 'Danh từ', 'Sau "His" cần danh từ. anxious → anxiety (biến đổi đặc biệt).', 'anxious (adj) · anxiety (n) · anxiously (adv)'],
  ]),
  ...examPeople(),
  ...wf('en', 'Tính từ', [
    ['Smoking is ___ to your health.', 'HARM', 'harmful', 'Tính từ', 'Sau "to be" cần tính từ. Cấu trúc: be harmful to sth. Hậu tố -ful.', 'harm (n, v) · harmful (adj) · harmless (adj)'],
    ['The view from the top of the mountain was ___.', 'BREATH', 'breathtaking', 'Tính từ', 'Sau "was" cần tính từ. Tính từ ghép breath + taking = đẹp đến "nghẹt thở".', 'breath (n) · breathe (v) · breathtaking (adj) · breathless (adj)'],
    ['This is the most ___ film I have ever seen.', 'EXCITE', 'exciting', 'Tính từ', 'Sau "the most" (so sánh nhất) cần tính từ. Tính từ -ing mô tả tính chất của sự vật (bộ phim gây hào hứng).', 'excite (v) · excitement (n) · exciting (adj) · excited (adj)'],
    ['We were ___ when we heard the news.', 'SURPRISE', 'surprised', 'Tính từ', 'Sau "were" cần tính từ. Chủ ngữ là NGƯỜI cảm thấy → dùng -ed.', 'surprise (n, v) · surprised (adj) · surprising (adj) · surprisingly (adv)'],
    ['Solar power is a ___ source of energy.', 'RENEW', 'renewable', 'Tính từ', 'Giữa "a" và danh từ "source" cần tính từ. Hậu tố -able (có thể tái tạo).', 'renew (v) · renewal (n) · renewable (adj) · non-renewable (adj)'],
    ['Ha Long Bay is one of the most ___ places in Viet Nam.', 'ATTRACT', 'attractive', 'Tính từ', 'Sau "the most" và trước danh từ cần tính từ. Hậu tố -ive.', 'attract (v) · attraction (n) · attractive (adj) · unattractive (adj)'],
    ['Mobile phones are very ___ for keeping in touch with friends.', 'USE', 'useful', 'Tính từ', 'Sau "very" và động từ "are" cần tính từ. Nghĩa tích cực → -ful (useless = vô dụng).', 'use (n, v) · useful (adj) · useless (adj) · user (n) · usage (n)'],
    ['Viet Nam has a ___ culture with 54 ethnic groups.', 'DIVERSITY', 'diverse', 'Tính từ', 'Giữa "a" và danh từ "culture" cần tính từ. diversity (n) → diverse (adj).', 'diverse (adj) · diversity (n) · diversify (v)'],
    ['She is a very ___ girl; she always tells the truth.', 'HONESTY', 'honest', 'Tính từ', 'Sau "very" và trước danh từ "girl" cần tính từ. Nghĩa "luôn nói thật" → tích cực.', 'honest (adj) · honesty (n) · honestly (adv) · dishonest (adj)'],
    ['Online shopping is ___ for busy people.', 'CONVENIENCE', 'convenient', 'Tính từ', 'Sau "is" cần tính từ. -ence → -ent.', 'convenience (n) · convenient (adj) · conveniently (adv) · inconvenient (adj)'],
    ['Fruit and vegetables are ___ foods.', 'NUTRITION', 'nutritious', 'Tính từ', 'Trước danh từ "foods" cần tính từ. nutrition → nutritious (bổ dưỡng).', 'nutrition (n) · nutrient (n) · nutritious (adj) · nutritionist (n)'],
    ['The flood was ___; it destroyed hundreds of houses.', 'DISASTER', 'disastrous', 'Tính từ', 'Sau "was" cần tính từ. Chú ý chính tả: disaster → disastrous (bỏ chữ e).', 'disaster (n) · disastrous (adj) · disastrously (adv)'],
    ['He is very ___; he wants to become a famous doctor.', 'AMBITION', 'ambitious', 'Tính từ', 'Sau "very" cần tính từ. -tion → -tious.', 'ambition (n) · ambitious (adj) · ambitiously (adv)'],
    ['It is ___ to swim in this river because the water is very deep.', 'DANGER', 'dangerous', 'Tính từ', 'Cấu trúc It is + ADJ + to V. Hậu tố -ous.', 'danger (n) · dangerous (adj) · endanger (v) · endangered (adj)'],
    ['The lesson was so ___ that some students fell asleep.', 'BORE', 'boring', 'Tính từ', 'Cấu trúc so + ADJ + that. Bài học (vật) gây chán → -ing.', 'bore (v) · boredom (n) · boring (adj) · bored (adj)'],
    ['Teenagers should eat a ___ diet.', 'BALANCE', 'balanced', 'Tính từ', 'Giữa "a" và danh từ "diet" cần tính từ. a balanced diet = chế độ ăn cân bằng (collocation).', 'balance (n, v) · balanced (adj) · unbalanced (adj)'],
    ['Hue is a ___ city with many old buildings and temples.', 'HISTORY', ['historic', 'historical'], 'Tính từ', 'Trước danh từ "city" cần tính từ. historic = có ý nghĩa lịch sử; historical = thuộc về lịch sử.', 'history (n) · historian (n) · historic (adj) · historical (adj)'],
    ['Vietnamese people are friendly and ___ to visitors.', 'HOSPITALITY', 'hospitable', 'Tính từ', 'Song song với tính từ "friendly" qua "and" → cần tính từ. hospitality → hospitable (hiếu khách).', 'hospitality (n) · hospitable (adj) · inhospitable (adj)'],
    ['He gave a very ___ speech that made everyone cry.', 'MOVE', 'moving', 'Tính từ', 'Trước danh từ "speech" cần tính từ. moving = cảm động (mô tả bài phát biểu).', 'move (v) · movement (n) · moving (adj) · moved (adj)'],
    ['My grandfather told us an ___ story about his childhood.', 'INTEREST', 'interesting', 'Tính từ', 'Trước danh từ "story" cần tính từ; mạo từ "an" cho thấy từ bắt đầu bằng nguyên âm.', 'interest (n, v) · interesting (adj) · interested (adj)'],
  ]),
  ...wf('en', 'Trạng từ', [
    ['Please drive ___; the roads are wet.', 'CARE', 'carefully', 'Trạng từ', 'Bổ nghĩa cho động từ "drive" → trạng từ. care → careful → carefully.', 'care (n, v) · careful (adj) · carefully (adv) · careless (adj)'],
    ['She speaks English very ___.', 'FLUENT', 'fluently', 'Trạng từ', 'Bổ nghĩa cho động từ "speaks" → trạng từ (adj + -ly).', 'fluent (adj) · fluency (n) · fluently (adv)'],
    ['___, nobody was hurt in the accident.', 'LUCK', 'luckily', 'Trạng từ', 'Đầu câu, trước dấu phẩy → trạng từ bổ nghĩa cho cả câu. luck → lucky → luckily (y → i).', 'luck (n) · lucky (adj) · luckily (adv) · unlucky (adj) · unluckily (adv)'],
    ['House prices have risen ___ in recent years.', 'DRAMATIC', 'dramatically', 'Trạng từ', 'Bổ nghĩa cho động từ "have risen" → trạng từ. Tính từ đuôi -ic → thêm -ally.', 'drama (n) · dramatic (adj) · dramatically (adv)'],
    ['He answered all the questions ___.', 'CORRECT', 'correctly', 'Trạng từ', 'Bổ nghĩa cho động từ "answered" → trạng từ.', 'correct (adj, v) · correction (n) · correctly (adv) · incorrect (adj)'],
    ['We should use water and electricity more ___.', 'ECONOMY', 'economically', 'Trạng từ', 'Bổ nghĩa cho động từ "use" → trạng từ. economy → economical (tiết kiệm) → economically.', 'economy (n) · economic (adj) · economical (adj) · economically (adv) · economise (v)'],
    ['The students listened ___ to the teacher.', 'ATTENTION', 'attentively', 'Trạng từ', 'Bổ nghĩa cho động từ "listened" → trạng từ. attention → attentive → attentively.', 'attend (v) · attention (n) · attentive (adj) · attentively (adv)'],
    ['The new library is ___ located in the city centre.', 'CONVENIENCE', 'conveniently', 'Trạng từ', 'Đứng trước phân từ "located" để bổ nghĩa → trạng từ.', 'convenience (n) · convenient (adj) · conveniently (adv)'],
  ]),
  ...wf('en', 'Tiền tố phủ định', [
    ['It is ___ to learn a new language in only one week.', 'POSSIBLE', 'impossible', 'Tính từ (phủ định)', 'Nghĩa: không thể học xong trong 1 tuần → phủ định. Trước p, b, m dùng im-.', 'possible (adj) · possibility (n) · impossible (adj) · possibly (adv)'],
    ['Throwing rubbish on the street is ___ behaviour.', 'RESPONSIBLE', 'irresponsible', 'Tính từ (phủ định)', 'Hành vi xấu → nghĩa phủ định. Trước r dùng ir-.', 'responsible (adj) · responsibility (n) · irresponsible (adj)'],
    ['Many young people are ___ because there are not enough jobs.', 'EMPLOY', 'unemployed', 'Tính từ (phủ định)', 'Sau "are" cần tính từ; "không đủ việc làm" → thất nghiệp: un- + employed.', 'employ (v) · employed (adj) · unemployed (adj) · unemployment (n)'],
    ['He is so ___ that nobody believes him.', 'HONEST', 'dishonest', 'Tính từ (phủ định)', 'Không ai tin anh ta → không trung thực. honest dùng tiền tố dis-.', 'honest (adj) · honesty (n) · dishonest (adj) · dishonesty (n)'],
    ['I ___ with you; I think homework is useful.', 'AGREE', 'disagree', 'Động từ (phủ định)', 'Ý kiến trái ngược → không đồng ý: dis- + agree.', 'agree (v) · agreement (n) · disagree (v) · disagreement (n)'],
    ['We ___ the instructions and took the wrong bus.', 'UNDERSTAND', 'misunderstood', 'Động từ (phủ định, quá khứ)', 'Hiểu SAI → tiền tố mis-. Câu kể quá khứ (took) → chia V2: misunderstood.', 'understand (v) · understanding (n) · misunderstand (v) · misunderstanding (n)'],
    ['The bus is often late; the service is very ___.', 'RELY', 'unreliable', 'Tính từ (phủ định)', 'Xe buýt hay trễ → không đáng tin: un- + reli + -able (y → i).', 'rely (v) · reliable (adj) · reliability (n) · unreliable (adj)'],
    ['It\'s ___ of you to talk loudly in the library.', 'POLITE', 'impolite', 'Tính từ (phủ định)', 'Nói to trong thư viện → bất lịch sự: im- + polite.', 'polite (adj) · politeness (n) · politely (adv) · impolite (adj)'],
    ['Don\'t be so ___; wait for your turn.', 'PATIENT', 'impatient', 'Tính từ (phủ định)', '"Hãy chờ đến lượt" → đang thiếu kiên nhẫn: im- + patient.', 'patient (adj, n) · patience (n) · impatient (adj) · impatiently (adv)'],
    ['These rules seem completely ___ to me; they don\'t make sense.', 'LOGIC', 'illogical', 'Tính từ (phủ định)', '"don\'t make sense" → phi lý. logic → logical → trước l dùng il-.', 'logic (n) · logical (adj) · illogical (adj) · logically (adv)'],
    ['Plastic bags are not good for the environment because they are ___.', 'BIODEGRADABLE', 'non-biodegradable', 'Tính từ (phủ định)', 'Không tốt cho môi trường → KHÔNG phân hủy sinh học. Tiền tố non-.', 'degrade (v) · biodegradable (adj) · non-biodegradable (adj)'],
  ]),
  ...wf('en', 'Động từ', [
    ['The city plans to ___ the road because of heavy traffic.', 'WIDE', 'widen', 'Động từ', 'Sau "to" cần động từ nguyên mẫu. Tính từ + -en → động từ (làm cho rộng ra).', 'wide (adj) · width (n) · widen (v) · widely (adv)'],
    ['Reading books can ___ your vocabulary.', 'RICH', 'enrich', 'Động từ', 'Sau động từ khuyết thiếu "can" cần động từ nguyên mẫu. en- + tính từ → động từ.', 'rich (adj) · riches (n) · enrich (v) · enrichment (n)'],
    ['We should ___ young people to do more exercise.', 'COURAGE', 'encourage', 'Động từ', 'Sau "should" cần động từ. Cấu trúc encourage sb to V. en- + courage.', 'courage (n) · courageous (adj) · encourage (v) · encouragement (n) · discourage (v)'],
    ['Factories must ___ the amount of waste they produce.', 'MINIMUM', ['minimise', 'minimize'], 'Động từ', 'Sau "must" cần động từ. minimum → minimise (Anh-Anh) / minimize (Anh-Mỹ).', 'minimum (n, adj) · minimal (adj) · minimise (v)'],
    ['Computers have ___ the way we work.', 'REVOLUTION', ['revolutionised', 'revolutionized'], 'Động từ (V3)', 'Sau "have" (thì hiện tại hoàn thành) cần V3. revolution → revolutionise → revolutionised.', 'revolution (n) · revolutionary (adj) · revolutionise (v)'],
    ['Could you ___ your answer with an example?', 'CLEAR', 'clarify', 'Động từ', 'Sau "Could you" cần động từ nguyên mẫu. clear → clarify (làm rõ).', 'clear (adj, v) · clarity (n) · clarify (v) · clarification (n) · clearly (adv)'],
    ['The government plans to ___ the old buildings in the city centre.', 'MODERN', ['modernise', 'modernize'], 'Động từ', 'Sau "to" cần động từ. modern + -ise → hiện đại hóa.', 'modern (adj) · modernise (v) · modernisation (n)'],
    ['This medicine will help to ___ the pain.', 'LESS', 'lessen', 'Động từ', 'Sau "to" cần động từ. less + -en → làm giảm bớt.', 'less (adj) · lessen (v)'],
    ['Many people ___ their houses with peach blossoms at Tet.', 'DECORATION', 'decorate', 'Động từ', 'Sau chủ ngữ "Many people" cần động từ chính (hiện tại đơn).', 'decorate (v) · decoration (n) · decorative (adj)'],
  ]),
  ...wf('en', 'Nâng cao (chuyên)', [
    ['The ___ of new technology has changed our daily lives.', 'APPLY', 'application', 'Danh từ', 'Sau "The" và trước "of" cần danh từ. apply → application (y → ic + ation).', 'apply (v) · application (n) · applicant (n) · applicable (adj)'],
    ['The lake is famous for its ___; it is 100 metres deep.', 'DEEP', 'depth', 'Danh từ', 'Sau "its" cần danh từ. Nhóm kích thước: deep → depth, wide → width, long → length, high → height, strong → strength.', 'deep (adj) · depth (n) · deepen (v) · deeply (adv)'],
    ['The ___ of the river at this point is about 50 metres.', 'WIDE', 'width', 'Danh từ', 'Sau "The" và trước "of" cần danh từ chỉ kích thước: wide → width.', 'wide (adj) · width (n) · widen (v) · widely (adv)'],
    ['The ___ of the Great Wall is over 20,000 kilometres.', 'LONG', 'length', 'Danh từ', 'Danh từ chỉ kích thước: long → length (đổi o → e).', 'long (adj) · length (n) · lengthen (v) · lengthy (adj)'],
    ['He felt a strong ___ to his hometown.', 'ATTACH', 'attachment', 'Danh từ', 'Sau "a strong" cần danh từ. attachment to = sự gắn bó với.', 'attach (v) · attachment (n) · attached (adj)'],
    ['The ___ of children in this area are poor farmers.', 'PARENT', 'parents', 'Danh từ (số nhiều)', 'BẪY số nhiều: động từ "are" → chủ ngữ số nhiều → parents.', 'parent (n) · parental (adj) · parenthood (n)'],
    ['Viet Nam has made great ___ in reducing poverty.', 'PROGRESS', 'progress', 'Danh từ', 'BẪY: make progress (tiến bộ) – progress là danh từ không đếm được, KHÔNG thêm -s.', 'progress (n, v) · progressive (adj)'],
    ['Many ___ have been made in medicine in the last 50 years.', 'DISCOVER', 'discoveries', 'Danh từ (số nhiều)', '"Many" + danh từ số nhiều. discovery → discoveries (y → ies).', 'discover (v) · discovery (n) · discoverer (n)'],
    ['She was ___ by the beauty of the countryside.', 'IMPRESS', 'impressed', 'Tính từ / V3', 'Câu bị động / cảm xúc của người → -ed.', 'impress (v) · impression (n) · impressive (adj) · impressed (adj)'],
    ['The museum is closed for ___ until next month.', 'RENOVATE', 'renovation', 'Danh từ', 'Sau giới từ "for" cần danh từ. Hậu tố -ion.', 'renovate (v) · renovation (n)'],
    ['Young people should learn to be financially ___ of their parents.', 'DEPEND', 'independent', 'Tính từ (phủ định)', 'Sau trạng từ "financially" cần tính từ. Cấu trúc: independent OF (nhưng dependent ON).', 'depend (v) · dependent (adj) · independent (adj) · independence (n)'],
    ['The ___ of the new airport will create thousands of jobs.', 'CONSTRUCT', 'construction', 'Danh từ', 'Sau "The" và trước "of" cần danh từ.', 'construct (v) · construction (n) · constructive (adj)'],
  ]),
];

function examPeople() {
  return wf('en', 'Danh từ chỉ người', [
    ['My aunt is a famous ___ who works for a TV channel.', 'JOURNAL', 'journalist', 'Danh từ chỉ người', 'Sau "a famous" cần danh từ; "who works" → chỉ người. journal + -ist.', 'journal (n) · journalism (n) · journalist (n)'],
    ['The ___ asked me many difficult questions.', 'INTERVIEW', 'interviewer', 'Danh từ chỉ người', 'Người ĐẶT câu hỏi phỏng vấn → interviewer (interviewee = người được phỏng vấn).', 'interview (n, v) · interviewer (n) · interviewee (n)'],
    ['Thomas Edison was a great ___.', 'INVENT', 'inventor', 'Danh từ chỉ người', 'Chỉ người (Thomas Edison) → hậu tố -or.', 'invent (v) · invention (n) · inventor (n) · inventive (adj)'],
    ['The ___ of the race received a gold medal.', 'WIN', 'winner', 'Danh từ chỉ người', 'Người thắng cuộc → win + n + -er (gấp đôi phụ âm).', 'win (v) · winner (n) · winning (adj)'],
    ['Many ___ visit Hoi An every year.', 'TOUR', 'tourists', 'Danh từ chỉ người (số nhiều)', '"Many" + danh từ số nhiều; chủ thể "visit" là người → tourists.', 'tour (n, v) · tourism (n) · tourist (n) · touristic (adj)'],
    ['The ___ of the company gave every worker a bonus.', 'MANAGE', 'manager', 'Danh từ chỉ người', 'Người quản lý → manage + -r.', 'manage (v) · management (n) · manager (n) · manageable (adj)'],
    ['Two ___ were injured in the accident.', 'CYCLE', 'cyclists', 'Danh từ chỉ người (số nhiều)', '"Two" + danh từ số nhiều; bị thương → chỉ người: cyclist(s).', 'cycle (n, v) · cycling (n) · cyclist (n)'],
    ['Marie Curie was a brilliant ___.', 'SCIENCE', 'scientist', 'Danh từ chỉ người', 'Chỉ người → science + -tist.', 'science (n) · scientist (n) · scientific (adj)'],
    ['The factory has more than 500 ___.', 'EMPLOY', 'employees', 'Danh từ chỉ người (số nhiều)', 'Nhà máy có 500 NHÂN VIÊN (người được thuê) → employee + s. (employer = người chủ).', 'employ (v) · employer (n) · employee (n) · employment (n)'],
    ['Thousands of ___ took part in the beach-cleaning campaign.', 'VOLUNTARY', 'volunteers', 'Danh từ chỉ người (số nhiều)', '"Thousands of" + danh từ số nhiều chỉ người tham gia.', 'voluntary (adj) · volunteer (n, v) · voluntarily (adv)'],
    ['My brother wants to become a professional ___.', 'PHOTOGRAPH', 'photographer', 'Danh từ chỉ người', 'become + a + (adj) + danh từ chỉ nghề nghiệp. Lưu ý trọng âm: PHOtograph → phoTOgrapher.', 'photograph (n) · photographer (n) · photography (n) · photographic (adj)'],
  ]);
}

/* ------------------------------- TIẾNG NGA ------------------------------- */
const RU = [
  ...wf('ru', 'Tính từ (прилагательное)', [
    ['Москва – очень ___ город.', 'КРАСОТА', 'красивый', 'Tính từ, giống đực, cách 1', 'Bổ nghĩa cho «город» (giống đực, cách 1) → đuôi -ый.', 'красота · красивый · красиво'],
    ['Сегодня ___ погода.', 'СОЛНЦЕ', 'солнечная', 'Tính từ, giống cái, cách 1', '«погода» giống cái → đuôi -ая. Lưu ý: chữ л trong «солнце» không đọc.', 'солнце · солнечный · солнечно'],
    ['Зимой в Москве очень ___ погода.', 'ХОЛОД', 'холодная', 'Tính từ, giống cái, cách 1', '«погода» giống cái → холодная.', 'холод · холодный · холодно'],
    ['Это очень ___ спектакль.', 'ИНТЕРЕС', 'интересный', 'Tính từ, giống đực, cách 1', '«спектакль» giống đực → -ый.', 'интерес · интересный · интересно · интересоваться'],
    ['Мы посетили ___ музей.', 'ИСТОРИЯ', 'исторический', 'Tính từ, giống đực, cách 4 (bất động vật)', 'Cách 4 của danh từ bất động vật giống đực trùng cách 1 → исторический (sau ч, к viết -ий).', 'история · исторический · историк'],
    ['Мой брат – ___ футболист.', 'ПРОФЕССИЯ', 'профессиональный', 'Tính từ, giống đực, cách 1', 'profession → professional: thêm hậu tố -ональн-.', 'профессия · профессиональный · профессионал'],
    ['Летом мы ездили на ___ курорт.', 'МОРЕ', 'морской', 'Tính từ, giống đực, cách 4', 'Hậu tố -ск-; trọng âm ở đuôi → -ой: морско́й.', 'море · морской · моряк'],
    ['У нас очень ___ учитель.', 'ДОБРОТА', 'добрый', 'Tính từ, giống đực, cách 1', 'Bổ nghĩa cho «учитель» → добрый.', 'добро · доброта · добрый'],
    ['Он ___ человек, у него много друзей.', 'ОБЩАТЬСЯ', 'общительный', 'Tính từ, giống đực, cách 1', 'động từ общаться → tính từ общительный (hòa đồng), hậu tố -тельн-.', 'общаться · общение · общительный'],
    ['Мой младший брат очень ___.', 'ЛЕНЬ', 'ленивый', 'Tính từ, giống đực, cách 1', 'лень (sự lười) → ленивый (lười biếng), hậu tố -ив-.', 'лень · ленивый · лениться'],
    ['Я прочитал ___ статью о космосе.', 'НАУКА', 'научную', 'Tính từ, giống cái, cách 4', '«статью» là cách 4 giống cái → tính từ cũng cách 4: -ую. к → ч: наука → научный.', 'наука · научный · учёный'],
    ['Он большой любитель ___ музыки.', 'КЛАССИКА', 'классической', 'Tính từ, giống cái, cách 2', '«музыки» là cách 2 giống cái → tính từ đuôi -ой.', 'классика · классический'],
    ['В нашем городе много ___ домов.', 'СОВРЕМЕННОСТЬ', 'современных', 'Tính từ, số nhiều, cách 2', '«много» + cách 2 số nhiều: домов → tính từ -ых.', 'время · современный · современность'],
    ['Это ___ задача, я не могу её решить.', 'ТРУДНО', 'трудная', 'Tính từ, giống cái, cách 1', '«задача» giống cái → трудная.', 'труд · трудный · трудно · трудность'],
  ]),
  ...wf('ru', 'Danh từ (существительное)', [
    ['___ – это человек, который пишет книги.', 'ПИСАТЬ', 'писатель', 'Danh từ chỉ người', 'Người làm hành động → hậu tố -тель: писать → писатель.', 'писать · писатель · письмо · письменный'],
    ['___ – это человек, который переводит тексты.', 'ПЕРЕВОДИТЬ', 'переводчик', 'Danh từ chỉ người', 'Hậu tố chỉ người -чик: переводить → переводчик.', 'переводить · перевод · переводчик'],
    ['Мой отец работает ___.', 'УЧИТЬ', 'учителем', 'Danh từ chỉ người, cách 5', 'работать КЕМ? → cách 5. учить → учитель → учителем.', 'учить · учитель · ученик · учёба'],
    ['___ этого города очень гостеприимные.', 'ЖИТЬ', 'жители', 'Danh từ chỉ người, số nhiều', 'Chủ ngữ số nhiều (tính từ гостеприимные) → жители.', 'жить · жизнь · житель'],
    ['Пушкин – великий русский ___.', 'ПОЭЗИЯ', 'поэт', 'Danh từ chỉ người', 'Chỉ người viết thơ → поэт.', 'поэзия · поэт · поэтический'],
    ['Спасибо за ___!', 'ПОМОГАТЬ', 'помощь', 'Danh từ, cách 4', 'за + cách 4. помогать → помощь (giống cái, cách 4 = cách 1).', 'помогать · помощь · помощник'],
    ['Желаю тебе ___ и здоровья!', 'СЧАСТЛИВЫЙ', 'счастья', 'Danh từ, cách 2', 'желать + cách 2 (như «здоровья»). счастливый → счастье → счастья.', 'счастье · счастливый · счастливо'],
    ['Спорт очень важен для ___.', 'ЗДОРОВЫЙ', 'здоровья', 'Danh từ, cách 2', 'для + cách 2. здоровый → здоровье → здоровья.', 'здоровье · здоровый · здороваться'],
    ['Новый год – мой любимый ___.', 'ПРАЗДНОВАТЬ', 'праздник', 'Danh từ, cách 1', 'Bổ nghĩa bởi «мой любимый» (giống đực) → праздник.', 'праздновать · праздник · праздничный'],
    ['Его ___ – стать врачом.', 'МЕЧТАТЬ', 'мечта', 'Danh từ, cách 1', 'Chủ ngữ → danh từ. мечтать → мечта.', 'мечтать · мечта · мечтатель'],
    ['Наша команда одержала ___.', 'ПОБЕДИТЬ', 'победу', 'Danh từ, cách 4', 'одержать (что?) + cách 4. победа → победу.', 'победить · победа · победитель'],
    ['Летом я буду сдавать ___ по математике.', 'ЭКЗАМЕНОВАТЬ', 'экзамен', 'Danh từ, cách 4', 'сдавать (что?) + cách 4; danh từ bất động vật giống đực → giữ nguyên.', 'экзамен · экзаменовать · экзаменационный'],
  ]),
  ...wf('ru', 'Trạng từ (наречие)', [
    ['Он говорит по-русски очень ___.', 'ХОРОШИЙ', 'хорошо', 'Trạng từ', 'Bổ nghĩa cho động từ «говорит» → trạng từ đuôi -о.', 'хороший · хорошо'],
    ['Она ___ решила задачу.', 'БЫСТРЫЙ', 'быстро', 'Trạng từ', 'Bổ nghĩa cho động từ «решила» → быстро.', 'быстрый · быстро · быстрота'],
    ['Говорите, пожалуйста, ___.', 'МЕДЛЕННЫЙ', 'медленно', 'Trạng từ', 'Bổ nghĩa cho động từ «говорите» → медленно.', 'медленный · медленно'],
    ['Курить ___ для здоровья.', 'ВРЕД', 'вредно', 'Trạng từ (vị ngữ)', 'Câu không ngôi với động từ nguyên mẫu «курить» → dạng -о: вредно.', 'вред · вредный · вредно · вредить'],
    ['Учитель объясняет ___, и все понимают.', 'ПОНЯТНЫЙ', 'понятно', 'Trạng từ', 'Bổ nghĩa cho động từ «объясняет» → понятно.', 'понимать · понятный · понятно · понятие'],
    ['На уроке нужно сидеть ___.', 'ТИХИЙ', 'тихо', 'Trạng từ', 'Bổ nghĩa cho «сидеть» → тихо.', 'тихий · тихо · тишина'],
  ]),
];

export const WORDFORM = { en: EN, ru: RU };
