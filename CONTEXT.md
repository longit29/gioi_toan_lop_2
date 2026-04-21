# CONTEXT.md — Bối cảnh dự án

## Mục tiêu

Giúp bé lớp 2 (7–8 tuổi) học toán tại nhà theo chương trình **Chân Trời Sáng Tạo**.
Trải nghiệm phải **giống chơi game hơn là học** — bé tự nguyện mở app, không bị ép.

## Người dùng

- **Bé học**: 7–8 tuổi, cần UI to, màu sắc vui, phản hồi ngay lập tức
- **Phụ huynh**: Chọn bài cho bé, không cần tài khoản, xem tiến độ qua sao

## Quyết định thiết kế đã được approve

| Quyết định | Lý do |
|-----------|-------|
| Không backend, không đăng nhập | Đơn giản, bé không cần nhớ mật khẩu |
| localStorage cho tiến độ | Offline hoạt động, không cần internet |
| Mascot thỏ SVG | Không cần asset file ngoài, tải nhanh |
| Bài 1 luôn mở, bài sau cần ≥1 sao | Tạo động lực tiến bộ mà không quá khó |
| 10 câu/mức, 3 mức/bài | Đủ thách thức mà không quá dài |
| Combo bonus xu | Khuyến khích streak đúng liên tiếp |

## Trạng thái hiện tại (2026-04-20)

- ✅ 10 bài, 300 câu hỏi đầy đủ
- ✅ 4 dạng câu hỏi hoạt động
- ✅ Game loop hoàn chỉnh (Home → Level → Game → Result)
- ✅ Mascot, Confetti, Sao, Xu, Huy hiệu
- ✅ 65 unit tests pass
- ✅ Build sạch, audit sạch
- ⚠️ Sound files là placeholder — cần thay bằng file MP3 thực

## Nếu mở rộng sau này

- Thêm bài 11+: chỉ cần thêm JSON + cập nhật `LESSONS_META` trong `src/data/lessons/index.js`
- Thêm dạng câu hỏi mới: thêm component trong `src/components/game/`, cập nhật switch trong `Game.jsx`
- Backend/auth: thêm khi có nhiều trẻ dùng chung thiết bị (hiện tại chưa cần)
- Leaderboard: cần backend, ngoài scope hiện tại
