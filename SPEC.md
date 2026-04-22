# SPEC: Giỏi Lớp 2 — Website Học Toán & Tiếng Việt Dạng Game

## 1. Objective

Xây dựng website học **Toán và Tiếng Việt** lớp 2 theo chương trình **Chân Trời Sáng Tạo**, dạng game tương tác.
Bé học tại nhà, không cần đăng nhập. Tiến độ lưu vào `localStorage`.
Mục tiêu: bé **thích học** hơn là bị ép học — giao diện, âm thanh, phần thưởng phải kích thích như game.

**Target users:** Học sinh lớp 2 (7–8 tuổi), phụ huynh chọn chủ đề cho bé.

**Môn học:** Toán (14 bài) + Tiếng Việt (14 bài) — chọn môn từ màn hình đầu. [THÊM MỚI v1.2]

---

## 2. Phạm vi MVP (28 Bài — 2 Môn)

### MÔN TOÁN — Chủ đề theo Chân Trời Sáng Tạo:
| # | Chủ đề | Nội dung |
|---|--------|----------|
| 1 | Số trong phạm vi 1000 | Đọc, viết, so sánh số |
| 2 | Cộng trong phạm vi 1000 | Không nhớ và có nhớ |
| 3 | Trừ trong phạm vi 1000 | Không nhớ và có nhớ |
| 4 | Làm quen phép nhân | Ý nghĩa phép nhân, viết phép nhân |
| 5 | Bảng nhân 2, 3 | Ghi nhớ và áp dụng |
| 6 | Bảng nhân 4, 5 | Ghi nhớ và áp dụng |
| 7 | Làm quen phép chia | Ý nghĩa phép chia, viết phép chia |
| 8 | Bảng chia 2, 3, 4, 5 | Ghi nhớ và áp dụng |
| 9 | Đo lường | cm, dm, m, kg, lít — đọc và so sánh |
| 10 | Hình học cơ bản | Nhận dạng hình vuông, chữ nhật, tam giác, tứ giác |
| 11 | Thời gian | Đọc giờ, phút; ngày, tháng trong năm — [THÊM MỚI] |
| 12 | Tiền Việt Nam | Nhận biết mệnh giá, tính tiền đơn giản — [THÊM MỚI] |
| 13 | Giải toán có lời văn | Bài toán cộng, trừ, nhân, chia có lời văn — [THÊM MỚI] |
| 14 | Ôn tập tổng hợp | Ôn lại toàn bộ chương trình lớp 2 — [THÊM MỚI] |

### MÔN TIẾNG VIỆT — Chủ đề theo Chân Trời Sáng Tạo: [THÊM MỚI v1.2]
| # | Chủ đề | Nội dung |
|---|--------|----------|
| TV01 | Chính tả s/x | Phân biệt và viết đúng s/x |
| TV02 | Chính tả d/gi/r | Phân biệt và viết đúng d/gi/r |
| TV03 | Chính tả c/k/q | Quy tắc dùng c/k/q trước các nguyên âm |
| TV04 | Chính tả n/ng/nh | Phân biệt âm cuối n, ng, nh |
| TV05 | Từ đơn và từ ghép | Nhận biết, phân loại, đặt câu |
| TV06 | Từ láy | Nhận biết từ láy âm, láy vần, láy hoàn toàn |
| TV07 | Từ trái nghĩa | Tìm và dùng từ trái nghĩa |
| TV08 | Từ đồng nghĩa | Tìm và thay thế từ đồng nghĩa |
| TV09 | Đọc hiểu đoạn văn | Trả lời câu hỏi về đoạn văn ngắn |
| TV10 | Câu kể và câu hỏi | Nhận biết, phân loại, đặt câu |
| TV11 | Câu cảm và câu khiến | Nhận biết, phân loại, đặt câu |
| TV12 | Viết hoa đúng chỗ | Danh từ riêng, đầu câu, tên người/địa danh |
| TV13 | Dấu câu | Dùng đúng dấu chấm, phẩy, hỏi, chấm than |
| TV14 | Ôn tập tổng hợp TV | Ôn toàn bộ kiến thức Tiếng Việt lớp 2 |

### Mỗi bài có:
- 3 mức độ: **Dễ / Trung bình / Khó**
- 10 câu hỏi/mức
- Toán: 4 dạng câu hỏi (luân phiên ngẫu nhiên):
  - Trắc nghiệm 4 đáp án
  - Điền số vào ô trống
  - Kéo thả (nối cặp hoặc sắp xếp)
  - Chọn đúng/sai nhanh (flash card)
- Tiếng Việt: 6 dạng (4 dạng cũ + 2 dạng mới) [THÊM MỚI v1.2]:
  - `word_match` — kéo thả nối từ ↔ nghĩa/hình theo cặp
  - `sentence_arrange` — kéo sắp xếp các từ thành câu đúng

