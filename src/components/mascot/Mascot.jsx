import { useEffect, useState } from 'react'

// Simple SVG rabbit mascot
function RabbitSVG({ mood }) {
  const eyeY = mood === 'sad' ? 58 : 55
  const mouthPath = mood === 'happy'
    ? 'M 42 75 Q 50 82 58 75'     // smile
    : mood === 'sad'
    ? 'M 42 80 Q 50 73 58 80'     // frown
    : 'M 44 75 L 56 75'            // neutral

  const blushOpacity = mood === 'happy' ? 0.4 : 0

  return (
    <svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
      {/* Ears */}
      <ellipse cx="32" cy="28" rx="10" ry="22" fill="#f9c8d4" />
      <ellipse cx="68" cy="28" rx="10" ry="22" fill="#f9c8d4" />
      <ellipse cx="32" cy="28" rx="6" ry="17" fill="#f4a0b5" />
      <ellipse cx="68" cy="28" rx="6" ry="17" fill="#f4a0b5" />
      {/* Head */}
      <ellipse cx="50" cy="62" rx="28" ry="26" fill="#fff5f7" />
      {/* Eyes */}
      <circle cx="40" cy={eyeY} r="5" fill="#333" />
      <circle cx="60" cy={eyeY} r="5" fill="#333" />
      <circle cx="42" cy={eyeY - 2} r="2" fill="white" />
      <circle cx="62" cy={eyeY - 2} r="2" fill="white" />
      {/* Blushing */}
      <ellipse cx="35" cy="67" rx="7" ry="4" fill="#f4a0b5" opacity={blushOpacity} />
      <ellipse cx="65" cy="67" rx="7" ry="4" fill="#f4a0b5" opacity={blushOpacity} />
      {/* Nose */}
      <ellipse cx="50" cy="70" rx="3" ry="2" fill="#f4a0b5" />
      {/* Mouth */}
      <path d={mouthPath} stroke="#c0697f" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* Body */}
      <ellipse cx="50" cy="100" rx="22" ry="18" fill="#fff5f7" />
      {/* Arms */}
      <ellipse cx="27" cy="96" rx="7" ry="12" fill="#fff5f7" transform="rotate(-20 27 96)" />
      <ellipse cx="73" cy="96" rx="7" ry="12" fill="#fff5f7" transform="rotate(20 73 96)" />
    </svg>
  )
}

export default function Mascot({ mood = 'idle', size = 120 }) {
  const [animClass, setAnimClass] = useState('')

  useEffect(() => {
    if (mood === 'happy') {
      setAnimClass('jump')
      const t = setTimeout(() => setAnimClass('float'), 550)
      return () => clearTimeout(t)
    } else if (mood === 'sad') {
      setAnimClass('wobble')
      const t = setTimeout(() => setAnimClass(''), 450)
      return () => clearTimeout(t)
    } else {
      setAnimClass('float')
    }
  }, [mood])

  return (
    <div
      className={`inline-block ${animClass}`}
      style={{ width: size, height: size }}
    >
      <RabbitSVG mood={mood} />
    </div>
  )
}
