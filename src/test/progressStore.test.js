import { describe, it, expect, beforeEach } from 'vitest'
import {
  getProgress,
  saveProgress,
  getLessonStars,
  saveLessonResult,
  getTotalCoins,
  getBestStars,
  isLessonUnlocked,
  saveBadge,
  hasBadge,
  resetProgress,
} from '../utils/progressStore'

beforeEach(() => {
  localStorage.clear()
})

// ─── getProgress ──────────────────────────────────────────────────────────────
describe('getProgress', () => {
  it('trả về state mặc định khi localStorage rỗng', () => {
    const p = getProgress()
    expect(p).toMatchObject({ lessons: {}, coins: 0, badges: [] })
  })

  it('trả về dữ liệu đã lưu', () => {
    const data = { lessons: { bai01: { easy: 3 } }, coins: 50, badges: [] }
    localStorage.setItem('gioi_toan_lop2_progress', JSON.stringify(data))
    expect(getProgress()).toMatchObject(data)
  })

  it('trả về default nếu JSON hỏng', () => {
    localStorage.setItem('gioi_toan_lop2_progress', 'INVALID_JSON{{{')
    expect(getProgress()).toMatchObject({ lessons: {}, coins: 0, badges: [] })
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
    saveLessonResult('bai01', 'easy', 1, 0) // thấp hơn → không ghi đè
    expect(getLessonStars('bai01', 'easy')).toBe(3)
  })

  it('cập nhật nếu sao mới cao hơn', () => {
    saveLessonResult('bai01', 'easy', 1, 0)
    saveLessonResult('bai01', 'easy', 3, 0)
    expect(getLessonStars('bai01', 'easy')).toBe(3)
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
})

// ─── resetProgress ────────────────────────────────────────────────────────────
describe('resetProgress', () => {
  it('xóa tất cả tiến độ', () => {
    saveLessonResult('bai01', 'easy', 3, 100)
    saveBadge('badge_test')
    resetProgress()
    expect(getProgress()).toMatchObject({ lessons: {}, coins: 0, badges: [] })
  })
})
