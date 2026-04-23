export const LESSONS_META = [
  { id: 'tv01', title: 'Chính tả s/x', icon: '✏️', color: '#E17055', bgColor: '#FFE8E0' },
  { id: 'tv02', title: 'Chính tả d/gi/r', icon: '📖', color: '#D63031', bgColor: '#FFE0E0' },
  { id: 'tv03', title: 'Chính tả c/k/q', icon: '🔤', color: '#6C5CE7', bgColor: '#EDE9FF' },
  { id: 'tv04', title: 'Chính tả n/ng/nh', icon: '🔠', color: '#0984E3', bgColor: '#E0F0FF' },
  { id: 'tv05', title: 'Từ đơn và từ ghép', icon: '🧩', color: '#00B894', bgColor: '#D8F5EE' },
  { id: 'tv06', title: 'Từ láy', icon: '🎵', color: '#FDCB6E', bgColor: '#FFF8E0' },
  { id: 'tv07', title: 'Từ trái nghĩa', icon: '↔️', color: '#E84393', bgColor: '#FFE0F0' },
  { id: 'tv08', title: 'Từ đồng nghĩa', icon: '🔁', color: '#55EFC4', bgColor: '#E0FFF6' },
  { id: 'tv09', title: 'Đọc hiểu đoạn văn', icon: '📚', color: '#74B9FF', bgColor: '#E0EEFF' },
  { id: 'tv10', title: 'Câu kể và câu hỏi', icon: '❓', color: '#A29BFE', bgColor: '#ECEAFF' },
  { id: 'tv11', title: 'Câu cảm và câu khiến', icon: '❗', color: '#FF7675', bgColor: '#FFE8E8' },
  { id: 'tv12', title: 'Viết hoa đúng chỗ', icon: '🔡', color: '#FD79A8', bgColor: '#FFE0EE' },
  { id: 'tv13', title: 'Dấu câu', icon: '🖋️', color: '#636E72', bgColor: '#F0F0F0' },
  { id: 'tv14', title: 'Ôn tập Tiếng Việt', icon: '🏅', color: '#F9CA24', bgColor: '#FFFBE0' },
]

// Dynamic import — Vite bundles matched files at build time
// TV lesson JSON files are added in Slice 10
const modules = import.meta.glob('./tv*.json')

export function loadLesson(lessonId) {
  const loader = modules[`./${lessonId}.json`]
  if (!loader) return Promise.resolve(null)
  return loader().then(mod => mod.default).catch(() => null)
}
