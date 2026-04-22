import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import LevelSelect from '../pages/LevelSelect'

vi.mock('../hooks/useSound', () => ({
  useSound: () => ({ play: vi.fn(), muted: false, toggleMute: vi.fn() }),
}))

vi.mock('../utils/progressStore', () => ({
  getLessonStars: () => 0,
  isLessonUnlocked: () => true,
  getBestStars: () => 0,
  getTotalCoins: () => 0,
}))

function renderLevel(lessonId) {
  return render(
    <MemoryRouter initialEntries={[`/level/${lessonId}`]}>
      <Routes>
        <Route path="/level/:lessonId" element={<LevelSelect />} />
      </Routes>
    </MemoryRouter>
  )
}

describe('LevelSelect — mô tả cấp độ Khó', () => {
  beforeEach(() => localStorage.clear())

  it('môn Toán: hiển thị "siêu nhân toán" ở cấp Khó', () => {
    renderLevel('bai01')
    expect(screen.getByText(/siêu nhân toán/i)).toBeTruthy()
  })

  it('môn Tiếng Việt: không hiển thị "toán" trong mô tả cấp Khó', () => {
    renderLevel('tv01')
    const hardDesc = screen.getByText(/siêu nhân/i)
    expect(hardDesc.textContent.toLowerCase()).not.toContain('toán')
  })

  it('môn Tiếng Việt: hiển thị "tiếng việt" trong mô tả cấp Khó', () => {
    renderLevel('tv01')
    expect(screen.getByText(/siêu nhân tiếng việt/i)).toBeTruthy()
  })
})
