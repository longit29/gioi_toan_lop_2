export const LESSONS_META = [
  { id: 'tv01', title: 'Mở rộng vốn từ: thiên nhiên', icon: '🌿', color: '#00B894', bgColor: '#D8F5EE' },
  { id: 'tv02', title: 'Mở rộng vốn từ: cộng đồng', icon: '👥', color: '#0984E3', bgColor: '#E0F0FF' },
  { id: 'tv03', title: 'Thành ngữ và tục ngữ', icon: '📜', color: '#E17055', bgColor: '#FFE8E0' },
  { id: 'tv04', title: 'Câu ghép và quan hệ từ', icon: '🔗', color: '#6C5CE7', bgColor: '#EDE9FF' },
  { id: 'tv05', title: 'Tính từ và phó từ', icon: '✨', color: '#FDCB6E', bgColor: '#FFF5D8' },
  { id: 'tv06', title: 'Đại từ', icon: '👤', color: '#74B9FF', bgColor: '#E0EEFF' },
  { id: 'tv07', title: 'Câu trần thuật và câu nghi vấn', icon: '❓', color: '#A29BFE', bgColor: '#ECEAFF' },
  { id: 'tv08', title: 'Viết thư', icon: '✉️', color: '#FD79A8', bgColor: '#FFE0EE' },
  { id: 'tv09', title: 'Đọc hiểu (báo cáo, thông tin)', icon: '📰', color: '#FF7675', bgColor: '#FFE8E8' },
  { id: 'tv10', title: 'Tóm tắt và nhận xét', icon: '📝', color: '#55EFC4', bgColor: '#E0FFF6' },
  { id: 'tv11', title: 'Nghị luận đơn giản', icon: '💬', color: '#D63031', bgColor: '#FFE0E0' },
  { id: 'tv12', title: 'Biên bản họp nhóm', icon: '📋', color: '#636E72', bgColor: '#F0F0F0' },
  { id: 'tv13', title: 'Dấu gạch ngang, dấu chấm lửng', icon: '🖋️', color: '#2D3436', bgColor: '#EFEFEF' },
  { id: 'tv14', title: 'Ôn tập tổng hợp lớp 4', icon: '🏅', color: '#F9CA24', bgColor: '#FFFBE0' },
]

const modules = import.meta.glob('./tv*.json')

export function loadLesson(lessonId) {
  const loader = modules[`./${lessonId}.json`]
  if (!loader) return Promise.resolve(null)
  return loader().then(mod => mod.default).catch(() => null)
}
