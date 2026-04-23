# SPEC: Giỏi Lớp 2–5 — Website Học Toán & Tiếng Việt Dạng Game

## 1. Objective

Xây dựng website học **Toán và Tiếng Việt** lớp 2, 3, 4, 5 theo chương trình **Chân Trời Sáng Tạo**, dạng game tương tác.
Bé học tại nhà, không cần đăng nhập. Tiến độ lưu vào **Dexie.js (IndexedDB)**. [v2.0: localStorage → Dexie.js]
Mục tiêu: bé **thích học** hơn là bị ép học — giao diện, âm thanh, phần thưởng phải kích thích như game.

**Target users:** Học sinh lớp 2–5 (7–11 tuổi), phụ huynh chọn lớp + môn cho bé.

**Môn học:** Toán (14 bài) + Tiếng Việt (14 bài) cho mỗi lớp = **112 bài tổng** (4 lớp × 2 môn × 14 bài). [v2.0]

---

## 2. Phạm vi — 4 Lớp × 2 Môn × 14 Bài [v2.0]

### LỚP 2 — MÔN TOÁN (14 bài — Chân Trời Sáng Tạo):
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
| 11 | Thời gian | Đọc giờ, phút; ngày, tháng trong năm |
| 12 | Tiền Việt Nam | Nhận biết mệnh giá, tính tiền đơn giản |
| 13 | Giải toán có lời văn | Bài toán cộng, trừ, nhân, chia có lời văn |
| 14 | Ôn tập tổng hợp | Ôn lại toàn bộ chương trình lớp 2 |

### LỚP 2 — MÔN TIẾNG VIỆT (14 bài):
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

### LỚP 3 — MÔN TOÁN (14 bài) [v2.0]:
| # | Chủ đề | Nội dung |
|---|--------|----------|
| 1 | Số trong phạm vi 10000 | Đọc, viết, so sánh, làm tròn |
| 2 | Cộng, trừ trong phạm vi 10000 | Có nhớ nhiều lần |
| 3 | Bảng nhân 6, 7 | Ghi nhớ và áp dụng |
| 4 | Bảng nhân 8, 9 | Ghi nhớ và áp dụng |
| 5 | Bảng chia 6, 7, 8, 9 | Ghi nhớ và áp dụng |
| 6 | Nhân số 2 chữ số với số 1 chữ số | Có nhớ và không nhớ |
| 7 | Chia số 2 chữ số cho số 1 chữ số | Có dư và không dư |
| 8 | Đo lường nâng cao | mm, m, km; gam, kg; ml, lít — đổi đơn vị |
| 9 | Hình học: góc và chu vi | Góc nhọn/vuông/tù, chu vi hình chữ nhật/vuông |
| 10 | Phân số (nhận biết) | Đọc viết 1/2, 1/3, 1/4, so sánh phân số đơn giản |
| 11 | Thống kê: biểu đồ tranh | Đọc và vẽ biểu đồ tranh đơn giản |
| 12 | Giải toán có lời văn (2 bước) | Bài toán 2 bước tính, sơ đồ đoạn thẳng |
| 13 | Tiền Việt Nam nâng cao | Tính tiền thối, so sánh giá trị |
| 14 | Ôn tập tổng hợp lớp 3 | Ôn lại toàn bộ chương trình lớp 3 |

### LỚP 3 — MÔN TIẾNG VIỆT (14 bài) [v2.0]:
| # | Chủ đề | Nội dung |
|---|--------|----------|
| TV01 | Chính tả ch/tr | Phân biệt và viết đúng ch/tr |
| TV02 | Chính tả l/n | Phân biệt và viết đúng l/n |
| TV03 | Chính tả vần khó oai/oay | Viết đúng các vần oai, oay, oan, oang |
| TV04 | Từ nhiều nghĩa | Nhận biết và dùng từ nhiều nghĩa trong ngữ cảnh |
| TV05 | Từ đồng âm | Phân biệt từ đồng âm khác nghĩa |
| TV06 | Câu đơn và câu ghép | Nhận biết, phân loại, đặt câu |
| TV07 | Trạng ngữ chỉ nơi chốn | Nhận biết và thêm trạng ngữ nơi chốn |
| TV08 | Trạng ngữ chỉ thời gian | Nhận biết và thêm trạng ngữ thời gian |
| TV09 | Đọc hiểu văn bản thông tin | Trả lời câu hỏi, tóm tắt ý chính |
| TV10 | Đọc hiểu văn bản văn học | Phân tích nhân vật, nội dung đoạn trích |
| TV11 | Viết đoạn văn ngắn | Viết đúng cấu trúc: mở - thân - kết |
| TV12 | Tóm tắt văn bản | Rút ngắn nội dung giữ ý chính |
| TV13 | Dấu câu nâng cao | Dấu hai chấm, ngoặc kép — khi nào dùng |
| TV14 | Ôn tập tổng hợp lớp 3 | Ôn toàn bộ kiến thức Tiếng Việt lớp 3 |

