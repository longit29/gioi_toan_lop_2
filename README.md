# 🐰 Giỏi Toán Lớp 2

Website học toán lớp 2 dạng game — theo chương trình **Chân Trời Sáng Tạo**.

## Tính năng

- **10 bài học** bám sát chương trình lớp 2 (300 câu hỏi)
- **3 mức độ**: Dễ / Trung bình / Khó
- **4 dạng câu hỏi**: Trắc nghiệm, Điền số, Đúng/Sai, Kéo thả
- **Hệ thống game**: Sao vàng, Xu, Huy hiệu, Mascot thỏ
- **Âm thanh + Hiệu ứng**: Confetti, TTS đọc đề bài (Web Speech API)
- **Lưu tiến độ**: localStorage — không cần đăng nhập
- **Responsive**: Hỗ trợ mobile, tablet, desktop

## Chủ đề bài học

| # | Bài | Nội dung |
|---|-----|----------|
| 1 | Số trong phạm vi 1000 | Đọc, viết, so sánh số |
| 2 | Cộng trong phạm vi 1000 | Không nhớ và có nhớ |
| 3 | Trừ trong phạm vi 1000 | Không nhớ và có nhớ |
| 4 | Làm quen phép nhân | Ý nghĩa, viết phép nhân |
| 5 | Bảng nhân 2, 3 | Ghi nhớ và áp dụng |
| 6 | Bảng nhân 4, 5 | Ghi nhớ và áp dụng |
| 7 | Làm quen phép chia | Ý nghĩa, viết phép chia |
| 8 | Bảng chia 2, 3, 4, 5 | Ghi nhớ và áp dụng |
| 9 | Đo lường | cm, dm, m, kg, lít |
| 10 | Hình học cơ bản | Hình vuông, chữ nhật, tam giác, tứ giác |

## Cài đặt & Chạy

```bash
npm install
npm run dev        # Chạy development server → http://localhost:5173
npm run build      # Build production
npm run preview    # Preview production build
npm test           # Chạy test suite (65 tests)
```

## Cấu trúc thư mục

```
src/
├── components/
│   ├── game/      # MultipleChoice, FillBlank, TrueFalse, DragDrop
│   ├── layout/    # Header
│   ├── mascot/    # Mascot (SVG thỏ)
│   └── ui/        # ProgressBar, StarRating, CoinCounter, Badge, Confetti
├── data/
│   ├── lessons/   # bai01.json … bai10.json (300 câu hỏi)
│   └── badges.json
├── hooks/         # useGame, useSound, useProgress
├── pages/         # Home, LevelSelect, Game, Result
├── test/          # 65 unit tests (Vitest)
└── utils/         # questionEngine, progressStore, badgeEngine
public/
└── sounds/        # correct.mp3, wrong.mp3, levelup.mp3, coin.mp3, click.mp3
```

## Thêm âm thanh thực tế

Thay thế các file placeholder trong `public/sounds/` bằng file MP3 thực:
- `correct.mp3` — âm thanh khi trả lời đúng
- `wrong.mp3` — âm thanh khi trả lời sai
- `levelup.mp3` — âm thanh hoàn thành bài
- `coin.mp3` — âm thanh nhận xu
- `click.mp3` — âm thanh bấm nút

## Tech Stack

- React 18 + Vite
- Tailwind CSS + Framer Motion
- Howler.js (audio)
- localStorage (lưu tiến độ)
- Vitest (testing)

## Deploy (Vercel / Netlify)

```bash
npm run build
# Upload thư mục dist/ lên hosting tĩnh
# Không cần backend, không cần database
```

**Vercel:** `vercel --prod`
**Netlify:** Kéo thả thư mục `dist/` lên netlify.com/drop
