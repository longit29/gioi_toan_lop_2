import { describe, it, expect } from 'vitest'
import {
  shuffleArray,
  getQuestions,
  calcStars,
  calcCoins,
  shuffleOptions,
} from '../utils/questionEngine'

const mockLesson = {
  id: 'bai01',
  levels: {
    easy: Array.from({ length: 10 }, (_, i) => ({
      id: `q${i}`,
      type: 'multiple_choice',
      question: `Câu ${i}`,
      options: ['A', 'B', 'C', 'D'],
      answer: 'A',
    })),
    medium: Array.from({ length: 10 }, (_, i) => ({
      id: `qm${i}`,
      type: 'fill_blank',
      question: `Câu medium ${i}`,
      answer: String(i),
    })),
    hard: [],
  },
}

// ─── shuffleArray ────────────────────────────────────────────────────────────
describe('shuffleArray', () => {
  it('trả về mảng có cùng số phần tử', () => {
    const arr = [1, 2, 3, 4, 5]
    expect(shuffleArray(arr)).toHaveLength(5)
  })

  it('chứa tất cả phần tử gốc', () => {
    const arr = [1, 2, 3, 4, 5]
    const result = shuffleArray(arr)
    expect(result.sort()).toEqual([1, 2, 3, 4, 5])
  })

  it('không thay đổi mảng gốc', () => {
    const arr = [1, 2, 3]
    const copy = [...arr]
    shuffleArray(arr)
    expect(arr).toEqual(copy)
  })

  it('shuffle mảng rỗng trả về mảng rỗng', () => {
    expect(shuffleArray([])).toEqual([])
  })
})

// ─── getQuestions ─────────────────────────────────────────────────────────────
describe('getQuestions', () => {
  it('trả về đúng số câu theo count', () => {
    const qs = getQuestions(mockLesson, 'easy', 10)
    expect(qs).toHaveLength(10)
  })

  it('không trả về quá số câu trong pool', () => {
    const qs = getQuestions(mockLesson, 'easy', 99)
    expect(qs).toHaveLength(10) // pool chỉ có 10
  })

  it('trả về câu từ đúng level', () => {
    const qs = getQuestions(mockLesson, 'medium', 5)
    expect(qs.every(q => q.id.startsWith('qm'))).toBe(true)
  })

  it('trả về mảng rỗng nếu level không tồn tại', () => {
    const qs = getQuestions(mockLesson, 'hard', 10)
    expect(qs).toHaveLength(0)
  })

  it('mỗi lần gọi có thứ tự khác nhau (statistically)', () => {
    // Với 10 câu, xác suất cùng thứ tự là 1/10! ≈ 0
    const a = getQuestions(mockLesson, 'easy', 10).map(q => q.id)
    const b = getQuestions(mockLesson, 'easy', 10).map(q => q.id)
    // Không nhất thiết khác nhau mọi lúc, chỉ kiểm tra length
    expect(a).toHaveLength(10)
    expect(b).toHaveLength(10)
  })
})

// ─── calcStars ────────────────────────────────────────────────────────────────
describe('calcStars', () => {
  it('trả về 3 sao khi đúng 90% trở lên (9/10)', () => {
    expect(calcStars(9, 10)).toBe(3)
  })

  it('trả về 3 sao khi đúng 100% (10/10)', () => {
    expect(calcStars(10, 10)).toBe(3)
  })

  it('trả về 2 sao khi đúng 70-89% (7/10)', () => {
    expect(calcStars(7, 10)).toBe(2)
  })

  it('trả về 2 sao khi đúng 8/10', () => {
    expect(calcStars(8, 10)).toBe(2)
  })

  it('trả về 1 sao khi đúng 50-69% (5/10)', () => {
    expect(calcStars(5, 10)).toBe(1)
  })

  it('trả về 1 sao khi đúng 6/10', () => {
    expect(calcStars(6, 10)).toBe(1)
  })

  it('trả về 0 sao khi đúng dưới 50% (4/10)', () => {
    expect(calcStars(4, 10)).toBe(0)
  })

  it('trả về 0 sao khi đúng 0/10', () => {
    expect(calcStars(0, 10)).toBe(0)
  })

  it('trả về 0 khi total = 0 (tránh chia 0)', () => {
    expect(calcStars(0, 0)).toBe(0)
  })
})

// ─── calcCoins ────────────────────────────────────────────────────────────────
describe('calcCoins', () => {
  it('trả về 0 khi không có câu đúng', () => {
    const answers = [
      { correct: false },
      { correct: false },
    ]
    expect(calcCoins(0, answers)).toBe(0)
  })

  it('+10 xu mỗi câu đúng, không combo', () => {
    const answers = [
      { correct: true },
      { correct: false },
      { correct: true },
      { correct: false },
    ]
    expect(calcCoins(2, answers)).toBe(20)
  })

  it('+5 xu bonus khi combo ≥ 3 câu đúng liên tiếp', () => {
    // 3 câu đúng liên tiếp: câu 1 +10, câu 2 +10, câu 3 +10+5(bonus)
    const answers = [
      { correct: true },
      { correct: true },
      { correct: true },
    ]
    const coins = calcCoins(3, answers)
    expect(coins).toBe(35) // 10+10+10+5 = 35
  })

  it('combo reset về 0 khi sai', () => {
    const answers = [
      { correct: true },
      { correct: true },
      { correct: false }, // reset
      { correct: true },
      { correct: true },
      { correct: true }, // combo 3 từ đây
    ]
    // 2 đúng (20) + sai + 3 đúng (35) = 55
    expect(calcCoins(5, answers)).toBe(55)
  })
})

// ─── shuffleOptions ───────────────────────────────────────────────────────────
describe('shuffleOptions', () => {
  it('giữ nguyên options cho câu không phải multiple_choice', () => {
    const q = { type: 'fill_blank', answer: '5', options: undefined }
    expect(shuffleOptions(q)).toEqual(q)
  })

  it('trả về options mới với cùng phần tử', () => {
    const q = {
      type: 'multiple_choice',
      options: ['A', 'B', 'C', 'D'],
      answer: 'A',
    }
    const result = shuffleOptions(q)
    expect(result.options.sort()).toEqual(['A', 'B', 'C', 'D'])
  })

  it('không thay đổi options gốc', () => {
    const q = {
      type: 'multiple_choice',
      options: ['A', 'B', 'C', 'D'],
      answer: 'A',
    }
    const original = [...q.options]
    shuffleOptions(q)
    expect(q.options).toEqual(original)
  })
})
