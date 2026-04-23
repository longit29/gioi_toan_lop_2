# 🐰 Giỏi Tiểu Học — Toán & Tiếng Việt

Website học **Toán và Tiếng Việt lớp 2–5** dạng game — theo chương trình **Chân Trời Sáng Tạo**.

## Tính năng

- **4 lớp học**: Lớp 2 ✅ · Lớp 3 ✅ · Lớp 4 ✅ · Lớp 5 ✅
- **112 bài học** (28 bài/lớp × 4 lớp), 3.360 câu hỏi
- **3 mức độ**: Dễ / Trung bình / Khó (10 câu/mức)
- **6 dạng câu hỏi**: Trắc nghiệm, Điền chỗ trống, Đúng/Sai, Kéo thả, Nối từ, Sắp xếp câu
- **Hệ thống game**: Sao vàng, Xu, Combo, Huy hiệu, Mascot thỏ
- **Âm thanh + Hiệu ứng**: Confetti, TTS đọc đề bài (Web Speech API)
- **Lưu tiến độ**: IndexedDB (Dexie.js) — không cần đăng nhập, offline hoạt động
- **Per-grade progress**: Tiến độ lớp 2 và lớp 3 độc lập nhau
- **Responsive**: Hỗ trợ mobile, tablet, desktop

## Bài học Lớp 2

| # | Toán | # | Tiếng Việt |
|---|------|---|------------|
| 1 | Số trong phạm vi 1000 | 1 | Chính tả ch/tr |
| 2 | Cộng trong phạm vi 1000 | 2 | Chính tả s/x |
| … | … (14 bài) | … | … (14 bài) |

## Bài học Lớp 3

| # | Toán | # | Tiếng Việt |
|---|------|---|------------|
| 1 | Số trong phạm vi 10000 | 1 | Chính tả ch/tr nâng cao |
| 2 | Cộng trừ trong phạm vi 10000 | 2 | Chính tả s/x nâng cao |
| … | … (14 bài) | … | … (14 bài) |

## Cài đặt & Chạy

```bash
npm install
npm run dev        # Development server → http://localhost:5173
npm run build      # Production build → dist/
npm run preview    # Preview production build
npm test           # Unit tests (108 tests)
```

## Cấu trúc thư mục

```
src/
├── components/
│   ├── game/      # MultipleChoice, FillBlank, TrueFalse, DragDrop, WordMatch, SentenceArrange
│   ├── layout/    # Header (breadcrumbs)
│   ├── mascot/    # Mascot SVG thỏ
│   └── ui/        # ProgressBar, StarRating, CoinCounter, Badge, Confetti
├── data/
│   ├── registry.js          # Central registry: grade+subject → meta+loadLesson
│   ├── lop2/toan/           # 14 JSON + index.js
│   ├── lop2/tiengviet/      # 14 JSON + index.js
│   ├── lop3/toan/           # 14 JSON + index.js
│   ├── lop3/tiengviet/      # 14 JSON + index.js
│   ├── lop4/toan/           # 14 JSON + index.js
│   ├── lop4/tiengviet/      # 14 JSON + index.js
│   ├── lop5/toan/           # 14 JSON + index.js
│   ├── lop5/tiengviet/      # 14 JSON + index.js
│   └── badges.json
├── hooks/         # useGame, useSound, useProgress
├── pages/         # GradeSelect, SubjectSelect, Home, LevelSelect, Game, Result
├── test/          # 108 unit tests (Vitest)
└── utils/         # progressStore (Dexie), badgeEngine, questionEngine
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

| Layer | Thư viện |
|-------|----------|
| UI | React 18 + Vite + Tailwind CSS |
| Animation | Framer Motion |
| Audio | Howler.js |
| Storage | Dexie.js (IndexedDB) |
| Testing | Vitest + Testing Library |
| Deploy | Vercel (SPA rewrite via `vercel.json`) |

## Deploy

```bash
npm run build
vercel --prod
```

`vercel.json` đã có SPA rewrite — không cần cấu hình thêm.

## Hệ thống sao

| % đúng | Sao |
|--------|-----|
| ≥ 90%  | ⭐⭐⭐ |
| 70–89% | ⭐⭐ |
| 50–69% | ⭐ |
| < 50%  | 0 (chơi lại) |
