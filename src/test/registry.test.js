import { describe, it, expect } from 'vitest'
import {
  REGISTRY,
  GRADES,
  GRADE_LABELS,
  SUBJECT_LABELS,
  getSubjectData,
} from '../data/registry'

// ─── GRADES array ─────────────────────────────────────────────────────────────
describe('GRADES array', () => {
  it('có đúng 4 lớp', () => {
    expect(GRADES).toHaveLength(4)
  })

  it('4 lớp là lop2, lop3, lop4, lop5', () => {
    const ids = GRADES.map(g => g.id)
    expect(ids).toEqual(['lop2', 'lop3', 'lop4', 'lop5'])
  })

  it('tất cả 4 lớp đều available: true', () => {
    GRADES.forEach(grade => {
      expect(grade.available).toBe(true)
    })
  })

  it('mỗi lớp có label, emoji, gradient', () => {
    GRADES.forEach(grade => {
      expect(grade.label).toBeTruthy()
      expect(grade.emoji).toBeTruthy()
      expect(grade.gradient).toBeTruthy()
    })
  })

  it('lop4 có label "Lớp 4"', () => {
    const lop4 = GRADES.find(g => g.id === 'lop4')
    expect(lop4.label).toBe('Lớp 4')
  })

  it('lop5 có label "Lớp 5"', () => {
    const lop5 = GRADES.find(g => g.id === 'lop5')
    expect(lop5.label).toBe('Lớp 5')
  })
})

// ─── REGISTRY ────────────────────────────────────────────────────────────────
describe('REGISTRY structure', () => {
  it('có entry cho tất cả 4 lớp', () => {
    expect(REGISTRY.lop2).toBeDefined()
    expect(REGISTRY.lop3).toBeDefined()
    expect(REGISTRY.lop4).toBeDefined()
    expect(REGISTRY.lop5).toBeDefined()
  })

  it('mỗi lớp có toan và tiengviet', () => {
    ;['lop2', 'lop3', 'lop4', 'lop5'].forEach(grade => {
      expect(REGISTRY[grade].toan).toBeDefined()
      expect(REGISTRY[grade].tiengviet).toBeDefined()
    })
  })

  it('mỗi subject entry có meta và loadLesson', () => {
    ;['lop2', 'lop3', 'lop4', 'lop5'].forEach(grade => {
      ;['toan', 'tiengviet'].forEach(subject => {
        const entry = REGISTRY[grade][subject]
        expect(entry.meta).toBeDefined()
        expect(typeof entry.loadLesson).toBe('function')
      })
    })
  })
})

