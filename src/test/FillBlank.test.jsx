import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import FillBlank from '../components/game/FillBlank'

const numericQuestion = {
  id: 'b01e001',
  type: 'fill_blank',
  question: '5 + 3 = __',
  answer: '8',
  hint: '',
}

const textQuestion = {
  id: 'tv01e001',
  type: 'fill_blank',
  question: 'Điền s hoặc x: ___ách vở bé mang đến trường',
  answer: 's',
  hint: '',
}

describe('FillBlank — numeric question', () => {
  it('shows "Nhập số..." placeholder', () => {
    render(<FillBlank question={numericQuestion} onAnswer={() => {}} showFeedback={false} selectedAnswer={null} />)
    expect(screen.getByPlaceholderText('Nhập số...')).toBeTruthy()
  })

  it('uses numeric inputMode', () => {
    render(<FillBlank question={numericQuestion} onAnswer={() => {}} showFeedback={false} selectedAnswer={null} />)
    expect(screen.getByRole('textbox').getAttribute('inputmode')).toBe('numeric')
  })
})

describe('FillBlank — case-insensitive feedback', () => {
  const textQ = { id: 'tv01e001', type: 'fill_blank', question: 'Điền s/x: ___ách', answer: 's', hint: '' }

  it('trả lời "S" khi đáp án "s" → hiển thị ĐÚNG (border green)', () => {
    const { container } = render(
      <FillBlank question={textQ} onAnswer={() => {}} showFeedback={true} selectedAnswer="S" />
    )
    const input = container.querySelector('input')
    expect(input.className).toMatch(/green/)
  })

  it('trả lời "s" khi đáp án "s" → hiển thị ĐÚNG', () => {
    const { container } = render(
      <FillBlank question={textQ} onAnswer={() => {}} showFeedback={true} selectedAnswer="s" />
    )
    const input = container.querySelector('input')
    expect(input.className).toMatch(/green/)
  })

  it('trả lời "x" khi đáp án "s" → hiển thị SAI (border red)', () => {
    const { container } = render(
      <FillBlank question={textQ} onAnswer={() => {}} showFeedback={true} selectedAnswer="x" />
    )
    const input = container.querySelector('input')
    expect(input.className).toMatch(/red/)
  })
})

describe('FillBlank — text/Vietnamese question', () => {
  it('shows "Nhập chữ..." placeholder', () => {
    render(<FillBlank question={textQuestion} onAnswer={() => {}} showFeedback={false} selectedAnswer={null} />)
    expect(screen.getByPlaceholderText('Nhập chữ...')).toBeTruthy()
  })

  it('uses text inputMode', () => {
    render(<FillBlank question={textQuestion} onAnswer={() => {}} showFeedback={false} selectedAnswer={null} />)
    expect(screen.getByRole('textbox').getAttribute('inputmode')).toBe('text')
  })

  it('allows text characters', async () => {
    const { container } = render(<FillBlank question={textQuestion} onAnswer={() => {}} showFeedback={false} selectedAnswer={null} />)
    const input = container.querySelector('input')
    // The input should NOT restrict to numbers only
    // We verify by checking there's no numeric-only filter: type attribute is "text"
    expect(input.type).toBe('text')
    expect(input.getAttribute('inputmode')).toBe('text')
  })
})
