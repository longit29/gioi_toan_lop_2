import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Header from '../components/layout/Header'

vi.mock('../utils/progressStore', () => ({
  getTotalCoins: () => 0,
}))

function renderHeader(props = {}) {
  return render(
    <MemoryRouter>
      <Header muted={false} {...props} />
    </MemoryRouter>
  )
}

describe('Header — breadcrumbs', () => {
  it('hiển thị breadcrumb cuối cùng (current page)', () => {
    renderHeader({ breadcrumbs: ['Lớp 2', 'Tiếng Việt', 'Chính tả s/x'] })
    expect(screen.getByText('Chính tả s/x')).toBeTruthy()
  })

  it('hiển thị path phía trên breadcrumb hiện tại', () => {
    renderHeader({ breadcrumbs: ['Lớp 2', 'Tiếng Việt', 'Chính tả s/x'] })
    // "Lớp 2 › Tiếng Việt" should appear as path
    const path = screen.getByText(/Lớp 2/)
    expect(path.textContent).toMatch(/Tiếng Việt/)
  })

  it('breadcrumb 1 phần tử: chỉ hiện current, không có separator', () => {
    renderHeader({ breadcrumbs: ['Lớp 2'] })
    expect(screen.getByText('Lớp 2')).toBeTruthy()
    expect(screen.queryByText(/›/)).toBeNull()
  })

  it('không có breadcrumbs: fallback về title prop', () => {
    renderHeader({ title: 'Tiêu đề tùy chỉnh' })
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('Tiêu đề tùy chỉnh')
  })

  it('không có breadcrumbs và không có title: fallback về default', () => {
    renderHeader({})
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBeTruthy()
  })
})
