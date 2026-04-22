import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import DragDrop from '../components/game/DragDrop'

const question = {
  id: 'tv01d001',
  type: 'drag_drop',
  question: 'Sắp xếp thành câu đúng',
  items: ['sách', 'vở', 'bút'],
  answer: ['bút', 'sách', 'vở'],
  hint: '',
}

function renderDragDrop(overrides = {}) {
  const onAnswer = vi.fn()
  const { container } = render(
    <DragDrop question={question} onAnswer={onAnswer} showFeedback={false} selectedAnswer={null} {...overrides} />
  )
  return { container, onAnswer }
}

// Helper: simulate a drag from source element to target element
function drag(source, target) {
  fireEvent.dragStart(source)
  fireEvent.dragOver(target)
  fireEvent.drop(target)
}

describe('DragDrop — reorder slots', () => {
  it('kéo item từ pool vào slot trống', () => {
    const { container } = renderDragDrop()
    const poolItems = container.querySelectorAll('.drag-item')
    const slots = container.querySelectorAll('.drop-zone')

    // Drag first pool item ("sách") into slot 0
    fireEvent.dragStart(poolItems[0])
    fireEvent.dragOver(slots[0])
    fireEvent.drop(slots[0])

    expect(slots[0].textContent).toContain('sách')
  })

  it('kéo item từ slot sang slot khác → swap (không về pool)', () => {
    const { container } = renderDragDrop()
    const poolItems = container.querySelectorAll('.drag-item')
    const slots = container.querySelectorAll('.drop-zone')

    // Fill slot 0 with "sách", slot 1 with "vở"
    fireEvent.dragStart(poolItems[0]) // "sách"
    fireEvent.dragOver(slots[0])
    fireEvent.drop(slots[0])

    const poolItems2 = container.querySelectorAll('.drag-item')
    const voBallItem = Array.from(poolItems2).find(el => el.textContent === 'vở')
    fireEvent.dragStart(voBallItem)
    fireEvent.dragOver(slots[1])
    fireEvent.drop(slots[1])

    // Now swap: drag "sách" from slot 0 to slot 1
    const sachInSlot = slots[0].querySelector('.drag-item')
    fireEvent.dragStart(sachInSlot) // from=0
    fireEvent.dragOver(slots[1])
    fireEvent.drop(slots[1])         // slotIndex=1

    // After swap: slot 1 should have "sách", slot 0 should have "vở"
    expect(slots[1].textContent).toContain('sách')
    expect(slots[0].textContent).toContain('vở')

    // "vở" must NOT appear in the pool — it should be in slot 0
    const poolZone = container.querySelector('.bg-gray-100')
    expect(poolZone.textContent).not.toContain('vở')
  })

  it('kéo item từ slot sang slot khác → pool không thay đổi số lượng', () => {
    const { container } = renderDragDrop()

    // Fill slot 0
    let pool = container.querySelectorAll('.bg-gray-100 .drag-item')
    let slots = container.querySelectorAll('.drop-zone')
    fireEvent.dragStart(pool[0])
    fireEvent.dragOver(slots[0])
    fireEvent.drop(slots[0])

    // Fill slot 1
    pool = container.querySelectorAll('.bg-gray-100 .drag-item')
    slots = container.querySelectorAll('.drop-zone')
    fireEvent.dragStart(pool[0])
    fireEvent.dragOver(slots[1])
    fireEvent.drop(slots[1])

    const poolBefore = container.querySelectorAll('.bg-gray-100 .drag-item').length

    // Swap slot 0 and slot 1 (re-query fresh DOM)
    slots = container.querySelectorAll('.drop-zone')
    const itemInSlot0 = slots[0].querySelector('.drag-item')
    fireEvent.dragStart(itemInSlot0)
    fireEvent.dragOver(slots[1])
    fireEvent.drop(slots[1])

    const poolAfter = container.querySelectorAll('.bg-gray-100 .drag-item').length

    // Pool size must not change when swapping between slots
    expect(poolAfter).toBe(poolBefore)
  })
})
