export const LESSONS_META = [
  { id: 'bai01', title: 'Số thập phân', icon: '🔢', color: '#FF6B6B', bgColor: '#FFE8E8' },
  { id: 'bai02', title: 'Cộng và trừ số thập phân', icon: '➕', color: '#FF8E53', bgColor: '#FFE8D8' },
  { id: 'bai03', title: 'Nhân và chia số thập phân', icon: '✖️', color: '#6BCB77', bgColor: '#E0F7E3' },
  { id: 'bai04', title: 'Phân số nâng cao', icon: '🍕', color: '#4ECDC4', bgColor: '#E0F7F5' },
  { id: 'bai05', title: 'Tỉ số và tỉ lệ bản đồ', icon: '🗺️', color: '#45B7D1', bgColor: '#DCEEF5' },
  { id: 'bai06', title: 'Hình tam giác: diện tích', icon: '🔺', color: '#74B9FF', bgColor: '#E0EEFF' },
  { id: 'bai07', title: 'Hình thang: diện tích', icon: '🔷', color: '#A29BFE', bgColor: '#ECEAFF' },
  { id: 'bai08', title: 'Hình hộp chữ nhật', icon: '📦', color: '#FD79A8', bgColor: '#FFE0EE' },
  { id: 'bai09', title: 'Hình lập phương', icon: '🎲', color: '#FDCB6E', bgColor: '#FFF5D8' },
  { id: 'bai10', title: 'Vận tốc — Quãng đường — Thời gian', icon: '🚀', color: '#E17055', bgColor: '#FFE8E0' },
  { id: 'bai11', title: 'Thống kê: số trung bình, biểu đồ', icon: '📊', color: '#00B894', bgColor: '#D8F5EE' },
  { id: 'bai12', title: 'Xác suất đơn giản', icon: '🎰', color: '#6C5CE7', bgColor: '#EDE9FF' },
  { id: 'bai13', title: 'Giải toán tổng hợp nâng cao', icon: '📝', color: '#FF7675', bgColor: '#FFE8E8' },
  { id: 'bai14', title: 'Ôn tập tổng hợp lớp 5', icon: '🏆', color: '#FDCB6E', bgColor: '#FFF8E0' },
]

const modules = import.meta.glob('./bai*.json')

export function loadLesson(lessonId) {
  const loader = modules[`./${lessonId}.json`]
  if (!loader) return Promise.resolve(null)
  return loader().then(mod => mod.default).catch(() => null)
}
