# Kế hoạch Triển Khai — Giỏi Toán Lớp 2

## Dependency Graph

```
[Project Setup]
      │
      ▼
[Data Layer: JSON + progressStore + questionEngine]
      │
      ├──► [useProgress hook]
      ├──► [useSound hook]
      └──► [useGame hook]
                │
                ▼
      [Question Components: MultipleChoice, FillBlank, DragDrop, TrueFalse]
                │
                ▼
      [Pages: Home → LevelSelect → Game → Result]
                │
                ▼
      [Mascot + Reward System (Stars, Coins, Badges)]
                │
                ▼
      [All 10 Lesson JSON Files (300 câu)]
                │
                ▼
      [Polish: Framer Motion, TTS, Responsive, Audio]
```

## Nguyên tắc cắt lát công việc

Mỗi task là **vertical slice** — khi xong task, có một tính năng hoàn chỉnh có thể chạy thật.
Không build theo layer ngang (không làm tất cả components trước rồi mới làm logic).

---

## NGÀY 1 — Foundation + Core Gameplay

### Slice 1: Project Skeleton Chạy Được (2h)
**Mục tiêu:** `npm run dev` → thấy màn hình Home đầu tiên

**Việc cần làm:**
1. Khởi tạo Vite + React 18
2. Cài deps: tailwindcss, framer-motion, howler, react-icons, react-router-dom
3. Cấu hình Tailwind + font (Nunito cho bé)
4. Tạo cấu trúc thư mục theo SPEC
5. `App.jsx` + routing cơ bản (Home / Game / Result)
6. `progressStore.js` — read/write localStorage
7. `Home.jsx` placeholder — hiển thị 10 bài dạng grid

**Acceptance criteria:**
- `npm run dev` chạy không lỗi
- Thấy màn hình Home với 10 ô bài (placeholder)
- localStorage read/write hoạt động (test qua console)

---

### Slice 2: Một Bài Hoàn Chỉnh — Chỉ Multiple Choice (3h)
**Mục tiêu:** Bé có thể chơi bài 1 từ đầu đến cuối với câu trắc nghiệm

**Việc cần làm:**
1. `bai01.json` — 30 câu (10 easy + 10 medium + 10 hard), tất cả `multiple_choice`
2. `questionEngine.js` — shuffle, pick by level, calculate score
3. `LevelSelect.jsx` — chọn Dễ/Trung bình/Khó
4. `Game.jsx` — render câu hỏi, nhận input, next câu
5. `MultipleChoice.jsx` — 4 nút bấm, highlight đúng/sai
6. `Result.jsx` — hiển thị điểm, số sao (logic tính sao)
7. `useGame.js` hook — quản lý state: currentQ, score, answers

**Acceptance criteria:**
- Vào Home → chọn Bài 1 → chọn Dễ → chơi 10 câu → thấy kết quả
- Đúng thì highlight xanh, sai thì highlight đỏ + highlight đáp án đúng
- Kết quả hiển thị số sao đúng (≥9/10 → 3 sao, v.v.)
- Tiến độ bài 1 lưu vào localStorage

---

### Slice 3: 3 Dạng Câu Hỏi Còn Lại (2h)
**Mục tiêu:** Tất cả 4 loại câu hỏi hoạt động

**Việc cần làm:**
1. `FillBlank.jsx` — input số, validate khi nhấn Enter/OK
2. `TrueFalse.jsx` — 2 nút Đúng/Sai, flash card style
3. `DragDrop.jsx` — kéo thả số/phép tính vào ô đúng (dùng HTML5 DnD API)
4. Cập nhật `bai01.json` — mix 4 loại câu hỏi
5. `Game.jsx` — router câu hỏi đến đúng component theo `type`

**Acceptance criteria:**
- Cả 4 loại render đúng không lỗi
- Drag & drop hoạt động trên cả chuột lẫn touch
- FillBlank chỉ nhận input số, validate đúng

**CHECKPOINT 1 — Cuối ngày 1:**
- [ ] `npm run dev` chạy tốt
- [ ] Bài 1 chơi được end-to-end với cả 4 dạng câu hỏi
- [ ] Kết quả + sao hiển thị đúng
- [ ] localStorage lưu đúng

---

## NGÀY 2 — Content + Polish + Game Feel

### Slice 4: Âm Thanh + Mascot + Reward (2h)
**Mục tiêu:** Chơi có âm thanh và nhân vật phản ứng

**Việc cần làm:**
1. `useSound.js` — load SFX với Howler, fallback im lặng nếu bị block
2. Tích hợp SFX: correct.mp3, wrong.mp3, levelup.mp3, coin.mp3, bgm.mp3
3. `Mascot.jsx` — SVG thỏ con, 3 trạng thái: idle / happy / sad (CSS animation)
4. `CoinCounter.jsx` — hiển thị xu, animation +10 khi đúng, +bonus khi combo
5. `ProgressBar.jsx` — thanh tiến trình 10 câu, animated fill
6. Nút toggle âm thanh trên Header
7. Confetti component khi hoàn thành bài (canvas-confetti hoặc CSS)

