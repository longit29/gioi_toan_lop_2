import { useRef, useEffect, useCallback } from 'react'

/**
 * useTouchDrag — cross-platform touch drag-and-drop for iOS/Android.
 *
 * Draggable elements must have onTouchStart={e => touchStart(e, item, from)}.
 * Drop zones must have data-drop-zone="zoneId" attribute.
 * onDrop(item, from, zoneId) is called when an item is dropped on a zone.
 */
export default function useTouchDrag({ onDrop, disabled = false }) {
  const dragState = useRef(null)
  const ghostRef = useRef(null)
  const onDropRef = useRef(onDrop)

  useEffect(() => {
    onDropRef.current = onDrop
  }, [onDrop])

  const cleanup = useCallback(() => {
    if (ghostRef.current) {
      ghostRef.current.remove()
      ghostRef.current = null
    }
    document.querySelectorAll('.drag-over').forEach(el =>
      el.classList.remove('drag-over')
    )
    dragState.current = null
  }, [])

  const touchStart = useCallback((e, item, from) => {
    if (disabled) return
    const touch = e.touches[0]
    const target = e.currentTarget
    const rect = target.getBoundingClientRect()

    dragState.current = {
      item,
      from,
      offsetX: touch.clientX - rect.left,
      offsetY: touch.clientY - rect.top,
    }

    const ghost = target.cloneNode(true)
    ghost.style.cssText = `
      position: fixed;
      left: ${rect.left}px;
      top: ${rect.top}px;
      width: ${rect.width}px;
      height: ${rect.height}px;
      opacity: 0.85;
      pointer-events: none;
      z-index: 9999;
      transform: scale(1.08);
      box-shadow: 0 8px 24px rgba(0,0,0,0.18);
      border-radius: 12px;
      transition: none;
    `
    document.body.appendChild(ghost)
    ghostRef.current = ghost

    target.style.opacity = '0.3'
    dragState.current.sourceEl = target
  }, [disabled])

  useEffect(() => {
    function onTouchMove(e) {
      if (!dragState.current || !ghostRef.current) return
      e.preventDefault()

      const touch = e.touches[0]
      const { offsetX, offsetY } = dragState.current
      ghostRef.current.style.left = `${touch.clientX - offsetX}px`
      ghostRef.current.style.top = `${touch.clientY - offsetY}px`

      // Find drop zone under finger
      ghostRef.current.style.display = 'none'
      const elBelow = document.elementFromPoint(touch.clientX, touch.clientY)
      ghostRef.current.style.display = ''

      document.querySelectorAll('.drag-over').forEach(el =>
        el.classList.remove('drag-over')
      )
      if (elBelow) {
        const zone = elBelow.closest('[data-drop-zone]')
        if (zone) zone.classList.add('drag-over')
      }
    }

    function onTouchEnd(e) {
      if (!dragState.current) return
      const { item, from, sourceEl } = dragState.current

      // Restore source opacity
      if (sourceEl) sourceEl.style.opacity = ''

      const touch = e.changedTouches[0]
      if (ghostRef.current) ghostRef.current.style.display = 'none'
      const elBelow = document.elementFromPoint(touch.clientX, touch.clientY)

      let dropped = false
      if (elBelow) {
        const zone = elBelow.closest('[data-drop-zone]')
        if (zone) {
          const zoneId = zone.getAttribute('data-drop-zone')
          onDropRef.current(item, from, zoneId)
          dropped = true
        }
      }

      cleanup()
      // If not dropped on a zone, nothing happens (item stays where it was)
      void dropped
    }

    document.addEventListener('touchmove', onTouchMove, { passive: false })
    document.addEventListener('touchend', onTouchEnd)

    return () => {
      document.removeEventListener('touchmove', onTouchMove)
      document.removeEventListener('touchend', onTouchEnd)
      cleanup()
    }
  }, [cleanup])

  return { touchStart }
}
