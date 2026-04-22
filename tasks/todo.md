# TODO — Giỏi Lớp 2–5

## NGÀY 1

### Slice 1: Project Skeleton (2h) ✅ DONE
### Slice 2: End-to-End Bài 1 Multiple Choice ✅ DONE
### Slice 3: 3 Dạng Câu Hỏi Còn Lại ✅ DONE

---

## NGÀY 2

### Slice 4: Âm Thanh + Mascot + Reward ✅ DONE
### Slice 5: Bản Đồ + Huy Hiệu ✅ DONE
### Slice 6: 9 Bài Còn Lại — Bài 2–10 ✅ DONE
### Slice 7: Framer Motion + TTS + Responsive ✅ DONE
### Slice 8: 4 Bài Mới — Bài 11–14 ✅ DONE

---

## TIẾNG VIỆT

### Slice 9: Infrastructure Tiếng Việt ✅ DONE
### Slice 10: 14 Bài Tiếng Việt JSON ✅ DONE

---

## v2.0 — LỚP 3, 4, 5 [v2.0]

### Slice 11: Dexie.js Migration (storage layer)
**Mục tiêu:** Thay localStorage bằng Dexie.js (IndexedDB), rewrite progressStore

- [ ] Cài Dexie.js: `npm install dexie`
- [ ] Rewrite `src/utils/progressStore.js` — schema: progress, badges, settings
  - `getProgress(grade, subject, lessonId, level)` → async
  - `saveProgress(grade, subject, lessonId, level, { stars, coins })` → async
  - `getLessonStars(grade, subject, lessonId)` → max stars across levels
  - `getTotalStars(grade, subject)` → tổng sao môn
  - `getTotalCoins(grade)` → tổng xu cả lớp
  - `isLessonUnlocked(grade, subject, lessonId, lessons)` → boolean
  - `saveBadge(grade, badgeId)`, `hasBadge(grade, badgeId)` → async
  - `saveSetting(key, value)`, `getSetting(key)` → async
- [ ] Rewrite `src/utils/badgeEngine.js` — nhận `grade` param, load badges/grade
- [ ] Rewrite `src/hooks/useProgress.js` — dùng async Dexie, expose loading state
- [ ] **Rewrite tests:** `src/test/progressStore.test.js` — mock Dexie, test async API
- [ ] `npm test` pass

**Acceptance criteria:**
- progressStore API async hoạt động (save/read không mất data)
- Badge engine nhận `grade` và trả đúng điều kiện mở khóa
- Tests pass cho API mới

**Dependencies:** —

---

### Slice 12: GradeSelect + Routing Refactor
**Mục tiêu:** Màn đầu tiên là chọn lớp; routes đổi sang `/lopN/subject`

- [ ] `src/pages/GradeSelect.jsx` — 4 thẻ lớn (Lớp 2/3/4/5), màu sắc riêng
  - Lấy tổng sao từng lớp qua Dexie (async, skeleton loading)
  - Navigate → `/lopN`
- [ ] `src/App.jsx` — cập nhật routes:
  - `/` → GradeSelect
  - `/lop2` → SubjectSelect (grade="lop2")
  - `/lop2/toan` → Home (grade="lop2", subject="toan")
  - `/lop2/tiengviet` → Home (grade="lop2", subject="tiengviet")
  - Tương tự `/lop3`, `/lop4`, `/lop5`
- [ ] `src/pages/SubjectSelect.jsx` — nhận `grade` param từ URL, hiển thị sao theo grade
- [ ] `src/pages/Home.jsx` — nhận `grade` param, breadcrumbs: `Lớp N › Môn`
- [ ] `src/pages/LevelSelect.jsx` — nhận `grade` param, breadcrumbs: `Lớp N › Môn › Bài`
- [ ] `src/pages/Game.jsx` — nhận `grade` param, pass vào progressStore
- [ ] `src/pages/Result.jsx` — nhận `grade` param, badge check với `grade`
- [ ] `src/components/layout/Header.jsx` — breadcrumbs đã hỗ trợ (không đổi)
- [ ] `npm test` pass
- [ ] Verify: navigate `/` → `/lop2` → `/lop2/toan` → lesson → game → result không lỗi

**Acceptance criteria:**
- GradeSelect hiển thị 4 lớp, click navigate đúng
- Tất cả route `/lopN/subject` hoạt động
- Breadcrumbs hiển thị đúng `Lớp N`
- Tiến độ lưu/đọc theo `grade` đúng

