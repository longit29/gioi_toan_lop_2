import { describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useGame } from '../hooks/useGame'

const mockQuestions = [
  { id: 'q1', type: 'multiple_choice', question: 'Q1', options: ['A','B'], answer: 'A' },
  { id: 'q2', type: 'fill_blank', question: 'Q2', answer: '42' },
  { id: 'q3', type: 'true_false', question: 'Q3', answer: 'true' },
]

describe('useGame hook', () => {
  it('bắt đầu tại câu đầu tiên', () => {
    const { result } = renderHook(() => useGame(mockQuestions))
    expect(result.current.currentIndex).toBe(0)
    expect(result.current.currentQuestion.id).toBe('q1')
  })

  it('showFeedback = false ban đầu', () => {
    const { result } = renderHook(() => useGame(mockQuestions))
    expect(result.current.showFeedback).toBe(false)
  })

  it('isComplete = false ban đầu', () => {
    const { result } = renderHook(() => useGame(mockQuestions))
    expect(result.current.isComplete).toBe(false)
  })

  it('submitAnswer đúng → showFeedback = true, answer correct = true', () => {
    const { result } = renderHook(() => useGame(mockQuestions))
    act(() => { result.current.submitAnswer('A') })
    expect(result.current.showFeedback).toBe(true)
    expect(result.current.answers[0].correct).toBe(true)
  })

  it('submitAnswer sai → answer correct = false', () => {
    const { result } = renderHook(() => useGame(mockQuestions))
    act(() => { result.current.submitAnswer('B') })
    expect(result.current.answers[0].correct).toBe(false)
  })

  it('nextQuestion chuyển sang câu tiếp theo', () => {
    const { result } = renderHook(() => useGame(mockQuestions))
    act(() => { result.current.submitAnswer('A') })
    act(() => { result.current.nextQuestion() })
    expect(result.current.currentIndex).toBe(1)
    expect(result.current.showFeedback).toBe(false)
  })

  it('không submit khi đang showFeedback', () => {
    const { result } = renderHook(() => useGame(mockQuestions))
    act(() => { result.current.submitAnswer('A') })
    const answersBefore = result.current.answers.length
    act(() => { result.current.submitAnswer('B') }) // bị ignore
    expect(result.current.answers.length).toBe(answersBefore)
  })

  it('isComplete = true sau khi trả lời hết', () => {
    const { result } = renderHook(() => useGame(mockQuestions))
    act(() => { result.current.submitAnswer('A') })
    act(() => { result.current.nextQuestion() })
    act(() => { result.current.submitAnswer('42') })
    act(() => { result.current.nextQuestion() })
    act(() => { result.current.submitAnswer('true') })
    act(() => { result.current.nextQuestion() })
    expect(result.current.isComplete).toBe(true)
  })

  it('tính stars đúng: 3/3 → 3 sao', () => {
    const { result } = renderHook(() => useGame(mockQuestions))
    act(() => { result.current.submitAnswer('A') })
    act(() => { result.current.nextQuestion() })
    act(() => { result.current.submitAnswer('42') })
    act(() => { result.current.nextQuestion() })
    act(() => { result.current.submitAnswer('true') })
    act(() => { result.current.nextQuestion() })
    expect(result.current.stars).toBe(3)
  })

  it('tính stars đúng: 0/3 → 0 sao', () => {
    const { result } = renderHook(() => useGame(mockQuestions))
    act(() => { result.current.submitAnswer('WRONG') })
    act(() => { result.current.nextQuestion() })
    act(() => { result.current.submitAnswer('WRONG') })
    act(() => { result.current.nextQuestion() })
    act(() => { result.current.submitAnswer('WRONG') })
    act(() => { result.current.nextQuestion() })
    expect(result.current.stars).toBe(0)
  })

  it('fill_blank chữ: "S" và "s" được tính là đúng (case-insensitive)', () => {
    const textQ = [{ id: 'tv1', type: 'fill_blank', question: 'Điền s/x: ___ách', answer: 's' }]
    const { result } = renderHook(() => useGame(textQ))
    act(() => { result.current.submitAnswer('S') }) // mobile auto-capitalize
    expect(result.current.answers[0].correct).toBe(true)
  })

  it('fill_blank chữ: "X" và "x" được tính là đúng (case-insensitive)', () => {
    const textQ = [{ id: 'tv2', type: 'fill_blank', question: 'Điền s/x: ___e', answer: 'x' }]
    const { result } = renderHook(() => useGame(textQ))
    act(() => { result.current.submitAnswer('X') })
    expect(result.current.answers[0].correct).toBe(true)
  })

  it('fill_blank số: vẫn hoạt động đúng sau khi fix case-insensitive', () => {
    const numQ = [{ id: 'n1', type: 'fill_blank', question: '5 + 3 = __', answer: '8' }]
    const { result } = renderHook(() => useGame(numQ))
    act(() => { result.current.submitAnswer('8') })
    expect(result.current.answers[0].correct).toBe(true)
  })

  it('drag_drop so sánh mảng đúng', () => {
    const dragQ = [{ id: 'dq1', type: 'drag_drop', question: 'Sort', items: ['B','A'], answer: ['A','B'] }]
    const { result } = renderHook(() => useGame(dragQ))
    act(() => { result.current.submitAnswer(['A', 'B']) })
    expect(result.current.answers[0].correct).toBe(true)
  })

  it('drag_drop sai thứ tự → incorrect', () => {
    const dragQ = [{ id: 'dq2', type: 'drag_drop', question: 'Sort', items: ['B','A'], answer: ['A','B'] }]
    const { result } = renderHook(() => useGame(dragQ))
    act(() => { result.current.submitAnswer(['B', 'A']) })
    expect(result.current.answers[0].correct).toBe(false)
  })
})
