import { describe, it, expect, beforeEach, vi } from 'vitest'

// Mock Dexie before importing progressStore
vi.mock('dexie', () => {
  const makeTable = () => ({
    toArray: vi.fn(async () => []),
    put: vi.fn(async () => {}),
    clear: vi.fn(async () => {}),
  })

  return {
    default: class Dexie {
      constructor() {
        this.progress = makeTable()
        this.coins = makeTable()
        this.badges = makeTable()
        this.settings = makeTable()
      }
      version() { return { stores: () => this } }
    },
  }
})

import {
  initProgress,
  getLessonStars,
  getBestStars,
  isLessonUnlocked,
  getTotalCoins,
  getTotalStars,
  saveLessonResult,
  saveBadge,
  hasBadge,
  resetProgress,
  getGradeProgress,
} from '../utils/progressStore'

beforeEach(async () => {
  resetProgress()
  await initProgress() // loads empty data from mocked Dexie
})

// ─── getLessonStars ────────────────────────────────────────────────────────────
describe('getLessonStars', () => {
  it('trả về 0 khi chưa chơi', () => {
    expect(getLessonStars('bai01', 'easy')).toBe(0)
  })

  it('trả về sao đã lưu cho lesson + level', () => {
    saveLessonResult('bai01', 'easy', 3, 0)
    expect(getLessonStars('bai01', 'easy')).toBe(3)
  })

  it('tách biệt theo grade', () => {
    saveLessonResult('bai01', 'easy', 3, 0, 'lop2')
    expect(getLessonStars('bai01', 'easy', 'lop3')).toBe(0)
    expect(getLessonStars('bai01', 'easy', 'lop2')).toBe(3)
  })
})

// ─── saveLessonResult ─────────────────────────────────────────────────────────
describe('saveLessonResult', () => {
  it('lưu sao cho bài và level', () => {
    saveLessonResult('bai01', 'easy', 3, 0)
    expect(getLessonStars('bai01', 'easy')).toBe(3)
  })

  it('lưu coins vào tổng', () => {
    saveLessonResult('bai01', 'easy', 2, 80)
    expect(getTotalCoins()).toBe(80)
  })

  it('cộng dồn coins qua nhiều lần chơi', () => {
    saveLessonResult('bai01', 'easy', 2, 50)
    saveLessonResult('bai01', 'medium', 1, 30)
    expect(getTotalCoins()).toBe(80)
  })

  it('chỉ lưu sao tốt hơn — không ghi đè sao cao hơn', () => {
    saveLessonResult('bai01', 'easy', 3, 0)
    saveLessonResult('bai01', 'easy', 1, 0)
    expect(getLessonStars('bai01', 'easy')).toBe(3)
  })

  it('cập nhật nếu sao mới cao hơn', () => {
    saveLessonResult('bai01', 'easy', 1, 0)
    saveLessonResult('bai01', 'easy', 3, 0)
    expect(getLessonStars('bai01', 'easy')).toBe(3)
  })

  it('TV lesson lưu vào subject tiengviet', () => {
    saveLessonResult('tv01', 'easy', 2, 0)
    expect(getLessonStars('tv01', 'easy')).toBe(2)
    const prog = getGradeProgress('lop2')
    expect(prog.tiengviet?.tv01?.easy).toBe(2)
  })
})

// ─── getBestStars ─────────────────────────────────────────────────────────────
describe('getBestStars', () => {
  it('trả về 0 khi chưa chơi bài', () => {
    expect(getBestStars('bai01')).toBe(0)
  })

  it('trả về sao cao nhất trong các mức', () => {
    saveLessonResult('bai01', 'easy', 1, 0)
    saveLessonResult('bai01', 'medium', 3, 0)
    saveLessonResult('bai01', 'hard', 2, 0)
    expect(getBestStars('bai01')).toBe(3)
  })
})