**Dependencies:** Slice 11

---

### Slice 13: Reorganize Lớp 2 Data Directories
**Mục tiêu:** Di chuyển data lớp 2 vào cấu trúc mới `src/data/lop2/`

- [ ] Tạo `src/data/lop2/toan/` — copy toàn bộ `src/data/lessons/bai*.json` vào
- [ ] Tạo `src/data/lop2/tiengviet/` — copy toàn bộ `src/data/tiengviet/tv*.json` vào
- [ ] Tạo `src/data/lop2/toan/index.js` — LESSONS_META + loadLesson (pattern từ lop2/toan)
- [ ] Tạo `src/data/lop2/tiengviet/index.js` — LESSONS_META + loadLesson
- [ ] Cập nhật `src/App.jsx` — import từ `lop2/toan` và `lop2/tiengviet`
- [ ] Xóa `src/data/lessons/` (sau khi verify)
- [ ] Xóa `src/data/tiengviet/` (sau khi verify)
- [ ] `npm run build` không lỗi
- [ ] `npm test` pass
- [ ] Verify: lớp 2 chơi được end-to-end sau khi di chuyển

**Acceptance criteria:**
- Build clean, không còn import từ `data/lessons/` hay `data/tiengviet/`
- Lớp 2 chơi được bình thường với cấu trúc mới

**Dependencies:** Slice 12

---

### Slice 14: Lớp 3 Toán JSON (14 bài)
**Mục tiêu:** 420 câu Toán lớp 3, chơi được end-to-end

- [ ] `src/data/lop3/toan/index.js` — LESSONS_META 14 bài + loadLesson
- [ ] `src/data/lop3/toan/bai01.json` — Số trong phạm vi 10000 (30 câu, mix 4 loại)
- [ ] `src/data/lop3/toan/bai02.json` — Cộng, trừ trong phạm vi 10000
- [ ] `src/data/lop3/toan/bai03.json` — Bảng nhân 6, 7
- [ ] `src/data/lop3/toan/bai04.json` — Bảng nhân 8, 9
- [ ] `src/data/lop3/toan/bai05.json` — Bảng chia 6, 7, 8, 9
- [ ] `src/data/lop3/toan/bai06.json` — Nhân số 2 chữ số × 1 chữ số
- [ ] `src/data/lop3/toan/bai07.json` — Chia số 2 chữ số ÷ 1 chữ số
- [ ] `src/data/lop3/toan/bai08.json` — Đo lường nâng cao
- [ ] `src/data/lop3/toan/bai09.json` — Hình học: góc và chu vi
- [ ] `src/data/lop3/toan/bai10.json` — Phân số (nhận biết)
- [ ] `src/data/lop3/toan/bai11.json` — Thống kê: biểu đồ tranh
- [ ] `src/data/lop3/toan/bai12.json` — Giải toán có lời văn (2 bước)
- [ ] `src/data/lop3/toan/bai13.json` — Tiền Việt Nam nâng cao
- [ ] `src/data/lop3/toan/bai14.json` — Ôn tập tổng hợp lớp 3
- [ ] `src/App.jsx` — thêm route `/lop3/toan`
- [ ] Verify đáp án: 5 câu ngẫu nhiên mỗi bài (14 × 5 = 70 câu verify)

**Acceptance criteria:**
- 14 bài × 30 câu = 420 câu Toán lớp 3
- Chơi `/lop3/toan` end-to-end không lỗi console

**Dependencies:** Slice 13

---

### Slice 15: Lớp 3 Tiếng Việt JSON (14 bài)
**Mục tiêu:** 420 câu Tiếng Việt lớp 3