// ─── LESSONS_META integrity ───────────────────────────────────────────────────
describe('LESSONS_META — lop4', () => {
  it('lop4 toan có đúng 14 bài', () => {
    expect(REGISTRY.lop4.toan.meta).toHaveLength(14)
  })

  it('lop4 tiengviet có đúng 14 bài', () => {
    expect(REGISTRY.lop4.tiengviet.meta).toHaveLength(14)
  })

  it('lop4 toan bai01 có id, title, icon, color, bgColor', () => {
    const bai01 = REGISTRY.lop4.toan.meta[0]
    expect(bai01.id).toBe('bai01')
    expect(bai01.title).toBeTruthy()
    expect(bai01.icon).toBeTruthy()
    expect(bai01.color).toMatch(/^#/)
    expect(bai01.bgColor).toMatch(/^#/)
  })

  it('lop4 tiengviet tv01 có id bắt đầu bằng "tv"', () => {
    const tv01 = REGISTRY.lop4.tiengviet.meta[0]
    expect(tv01.id).toBe('tv01')
  })

  it('lop4 toan IDs là bai01 đến bai14 theo thứ tự', () => {
    const ids = REGISTRY.lop4.toan.meta.map(m => m.id)
    expect(ids).toEqual([
      'bai01','bai02','bai03','bai04','bai05','bai06','bai07',
      'bai08','bai09','bai10','bai11','bai12','bai13','bai14',
    ])
  })

  it('lop4 tiengviet IDs là tv01 đến tv14 theo thứ tự', () => {
    const ids = REGISTRY.lop4.tiengviet.meta.map(m => m.id)
    expect(ids).toEqual([
      'tv01','tv02','tv03','tv04','tv05','tv06','tv07',
      'tv08','tv09','tv10','tv11','tv12','tv13','tv14',
    ])
  })
})

describe('LESSONS_META — lop5', () => {
  it('lop5 toan có đúng 14 bài', () => {
    expect(REGISTRY.lop5.toan.meta).toHaveLength(14)
  })

  it('lop5 tiengviet có đúng 14 bài', () => {
    expect(REGISTRY.lop5.tiengviet.meta).toHaveLength(14)
  })

  it('lop5 toan bai01 có id, title, icon, color, bgColor', () => {
    const bai01 = REGISTRY.lop5.toan.meta[0]
    expect(bai01.id).toBe('bai01')
    expect(bai01.title).toBeTruthy()
    expect(bai01.icon).toBeTruthy()
    expect(bai01.color).toMatch(/^#/)
    expect(bai01.bgColor).toMatch(/^#/)
  })

  it('lop5 toan IDs là bai01 đến bai14', () => {
    const ids = REGISTRY.lop5.toan.meta.map(m => m.id)
    expect(ids).toEqual([
      'bai01','bai02','bai03','bai04','bai05','bai06','bai07',
      'bai08','bai09','bai10','bai11','bai12','bai13','bai14',
    ])
  })

  it('lop5 tiengviet IDs là tv01 đến tv14', () => {
    const ids = REGISTRY.lop5.tiengviet.meta.map(m => m.id)
    expect(ids).toEqual([
      'tv01','tv02','tv03','tv04','tv05','tv06','tv07',
      'tv08','tv09','tv10','tv11','tv12','tv13','tv14',
    ])
  })
})

// ─── getSubjectData ────────────────────────────────────────────────────────────
describe('getSubjectData()', () => {
  it('trả về data cho lop2/toan', () => {
    expect(getSubjectData('lop2', 'toan')).not.toBeNull()
  })

  it('trả về data cho lop3/tiengviet', () => {
    expect(getSubjectData('lop3', 'tiengviet')).not.toBeNull()
  })

  it('trả về data cho lop4/toan', () => {
    expect(getSubjectData('lop4', 'toan')).not.toBeNull()
  })

  it('trả về data cho lop4/tiengviet', () => {
    expect(getSubjectData('lop4', 'tiengviet')).not.toBeNull()
  })

  it('trả về data cho lop5/toan', () => {
    expect(getSubjectData('lop5', 'toan')).not.toBeNull()
  })

  it('trả về data cho lop5/tiengviet', () => {
    expect(getSubjectData('lop5', 'tiengviet')).not.toBeNull()
  })

  it('trả về null cho grade không tồn tại', () => {
    expect(getSubjectData('lop6', 'toan')).toBeNull()
  })

  it('trả về null cho subject không tồn tại', () => {
    expect(getSubjectData('lop2', 'lichsu')).toBeNull()
  })
})

// ─── GRADE_LABELS và SUBJECT_LABELS ──────────────────────────────────────────
describe('GRADE_LABELS', () => {
  it('có label cho cả 4 lớp', () => {
    expect(GRADE_LABELS.lop2).toBe('Lớp 2')
    expect(GRADE_LABELS.lop3).toBe('Lớp 3')
    expect(GRADE_LABELS.lop4).toBe('Lớp 4')
    expect(GRADE_LABELS.lop5).toBe('Lớp 5')
  })
})

describe('SUBJECT_LABELS', () => {
  it('có label cho toan và tiengviet', () => {
    expect(SUBJECT_LABELS.toan).toBe('Toán')
    expect(SUBJECT_LABELS.tiengviet).toBe('Tiếng Việt')
  })
})
