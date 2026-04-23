# Kế hoạch Triển Khai — Giỏi Lớp 2–5

## Dependency Graph v2.0

```
[Slices 1–10: DONE — v1.0 shipped]
      │
      ▼
[Slice 11: Dexie.js Migration]          ← storage layer foundation
      │
      ▼
[Slice 12: GradeSelect + Routing]        ← navigation + grade param everywhere
      │
      ▼
[Slice 13: Reorganize Lớp 2 Data]       ← move lessons/ → lop2/toan/, tiengviet/ → lop2/tiengviet/
      │
      ▼
[Slice 14: Lớp 3 Toán JSON]
      │
      ▼
[Slice 15: Lớp 3 Tiếng Việt JSON]
      │
      ▼
[Slice 16: Lớp 4 Toán JSON]
      │
      ▼
[Slice 17: Lớp 4 Tiếng Việt JSON]
      │
      ▼
[Slice 18: Lớp 5 Toán JSON]
      │
      ▼
[Slice 19: Lớp 5 Tiếng Việt JSON]       ← final acceptance check
```

## Nguyên tắc

- Mỗi slice là **vertical slice** — có thể chạy thật khi xong
- Slice 11–13: breaking changes (storage + routing + data dirs) — phải xong theo thứ tự
- Slice 14–19: content slices — phụ thuộc tuần tự nhưng pattern giống nhau

---

## Slices 1–10: DONE

Xem lịch sử trong CHANGELOG.md. v1.0.0 đã ship 2026-04-22.

---

## v2.0 Slices

### Slice 11: Dexie.js Migration
**Mục tiêu:** Thay thế toàn bộ localStorage bằng Dexie.js (IndexedDB)

**Breaking change:** progressStore.js API thay đổi từ sync → async. Tất cả callers cần await.

**Việc cần làm:**
1. `npm install dexie`
2. Rewrite `src/utils/progressStore.js`:
   ```js
   import Dexie from 'dexie'
   const db = new Dexie('GioiLop')
   db.version(1).stores({
     progress: '[grade+subject+lessonId+level], stars, coins, completedAt',
     badges:   '[grade+badgeId], unlockedAt',
     settings: 'key'
   })
   // API: async getLessonStars(grade, subject, lessonId)
   //       async saveProgress(grade, subject, lessonId, level, data)
   //       async getTotalStars(grade, subject)
   //       async getTotalCoins(grade)
   //       async isLessonUnlocked(grade, subject, lessonId, lessons)
   //       async saveBadge(grade, badgeId), hasBadge(grade, badgeId)
   //       async saveSetting(key, val), getSetting(key)
   ```
3. Rewrite `src/utils/badgeEngine.js` — nhận `grade`, dùng async API
4. Rewrite `src/hooks/useProgress.js` — wrap Dexie calls, expose `loading`
5. Rewrite `src/test/progressStore.test.js` — mock Dexie (`vi.mock('dexie')`)

**Acceptance criteria:**
- `npm test` pass với API mới
- `progressStore.saveProgress` + `getProgress` hoạt động đúng (async)
- Badge check với `grade` param đúng

---

### Slice 12: GradeSelect + Routing Refactor
**Mục tiêu:** Thêm màn hình chọn lớp, refactor tất cả route sang `/lopN/subject`

**Việc cần làm:**
1. `src/pages/GradeSelect.jsx`:
   - 4 thẻ: Lớp 2 (xanh), Lớp 3 (cam), Lớp 4 (tím), Lớp 5 (đỏ)
   - Mỗi thẻ: tên lớp, tổng sao (async từ Dexie, skeleton khi loading)
   - Click → `navigate('/lopN')`
2. `src/App.jsx` — routes mới:
   - `/` → GradeSelect
   - `/lop2` → `<SubjectSelect grade="lop2" />`
   - `/lop2/toan` → `<Home grade="lop2" subject="toan" />`
   - `/lop2/tiengviet` → `<Home grade="lop2" subject="tiengviet" />`
   - Tương tự lop3, lop4, lop5
3. Propagate `grade` prop qua: SubjectSelect → Home → LevelSelect → Game → Result
4. Cập nhật breadcrumbs: `Lớp N › Môn › Bài › Cấp độ`
5. Cập nhật progressStore calls trong Game.jsx và Result.jsx để truyền `grade`

**Acceptance criteria:**
- `/` render GradeSelect
- Click "Lớp 2" → `/lop2` → SubjectSelect
- Click "Toán" → `/lop2/toan` → Home
- Toàn bộ game flow chạy được với lớp 2

---

### Slice 13: Reorganize Lớp 2 Data Directories
**Mục tiêu:** Di chuyển data vào cấu trúc `src/data/lop2/`

**Việc cần làm:**
1. Tạo `src/data/lop2/toan/` — copy 14 file `bai*.json`
2. Tạo `src/data/lop2/tiengviet/` — copy 14 file `tv*.json`
3. Tạo `src/data/lop2/toan/index.js` — LESSONS_META + loadLesson (pattern giống cũ)
4. Tạo `src/data/lop2/tiengviet/index.js`
5. Update `src/App.jsx` — import từ lop2/toan và lop2/tiengviet
6. Xóa `src/data/lessons/` và `src/data/tiengviet/`
7. `npm run build` + `npm test`

**Risk:** Import paths phải đồng bộ — không để import cũ sót lại.

**Acceptance criteria:**
- Build clean, 0 broken imports
- Lớp 2 chơi được end-to-end

---

### Slices 14–19: Content Generation (Lớp 3, 4, 5)

Pattern chung cho mỗi slice:
1. Tạo `src/data/lopN/<subject>/index.js`
2. Tạo 14 file JSON (30 câu/file = 10 easy + 10 medium + 10 hard)
3. Thêm route vào `App.jsx`
4. Verify 5 câu ngẫu nhiên/bài

**Phân bổ dạng câu hỏi theo môn:**
- Toán: nhiều `multiple_choice` + `fill_blank`, một số `drag_drop` + `true_false`
- Tiếng Việt: `multiple_choice` + `fill_blank` + `word_match` + `sentence_arrange`

**Độ khó tăng dần theo lớp:**
- Lớp 3: khái niệm rõ, câu hỏi 1 bước
- Lớp 4: câu hỏi 2 bước, từ vựng rộng hơn
- Lớp 5: câu hỏi đa bước, suy luận

---

## Thứ tự ưu tiên nếu hết thời gian

| Priority | Feature | Có thể bỏ? |
|----------|---------|------------|
| P0 | Slice 11: Dexie.js migration | Không — foundation của v2.0 |
| P0 | Slice 12: GradeSelect + routing | Không — core flow |
| P0 | Slice 13: Reorganize lớp 2 data | Không — cấu trúc bắt buộc |
| P1 | Slice 14–15: Lớp 3 full | Có thể ship trước lớp 4, 5 |
| P2 | Slice 16–17: Lớp 4 full | Sau lớp 3 |
| P3 | Slice 18–19: Lớp 5 full | Sau lớp 4 |

---

*Plan version: 2.0 — 2026-04-22*
*v2.0 additions: Slices 11–19 (Dexie.js, GradeSelect, routing, data reorganize, lớp 3/4/5 content)*