**Acceptance criteria:**
- SFX phát khi đúng/sai (không crash nếu browser block autoplay)
- Mascot thỏ hiển thị đúng trạng thái
- Xu đếm lên với animation
- Confetti nổ khi qua bài

---

### Slice 5: Bản Đồ Bài Học + Huy Hiệu (1.5h)
**Mục tiêu:** Home screen có bản đồ đảo đẹp, lock/unlock hoạt động

**Việc cần làm:**
1. `LessonMap.jsx` — 10 đảo/sao dạng path, mỗi đảo hiển thị icon + số sao đã đạt
2. Lock icon cho bài chưa mở (cần ≥1 sao bài trước)
3. Bài 1 luôn mở
4. `Badge.jsx` — component hiển thị huy hiệu
5. Định nghĩa 5 huy hiệu trong `badges.json`
6. Logic mở khóa huy hiệu, hiển thị khi mới nhận trong Result

**Acceptance criteria:**
- Bài 1 mở, bài 2-10 khóa lúc đầu
- Sau khi đạt sao bài 1, bài 2 tự động mở
- Bản đồ hiển thị đúng số sao tồn tại trong localStorage

---

### Slice 6: Toàn bộ 9 Bài Còn Lại — Bài 2–10 (2.5h)
**Mục tiêu:** 300 câu hỏi đầy đủ (bài 1–10)

**Việc cần làm:**
1. `bai02.json` — Cộng trong phạm vi 1000 (30 câu, 4 loại)
2. `bai03.json` — Trừ trong phạm vi 1000
3. `bai04.json` — Làm quen phép nhân
4. `bai05.json` — Bảng nhân 2, 3
5. `bai06.json` — Bảng nhân 4, 5
6. `bai07.json` — Làm quen phép chia
7. `bai08.json` — Bảng chia 2, 3, 4, 5
8. `bai09.json` — Đo lường
9. `bai10.json` — Hình học

**Acceptance criteria:**
- Tất cả 10 bài có đủ 30 câu (10/mức)
- Đáp án đều đúng (verify 5 câu ngẫu nhiên mỗi bài)
- Câu hỏi phù hợp chương trình Chân Trời Sáng Tạo lớp 2

---

### Slice 8: 4 Bài Mới — Bài 11–14 [THÊM MỚI] (2h)
**Mục tiêu:** 420 câu hỏi đầy đủ, LessonMap hỗ trợ 14 bài

**Việc cần làm:**
1. `bai11.json` — Thời gian: đọc đồng hồ (giờ đúng, giờ rưỡi, giờ kém), ngày/tháng
2. `bai12.json` — Tiền Việt Nam: nhận biết 200đ–500.000đ, cộng/trừ tiền đơn giản
3. `bai13.json` — Giải toán có lời văn: bài toán 1–2 bước với 4 phép tính
4. `bai14.json` — Ôn tập: mix câu từ các chủ đề bài 1–10, tăng độ khó dần
5. Kiểm tra `LessonMap.jsx` — render dynamic theo số bài thực tế (không hardcode 10)

**Acceptance criteria:**
- 4 file JSON đủ 30 câu/file (120 câu mới)
- Đáp án verify 5 câu ngẫu nhiên mỗi bài
- LessonMap hiển thị đủ 14 đảo không vỡ layout
- Tổng 420 câu hỏi

**Dependencies:** Slice 6 phải xong trước

---

### Slice 7: Framer Motion + TTS + Responsive Polish (2h)
**Mục tiêu:** Trải nghiệm mượt mà, đẹp trên mọi màn hình

**Việc cần làm:**
1. Page transitions: slide-in/out giữa các màn hình (Framer Motion AnimatePresence)
2. Card animations: câu hỏi xuất hiện với spring effect
3. Answer feedback animation: shake khi sai, pulse khi đúng
4. TTS: gọi `speechSynthesis` đọc đề bài, nút loa nhỏ bên câu hỏi
5. Responsive: test + fix 375px, 768px, 1280px
6. Loading state khi load JSON

**Acceptance criteria:**
- Transition giữa màn hình mượt không giật
- TTS đọc được tiếng Việt
- Layout không vỡ trên iPhone SE (375px)
- Không có JS error trong console

**CHECKPOINT 2 — Cuối ngày 2:**
- [ ] Tất cả 14 bài chơi được
- [ ] Âm thanh + mascot + confetti hoạt động
- [ ] Bản đồ lock/unlock đúng
- [ ] Responsive OK trên mobile
- [ ] 0 lỗi console

---

## Thứ tự ưu tiên nếu hết thời gian

| Priority | Feature | Có thể bỏ? |
|----------|---------|------------|
| P0 | 10 bài chơi được | Không |
| P0 | 4 dạng câu hỏi | Không |
| P0 | Stars + tiến độ | Không |
| P1 | Âm thanh SFX | Có thể dùng placeholder |
| P1 | Mascot animation | Có thể dùng emoji |
| P1 | Confetti | Có thể bỏ |
| P2 | TTS | Có thể bỏ |
| P2 | Huy hiệu | Có thể bỏ |
| P2 | Page transitions | Có thể bỏ |

---

*Plan version: 1.1 — 2026-04-22 (thêm Slice 8: bài 11–14)*
