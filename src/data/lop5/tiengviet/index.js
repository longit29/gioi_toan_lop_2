export const LESSONS_META = [
  { id: 'tv01', title: 'Mở rộng vốn từ: tổ quốc', icon: '🇻🇳', color: '#D63031', bgColor: '#FFE0E0' },
  { id: 'tv02', title: 'Mở rộng vốn từ: nhân dân', icon: '👨‍👩‍👧‍👦', color: '#0984E3', bgColor: '#E0F0FF' },
  { id: 'tv03', title: 'Từ đồng nghĩa nâng cao', icon: '🔄', color: '#00B894', bgColor: '#D8F5EE' },
  { id: 'tv04', title: 'Từ trái nghĩa nâng cao', icon: '↔️', color: '#E17055', bgColor: '#FFE8E0' },
  { id: 'tv05', title: 'Thành phần câu: chủ ngữ, vị ngữ', icon: '📖', color: '#6C5CE7', bgColor: '#EDE9FF' },
  { id: 'tv06', title: 'Câu ghép nâng cao', icon: '🔗', color: '#FDCB6E', bgColor: '#FFF5D8' },
  { id: 'tv07', title: 'Liên kết câu và đoạn văn', icon: '📜', color: '#74B9FF', bgColor: '#E0EEFF' },
  { id: 'tv08', title: 'Viết đoạn văn tả cảnh', icon: '🌅', color: '#A29BFE', bgColor: '#ECEAFF' },
  { id: 'tv09', title: 'Viết đoạn văn tả người', icon: '👤', color: '#FD79A8', bgColor: '#FFE0EE' },
  { id: 'tv10', title: 'Đọc hiểu văn bản nghị luận', icon: '💬', color: '#55EFC4', bgColor: '#E0FFF6' },
  { id: 'tv11', title: 'Văn bản thông tin nâng cao', icon: '📰', color: '#FF7675', bgColor: '#FFE8E8' },
  { id: 'tv12', title: 'Dấu câu tổng hợp', icon: '🖋️', color: '#636E72', bgColor: '#F0F0F0' },
  { id: 'tv13', title: 'Ôn tập từ loại', icon: '📚', color: '#2D3436', bgColor: '#EFEFEF' },
  { id: 'tv14', title: 'Ôn tập tổng hợp lớp 5', icon: '🏅', color: '#F9CA24', bgColor: '#FFFBE0' },
]

const modules = import.meta.glob('./tv*.json')

export function loadLesson(lessonId) {
  const loader = modules[`./${lessonId}.json`]
  if (!loader) return Promise.resolve(null)
  return loader().then(mod => mod.default).catch(() => null)
}
