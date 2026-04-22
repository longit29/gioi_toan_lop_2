import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Home from '../pages/Home'

// Mock hooks that have side effects
vi.mock('../hooks/useSound', () => ({
  useSound: () => ({ play: vi.fn(), muted: false, toggleMute: vi.fn() }),
}))

// Minimal lesson metas for testing
const toanLessons = [
  { id: 'bai01', title: 'Số trong phạm vi 1000', icon: '🔢', color: '#FF6B6B', bgColor: '#FFE8E8' },
]

const tiengVietLessons = [
  { id: 'tv01', title: 'Chính tả s/x', icon: '✏️', color: '#E17055', bgColor: '#FFE8E0' },
]

function renderHome(lessons) {
  return render(
    <MemoryRouter>
      <Home lessons={lessons} />
    </MemoryRouter>
  )
}

describe('Home Header banner theo môn học', () => {
  beforeEach(() => localStorage.clear())

  it('Header hiển thị "Giỏi Toán" khi môn Toán', () => {
    renderHome(toanLessons)
    const h1 = screen.getByRole('heading', { level: 1 })
    expect(h1.textContent).toMatch(/Toán/i)
  })

  it('Header hiển thị "Tiếng Việt" khi môn Tiếng Việt', () => {
    renderHome(tiengVietLessons)
    const h1 = screen.getByRole('heading', { level: 1 })
    expect(h1.textContent).toMatch(/Tiếng Việt/i)
  })

  it('Header không hiển thị "Toán" khi môn Tiếng Việt', () => {
    renderHome(tiengVietLessons)
    const h1 = screen.getByRole('heading', { level: 1 })
    expect(h1.textContent).not.toMatch(/Toán/)
  })
})

describe('Home Header breadcrumbs', () => {
  beforeEach(() => localStorage.clear())

  it('breadcrumb Toán: hiển thị "Lớp 2" và "Toán"', () => {
    renderHome(toanLessons)
    const h1 = screen.getByRole('heading', { level: 1 })
    expect(h1.textContent).toMatch(/Lớp 2/)
    expect(h1.textContent).toMatch(/Toán/)
  })

  it('breadcrumb Tiếng Việt: hiển thị "Lớp 2" và "Tiếng Việt"', () => {
    renderHome(tiengVietLessons)
    const h1 = screen.getByRole('heading', { level: 1 })
    expect(h1.textContent).toMatch(/Lớp 2/)
    expect(h1.textContent).toMatch(/Tiếng Việt/)
  })
})

describe('Home subtitle theo môn học', () => {
  beforeEach(() => localStorage.clear())

  it('subtitle hiển thị "Toán" khi môn Toán', () => {
    renderHome(toanLessons)
    const subtitle = screen.getByText(/nhau học/i)
    expect(subtitle.textContent).toMatch(/Toán/)
  })

  it('subtitle hiển thị "Tiếng Việt" khi môn Tiếng Việt', () => {
    renderHome(tiengVietLessons)
    const subtitle = screen.getByText(/nhau học/i)
    expect(subtitle.textContent).toMatch(/Tiếng Việt/)
  })

  it('subtitle không hiển thị "Toán" khi môn Tiếng Việt', () => {
    renderHome(tiengVietLessons)
    const subtitle = screen.getByText(/nhau học/i)
    expect(subtitle.textContent).not.toMatch(/Toán/)
  })
})
