# Nhật ký lỗi đã sửa

> Mục đích: Tránh lặp lại khi thêm môn mới, lớp mới, hoặc tính năng mới.

---

## [2026-04-22] Thêm môn Tiếng Việt → phát sinh 6 lỗi hardcode "Toán"

### Bối cảnh
Project ban đầu chỉ có môn Toán. Khi thêm môn Tiếng Việt (`tv01`–`tv14`), nhiều chỗ trong code dùng giá trị hardcode cho Toán, không tự động thích nghi theo môn.

---

### Lỗi 1 — `FillBlank`: Bàn phím số + placeholder sai cho câu điền chữ

**File:** `src/components/game/FillBlank.jsx`

**Triệu chứng:** Khi làm bài Tiếng Việt (ví dụ: điền `s` hoặc `x`), placeholder hiện "Nhập số...", bàn phím mobile chỉ hiện số, và ký tự chữ bị lọc ra.

**Nguyên nhân:** `inputMode="numeric"`, `placeholder="Nhập số..."`, và `replace(/[^0-9]/g, '')` là hardcode cho đáp án số.

**Fix:** Phát hiện kiểu đáp án từ `question.answer`:
```js
const isNumeric = /^\d+$/.test(String(question.answer).trim())
```
Dùng `isNumeric` để chọn `inputMode`, `placeholder`, và filter ký tự.

**Bài học:** Bất kỳ component nào xử lý input cần kiểm tra kiểu dữ liệu của đáp án, không được hardcode "chỉ nhận số".

---

### Lỗi 2 — `Home`: Subtitle hardcode môn Toán

**File:** `src/pages/Home.jsx` (dòng 29)

**Triệu chứng:** Trang bài học Tiếng Việt hiện "Cùng nhau học Toán thật vui nào!".

**Nguyên nhân:** Subtitle là string tĩnh, không phân biệt môn.

**Fix:** Detect môn từ `lessons[0].id.startsWith('tv')`, render subtitle động:
```jsx
Cùng nhau học {isTiengViet ? 'Tiếng Việt' : 'Toán'} thật vui nào!
```

**Bài học:** Mọi text phân biệt môn học phải dynamic. Không hardcode tên môn trong JSX.

---

### Lỗi 3 — `DragDrop`: Không thể hoán đổi thứ tự trong ô kết quả

**File:** `src/components/game/DragDrop.jsx` — hàm `handleDropOnSlot`

**Triệu chứng:** Sau khi kéo thả các từ vào ô kết quả, không thể kéo đổi thứ tự. Từ bị đẩy bị chuyển về pool thay vì swap.

**Nguyên nhân:** Khi kéo từ slot A sang slot B, `displaced` (từ đang ở B) bị đưa vào `remaining` (pool) thay vì đặt vào slot A.

```js
// SAI — displaced bị về pool dù kéo từ slot
if (typeof from === 'number' && displaced) nextRemaining = [...nextRemaining, displaced]
```

**Fix:** Phân biệt slot→slot (swap) với pool→slot (về pool):
```js
if (typeof from === 'number' && from !== slotIndex) {
  nextSlots[from] = displaced ?? null  // swap: displaced vào slot nguồn
} else if (from === 'pool' && displaced) {
  nextRemaining = [...nextRemaining, displaced]  // về pool
}
```

**Bài học:** Drag-drop có 3 case: pool→empty slot, pool→filled slot, slot→slot. Phải xử lý riêng từng case.

---

### Lỗi 4 — `LevelSelect`: Mô tả cấp "Khó" hardcode môn Toán

**File:** `src/pages/LevelSelect.jsx` — hằng số `LEVELS`

**Triệu chứng:** Cấp độ Khó hiện "Dành cho siêu nhân toán!" kể cả khi đang học Tiếng Việt.

**Nguyên nhân:** `LEVELS` là module-level constant, `desc` của `hard` là string tĩnh.

**Fix:** Trong component body (sau khi biết `lessonId`), tạo `levels` dynamic:
```js
const isTiengViet = lessonId.startsWith('tv')
const levels = LEVELS.map(l =>
  l.id === 'hard'
    ? { ...l, desc: isTiengViet ? 'Dành cho siêu nhân Tiếng Việt!' : 'Dành cho siêu nhân toán!' }
    : l
)
```

