# Changelog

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
