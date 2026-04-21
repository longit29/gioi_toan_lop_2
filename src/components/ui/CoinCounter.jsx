import { useState, useEffect, useRef } from 'react'

export default function CoinCounter({ coins, showDelta = false, delta = 0 }) {
  const [displayDelta, setDisplayDelta] = useState(null)
  const prevCoins = useRef(coins)

  useEffect(() => {
    if (showDelta && delta > 0) {
      setDisplayDelta(delta)
      const t = setTimeout(() => setDisplayDelta(null), 900)
      return () => clearTimeout(t)
    }
  }, [coins, delta, showDelta])

  return (
    <div className="relative flex items-center gap-1 bg-yellow-100 border-2 border-yellow-300 rounded-full px-3 py-1">
      <span className="text-xl">🪙</span>
      <span className="font-extrabold text-yellow-700 text-sm">{coins}</span>
      {displayDelta && (
        <span
          className="absolute -top-6 left-1/2 -translate-x-1/2 text-yellow-600 font-bold text-sm coin-up pointer-events-none"
        >
          +{displayDelta}
        </span>
      )}
    </div>
  )
}