- [ ] `src/data/lop3/tiengviet/index.js` — LESSONS_META 14 bài + loadLesson
- [ ] `src/data/lop3/tiengviet/tv01.json` — Chính tả ch/tr (30 câu, mix 6 loại)
- [ ] `src/data/lop3/tiengviet/tv02.json` — Chính tả l/n
- [ ] `src/data/lop3/tiengviet/tv03.json` — Chính tả vần khó oai/oay
- [ ] `src/data/lop3/tiengviet/tv04.json` — Từ nhiều nghĩa
- [ ] `src/data/lop3/tiengviet/tv05.json` — Từ đồng âm
- [ ] `src/data/lop3/tiengviet/tv06.json` — Câu đơn và câu ghép
- [ ] `src/data/lop3/tiengviet/tv07.json` — Trạng ngữ chỉ nơi chốn
- [ ] `src/data/lop3/tiengviet/tv08.json` — Trạng ngữ chỉ thời gian
- [ ] `src/data/lop3/tiengviet/tv09.json` — Đọc hiểu văn bản thông tin
- [ ] `src/data/lop3/tiengviet/tv10.json` — Đọc hiểu văn bản văn học
- [ ] `src/data/lop3/tiengviet/tv11.json` — Viết đoạn văn ngắn
- [ ] `src/data/lop3/tiengviet/tv12.json` — Tóm tắt văn bản
- [ ] `src/data/lop3/tiengviet/tv13.json` — Dấu câu nâng cao
- [ ] `src/data/lop3/tiengviet/tv14.json` — Ôn tập tổng hợp lớp 3
- [ ] `src/App.jsx` — thêm route `/lop3/tiengviet`
- [ ] Verify đáp án: 5 câu ngẫu nhiên mỗi bài

**Acceptance criteria:**
- 420 câu Tiếng Việt lớp 3
- Chơi `/lop3/tiengviet` end-to-end không lỗi

**Dependencies:** Slice 14

---

### Slice 16: Lớp 4 Toán JSON (14 bài)
**Mục tiêu:** 420 câu Toán lớp 4

- [ ] `src/data/lop4/toan/index.js`
- [ ] `bai01.json`–`bai14.json` — theo bảng SPEC Section 2 (Lớp 4 Toán)
- [ ] `src/App.jsx` — thêm route `/lop4/toan`
- [ ] Verify đáp án: 5 câu ngẫu nhiên mỗi bài

**Dependencies:** Slice 15

---

### Slice 17: Lớp 4 Tiếng Việt JSON (14 bài)
**Mục tiêu:** 420 câu Tiếng Việt lớp 4

- [ ] `src/data/lop4/tiengviet/index.js`
- [ ] `tv01.json`–`tv14.json` — theo bảng SPEC Section 2 (Lớp 4 Tiếng Việt)
- [ ] `src/App.jsx` — thêm route `/lop4/tiengviet`
- [ ] Verify đáp án: 5 câu ngẫu nhiên mỗi bài

**Dependencies:** Slice 16

---

### Slice 18: Lớp 5 Toán JSON (14 bài)
**Mục tiêu:** 420 câu Toán lớp 5

- [ ] `src/data/lop5/toan/index.js`
- [ ] `bai01.json`–`bai14.json` — theo bảng SPEC Section 2 (Lớp 5 Toán)
- [ ] `src/App.jsx` — thêm route `/lop5/toan`
- [ ] Verify đáp án: 5 câu ngẫu nhiên mỗi bài

**Dependencies:** Slice 17

---

### Slice 19: Lớp 5 Tiếng Việt JSON (14 bài)
**Mục tiêu:** 420 câu Tiếng Việt lớp 5 — hoàn thành toàn bộ content

- [ ] `src/data/lop5/tiengviet/index.js`
- [ ] `tv01.json`–`tv14.json` — theo bảng SPEC Section 2 (Lớp 5 Tiếng Việt)
- [ ] `src/App.jsx` — thêm route `/lop5/tiengviet`
- [ ] Verify đáp án: 5 câu ngẫu nhiên mỗi bài
- [ ] **Final acceptance check:**
  - [ ] `npm test` pass toàn bộ
  - [ ] `npm run build` clean
  - [ ] Tổng 3360 câu hỏi (4 lớp × 2 môn × 14 bài × 30 câu)
  - [ ] GradeSelect → 4 lớp hoạt động
  - [ ] Per-grade badges mở khóa đúng
  - [ ] CHANGELOG.md cập nhật v2.0

**Dependencies:** Slice 18

---

## Acceptance Criteria Cuối Cùng v2.0
- [ ] 3360 câu hỏi (4 lớp × 2 môn × 14 bài × 30 câu)
- [ ] GradeSelect màn hình đầu tiên, 4 lớp navigate đúng
- [ ] Routes `/lopN/toan` + `/lopN/tiengviet` cho N=2,3,4,5
- [ ] Dexie.js (IndexedDB) lưu/đọc tiến độ đúng theo lớp
- [ ] Per-grade badges (4 bộ) mở khóa đúng điều kiện
- [ ] 6 dạng câu hỏi hoạt động đúng
- [ ] SFX không crash
- [ ] Responsive 375px+
- [ ] `npm test` pass
- [ ] `npm run build` clean
- [ ] 0 JS error console Chrome
