// Central registry: grade + subject → { meta, loadLesson }
import { LESSONS_META as TOAN_LOP2_META, loadLesson as loadToanLop2 } from './lop2/toan/index'
import { LESSONS_META as TV_LOP2_META, loadLesson as loadTVLop2 } from './lop2/tiengviet/index'
import { LESSONS_META as TOAN_LOP3_META, loadLesson as loadToanLop3 } from './lop3/toan/index'
import { LESSONS_META as TV_LOP3_META, loadLesson as loadTVLop3 } from './lop3/tiengviet/index'
import { LESSONS_META as TOAN_LOP4_META, loadLesson as loadToanLop4 } from './lop4/toan/index'
import { LESSONS_META as TV_LOP4_META, loadLesson as loadTVLop4 } from './lop4/tiengviet/index'
import { LESSONS_META as TOAN_LOP5_META, loadLesson as loadToanLop5 } from './lop5/toan/index'
import { LESSONS_META as TV_LOP5_META, loadLesson as loadTVLop5 } from './lop5/tiengviet/index'

export const REGISTRY = {
  lop2: {
    toan: { meta: TOAN_LOP2_META, loadLesson: loadToanLop2 },
    tiengviet: { meta: TV_LOP2_META, loadLesson: loadTVLop2 },
  },
  lop3: {
    toan: { meta: TOAN_LOP3_META, loadLesson: loadToanLop3 },
    tiengviet: { meta: TV_LOP3_META, loadLesson: loadTVLop3 },
  },
  lop4: {
    toan: { meta: TOAN_LOP4_META, loadLesson: loadToanLop4 },
    tiengviet: { meta: TV_LOP4_META, loadLesson: loadTVLop4 },
  },
  lop5: {
    toan: { meta: TOAN_LOP5_META, loadLesson: loadToanLop5 },
    tiengviet: { meta: TV_LOP5_META, loadLesson: loadTVLop5 },
  },
}

export const GRADES = [
  {
    id: 'lop2',
    label: 'Lớp 2',
    emoji: '🐰',
    desc: 'Toán & Tiếng Việt lớp 2',
    gradient: 'from-blue-400 to-indigo-500',
    available: true,
  },
  {
    id: 'lop3',
    label: 'Lớp 3',
    emoji: '🦊',
    desc: 'Toán & Tiếng Việt lớp 3',
    gradient: 'from-orange-400 to-amber-500',
    available: true,
  },
  {
    id: 'lop4',
    label: 'Lớp 4',
    emoji: '🐻',
    desc: 'Toán & Tiếng Việt lớp 4',
    gradient: 'from-purple-400 to-violet-500',
    available: true,
  },
  {
    id: 'lop5',
    label: 'Lớp 5',
    emoji: '🦁',
    desc: 'Toán & Tiếng Việt lớp 5',
    gradient: 'from-red-400 to-rose-500',
    available: true,
  },
]

export const GRADE_LABELS = {
  lop2: 'Lớp 2',
  lop3: 'Lớp 3',
  lop4: 'Lớp 4',
  lop5: 'Lớp 5',
}

export const SUBJECT_LABELS = {
  toan: 'Toán',
  tiengviet: 'Tiếng Việt',
}

export function getSubjectData(grade, subject) {
  return REGISTRY[grade]?.[subject] ?? null
}
