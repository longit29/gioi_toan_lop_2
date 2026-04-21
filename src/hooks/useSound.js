import { useRef, useCallback, useState, useEffect } from 'react'

// Sound URLs using free CDN sounds (will be replaced with local files if available)
const SOUNDS = {
  correct: '/sounds/correct.mp3',
  wrong: '/sounds/wrong.mp3',
  levelup: '/sounds/levelup.mp3',
  coin: '/sounds/coin.mp3',
  click: '/sounds/click.mp3',
}

export function useSound() {
  const [muted, setMuted] = useState(() => {
    try { return localStorage.getItem('sound_muted') === 'true' } catch { return false }
  })
  const audioRefs = useRef({})

  const play = useCallback((name) => {
    if (muted) return
    try {
      const src = SOUNDS[name]
      if (!src) return
      // Reuse or create Audio element
      if (!audioRefs.current[name]) {
        audioRefs.current[name] = new Audio(src)
      }
      const audio = audioRefs.current[name]
      audio.currentTime = 0
      audio.play().catch(() => {}) // Ignore autoplay block
    } catch {
      // Ignore audio errors
    }
  }, [muted])

  const toggleMute = useCallback(() => {
    setMuted(prev => {
      const next = !prev
      try { localStorage.setItem('sound_muted', String(next)) } catch {}
      return next
    })
  }, [])

  return { play, muted, toggleMute }
}
