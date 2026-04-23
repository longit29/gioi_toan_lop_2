# CONTEXT.md — Bối cảnh dự án

## Mục tiêu

Giúp học sinh tiểu học (lớp 2–5, 7–11 tuổi) học Toán và Tiếng Việt tại nhà theo chương trình **Chân Trời Sáng Tạo**.
Trải nghiệm phải **giống chơi game hơn là học** — bé tự nguyện mở app, không bị ép.

## Người dùng

- **Bé học**: 7–11 tuổi (lớp 2–5), cần UI to, màu sắc vui, phản hồi ngay lập tức
- **Phụ huynh**: Chọn lớp + bài cho bé, không cần tài khoản, xem tiến độ qua sao

## Quyết định thiết kế đã được approve

| Quyết định | Lý do |
|-----------|-------|
| Không backend, không đăng nhập | Đơn giản, bé không cần nhớ mật khẩu |
| **Dexie.js (IndexedDB)** cho tiến độ | Dung lượng lớn hơn localStorage, bền vững hơn |
| Mascot thỏ SVG | Không cần asset file ngoài, tải nhanh |
| Bài 1 luôn mở, bài sau cần ≥1 sao | Tạo động lực tiến bộ mà không quá khó |
| 10 câu/mức, 3 mức/bài | Đủ thách thức mà không quá dài |
| Combo bonus xu | Khuyến khích streak đúng liên tiếp |
| Per-grade progress (IndexedDB) | Tiến độ lớp 2 và lớp 3 độc lập nhau |
| GradeSelect là entry point | Người dùng chọn lớp trước, môn sau |

## Trạng thái hiện tại (2026-04-23)

- ✅ **Lớp 2**: 2 môn, 28 bài, 840 câu hỏi — shipped v1.0
- ✅ **Lớp 3**: 2 môn, 28 bài, 840 câu hỏi — shipped v2.0
- ✅ **Lớp 4**: 2 môn, 28 bài, 840 câu hỏi — shipped v2.1
- ✅ **Lớp 5**: 2 môn, 28 bài, 840 câu hỏi — shipped v2.1
- **Tổng: 112 bài, 3.360 câu hỏi**
- ✅ 108 unit tests pass
- ✅ Build sạch (Vite, lazy-loaded per lesson)
- ✅ GradeSelect → SubjectSelect → Home → Level → Game → Result
- ⚠️ Sound files là placeholder — cần thay bằng file MP3 thực

## Kiến trúc v2.0

```
GradeSelect (/)
    ↓ chọn lớp
SubjectSelect (/:grade)
    ↓ chọn môn
Home (/:grade/:subject)          ← lessons từ registry.js
    ↓ chọn bài
LevelSelect (/:grade/level/:id)  ← stars từ progressStore cache
    ↓ chọn cấp độ
Game (/:grade/game/:id/:level)   ← questions từ loadLesson() lazy
    ↓ hoàn thành
Result (/:grade/result/:id/:level) ← save Dexie, check badges
```

## Nếu mở rộng

- **Thêm lớp 6+**: Tạo JSON + index.js → import vào registry.js → `available: true`
- **Thêm môn mới**: Thêm subject vào REGISTRY + route mới trong App.jsx
- **Thêm dạng câu hỏi**: Component trong `src/components/game/`, cập nhật switch trong `Game.jsx`
- **Backend/auth**: Cần khi nhiều trẻ dùng chung thiết bị — hiện chưa cần
- **Leaderboard**: Cần backend, ngoài scope hiện tại
