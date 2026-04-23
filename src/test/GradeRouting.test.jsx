/**
 * Tests for lop4/lop5 routing — coverage gap vì Home và LevelSelect chỉ test lop2.
 * Đảm bảo grade param được đọc đúng và breadcrumb hiển thị "Lớp 4" / "Lớp 5".
 */
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import LevelSelect from '../pages/LevelSelect'

vi.mock('../hooks/useSound', () => ({
  useSound: () => ({ play: vi.fn(), muted: false, toggleMute: vi.fn() }),
}))

vi.mock('../utils/progressStore', () => ({
  isLessonUnlocked: () => true,
  getBestStars: () => 0,
  getTotalCoins: () => 0,
  getLessonStars: () => 0,
}))

function renderHome(grade, subject) {
  return render(
    <MemoryRouter initialEntries={[`/${grade}/${subject}`]}>
      <Routes>
        <Route path="/:grade/toan" element={<Home subject="toan" />} />
        <Route path="/:grade/tiengviet" element={<Home subject="tiengviet" />} />
      </Routes>
    </MemoryRouter>
  )
}

function renderLevel(grade, lessonId) {
  return render(
    <MemoryRouter initialEntries={[`/${grade}/level/${lessonId}`]}>
      <Routes>
        <Route path="/:grade/level/:lessonId" element={<LevelSelect />} />
      </Routes>
    </MemoryRouter>
  )
}

// ─── Home — lop4 ──────────────────────────────────────────────────────────────
describe('Home — lop4', () => {
  it('breadcrumb hiển thị "Lớp 4" khi grade=lop4, môn Toán', () => {
    renderHome('lop4', 'toan')
    const h1 = screen.getByRole('heading', { level: 1 })
    expect(h1.textContent).toMatch(/Lớp 4/)
    expect(h1.textContent).toMatch(/Toán/)
  })

  it('breadcrumb hiển thị "Lớp 4" khi grade=lop4, môn Tiếng Việt', () => {
    renderHome('lop4', 'tiengviet')
    const h1 = screen.getByRole('heading', { level: 1 })
    expect(h1.textContent).toMatch(/Lớp 4/)
    expect(h1.textContent).toMatch(/Tiếng Việt/)
  })

  it('subtitle hiển thị "Toán" khi grade=lop4, môn Toán', () => {
    renderHome('lop4', 'toan')
    const subtitle = screen.getByText(/nhau học/i)
    expect(subtitle.textContent).toMatch(/Toán/)
  })

  it('subtitle hiển thị "Tiếng Việt" khi grade=lop4, môn Tiếng Việt', () => {
    renderHome('lop4', 'tiengviet')
    const subtitle = screen.getByText(/nhau học/i)
    expect(subtitle.textContent).toMatch(/Tiếng Việt/)
  })

  it('hiển thị đúng số bài (14 bài) cho lop4/toan', () => {
    renderHome('lop4', 'toan')
    // 14 bài thì phải có ít nhất 14 lesson card
    const cards = screen.getAllByRole('button')
    expect(cards.length).toBeGreaterThanOrEqual(14)
  })
})

// ─── Home — lop5 ──────────────────────────────────────────────────────────────
describe('Home — lop5', () => {
  it('breadcrumb hiển thị "Lớp 5" khi grade=lop5, môn Toán', () => {
    renderHome('lop5', 'toan')
    const h1 = screen.getByRole('heading', { level: 1 })
    expect(h1.textContent).toMatch(/Lớp 5/)
    expect(h1.textContent).toMatch(/Toán/)
  })

  it('breadcrumb hiển thị "Lớp 5" khi grade=lop5, môn Tiếng Việt', () => {
    renderHome('lop5', 'tiengviet')
    const h1 = screen.getByRole('heading', { level: 1 })
    expect(h1.textContent).toMatch(/Lớp 5/)
    expect(h1.textContent).toMatch(/Tiếng Việt/)
  })

  it('không hiển thị "Lớp 2" hay "Lớp 4" trong breadcrumb khi grade=lop5', () => {
    renderHome('lop5', 'toan')
    const h1 = screen.getByRole('heading', { level: 1 })
    expect(h1.textContent).not.toMatch(/Lớp 2/)
    expect(h1.textContent).not.toMatch(/Lớp 4/)
  })

  it('hiển thị đúng số bài (14 bài) cho lop5/tiengviet', () => {
    renderHome('lop5', 'tiengviet')
    const cards = screen.getAllByRole('button')
    expect(cards.length).toBeGreaterThanOrEqual(14)
  })
})

// ─── LevelSelect — lop4 ────────────────────────────────────────────────────────
describe('LevelSelect — lop4 breadcrumbs', () => {
  it('Toán lớp 4: breadcrumb hiển thị "Lớp 4" và "Toán"', () => {
    renderLevel('lop4', 'bai01')
    const h1 = screen.getByRole('heading', { level: 1 })
    expect(h1.textContent).toMatch(/Lớp 4/)
    expect(h1.textContent).toMatch(/Toán/)
  })

  it('Tiếng Việt lớp 4: breadcrumb hiển thị "Lớp 4" và "Tiếng Việt"', () => {
    renderLevel('lop4', 'tv01')
    const h1 = screen.getByRole('heading', { level: 1 })
    expect(h1.textContent).toMatch(/Lớp 4/)
    expect(h1.textContent).toMatch(/Tiếng Việt/)
  })
})

// ─── LevelSelect — lop5 ────────────────────────────────────────────────────────
describe('LevelSelect — lop5 breadcrumbs', () => {
  it('Toán lớp 5: breadcrumb hiển thị "Lớp 5" và "Toán"', () => {
    renderLevel('lop5', 'bai01')
    const h1 = screen.getByRole('heading', { level: 1 })
    expect(h1.textContent).toMatch(/Lớp 5/)
    expect(h1.textContent).toMatch(/Toán/)
  })

  it('Tiếng Việt lớp 5: breadcrumb hiển thị "Lớp 5" và "Tiếng Việt"', () => {
    renderLevel('lop5', 'tv01')
    const h1 = screen.getByRole('heading', { level: 1 })
    expect(h1.textContent).toMatch(/Lớp 5/)
    expect(h1.textContent).toMatch(/Tiếng Việt/)
  })
})
