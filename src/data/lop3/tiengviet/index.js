export const LESSONS_META = [
  { id: 'tv01', title: 'Chính tả ch/tr', icon: '✍️', color: '#E17055', bgColor: '#FFE8E0' },
  { id: 'tv02', title: 'Chính tả l/n', icon: '📖', color: '#D63031', bgColor: '#FFE0E0' },
  { id: 'tv03', title: 'Chính tả vần khó oai/oay', icon: '🔤', color: '#6C5CE7', bgColor: '#EDE9FF' },
  { id: 'tv04', title: 'Từ nhiều nghĩa', icon: '💡', color: '#0984E3', bgColor: '#E0F0FF' },
  { id: 'tv05', title: 'Từ đồng âm', icon: '🔊', color: '#00B894', bgColor: '#D8F5EE' },
  { id: 'tv06', title: 'Câu đơn và câu ghép', icon: '📜', color: '#FDCB6E', bgColor: '#FFF8E0' },
  { id: 'tv07', title: 'Trạng ngữ chỉ nơi chốn', icon: '📍', color: '#E84393', bgColor: '#FFE0F0' },
  { id: 'tv08', title: 'Trạng ngữ chỉ thời gian', icon: '⏰', color: '#55EFC4', bgColor: '#E0FFF6' },
  { id: 'tv09', title: 'Đọc hiểu văn bản thông tin', icon: '📰', color: '#74B9FF', bgColor: '#E0EEFF' },
  { id: 'tv10', title: 'Đọc hiểu văn bản văn học', icon: '📚', color: '#A29BFE', bgColor: '#ECEAFF' },
  { id: 'tv11', title: 'Viết đoạn văn ngắn', icon: '✏️', color: '#FF7675', bgColor: '#FFE8E8' },
  { id: 'tv12', title: 'Tóm tắt văn bản', icon: '📝', color: '#FD79A8', bgColor: '#FFE0EE' },
  { id: 'tv13', title: 'Dấu câu nâng cao', icon: '🖋️', color: '#636E72', bgColor: '#F0F0F0' },
  { id: 'tv14', title: 'Ôn tập tổng hợp lớp 3', icon: '🏅', color: '#F9CA24', bgColor: '#FFFBE0' },
]

// Dynamic import — Vite bundles matched files at build time
const modules = import.meta.glob('./tv*.json')

export function loadLesson(lessonId) {
  const loader = modules[`./${lessonId}.json`]
  if (!loader) return Promise.resolve(null)
  return loader().then(mod => mod.default).catch(() => null)
}
