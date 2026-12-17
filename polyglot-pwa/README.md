# Polyglot – PWA ôn luyện ngoại ngữ

Ứng dụng web cài được lên Android (PWA), không cần backend: **Tiếng Anh, Tiếng Nga, Tiếng Pháp, Tiếng Đức**.
HTML + Tailwind CSS (CDN) + Vanilla JavaScript (ES Modules). Dữ liệu lưu trong `localStorage`.

## Tính năng

| Phân hệ | Nội dung |
|---|---|
| 🔤 Bảng chữ cái | 33 chữ Kirin (Nga), âm đặc biệt Pháp/Đức, âm IPA tiếng Anh; nghe mẫu + luyện đọc từ ví dụ |
| 🗂️ Flashcards | Thẻ lật: từ, phiên âm, nghĩa, ví dụ, **đồng nghĩa / trái nghĩa**, **họ từ (word family)**; động từ tự hiện **V2, V3/P3** (tự suy theo quy tắc nếu dữ liệu thiếu, kể cả cụm động từ) |
| 🎯 Ôn thi vào 10 chuyên | Tiếng Anh 229 từ (B1–B2, 10 chủ đề thi + 30 phrasal verbs + 12 collocations), Tiếng Nga 117 từ (A2–B1, có nhóm động từ chuyển động). Lọc riêng trong Flashcards |
| 📘 Ngữ pháp | Khái niệm → Công thức → Cách dùng → Dấu hiệu nhận biết → Ví dụ (có giọng đọc) |
| ✍️ Viết lại câu | Chấm theo đáp án; nếu có API Key thì **Gemini chấm linh hoạt**, chỉ lỗi & cách sửa |
| 🧬 Biến đổi từ | Word formation theo dạng đề chuyên: Tiếng Anh 95 câu (danh từ, danh từ chỉ người, tính từ, trạng từ, tiền tố phủ định, động từ, nâng cao), Tiếng Nga 32 câu (đúng giống/số/cách). Nhận xét riêng cho lỗi sai loại từ, sai chính tả, thiếu tiền tố phủ định, thiếu -s, sai đuôi cách; kèm quy tắc và họ từ. Câu sai vào Lỗi sai và lịch ôn SM-2 |
| 🎤 Phát âm | SpeechRecognition chấm độ khớp từng từ; **dưới ngưỡng thì khóa câu tiếp, bắt buộc đọc lại** |
| 🎧 Nghe | Chọn đáp án đúng + chép chính tả (TTS, có tốc độ chậm) |
| 📖 Đọc hiểu | Bài đọc chạm-để-nghe từng câu, bản dịch, câu hỏi trắc nghiệm |
| 🎯 Đọc thi chuyên | Tiếng Anh 7 bài (5 đọc hiểu + 2 điền từ, 55 câu), Tiếng Nga 4 bài (3 đọc hiểu + 1 điền từ, 32 câu). Câu hỏi gắn kỹ năng (Ý chính, Chi tiết, Từ vựng, Quy chiếu, Suy luận, True/False/Not Given); chế độ bấm giờ, hết giờ tự nộp; bản dịch chỉ hiện sau khi nộp; thống kê đúng/sai theo kỹ năng |
| 🔁 Ôn tập SM-2 | Mọi từ/câu đã học được xếp lịch; làm sai → **hiện phần "Học lại ngay"**, câu đó quay lại sau 3 câu |
| ⚠️ Lỗi sai | Tổng hợp lỗi, nhận xét & cách sửa, AI giải thích từng lỗi và phân tích tổng hợp |
| 🤖 AI | Tạo flashcard / bài đọc / bài nghe / bài viết lại câu / bài biến đổi từ theo chủ đề |
| 💾 Sao lưu | Xuất/Nhập file JSON (tùy chọn kèm API Key) |

## Cấu trúc thư mục