---

## 3. Cơ chế Game

### Hệ thống thưởng:
- **Sao vàng** (1–3 sao/bài): dựa trên tỷ lệ đúng
  - ≥ 90% → 3 sao | 70–89% → 2 sao | 50–69% → 1 sao | < 50% → 0 sao (chơi lại)
- **Xu** (coins): mỗi câu đúng +10 xu, combo đúng liên tiếp +bonus
- **Huy hiệu** (badges): mở khóa khi đạt mốc (VD: "Vua Nhân" khi hoàn thành bài 5,6)
- **Nhân vật mascot**: thỏ hoặc gấu con — phản ứng vui/buồn theo kết quả

### Âm thanh:
- Nhạc nền nhẹ nhàng (loop, có thể tắt)
- SFX: đúng (ting!), sai (oops), level up, coin collect, confetti
- Đọc đề bài bằng Web Speech API (tiếng Việt)

### Animation:
- Confetti khi hoàn thành bài
- Nhân vật nhảy khi đúng, lắc đầu khi sai
- Progress bar có hiệu ứng fill
- Chuyển màn hình có slide/fade transition

---

## 4. Tech Stack

| Layer | Công nghệ |
|-------|-----------|
| Framework | React 18 + Vite |
| Styling | Tailwind CSS + custom CSS animations |
| Animation | Framer Motion |
| Audio | Howler.js |
| Data | JSON files (câu hỏi) + localStorage (tiến độ) |
| Icons | React Icons / Heroicons |
| TTS | Web Speech API (built-in browser) |
| Build | Vite |

**Không có backend.** Toàn bộ là static frontend.
**Responsive:** tối ưu cho tablet (1024px) và mobile (375px+).
**Đa môn:** Subject selection screen → Toán hoặc Tiếng Việt, tiến độ tách biệt theo môn. [THÊM MỚI v1.2]

---

## 5. Cấu trúc Project

```
gioi_toan_lop_2/
├── public/
│   ├── sounds/          # .mp3/.ogg SFX và nhạc nền
│   └── images/          # mascot, backgrounds, huy hiệu
├── src/
│   ├── components/
│   │   ├── game/        # QuestionCard, AnswerInput, DragDrop, FlashCard
│   │   │                # WordMatch.jsx, SentenceArrange.jsx  ← [THÊM MỚI v1.2]
│   │   ├── ui/          # ProgressBar, StarRating, CoinCounter, Badge
│   │   ├── layout/      # Header, HomeScreen, LessonMap, LevelSelect
│   │   │                # SubjectSelect.jsx  ← [THÊM MỚI v1.2]
│   │   └── mascot/      # Mascot animation component
│   ├── data/
│   │   ├── lessons/     # bai01.json ... bai14.json (Toán)
│   │   └── tiengviet/   # tv01.json ... tv14.json  ← [THÊM MỚI v1.2]
│   ├── hooks/
│   │   ├── useGame.js   # game state logic
│   │   ├── useSound.js  # audio management
│   │   └── useProgress.js # localStorage read/write
│   ├── pages/
│   │   ├── SubjectSelect.jsx  # chọn môn Toán / Tiếng Việt  ← [THÊM MỚI v1.2]
│   │   ├── Home.jsx     # màn hình chọn bài (nhận subject prop)
│   │   ├── LevelSelect.jsx
│   │   ├── Game.jsx     # màn chơi chính (thêm 2 case mới)
│   │   └── Result.jsx   # kết quả + thưởng
│   ├── utils/
│   │   ├── questionEngine.js  # shuffle, pick questions by level
│   │   └── progressStore.js   # thêm subject namespace  ← [SỬA v1.2]
│   ├── App.jsx          # thêm route /toan và /tiengviet  ← [SỬA v1.2]
│   └── main.jsx
├── SPEC.md
├── package.json
└── vite.config.js
```

---

## 6. Cấu trúc Data (JSON)

```json
// src/data/lessons/bai01.json
{
  "id": "bai01",
  "title": "Số trong phạm vi 1000",
  "icon": "🔢",
  "color": "#FF6B6B",
  "levels": {
    "easy": [
      {
        "id": "b01e001",
        "type": "multiple_choice",
        "question": "Số nào đứng sau số 99?",
        "options": ["98", "100", "101", "999"],
        "answer": "100",
        "hint": "Đếm thêm 1 từ 99",
        "points": 10
      }
    ],
    "medium": [...],
    "hard": [...]
  }
}
```

**Question types (Toán):** `multiple_choice` | `fill_blank` | `drag_drop` | `true_false`