### LỚP 4 — MÔN TOÁN (14 bài) [v2.0]:
| # | Chủ đề | Nội dung |
|---|--------|----------|
| 1 | Số tự nhiên đến lớp triệu | Đọc, viết, so sánh số đến hàng triệu |
| 2 | Cộng, trừ số có nhiều chữ số | Kỹ thuật cộng trừ số lớn |
| 3 | Nhân với số có 2 và 3 chữ số | Kỹ thuật nhân dọc |
| 4 | Chia cho số có 1 chữ số | Chia có dư, chia hết |
| 5 | Chia cho số có 2 chữ số | Ước lượng thương |
| 6 | Dãy số — Số trung bình cộng | Tính trung bình cộng nhiều số |
| 7 | Phân số cơ bản | Rút gọn, quy đồng mẫu số, so sánh |
| 8 | Cộng và trừ phân số | Cùng mẫu và khác mẫu |
| 9 | Nhân và chia phân số | Khái niệm và tính toán cơ bản |
| 10 | Đo lường: diện tích | cm², dm², m² — đổi đơn vị và tính diện tích |
| 11 | Hình học: hình bình hành, hình thoi | Nhận biết, tính chu vi và diện tích |
| 12 | Thống kê: biểu đồ cột | Đọc và vẽ biểu đồ cột |
| 13 | Giải toán tổng hợp (3 bước) | Bài toán nhiều bước, lập sơ đồ |
| 14 | Ôn tập tổng hợp lớp 4 | Ôn lại toàn bộ chương trình lớp 4 |

### LỚP 4 — MÔN TIẾNG VIỆT (14 bài) [v2.0]:
| # | Chủ đề | Nội dung |
|---|--------|----------|
| TV01 | Mở rộng vốn từ: thiên nhiên | Từ ngữ về thiên nhiên, môi trường |
| TV02 | Mở rộng vốn từ: cộng đồng | Từ ngữ về xã hội, con người |
| TV03 | Thành ngữ và tục ngữ | Hiểu nghĩa, dùng đúng ngữ cảnh |
| TV04 | Câu ghép và quan hệ từ | Vì... nên..., nếu... thì..., tuy... nhưng... |
| TV05 | Tính từ và phó từ | Nhận biết, chức năng, dùng trong câu |
| TV06 | Đại từ | Tôi/chúng tôi/họ — dùng đúng đối tượng |
| TV07 | Câu trần thuật và câu nghi vấn | Phân biệt, biến đổi kiểu câu |
| TV08 | Viết thư | Cấu trúc thư, cách xưng hô |
| TV09 | Đọc hiểu (báo cáo, thông tin) | Đọc và phân tích văn bản thực dụng |
| TV10 | Tóm tắt và nhận xét | Tóm tắt đoạn văn, nêu nhận xét |
| TV11 | Nghị luận đơn giản | Nêu ý kiến với lý do đơn giản |
| TV12 | Biên bản họp nhóm | Viết biên bản theo mẫu |
| TV13 | Dấu gạch ngang, dấu chấm lửng | Công dụng và cách dùng |
| TV14 | Ôn tập tổng hợp lớp 4 | Ôn toàn bộ kiến thức Tiếng Việt lớp 4 |

### LỚP 5 — MÔN TOÁN (14 bài) [v2.0]:
| # | Chủ đề | Nội dung |
|---|--------|----------|
| 1 | Số thập phân | Đọc, viết, so sánh số thập phân |
| 2 | Cộng và trừ số thập phân | Kỹ thuật cộng trừ thập phân |
| 3 | Nhân và chia số thập phân | Nhân/chia với số tự nhiên và số thập phân |
| 4 | Phân số nâng cao | Quy đồng mẫu số, so sánh phân số phức tạp |
| 5 | Tỉ số và tỉ lệ bản đồ | Hiểu tỉ số, áp dụng tỉ lệ |
| 6 | Hình tam giác: diện tích | Công thức S = a×h÷2 |
| 7 | Hình thang: diện tích | Công thức S = (a+b)×h÷2 |
| 8 | Hình hộp chữ nhật | Diện tích xung quanh, diện tích toàn phần, thể tích |
| 9 | Hình lập phương | Diện tích và thể tích |
| 10 | Vận tốc — Quãng đường — Thời gian | v = s/t và các biến thể |
| 11 | Thống kê: số trung bình, biểu đồ | Số trung bình cộng, biểu đồ đường |
| 12 | Xác suất đơn giản | Khả năng xảy ra sự kiện (nhiều/ít/bằng nhau) |
| 13 | Giải toán tổng hợp nhiều bước | Bài toán phức hợp, phân tích đề |
| 14 | Ôn tập tổng hợp lớp 5 | Ôn lại toàn bộ chương trình lớp 5 |