```
polyglot-pwa/
├── index.html          # Khung app, thanh điều hướng dưới
├── manifest.json       # Cấu hình cài đặt PWA
├── sw.js               # Service worker – chạy ngoại tuyến
├── css/app.css         # Hiệu ứng thẻ lật, micro, vùng an toàn
├── icons/              # Icon 192, 512, maskable
└── js/
    ├── app.js          # Router + tất cả màn hình
    ├── exercises.js    # Bộ chấm bài dùng chung (luyện tập & ôn tập)
    ├── ui.js           # Thành phần giao diện, khung chấm phát âm
    ├── store.js        # localStorage, thuật toán SM-2, lỗi sai, sao lưu
    ├── speech.js       # Web Speech API (TTS + nhận dạng giọng nói)
    ├── gemini.js       # Gọi Gemini API + các prompt
    ├── util.js         # Chuẩn hóa/so sánh văn bản, suy dạng động từ
    ├── data.js         # Dữ liệu mẫu 4 ngôn ngữ
    ├── vocab-en-exam.js # Từ vựng ôn thi chuyên Anh (kèm họ từ)
    ├── vocab-ru-exam.js # Từ vựng ôn thi chuyên Nga
    ├── wordform.js     # Bài tập biến đổi từ (word formation)
    └── reading-exam.js # Bài đọc & điền từ dạng đề thi chuyên
```

## Chạy thử trên máy tính

Service worker và micro cần chạy qua `http://localhost` hoặc `https` (không mở trực tiếp file):

```bash
cd polyglot-pwa
python -m http.server 8080
# mở http://localhost:8080
```

## Đưa lên mạng để cài vào Android

### Cách 1 – GitHub Pages (miễn phí)
1. Tạo repository mới trên GitHub (ví dụ `polyglot`), để **Public**.
2. Tải toàn bộ **nội dung** thư mục `polyglot-pwa/` lên nhánh `main` (kéo-thả trong mục *Add file → Upload files*, hoặc dùng git):
   ```bash
   cd polyglot-pwa
   git init && git add . && git commit -m "Polyglot PWA"
   git branch -M main
   git remote add origin https://github.com/<tên-bạn>/polyglot.git
   git push -u origin main
   ```
3. Vào **Settings → Pages** → *Source: Deploy from a branch* → chọn `main` / `/ (root)` → **Save**.
4. Sau 1–2 phút, app có tại `https://<tên-bạn>.github.io/polyglot/`.

