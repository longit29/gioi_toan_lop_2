export const LESSONS_META = [
  { id: 'bai01', title: 'Số tự nhiên đến lớp triệu', icon: '🔢', color: '#FF6B6B', bgColor: '#FFE8E8' },
  { id: 'bai02', title: 'Cộng, trừ số có nhiều chữ số', icon: '➕', color: '#FF8E53', bgColor: '#FFE8D8' },
  { id: 'bai03', title: 'Nhân với số có 2 và 3 chữ số', icon: '✖️', color: '#6BCB77', bgColor: '#E0F7E3' },
  { id: 'bai04', title: 'Chia cho số có 1 chữ số', icon: '➗', color: '#4ECDC4', bgColor: '#E0F7F5' },
  { id: 'bai05', title: 'Chia cho số có 2 chữ số', icon: '📐', color: '#45B7D1', bgColor: '#DCEEF5' },
  { id: 'bai06', title: 'Dãy số — Số trung bình cộng', icon: '📊', color: '#74B9FF', bgColor: '#E0EEFF' },
  { id: 'bai07', title: 'Phân số cơ bản', icon: '🍕', color: '#A29BFE', bgColor: '#ECEAFF' },
  { id: 'bai08', title: 'Cộng và trừ phân số', icon: '🧮', color: '#FD79A8', bgColor: '#FFE0EE' },
  { id: 'bai09', title: 'Nhân và chia phân số', icon: '⭐', color: '#FDCB6E', bgColor: '#FFF5D8' },
  { id: 'bai10', title: 'Đo lường: diện tích', icon: '📏', color: '#E17055', bgColor: '#FFE8E0' },
  { id: 'bai11', title: 'Hình bình hành và hình thoi', icon: '🔷', color: '#00B894', bgColor: '#D8F5EE' },
  { id: 'bai12', title: 'Thống kê: biểu đồ cột', icon: '📈', color: '#6C5CE7', bgColor: '#EDE9FF' },
  { id: 'bai13', title: 'Giải toán tổng hợp (3 bước)', icon: '📝', color: '#FF7675', bgColor: '#FFE8E8' },
  { id: 'bai14', title: 'Ôn tập tổng hợp lớp 4', icon: '🏆', color: '#FDCB6E', bgColor: '#FFF8E0' },
]

// Dynamic import — Vite bundles matched files at build time
const modules = import.meta.glob('./bai*.json')

export function loadLesson(lessonId) {
  const loader = modules[`./${lessonId}.json`]
  if (!loader) return Promise.resolve(null)
  return loader().then(mod => mod.default).catch(() => null)
}