### LỚP 5 — MÔN TIẾNG VIỆT (14 bài) [v2.0]:
| # | Chủ đề | Nội dung |
|---|--------|----------|
| TV01 | Từ đồng nghĩa và trái nghĩa nâng cao | Sắc thái nghĩa, dùng trong văn viết |
| TV02 | Thành ngữ và tục ngữ nâng cao | Hiểu và vận dụng trong bài viết |
| TV03 | Câu phức và mệnh đề | Câu nhiều mệnh đề, dấu câu đúng chỗ |
| TV04 | Nghị luận: lý lẽ và bằng chứng | Trình bày quan điểm với lý lẽ cụ thể |
| TV05 | Văn miêu tả người | Tả ngoại hình, tính cách, cảm xúc |
| TV06 | Văn miêu tả cảnh vật | Tả theo trình tự không gian/thời gian |
| TV07 | Kể chuyện sáng tạo | Sáng tạo cốt truyện có mở-thân-kết |
| TV08 | Viết báo cáo | Cấu trúc báo cáo, ngôn ngữ trang trọng |
| TV09 | Đọc hiểu văn học (phân tích) | Phân tích nhân vật, chủ đề, thông điệp |
| TV10 | Đọc hiểu văn bản phức tạp | Văn bản thông tin nhiều tầng nghĩa |
| TV11 | Từ Hán Việt | Nhận biết, hiểu nghĩa, dùng đúng |
| TV12 | Biện pháp tu từ | So sánh, nhân hóa, ẩn dụ — nhận biết và dùng |
| TV13 | Tổng hợp kỹ năng viết | Viết đoạn văn tổng hợp nhiều kỹ năng |
| TV14 | Ôn tập tổng hợp lớp 5 | Ôn toàn bộ kiến thức Tiếng Việt lớp 5 |

### Mỗi bài có:
- 3 mức độ: **Dễ / Trung bình / Khó**
- 10 câu hỏi/mức
- 6 dạng câu hỏi: `multiple_choice` | `fill_blank` | `true_false` | `drag_drop` | `word_match` | `sentence_arrange`

---

## 3. Cơ chế Game

### Hệ thống thưởng:
- **Sao vàng** (1–3 sao/bài): dựa trên tỷ lệ đúng
  - ≥ 90% → 3 sao | 70–89% → 2 sao | 50–69% → 1 sao | < 50% → 0 sao (chơi lại)
- **Xu** (coins): mỗi câu đúng +10 xu, combo đúng liên tiếp +bonus
- **Huy hiệu** (badges): **riêng theo lớp** — mỗi lớp có bộ huy hiệu độc lập. [v2.0]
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

## 4. Tech Stack [v2.0]

| Layer | Công nghệ |
|-------|-----------|
| Framework | React 18 + Vite |
| Styling | Tailwind CSS + custom CSS animations |
| Animation | Framer Motion |
| Audio | Howler.js |
| Data | JSON files (câu hỏi) |
| **Storage** | **Dexie.js (IndexedDB) — thay localStorage** [v2.0] |
| Icons | React Icons / Heroicons |
| TTS | Web Speech API (built-in browser) |
| Build | Vite |

**Không có backend.** Toàn bộ là static frontend.
**Responsive:** tối ưu cho tablet (1024px) và mobile (375px+).
**Đa lớp:** GradeSelect → SubjectSelect → bài học. Tiến độ tách biệt theo lớp + môn. [v2.0]

---

## 5. Cấu trúc Project [v2.0]

