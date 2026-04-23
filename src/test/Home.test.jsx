import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'

vi.mock('../hooks/useSound', () => ({
  useSound: () => ({ play: vi.fn(), muted: false, toggleMute: vi.fn() }),
}))

vi.mock('../utils/progressStore', () => ({
  isLessonUnlocked: () => true,
  getBestStars: () => 0,
  getTotalCoins: () => 0,
}))

// Render Home with grade + subject via route params
function renderHome(subject, grade = 'lop2') {
  return render(
    <MemoryRouter initialEntries={[`/${grade}/${subject}`]}>
      <Routes>
        <Route path="/:grade/toan" element={<Home subject="toan" />} />
        <Route path="/:grade/tiengviet" element={<Home subject="tiengviet" />} />
      </Routes>
    </MemoryRouter>
  )
}

describe('Home Header banner theo môn học', () => {
  it('Header hiển thị "Toán" khi môn Toán', () => {
    renderHome('toan')
    const h1 = screen.getByRole('heading', { level: 1 })
    expect(h1.textContent).toMatch(/Toán/i)
  })

  it('Header hiển thị "Tiếng Việt" khi môn Tiếng Việt', () => {
    renderHome('tiengviet')
    const h1 = screen.getByRole('heading', { level: 1 })
    expect(h1.textContent).toMatch(/Tiếng Việt/i)
  })

  it('Header không hiển thị "Toán" khi môn Tiếng Việt', () => {
    renderHome('tiengviet')
    const h1 = screen.getByRole('heading', { level: 1 })
    expect(h1.textContent).not.toMatch(/Lớp 2 › Toán/)
  })
})

describe('Home Header breadcrumbs', () => {
  it('breadcrumb Toán: hiển thị "Lớp 2" và "Toán"', () => {
    renderHome('toan')
    const h1 = screen.getByRole('heading', { level: 1 })
    expect(h1.textContent).toMatch(/Lớp 2/)
    expect(h1.textContent).toMatch(/Toán/)
  })

  it('breadcrumb Tiếng Việt: hiển thị "Lớp 2" và "Tiếng Việt"', () => {
    renderHome('tiengviet')
    const h1 = screen.getByRole('heading', { level: 1 })
    expect(h1.textContent).toMatch(/Lớp 2/)
    expect(h1.textContent).toMatch(/Tiếng Việt/)
  })
})

describe('Home subtitle theo môn học', () => {
  it('subtitle hiển thị "Toán" khi môn Toán', () => {
    renderHome('toan')
    const subtitle = screen.getByText(/nhau học/i)
    expect(subtitle.textContent).toMatch(/Toán/)
  })

  it('subtitle hiển thị "Tiếng Việt" khi môn Tiếng Việt', () => {
    renderHome('tiengviet')
    const subtitle = screen.getByText(/nhau học/i)
    expect(subtitle.textContent).toMatch(/Tiếng Việt/)
  })

  it('subtitle không hiển thị "Toán" khi môn Tiếng Việt', () => {
    renderHome('tiengviet')
    const subtitle = screen.getByText(/nhau học/i)
    expect(subtitle.textContent).not.toMatch(/Toán/)
  })
})