**Question types (Tiếng Việt — thêm 2 loại mới):** [THÊM MỚI v1.2]
```json
// word_match: kéo từ bên trái nối với nghĩa bên phải
{
  "id": "tv07e001",
  "type": "word_match",
  "question": "Nối từ với từ trái nghĩa:",
  "pairs": [["to", "nhỏ"], ["nhanh", "chậm"], ["cao", "thấp"]],
  "hint": "Từ trái nghĩa có nghĩa đối lập nhau"
}

// sentence_arrange: kéo các từ thành câu đúng
{
  "id": "tv10e001",
  "type": "sentence_arrange",
  "question": "Sắp xếp thành câu đúng:",
  "words": ["đi", "Bạn", "học", "Nam", "đến"],
  "answer": ["Bạn", "Nam", "đi", "đến", "học"],
  "hint": "Chủ ngữ đứng đầu câu"
}
```

---

## 7. Màn hình & Flow

```
SubjectSelect (chọn môn)          ← [THÊM MỚI v1.2]
  ├─→ [Toán] Home (14 bài Toán)
  └─→ [Tiếng Việt] Home (14 bài TV)
        └─→ LevelSelect (chọn mức: Dễ/TB/Khó)
              └─→ Game (10 câu, hiển thị mascot + progress)
                    └─→ Result (sao, xu, huy hiệu mới)
                          ├─→ Chơi lại (cùng mức)
                          ├─→ Mức tiếp theo
                          └─→ Về Home (giữ nguyên môn)
```

**SubjectSelect screen:** 2 thẻ lớn — Toán (icon 🔢) và Tiếng Việt (icon 📚), animation entrance, hiển thị tổng sao đã đạt mỗi môn.

**Home screen:** Bản đồ 14 đảo/sao (mỗi bài = 1 đảo), hiển thị số sao đã đạt.
Bài chưa mở: khóa (cần ≥1 sao bài trước). Ngoại lệ: bài 1 luôn mở. Tiến độ tách biệt giữa 2 môn.

---

## 8. Code Style

- **React functional components** + hooks only (không dùng class components)
- **Tailwind** cho layout/spacing, CSS modules cho animation phức tạp
- **Không prop drilling quá 2 cấp** — dùng Context cho game state
- **File naming:** PascalCase cho components, camelCase cho hooks/utils
- **JSON data** tách biệt hoàn toàn khỏi component logic
- **Tiếng Việt** cho text hiển thị, **tiếng Anh** cho code/biến

---

## 9. Testing Strategy

- **Manual testing** trên Chrome (desktop + mobile emulator)
- Test từng bài: mỗi câu hỏi phải có đáp án đúng hoạt động
- Test localStorage: tiến độ lưu sau khi refresh
- Test audio: không crash khi trình duyệt block autoplay
- Test responsive: 375px (iPhone SE), 768px (iPad), 1280px (desktop)

---

## 10. Boundaries

### Luôn làm:
- Hiển thị phản hồi ngay lập tức sau mỗi câu (đúng/sai)
- Lưu tiến độ vào localStorage sau mỗi bài hoàn thành
- Cho phép tắt âm thanh từ bất kỳ màn hình nào
- Đề bài ngắn gọn, ngôn ngữ phù hợp lớp 2

### Hỏi trước khi làm:
- Thêm tính năng ngoài 10 bài đã định
- Thay đổi cấu trúc dữ liệu JSON
- Dùng thư viện mới không có trong tech stack

### Không bao giờ làm:
- Thu thập dữ liệu cá nhân bé
- Yêu cầu kết nối internet cho core gameplay
- Dùng nội dung không phù hợp lứa tuổi
- Block màn hình quá 30s mà không có hint

---

## 11. Acceptance Criteria

### Toán (hiện tại):
- [ ] 14 bài Toán, mỗi bài 3 mức × 10 câu → 420 câu
- [ ] 4 dạng câu hỏi Toán hoạt động đúng

### Tiếng Việt [THÊM MỚI v1.2]:
- [ ] 14 bài Tiếng Việt, mỗi bài 3 mức × 10 câu → 420 câu
- [ ] 6 dạng câu hỏi TV hoạt động đúng (kể cả word_match, sentence_arrange)
- [ ] SubjectSelect screen hiển thị đúng tổng sao 2 môn

### Chung:
- [ ] Hệ thống sao + xu + huy hiệu hoạt động cho cả 2 môn
- [ ] Âm thanh SFX chạy khi đúng/sai
- [ ] Tiến độ 2 môn lưu độc lập trong localStorage, reload vẫn còn
- [ ] Responsive trên mobile (375px+)
- [ ] Bản đồ bài học hiển thị trạng thái đúng
- [ ] Load time < 3s trên 4G

---

*Spec version: 1.2 — 2026-04-22 (thêm môn Tiếng Việt 14 bài, 2 dạng câu hỏi mới, SubjectSelect screen)*
*Stack: React 18 + Vite + Tailwind + Framer Motion + Howler.js*