```
gioi_toan_lop_2/
├── public/
│   ├── sounds/          # .mp3/.ogg SFX và nhạc nền
│   └── images/          # mascot, backgrounds, huy hiệu
├── src/
│   ├── components/
│   │   ├── game/        # MultipleChoice, FillBlank, TrueFalse, DragDrop
│   │   │                # WordMatch.jsx, SentenceArrange.jsx
│   │   ├── ui/          # ProgressBar, StarRating, CoinCounter, Badge
│   │   ├── layout/      # Header, LessonMap, LevelSelect
│   │   └── mascot/      # Mascot animation component
│   ├── data/
│   │   ├── lop2/        # [v2.0: di chuyển từ lessons/ và tiengviet/]
│   │   │   ├── toan/    # bai01.json ... bai14.json
│   │   │   └── tiengviet/  # tv01.json ... tv14.json
│   │   ├── lop3/        # [v2.0: mới]
│   │   │   ├── toan/    # bai01.json ... bai14.json (lớp 3)
│   │   │   └── tiengviet/  # tv01.json ... tv14.json (lớp 3)
│   │   ├── lop4/        # [v2.0: mới]
│   │   │   ├── toan/
│   │   │   └── tiengviet/
│   │   └── lop5/        # [v2.0: mới]
│   │       ├── toan/
│   │       └── tiengviet/
│   ├── hooks/
│   │   ├── useGame.js   # game state logic
│   │   ├── useSound.js  # audio management
│   │   └── useProgress.js # Dexie.js read/write [v2.0]
│   ├── pages/
│   │   ├── GradeSelect.jsx    # chọn lớp 2/3/4/5  [v2.0: MÀN ĐẦU TIÊN]
│   │   ├── SubjectSelect.jsx  # chọn môn Toán / Tiếng Việt
│   │   ├── Home.jsx     # màn hình chọn bài
│   │   ├── LevelSelect.jsx
│   │   ├── Game.jsx     # màn chơi chính
│   │   └── Result.jsx   # kết quả + thưởng
│   ├── utils/
│   │   ├── questionEngine.js  # shuffle, pick questions by level
│   │   ├── progressStore.js   # Dexie.js wrapper [v2.0: rewrite]
│   │   └── badgeEngine.js     # per-grade badge logic [v2.0: update]
│   ├── App.jsx          # routes: /lop2/toan, /lop3/tiengviet, v.v.  [v2.0]
│   └── main.jsx
├── SPEC.md
├── package.json
├── vercel.json
└── vite.config.js
```

---

## 6. Cấu trúc Data (JSON)

Schema câu hỏi giống nhau cho tất cả các lớp:

```json
{
  "id": "b01e001",
  "type": "multiple_choice | fill_blank | true_false | drag_drop | word_match | sentence_arrange",
  "question": "...",
  "answer": "string hoặc array (drag_drop, sentence_arrange)",
  "hint": "...",
  "options": ["A","B","C","D"],
  "items": ["x","y"],
  "pairs": [["từ","nghĩa"]],
  "words": ["từ1","từ2"]
}
```

Lesson ID convention:
- Lớp 2 Toán: `bai01`–`bai14` trong `src/data/lop2/toan/`
- Lớp 2 Tiếng Việt: `tv01`–`tv14` trong `src/data/lop2/tiengviet/`
- Lớp 3 Toán: `bai01`–`bai14` trong `src/data/lop3/toan/` (**cùng ID, khác thư mục**)
- Lớp 3 Tiếng Việt: `tv01`–`tv14` trong `src/data/lop3/tiengviet/`
- Tương tự cho lớp 4, 5.

---

## 7. Dexie.js Storage Schema [v2.0]

```js
// src/utils/progressStore.js
import Dexie from 'dexie'

const db = new Dexie('GioiLop')
db.version(1).stores({
  progress: '[grade+subject+lessonId+level], stars, coins, completedAt',
  badges:   '[grade+badgeId], unlockedAt',
  settings: 'key'  // mute, etc.
})
```

**Key pattern:** `{ grade: 'lop2', subject: 'toan', lessonId: 'bai01', level: 'easy' }`

**Lưu ý:** Progress data cũ (localStorage) sẽ không được migrate. [Đã xác nhận v2.0]

---

## 8. Màn hình & Flow [v2.0]

```
GradeSelect (chọn lớp 2/3/4/5)        ← [v2.0: MÀN ĐẦU TIÊN]
  └─→ SubjectSelect (chọn môn)
        ├─→ [Toán] Home (14 bài Toán)
        └─→ [Tiếng Việt] Home (14 bài TV)
              └─→ LevelSelect (chọn mức: Dễ/TB/Khó)
                    └─→ Game (10 câu, hiệu mascot + progress)
                          └─→ Result (sao, xu, huy hiệu mới)
                                ├─→ Chơi lại (cùng mức)
                                ├─→ Mức tiếp theo
                                └─→ Về Home (giữ nguyên lớp + môn)
```