### Cách 2 – Vercel
1. Đăng nhập [vercel.com](https://vercel.com) → **Add New → Project** → *Import* repository ở trên (hoặc chạy `npx vercel` trong thư mục `polyglot-pwa`).
2. *Framework Preset*: **Other**, không cần lệnh build, *Output Directory* để trống.
3. **Deploy** → nhận đường dẫn `https://<tên-dự-án>.vercel.app`.

### Cài lên điện thoại Android
1. Mở đường dẫn bằng **Google Chrome** trên Android.
2. Chạm nút **"Cài ứng dụng lên điện thoại"** trong app, hoặc menu **⋮ → Cài đặt ứng dụng / Thêm vào màn hình chính**.
3. Lần đầu dùng phát âm, cho phép quyền **Micro**.
4. Nếu thiếu giọng đọc tiếng Nga/Pháp/Đức: *Cài đặt Android → Hệ thống → Ngôn ngữ → Đầu ra chuyển văn bản thành giọng nói → Công cụ của Google → Cài đặt dữ liệu giọng nói*.

## Gemini API Key
1. Lấy key miễn phí tại <https://aistudio.google.com/apikey>.
2. Trong app: **⚙️ Cài đặt → Gemini API** → dán key → **Kiểm tra key**.
   - Model mặc định là `gemini-flash-latest` – bí danh của Google luôn trỏ tới bản Flash mới nhất, nên không bị lỗi khi Google ngừng model cũ (như `gemini-2.5-flash` đã ngừng từ 01/12/2026).
   - Nút **↻** cạnh ô Model lấy danh sách model mà key của bạn dùng được ngay lúc đó (vd: `gemini-3.8-flash`, `gemini-flash-lite-latest`...). Có thể chọn hoặc tự nhập tên model.
   - Nếu model đang chọn bị Google gỡ, app tự chọn model Flash khả dụng và thử lại, kèm thông báo.
3. Key chỉ lưu trong `localStorage` của thiết bị và chỉ gửi tới `generativelanguage.googleapis.com`. Đây là lưu trữ cục bộ, **không mã hóa** – không nên dùng trên máy dùng chung; có thể đặt giới hạn sử dụng cho key trong Google AI Studio / Google Cloud.

## Cập nhật phiên bản
Sau khi sửa mã, tăng `VERSION` trong `sw.js` (ví dụ `polyglot-v1.3.1`) để điện thoại tải bản mới (mở lại app 1–2 lần).

## Thêm ngôn ngữ / dữ liệu
Mở `js/data.js`, thêm một đối tượng mới vào `LANGUAGES` theo mẫu `EN`/`RU` (gồm `alphabet`, `vocab`, `grammar`, `rewrite`, `listening`, `reading`, `pronunciation`, `verbForms`). Giao diện tự nhận diện, không cần sửa file khác.

Thêm từ vào bộ thi chuyên: mở `js/vocab-en-exam.js` (hoặc `vocab-ru-exam.js`), thêm dòng `[từ, phiên âm, từ loại, nghĩa, ví dụ, [đồng nghĩa], [trái nghĩa], dạng động từ|null, 'họ từ ngăn bằng ·']` vào chủ đề phù hợp.

Thêm câu biến đổi từ: mở `js/wordform.js`, thêm dòng `['câu có ___', 'TỪ GỐC', 'đáp án' hoặc ['đáp án 1', 'đáp án 2'], 'loại từ cần điền', 'quy tắc', 'họ từ ngăn bằng ·']` vào nhóm phù hợp.

Thêm bài đọc thi chuyên: mở `js/reading-exam.js`, chép một bài mẫu. Bài điền từ dùng `type: 'cloze'` và đánh dấu chỗ trống trong `text` là `{1}`, `{2}`…; câu hỏi thứ n ứng với chỗ trống {n}. Cứ ghi đáp án đúng ở bất kỳ vị trí nào – app tự xáo trộn phương án (trừ True/False/Not Given).

## Ghi chú kỹ thuật
- **SM-2 rút gọn**: Quên → học lại sau 10 phút; Khó/Nhớ/Dễ → 1 → 6 ngày → khoảng trước × hệ số dễ (EF ≥ 1.3).
- **Lỗi đã khắc phục**: trả lời đúng 2 lần liên tiếp ở lần ôn sau → tự chuyển sang "Đã sửa".
- **Nhận dạng giọng nói** trên Chrome Android cần mạng (trừ khi đã tải gói ngôn ngữ ngoại tuyến của Google). Các phần còn lại chạy ngoại tuyến.
- Tailwind dùng bản CDN theo yêu cầu "siêu nhẹ, không build"; service worker lưu nó vào cache để chạy offline.

## Luyện đề thi chuyên Anh (v1.4)
Vào **Luyện tập → 🏆 Luyện đề thi chuyên Anh** (khi đang học tiếng Anh). Mỗi đề có chế độ tính giờ / luyện tự do, nộp bài → điểm quy về thang 10, xem đáp án + giải thích, nút "Bài của tôi cũng đúng" để tự tính điểm, AI kiểm tra câu viết lại và chấm bài luận (cần Gemini key).
- Phần nghe không chấm (không có file audio); bài luận chỉ chấm khi bấm chấm AI.
- Dữ liệu: `exams/*.json` + `exams/index.json`, sinh bằng `exam-src/build.py` từ `exam-src/specs/*.py` (đáp án do Claude tự giải) và văn bản đề `exam-src/text/*.txt`.
- Thêm/sửa đề: viết spec rồi chạy `cd exam-src && python -I build.py [id]`. Đề đã mở được cache để dùng offline.
- Lưu ý bản quyền: đề thi thuộc các Sở GD&ĐT; cân nhắc trước khi triển khai công khai.
