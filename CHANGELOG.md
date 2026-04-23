# Changelog

## [2.1.0] — 2026-04-23 🎓 Full 4-Grade Release

### Tổng quan
Hoàn thiện toàn bộ nội dung — tất cả **4 lớp (2–5)** đều `available: true`.

### Tính năng mới
- **Lớp 4 Toán:** 14 bài × 30 câu = 420 câu (Slices 16)
- **Lớp 4 Tiếng Việt:** 14 bài × 30 câu = 420 câu (Slice 17)
- **Lớp 5 Toán:** 14 bài × 30 câu = 420 câu (Slice 18)
- **Lớp 5 Tiếng Việt:** 14 bài × 30 câu = 420 câu (Slice 19)
- Tổng: **112 bài, 3.360 câu hỏi** (4 lớp × 2 môn × 14 bài × 30 câu)

### Nội dung lớp 4
- Toán: Số đến lớp triệu, cộng trừ nhiều chữ số, nhân chia nâng cao, phân số cơ bản, hình bình hành, hình thoi, biểu đồ cột
- Tiếng Việt: Vốn từ thiên nhiên/cộng đồng, thành ngữ/tục ngữ, câu ghép, tính từ/phó từ, đại từ, viết thư, biên bản

### Nội dung lớp 5
- Toán: Số thập phân, phân số nâng cao, tỉ lệ bản đồ, hình tam giác/thang/hộp/lập phương, vận tốc-quãng đường-thời gian, xác suất
- Tiếng Việt: Vốn từ tổ quốc/nhân dân, đồng nghĩa/trái nghĩa nâng cao, thành phần câu, câu ghép nâng cao, liên kết câu, tả cảnh/tả người, nghị luận, văn bản thông tin

### Hạ tầng
- 108/108 unit tests pass (không thay đổi)
- Build clean (Vite, lazy-loaded JSON per lesson)
- registry.js: lop4 + lop5 imported và `available: true`

---

## [2.0.0] — 2026-04-22 🎓 Multi-Grade Release

### Tổng quan
Mở rộng từ **Giỏi Lớp 2** thành **Giỏi Tiểu Học** — hỗ trợ lớp 2 và lớp 3 (lớp 4, 5 sắp ra mắt).

### Tính năng mới
- **GradeSelect screen** — màn hình chọn lớp học (Lớp 2, 3, 4, 5)
- **Lớp 3 Toán:** 14 bài × 30 câu = 420 câu
- **Lớp 3 Tiếng Việt:** 14 bài × 30 câu = 420 câu
- **Routing mới:** `/lopN/subject`, `/lopN/level/:id`, `/lopN/game/:id/:level`
- **Dexie.js (IndexedDB)** thay thế localStorage — bền vững hơn, không giới hạn dung lượng
- **Central registry** (`src/data/registry.js`) — ánh xạ grade+subject → data
- **Per-grade progress** — tiến độ theo từng lớp, không lẫn nhau
- **Lớp 4, 5** hiển thị "Sắp ra mắt" trong GradeSelect

### Breaking changes
- URL cũ `/toan`, `/tiengviet` → URL mới `/lop2/toan`, `/lop2/tiengviet`
- localStorage progress không chuyển sang IndexedDB (chấp nhận được)

### Hạ tầng
- Tổng: 56 bài (28 lớp 2 + 28 lớp 3), 1680 câu hỏi

### Pre-launch checklist
- ✅ 108/108 unit tests pass
- ✅ Build clean (500 KB JS, 156 KB gzip)
- ✅ 0 npm audit vulnerabilities
- ✅ 0 console.log / TODO trong source
- ✅ Accessibility: aria-label đầy đủ cho icon-only buttons
- ✅ SEO meta tags cập nhật (lớp 2–5)

---

## [1.0.0] — 2026-04-22 🚀 Initial Release

### Tổng quan
Ra mắt phiên bản đầu tiên của **Giỏi Lớp 2** — game học Toán và Tiếng Việt lớp 2.

### Tính năng
- **2 môn học:** Toán (14 bài) + Tiếng Việt (14 bài) = 28 bài tổng cộng
- **3 cấp độ:** Dễ / Trung bình / Khó cho mỗi bài
- **5 kiểu câu hỏi:** Trắc nghiệm, Điền chỗ trống, Đúng/Sai, Kéo thả, Nối từ, Sắp xếp câu
- **Hệ thống sao:** 0–3 sao theo % đúng (≥90% → 3 sao, 70–89% → 2 sao, 50–69% → 1 sao)
- **Xu & Combo:** +10 xu/câu đúng, +5 xu bonus khi combo ≥ 3
- **Huy hiệu:** Mở khóa theo thành tích học tập
- **Âm thanh:** correct, wrong, levelup, coin, click
- **Breadcrumb navigation:** Lớp 2 › Môn › Bài › Cấp độ
- **Tiến độ localStorage:** Lưu sao, xu, huy hiệu giữa các phiên

### Hạ tầng
- React 18 + Vite + Tailwind CSS
- Deploy: Vercel (SPA rewrite via `vercel.json`)
- URL: https://gioi-toan-lop-2.vercel.app

### Pre-launch checklist đã pass
- ✅ 100/100 unit tests
- ✅ Build clean (121 KB gzip)
- ✅ 0 npm audit vulnerabilities
- ✅ 0 console.log / TODO trong source
- ✅ Accessibility: aria-label đầy đủ cho icon-only buttons
- ✅ SEO meta tags: description, Open Graph, theme-color
- ✅ SPA routing: vercel.json

### Bugs đã sửa trước khi ship (xem chi tiết trong BUGS_FIXED.md)
1. `FillBlank`: bàn phím số + placeholder sai cho câu chữ Tiếng Việt
2. `Home`: subtitle hardcode "Toán" khi ở trang Tiếng Việt
3. `DragDrop`: không swap được khi kéo giữa các slot
4. `LevelSelect`: mô tả cấp Khó hardcode "siêu nhân toán"
5. `vercel.json`: thiếu → 404 khi truy cập URL trực tiếp
6. `Header`: banner "Giỏi Toán Lớp 2" hardcode khi ở Tiếng Việt
7. `FillBlank`: so sánh đáp án phân biệt hoa thường → sai kết quả trên mobile