**Routes [v2.0]:**
- `/` → GradeSelect
- `/lop2` → SubjectSelect (lớp 2)
- `/lop2/toan` → Home Toán lớp 2
- `/lop2/tiengviet` → Home Tiếng Việt lớp 2
- `/lop3` → SubjectSelect (lớp 3)
- `/lop3/toan`, `/lop3/tiengviet`, `/lop4/toan`, ... tương tự

**Breadcrumbs:** `Lớp N › Môn › Bài › Cấp độ`

**GradeSelect screen:** 4 thẻ — Lớp 2, Lớp 3, Lớp 4, Lớp 5 với màu sắc khác nhau. Hiển thị tổng sao đã đạt từng lớp.

**SubjectSelect screen:** 2 thẻ — Toán (icon 🔢) và Tiếng Việt (icon 📚). Hiển thị tổng sao môn đó của lớp được chọn.

---

## 9. Huy Hiệu Theo Lớp [v2.0]

Mỗi lớp có bộ huy hiệu độc lập (≥5 huy hiệu/lớp). Badge key: `{ grade, badgeId }`.

**Lớp 2:** Vua Toán Lớp 2, Siêu Nhân Tiếng Việt, Ngôi Sao 3 Sao, Combo King, Hoàn Thành Lớp 2
**Lớp 3:** Chiến Binh Lớp 3, Nhà Phân Tích, Explorer, Ôn Tập Champion, Hoàn Thành Lớp 3
**Lớp 4:** Nhà Khoa Học Lớp 4, Phân Số Master, Logic Pro, Viết Văn Hay, Hoàn Thành Lớp 4
**Lớp 5:** Học Giả Lớp 5, Toán Thủ, Văn Sĩ, Chinh Phục Tất Cả, Hoàn Thành Lớp 5

---

## 10. Code Style

- **React functional components** + hooks only
- **Tailwind** cho layout/spacing, CSS modules cho animation phức tạp
- **Không prop drilling quá 2 cấp** — dùng Context cho game state
- **File naming:** PascalCase cho components, camelCase cho hooks/utils
- **JSON data** tách biệt hoàn toàn khỏi component logic
- **Tiếng Việt** cho text hiển thị, **tiếng Anh** cho code/biến

---

## 11. Boundaries

### Luôn làm:
- Hiển thị phản hồi ngay lập tức sau mỗi câu (đúng/sai)
- Lưu tiến độ vào Dexie.js sau mỗi bài hoàn thành
- Cho phép tắt âm thanh từ bất kỳ màn hình nào
- Đề bài ngắn gọn, ngôn ngữ phù hợp lứa tuổi từng lớp

### Không bao giờ làm:
- Thu thập dữ liệu cá nhân bé
- Yêu cầu kết nối internet cho core gameplay
- Dùng nội dung không phù hợp lứa tuổi
- Block màn hình quá 30s mà không có hint

---

## 12. Acceptance Criteria [v2.0]

### Storage:
- [ ] Dexie.js (IndexedDB) hoạt động: lưu/đọc progress, badges, settings
- [ ] Mỗi lớp + môn lưu tiến độ độc lập
- [ ] Reload vẫn giữ đúng tiến độ

### Navigation:
- [ ] GradeSelect là màn đầu tiên (route `/`)
- [ ] Routes `/lopN/toan` và `/lopN/tiengviet` hoạt động (N=2,3,4,5)
- [ ] Breadcrumbs đúng trên tất cả màn hình
- [ ] Vercel SPA routing không 404

### Nội dung:
- [ ] Lớp 2: 420 câu Toán + 420 câu Tiếng Việt (đã ship v1.0)
- [ ] Lớp 3: 420 câu Toán + 420 câu Tiếng Việt [v2.0]
- [ ] Lớp 4: 420 câu Toán + 420 câu Tiếng Việt [v2.0]
- [ ] Lớp 5: 420 câu Toán + 420 câu Tiếng Việt [v2.0]
- [ ] Tổng: 3360 câu hỏi

### Game mechanics:
- [ ] 6 dạng câu hỏi hoạt động đúng
- [ ] Hệ thống sao + xu + huy hiệu per-grade
- [ ] SFX không crash
- [ ] Responsive 375px+

### Tests:
- [ ] `npm test` pass toàn bộ (bao gồm progressStore tests rewrite)

---

*Spec version: 2.0 — 2026-04-22*
*v2.0 changes: thêm lớp 3/4/5, Dexie.js storage, GradeSelect screen, restructure data directories, per-grade badges*
*Stack: React 18 + Vite + Tailwind + Framer Motion + Howler.js + Dexie.js*