// ─── getTotalStars ────────────────────────────────────────────────────────────
describe('getTotalStars', () => {
  it('tổng sao cho subject', () => {
    saveLessonResult('bai01', 'easy', 3, 0)
    saveLessonResult('bai02', 'easy', 2, 0)
    expect(getTotalStars('lop2', 'toan')).toBe(5)
  })

  it('0 khi chưa chơi', () => {
    expect(getTotalStars('lop2', 'toan')).toBe(0)
  })

  it('tách biệt giữa Toán và Tiếng Việt', () => {
    saveLessonResult('bai01', 'easy', 3, 0)
    saveLessonResult('tv01', 'easy', 2, 0)
    expect(getTotalStars('lop2', 'toan')).toBe(3)
    expect(getTotalStars('lop2', 'tiengviet')).toBe(2)
  })
})

// ─── isLessonUnlocked ─────────────────────────────────────────────────────────
describe('isLessonUnlocked', () => {
  it('bài 1 luôn mở', () => {
    expect(isLessonUnlocked('bai01')).toBe(true)
  })

  it('bài 2 bị khóa khi chưa có sao bài 1', () => {
    expect(isLessonUnlocked('bai02')).toBe(false)
  })

  it('bài 2 mở khi bài 1 có ≥1 sao', () => {
    saveLessonResult('bai01', 'easy', 1, 0)
    expect(isLessonUnlocked('bai02')).toBe(true)
  })

  it('bài 5 mở khi bài 4 có ≥1 sao', () => {
    saveLessonResult('bai04', 'easy', 2, 0)
    expect(isLessonUnlocked('bai05')).toBe(true)
  })

  it('bài 5 khóa khi bài 4 chưa chơi', () => {
    expect(isLessonUnlocked('bai05')).toBe(false)
  })

  it('TV: tv01 luôn mở, tv02 khóa khi tv01 chưa có sao', () => {
    expect(isLessonUnlocked('tv01')).toBe(true)
    expect(isLessonUnlocked('tv02')).toBe(false)
  })

  it('tách biệt unlock theo grade', () => {
    saveLessonResult('bai01', 'easy', 1, 0, 'lop2')
    expect(isLessonUnlocked('bai02', 'lop2')).toBe(true)
    expect(isLessonUnlocked('bai02', 'lop3')).toBe(false)
  })
})

// ─── saveBadge / hasBadge ─────────────────────────────────────────────────────
describe('saveBadge / hasBadge', () => {
  it('lưu badge mới và trả về true', () => {
    expect(saveBadge('badge_so_hoc')).toBe(true)
    expect(hasBadge('badge_so_hoc')).toBe(true)
  })

  it('không lưu badge trùng, trả về false', () => {
    saveBadge('badge_so_hoc')
    expect(saveBadge('badge_so_hoc')).toBe(false)
  })

  it('hasBadge trả về false khi chưa có', () => {
    expect(hasBadge('badge_nonexistent')).toBe(false)
  })

  it('nhiều badge tích lũy được', () => {
    saveBadge('badge_a')
    saveBadge('badge_b')
    expect(hasBadge('badge_a')).toBe(true)
    expect(hasBadge('badge_b')).toBe(true)
  })

  it('badge tách biệt theo grade', () => {
    saveBadge('badge_lop2', 'lop2')
    expect(hasBadge('badge_lop2', 'lop2')).toBe(true)
    expect(hasBadge('badge_lop2', 'lop3')).toBe(false)
  })
})

// ─── resetProgress ────────────────────────────────────────────────────────────
describe('resetProgress', () => {
  it('xóa tất cả tiến độ', () => {
    saveLessonResult('bai01', 'easy', 3, 100)
    saveBadge('badge_test')
    resetProgress()
    expect(getLessonStars('bai01', 'easy')).toBe(0)
    expect(getTotalCoins()).toBe(0)
    expect(hasBadge('badge_test')).toBe(false)
  })
})

// ─── initProgress (loads from Dexie) ─────────────────────────────────────────
describe('initProgress', () => {
  it('khởi tạo cache rỗng khi Dexie trả về mảng rỗng', async () => {
    await initProgress()
    expect(getLessonStars('bai01', 'easy')).toBe(0)
    expect(getTotalCoins()).toBe(0)
  })
})