**Bài học:** Module-level constants không thể thay đổi theo context. Dữ liệu UI phân biệt môn phải được tính trong component, không khai báo ngoài.

---

### Lỗi 5 — Vercel: 404 khi truy cập trực tiếp URL (SPA routing)

**File:** `vercel.json` (chưa tồn tại)

**Triệu chứng:** Truy cập trực tiếp `https://domain.vercel.app/tiengviet` hoặc refresh trang → 404. Chỉ hoạt động khi navigate từ trang chủ.

**Nguyên nhân:** Vercel tìm file vật lý tại `/tiengviet`. Với SPA (React Router), tất cả route đều phục vụ qua `index.html`.

**Fix:** Tạo `vercel.json` ở root:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

**Bài học:** **Bắt buộc** có `vercel.json` khi deploy SPA lên Vercel. Phải làm ngay khi khởi tạo project, trước khi deploy lần đầu.

---

### Lỗi 6 — `Header`: Banner "Giỏi Toán Lớp 2" hardcode

**File:** `src/components/layout/Header.jsx` (fallback) + `src/pages/Home.jsx`

**Triệu chứng:** Header luôn hiện "🐰 Giỏi Toán Lớp 2" kể cả khi đang ở trang Tiếng Việt.

**Nguyên nhân:** `Header` có fallback `title || '🐰 Giỏi Toán Lớp 2'`. `Home.jsx` không bao giờ truyền `title` prop.

**Fix:** `Home.jsx` truyền `title` explicit dựa vào `isTiengViet`:
```jsx
<Header
  title={isTiengViet ? '📚 Giỏi Tiếng Việt Lớp 2' : '🐰 Giỏi Toán Lớp 2'}
  muted={muted}
  onToggleMute={toggleMute}
/>
```

**Bài học:** Fallback trong component con không nên chứa tên môn cụ thể. Component cha phải truyền đúng title theo context.

---

---

## [2026-04-22] fill_blank phân biệt hoa thường — mobile auto-capitalize

### Lỗi 7 — So sánh đáp án fill_blank phân biệt hoa thường

**File:** `src/hooks/useGame.js` (dòng 26) + `src/components/game/FillBlank.jsx` (dòng 31)

**Triệu chứng:** Câu hỏi chính tả yêu cầu điền "s", nhưng bàn phím mobile tự viết hoa thành "S" → bị tính sai, hiển thị đỏ dù thực ra đúng.

**Nguyên nhân:** Cả 2 điểm so sánh dùng `===` thuần, không normalize hoa/thường.

**Fix:** Thêm `.toLowerCase()` vào cả hai điểm so sánh fill_blank:
```js
// useGame.js
String(userAnswer).trim().toLowerCase() === String(question.answer).trim().toLowerCase()

// FillBlank.jsx
String(selectedAnswer).trim().toLowerCase() === String(question.answer).trim().toLowerCase()
```

**Bài học:** Bất kỳ câu hỏi nhập chữ nào cần so sánh case-insensitive. Số không bị ảnh hưởng (`"60".toLowerCase() === "60"`).

---

## Checklist khi thêm môn mới / lớp mới

Trước khi ship, kiểm tra các điểm sau:

- [ ] `FillBlank`: đáp án có phải số không? Nếu là chữ → `isNumeric = false` tự động (không cần sửa thêm)
- [ ] `Home.jsx`: `isTiengViet` detect bằng `lessons[0].id.startsWith('tv')` — nếu thêm môn khác, cập nhật logic này
- [ ] `LevelSelect.jsx`: `isTiengViet = lessonId.startsWith('tv')` — nếu thêm môn khác, cập nhật
- [ ] `Header` title: trang Home truyền đúng title theo môn
- [ ] `vercel.json`: đã có rewrite `/(.*) → /index.html` (chỉ cần 1 lần)
- [ ] `DragDrop`: không cần sửa — logic swap đã đúng
- [ ] Lesson ID convention: Toán = `baiXX`, Tiếng Việt = `tvXX`, **môn mới cần prefix riêng** (ví dụ: Khoa học = `khXX`)
- [ ] `src/data/<monhoc>/index.js`: export `LESSONS_META` và `loadLesson`
- [ ] `src/App.jsx`: thêm route mới `<Route path="/<monhoc>" element={<Home lessons={META} />} />`
- [ ] `SubjectSelect.jsx`: thêm subject mới vào mảng `SUBJECTS`
