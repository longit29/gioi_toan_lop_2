# TODO — Giỏi Toán Lớp 2

## NGÀY 1

### Slice 1: Project Skeleton (2h)
- [ ] Khởi tạo Vite + React 18 (`npm create vite@latest`)
- [ ] Cài deps: tailwindcss, framer-motion, howler, react-icons, react-router-dom
- [ ] Cấu hình Tailwind + font Nunito (Google Fonts)
- [ ] Tạo cấu trúc thư mục đầy đủ theo SPEC
- [ ] `progressStore.js` — getProgress, saveProgress, getTotalCoins, saveBadge
- [ ] `App.jsx` — BrowserRouter + Routes (Home, LevelSelect, Game, Result)
- [ ] `Home.jsx` placeholder — grid 10 bài
- [ ] Verify: `npm run dev` chạy, thấy Home screen

### Slice 2: End-to-End Bài 1 Multiple Choice (3h)
- [ ] `bai01.json` — 30 câu multiple_choice (Số trong phạm vi 1000)
- [ ] `questionEngine.js` — getQuestions(lessonId, level, count), shuffleArray, calcStars
- [ ] `LevelSelect.jsx` — 3 nút Dễ/Trung bình/Khó với mô tả
- [ ] `useGame.js` — currentIndex, score, answers, isComplete
- [ ] `MultipleChoice.jsx` — 4 options, onClick → đúng/sai feedback, disabled sau khi chọn
- [ ] `Game.jsx` — load questions, render QuestionCard + component đúng loại, next button
- [ ] `Result.jsx` — hiển thị score, sao (1-3), nút Chơi Lại / Về Home
- [ ] Lưu tiến độ vào localStorage khi kết thúc bài
- [ ] Verify: chơi bài 1 từ đầu đến cuối không lỗi

### Slice 3: 3 Dạng Câu Hỏi Còn Lại (2h)
- [ ] `FillBlank.jsx` — input number, Enter/OK submit, validate
- [ ] `TrueFalse.jsx` — 2 nút Đúng/Sai, style flash-card
- [ ] `DragDrop.jsx` — kéo thả item vào slot, HTML5 DnD + touch support
- [ ] Cập nhật `bai01.json` — mix đủ 4 loại (7 MC + 1 FB + 1 TF + 1 DD mỗi mức)
- [ ] `Game.jsx` — switch/case render đúng component theo `type`
- [ ] Verify: bài 1 chạy đủ 4 loại câu hỏi

---

## NGÀY 2

### Slice 4: Âm Thanh + Mascot + Reward (2h)
- [ ] Chuẩn bị/tải 5 file âm thanh: correct, wrong, levelup, coin, bgm
- [ ] `useSound.js` — init Howler, play(name), toggle mute, fallback im lặng
- [ ] `Mascot.jsx` — SVG thỏ đơn giản, prop `mood`: idle/happy/sad, CSS keyframe
- [ ] `CoinCounter.jsx` — hiển thị xu, animated +N popup
- [ ] `ProgressBar.jsx` — 10 dots hoặc bar, fill theo currentIndex
- [ ] Tích hợp vào `Game.jsx`: SFX khi đúng/sai, mascot đổi mood, coins +
- [ ] Nút mute trên Header (icon loa)
- [ ] `Confetti.jsx` — rain confetti 2s khi hoàn thành bài
- [ ] Verify: chơi bài có tiếng, mascot động, confetti nổ

### Slice 5: Bản Đồ + Huy Hiệu (1.5h)
- [ ] `LessonMap.jsx` — 10 đảo dạng path curve, mỗi đảo: icon + tên + sao
- [ ] Lock overlay (SVG khóa) cho bài chưa đạt điều kiện mở
- [ ] Logic unlock: bài N mở khi bài N-1 có ≥1 sao
- [ ] `badges.json` — 5 huy hiệu với điều kiện mở khóa
- [ ] `Badge.jsx` — component hiển thị, animation khi mới nhận
- [ ] Tích hợp badge check vào `Result.jsx`
- [ ] Verify: ban đầu chỉ bài 1 mở; đạt sao → bài tiếp mở; huy hiệu xuất hiện

### Slice 6: 9 Bài Còn Lại — Bài 2–10 (2.5h)
- [ ] `bai02.json` — Cộng trong phạm vi 1000 (30 câu, 4 loại)
- [ ] `bai03.json` — Trừ trong phạm vi 1000
- [ ] `bai04.json` — Làm quen phép nhân
- [ ] `bai05.json` — Bảng nhân 2, 3
- [ ] `bai06.json` — Bảng nhân 4, 5
- [ ] `bai07.json` — Làm quen phép chia
- [ ] `bai08.json` — Bảng chia 2, 3, 4, 5
- [ ] `bai09.json` — Đo lường (cm, dm, m, kg, lít)
- [ ] `bai10.json` — Hình học (hình vuông, chữ nhật, tam giác, tứ giác)
- [ ] Verify đáp án: 5 câu random mỗi bài

### Slice 8: 4 Bài Mới — Bài 11–14 [THÊM MỚI] (2h)
- [ ] `bai11.json` — Thời gian (giờ, phút, ngày, tháng — 30 câu, 4 loại)
- [ ] `bai12.json` — Tiền Việt Nam (mệnh giá, tính tiền — 30 câu, 4 loại)
- [ ] `bai13.json` — Giải toán có lời văn (cộng/trừ/nhân/chia — 30 câu, 4 loại)
- [ ] `bai14.json` — Ôn tập tổng hợp (mix toàn bộ chủ đề lớp 2 — 30 câu, 4 loại)
- [ ] Kiểm tra `LessonMap.jsx` — đảm bảo render được 14 đảo (không hardcode 10)
- [ ] Verify đáp án: 5 câu ngẫu nhiên mỗi bài mới
- [ ] Acceptance: 420 câu hỏi tổng cộng

### Slice 7: Framer Motion + TTS + Responsive (2h)
- [ ] `AnimatePresence` + `motion.div` cho page transitions (slide)
- [ ] Card entry animation: spring từ dưới lên khi câu mới xuất hiện
- [ ] Answer feedback: shake animation khi sai (CSS), pulse khi đúng
- [ ] TTS: nút loa nhỏ gọi `window.speechSynthesis.speak()` đọc đề bài
- [ ] Responsive audit: fix layout 375px (iPhone SE)
- [ ] Responsive audit: fix layout 768px (iPad)
- [ ] Test toàn bộ 10 bài không lỗi console
- [ ] Verify: transitions mượt, TTS đọc được, mobile OK

---

## Acceptance Criteria Cuối Cùng
- [ ] 420 câu hỏi (14 bài × 3 mức × 10 câu)
- [ ] 4 dạng câu hỏi hoạt động đúng
- [ ] Stars + coins + badges hoạt động
- [ ] SFX phát không crash
- [ ] localStorage: reload vẫn còn tiến độ
- [ ] Responsive 375px+
- [ ] Bản đồ lock/unlock đúng
- [ ] 0 JS error trong console Chrome
