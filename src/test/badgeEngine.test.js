import { describe, it, expect, beforeEach } from 'vitest'
import { checkAndAwardBadges } from '../utils/badgeEngine'
import { saveLessonResult, resetProgress, hasBadge } from '../utils/progressStore'

beforeEach(() => {
  localStorage.clear()
})

describe('checkAndAwardBadges', () => {
  it('không trao badge khi chưa đủ điều kiện', () => {
    const awarded = checkAndAwardBadges()
    expect(awarded).toHaveLength(0)
  })

  it('trao badge_so_hoc khi bài 1 đạt 3 sao', () => {
    saveLessonResult('bai01', 'easy', 3, 0)
    const awarded = checkAndAwardBadges()
    expect(awarded.some(b => b.id === 'badge_so_hoc')).toBe(true)
  })

  it('không trao badge_so_hoc khi bài 1 chỉ đạt 2 sao', () => {
    saveLessonResult('bai01', 'easy', 2, 0)
    const awarded = checkAndAwardBadges()
    expect(awarded.some(b => b.id === 'badge_so_hoc')).toBe(false)
  })

  it('trao badge_toan_cong khi bài 2 và 3 đều đạt ≥2 sao', () => {
    saveLessonResult('bai02', 'easy', 2, 0)
    saveLessonResult('bai03', 'easy', 2, 0)
    const awarded = checkAndAwardBadges()
    expect(awarded.some(b => b.id === 'badge_toan_cong')).toBe(true)
  })

  it('không trao badge_toan_cong khi chỉ có bài 2', () => {
    saveLessonResult('bai02', 'easy', 2, 0)
    const awarded = checkAndAwardBadges()
    expect(awarded.some(b => b.id === 'badge_toan_cong')).toBe(false)
  })

  it('không trao badge đã có', () => {
    saveLessonResult('bai01', 'easy', 3, 0)
    checkAndAwardBadges() // lần 1
    const awarded2 = checkAndAwardBadges() // lần 2
    expect(awarded2.some(b => b.id === 'badge_so_hoc')).toBe(false)
  })

  it('trao badge_sieu_nhan khi hoàn thành tất cả 10 bài', () => {
    for (let i = 1; i <= 10; i++) {
      const id = `bai${String(i).padStart(2, '0')}`
      saveLessonResult(id, 'easy', 1, 0)
    }
    const awarded = checkAndAwardBadges()
    expect(awarded.some(b => b.id === 'badge_sieu_nhan')).toBe(true)
  })

  it('badge được lưu vào localStorage sau khi trao', () => {
    saveLessonResult('bai01', 'easy', 3, 0)
    checkAndAwardBadges()
    expect(hasBadge('badge_so_hoc')).toBe(true)
  })
})
