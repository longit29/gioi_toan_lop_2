export const LESSONS_META = [
  { id: 'bai01', title: 'Số trong phạm vi 1000', icon: '🔢', color: '#FF6B6B', bgColor: '#FFE8E8' },
  { id: 'bai02', title: 'Cộng trong phạm vi 1000', icon: '➕', color: '#FF8E53', bgColor: '#FFE8D8' },
  { id: 'bai03', title: 'Trừ trong phạm vi 1000', icon: '➖', color: '#FFD93D', bgColor: '#FFF8D8' },
  { id: 'bai04', title: 'Làm quen phép nhân', icon: '✖️', color: '#6BCB77', bgColor: '#E0F7E3' },
  { id: 'bai05', title: 'Bảng nhân 2, 3', icon: '🌟', color: '#4ECDC4', bgColor: '#E0F7F5' },
  { id: 'bai06', title: 'Bảng nhân 4, 5', icon: '🚀', color: '#45B7D1', bgColor: '#DCEEF5' },
  { id: 'bai07', title: 'Làm quen phép chia', icon: '➗', color: '#74B9FF', bgColor: '#E0EEFF' },
  { id: 'bai08', title: 'Bảng chia 2, 3, 4, 5', icon: '🏆', color: '#A29BFE', bgColor: '#ECEAFF' },
  { id: 'bai09', title: 'Đo lường', icon: '📏', color: '#FD79A8', bgColor: '#FFE0EE' },
  { id: 'bai10', title: 'Hình học cơ bản', icon: '🔷', color: '#FDCB6E', bgColor: '#FFF5D8' },
  { id: 'bai11', title: 'Thời gian', icon: '⏰', color: '#E17055', bgColor: '#FFE8E0' },
  { id: 'bai12', title: 'Tiền Việt Nam', icon: '💰', color: '#00B894', bgColor: '#D8F5EE' },
  { id: 'bai13', title: 'Giải toán có lời văn', icon: '📝', color: '#6C5CE7', bgColor: '#EDE9FF' },
  { id: 'bai14', title: 'Ôn tập tổng hợp', icon: '🏆', color: '#FDCB6E', bgColor: '#FFF8E0' },
]

// Static imports for all lessons (required for Vite bundling)
import bai01 from './bai01.json'
import bai02 from './bai02.json'
import bai03 from './bai03.json'
import bai04 from './bai04.json'
import bai05 from './bai05.json'
import bai06 from './bai06.json'
import bai07 from './bai07.json'
import bai08 from './bai08.json'
import bai09 from './bai09.json'
import bai10 from './bai10.json'
import bai11 from './bai11.json'
import bai12 from './bai12.json'
import bai13 from './bai13.json'
import bai14 from './bai14.json'

const LESSON_MAP = { bai01, bai02, bai03, bai04, bai05, bai06, bai07, bai08, bai09, bai10, bai11, bai12, bai13, bai14 }

export function loadLesson(lessonId) {
  return Promise.resolve(LESSON_MAP[lessonId] || null)
}
