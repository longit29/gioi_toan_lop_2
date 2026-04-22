export const LESSONS_META = [
  { id: 'bai01', title: 'Số trong phạm vi 10000', icon: '🔢', color: '#FF6B6B', bgColor: '#FFE8E8' },
  { id: 'bai02', title: 'Cộng, trừ trong phạm vi 10000', icon: '➕', color: '#FF8E53', bgColor: '#FFE8D8' },
  { id: 'bai03', title: 'Bảng nhân 6, 7', icon: '✖️', color: '#6BCB77', bgColor: '#E0F7E3' },
  { id: 'bai04', title: 'Bảng nhân 8, 9', icon: '⭐', color: '#4ECDC4', bgColor: '#E0F7F5' },
  { id: 'bai05', title: 'Bảng chia 6, 7, 8, 9', icon: '➗', color: '#45B7D1', bgColor: '#DCEEF5' },
  { id: 'bai06', title: 'Nhân số 2 chữ số × 1 chữ số', icon: '🧮', color: '#74B9FF', bgColor: '#E0EEFF' },
  { id: 'bai07', title: 'Chia số 2 chữ số ÷ 1 chữ số', icon: '📐', color: '#A29BFE', bgColor: '#ECEAFF' },
  { id: 'bai08', title: 'Đo lường nâng cao', icon: '📏', color: '#FD79A8', bgColor: '#FFE0EE' },
  { id: 'bai09', title: 'Hình học: góc và chu vi', icon: '🔷', color: '#FDCB6E', bgColor: '#FFF5D8' },
  { id: 'bai10', title: 'Phân số (nhận biết)', icon: '🍕', color: '#E17055', bgColor: '#FFE8E0' },
  { id: 'bai11', title: 'Thống kê: biểu đồ tranh', icon: '📊', color: '#00B894', bgColor: '#D8F5EE' },
  { id: 'bai12', title: 'Giải toán có lời văn (2 bước)', icon: '📝', color: '#6C5CE7', bgColor: '#EDE9FF' },
  { id: 'bai13', title: 'Tiền Việt Nam nâng cao', icon: '💰', color: '#FF7675', bgColor: '#FFE8E8' },
  { id: 'bai14', title: 'Ôn tập tổng hợp lớp 3', icon: '🏆', color: '#FDCB6E', bgColor: '#FFF8E0' },
]

// Dynamic import — Vite bundles matched files at build time
const modules = import.meta.glob('./bai*.json')

export function loadLesson(lessonId) {
  const loader = modules[`./${lessonId}.json`]
  if (!loader) return Promise.resolve(null)
  return loader().then(mod => mod.default).catch(() => null)
}
