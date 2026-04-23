# CLAUDE.md — Giỏi Tiểu Học

Hướng dẫn cho AI assistant khi làm việc trong project này.

## Dự án là gì

Website học Toán + Tiếng Việt lớp 2–5 dạng game — React 18 + Vite + Tailwind.
Không có backend. Data trong JSON (lazy-loaded), tiến độ trong **Dexie.js (IndexedDB)**.

## Commands

```bash
npm run dev      # dev server tại localhost:5173
npm run build    # production build → dist/
npm test         # 108 unit tests (Vitest)
npm run preview  # preview production build
```

## Cấu trúc quan trọng

```
src/
├── data/
│   ├── registry.js              # GRADES array + REGISTRY (grade+subject→meta+loader)
│   ├── lop2/toan/               # 14 JSON + index.js (static imports)
│   ├── lop2/tiengviet/          # 14 JSON + index.js (import.meta.glob)
│   ├── lop3/toan/               # 14 JSON + index.js ✅
│   ├── lop3/tiengviet/          # 14 JSON + index.js ✅
│   ├── lop4/                    # TODO: Slice 16–17
│   └── lop5/                    # TODO: Slice 18–19
├── hooks/useGame.js             # state machine của game — thay đổi cẩn thận
├── pages/
│   ├── GradeSelect.jsx          # Màn hình chọn lớp (entry point)
│   ├── SubjectSelect.jsx        # Chọn môn học
│   ├── Home.jsx                 # Danh sách bài học
│   ├── LevelSelect.jsx          # Chọn cấp độ
│   ├── Game.jsx                 # Màn hình chơi
│   └── Result.jsx               # Kết quả + huy hiệu
├── utils/progressStore.js       # Dexie + in-memory cache; initProgress() async
├── utils/badgeEngine.js         # checkAndAwardBadges(grade)
└── test/                        # 108 unit tests — chạy sau mỗi thay đổi logic
```

## Routing

```
/                           → GradeSelect
/:grade                     → SubjectSelect
/:grade/toan                → Home (subject="toan")
/:grade/tiengviet           → Home (subject="tiengviet")
/:grade/level/:lessonId     → LevelSelect
/:grade/game/:lessonId/:level → Game
/:grade/result/:lessonId/:level → Result
```

`grade` ∈ `{ lop2, lop3, lop4, lop5 }`

## Quy tắc bắt buộc

- **Chạy `npm test` sau mỗi thay đổi logic** (progressStore, useGame, badgeEngine)
- **Không nested setState** — tính next state trong 1 pass rồi gọi cả 2 setter
- **Cleanup setTimeout** bằng useRef + clearTimeout trong return của useEffect
- **aria-label bắt buộc** cho mọi icon-only button
- **Không thay đổi cấu trúc JSON** câu hỏi mà không cập nhật SPEC.md trước
- **Dexie là async** — chỉ initProgress() cần await (trong main.jsx). Mọi read khác dùng cache sync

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

## Thêm lớp mới (lop4 / lop5)

1. Tạo `src/data/lopN/toan/index.js` — LESSONS_META + loadLesson()
2. Tạo `src/data/lopN/tiengviet/index.js` — dùng `import.meta.glob('./tv*.json')`
3. Tạo 28 JSON files (bai01–14 + tv01–14, mỗi file 30 câu, 3 levels × 10)
4. Import vào `registry.js` → thêm vào REGISTRY object
5. Set `available: true` trong GRADES array (registry.js)
6. `npm run build && npm test`

## Hệ thống sao

- ≥ 90% đúng → 3 sao
- 70–89% → 2 sao
- 50–69% → 1 sao
- < 50% → 0 sao (chơi lại)

## Âm thanh

File MP3 placeholder trong `public/sounds/`. Thay bằng file thực:
`correct.mp3`, `wrong.mp3`, `levelup.mp3`, `coin.mp3`, `click.mp3`

## MCP Tools: code-review-graph

**IMPORTANT: This project has a knowledge graph. ALWAYS use the
code-review-graph MCP tools BEFORE using Grep/Glob/Read to explore
the codebase.** The graph is faster, cheaper (fewer tokens), and gives
you structural context (callers, dependents, test coverage) that file
scanning cannot.

### When to use graph tools FIRST

- **Exploring code**: `semantic_search_nodes` or `query_graph` instead of Grep
- **Understanding impact**: `get_impact_radius` instead of manually tracing imports
- **Code review**: `detect_changes` + `get_review_context` instead of reading entire files
- **Finding relationships**: `query_graph` with callers_of/callees_of/imports_of/tests_for
- **Architecture questions**: `get_architecture_overview` + `list_communities`

Fall back to Grep/Glob/Read **only** when the graph doesn't cover what you need.

### Key Tools

| Tool | Use when |
|------|----------|
| `detect_changes` | Reviewing code changes — gives risk-scored analysis |
| `get_review_context` | Need source snippets for review — token-efficient |
| `get_impact_radius` | Understanding blast radius of a change |
| `get_affected_flows` | Finding which execution paths are impacted |
| `query_graph` | Tracing callers, callees, imports, tests, dependencies |
| `semantic_search_nodes` | Finding functions/classes by name or keyword |
| `get_architecture_overview` | Understanding high-level codebase structure |
| `refactor_tool` | Planning renames, finding dead code |

### Workflow

1. The graph auto-updates on file changes (via hooks).
2. Use `detect_changes` for code review.
3. Use `get_affected_flows` to understand impact.
4. Use `query_graph` pattern="tests_for" to check coverage.
