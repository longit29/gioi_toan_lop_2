# CLAUDE.md — Giỏi Toán Lớp 2

Hướng dẫn cho AI assistant khi làm việc trong project này.

## Dự án là gì

Website học toán lớp 2 dạng game — React 18 + Vite + Tailwind.
Không có backend. Toàn bộ data trong JSON, tiến độ trong localStorage.

## Commands

```bash
npm run dev      # dev server tại localhost:5173
npm run build    # production build → dist/
npm test         # 65 unit tests (Vitest)
npm run preview  # preview production build
```

## Cấu trúc quan trọng

```
src/
├── data/lessons/bai01-10.json  # 300 câu hỏi — KHÔNG tự ý thay đổi cấu trúc JSON
├── hooks/useGame.js             # state machine của game — thay đổi cẩn thận
├── utils/progressStore.js       # đọc/ghi localStorage
├── utils/badgeEngine.js         # đọc progress 1 lần duy nhất (performance)
└── test/                        # chạy test sau mỗi thay đổi logic
```

## Quy tắc bắt buộc

- **Chạy `npm test` sau mỗi thay đổi logic** (progressStore, questionEngine, useGame, badgeEngine)
- **Không nested setState** — tính next state trong 1 pass rồi gọi cả 2 setter
- **Cleanup setTimeout** bằng useRef + clearTimeout trong return của useEffect
- **aria-label bắt buộc** cho mọi icon-only button
- **Không thay đổi cấu trúc JSON** của câu hỏi mà không cập nhật SPEC.md trước

## JSON Schema câu hỏi

```json
{
  "id": "b01e001",
  "type": "multiple_choice | fill_blank | true_false | drag_drop",
  "question": "...",
  "answer": "string hoặc array (drag_drop)",
  "hint": "...",
  "options": ["A","B","C","D"],   // chỉ multiple_choice
  "items": ["x","y"],             // chỉ drag_drop
  "answer": ["y","x"]             // drag_drop: thứ tự đúng
}
```

## Hệ thống sao

- ≥ 90% đúng → 3 sao
- 70–89% → 2 sao
- 50–69% → 1 sao
- < 50% → 0 sao (chơi lại)

## Âm thanh

File MP3 placeholder trong `public/sounds/`. Thay bằng file thực:
`correct.mp3`, `wrong.mp3`, `levelup.mp3`, `coin.mp3`, `click.mp3`
