import { useState, useEffect, useRef, useCallback } from 'react'
import useTouchDrag from '../../hooks/useTouchDrag'

/**
 * WordMatch — kéo từ cột trái thả vào slot cột phải để nối cặp.
 * question.pairs: [["from1","to1"], ["from2","to2"], ...]
 * onAnswer(matchedValues) — mảng các giá trị bên phải theo đúng thứ tự cột trái.
 */
export default function WordMatch({ question, onAnswer, showFeedback, selectedAnswer }) {
  const rightValues = question.pairs.map(p => p[1])
  const [slots, setSlots] = useState(Array(question.pairs.length).fill(null))
  const [pool, setPool] = useState(() => shuffle([...rightValues]))
  const dragItem = useRef(null)
  const dragFrom = useRef(null) // 'pool' | slot index

  useEffect(() => {
    setSlots(Array(question.pairs.length).fill(null))
    setPool(shuffle([...rightValues]))
  }, [question.id])

  function handleDragStart(item, from) {
    dragItem.current = item
    dragFrom.current = from
  }

  function dropOnSlot(item, from, slotIndex) {
    const nextSlots = [...slots]
    const displaced = nextSlots[slotIndex]
    nextSlots[slotIndex] = item
    if (typeof from === 'number' && from !== slotIndex) nextSlots[from] = null

    let nextPool = pool.filter(i => i !== item)
    if (displaced) nextPool = [...nextPool, displaced]
    if (typeof from === 'number' && displaced) nextPool = [...nextPool, displaced]

    setSlots(nextSlots)
    setPool(nextPool)
  }

  function dropOnPool(item, from) {
    if (typeof from !== 'number') return
    const nextSlots = [...slots]
    nextSlots[from] = null
    setSlots(nextSlots)
    setPool(prev => [...prev, item])
  }

  function handleDropOnSlot(slotIndex) {
    const item = dragItem.current
    const from = dragFrom.current
    if (!item) return
    dropOnSlot(item, from, slotIndex)
    dragItem.current = null
    dragFrom.current = null
  }

  function handleDropOnPool() {
    const item = dragItem.current
    const fromSlot = dragFrom.current
    if (!item || typeof fromSlot !== 'number') return
    dropOnPool(item, fromSlot)
    dragItem.current = null
    dragFrom.current = null
  }

  // Touch drag handler
  const handleTouchDrop = useCallback((item, from, zoneId) => {
    if (zoneId === 'pool') {
      dropOnPool(item, from)
    } else if (zoneId.startsWith('slot-')) {
      const slotIndex = parseInt(zoneId.split('-')[1], 10)
      dropOnSlot(item, from, slotIndex)
    }
  }, [slots, pool])

  const { touchStart } = useTouchDrag({ onDrop: handleTouchDrop, disabled: showFeedback })

  function handleSubmit() {
    if (slots.some(s => s === null)) return
    onAnswer(slots)
  }

  const allFilled = slots.every(s => s !== null)

  function slotColor(slot, i) {
    if (!showFeedback || slot === null) return slot ? 'border-purple-400 bg-purple-50 text-purple-700' : 'border-gray-300 bg-gray-50 text-gray-400'
    return slot === rightValues[i] ? 'border-green-400 bg-green-50 text-green-700' : 'border-red-400 bg-red-50 text-red-700'
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Pair rows */}
      <div className="space-y-3">
        {question.pairs.map(([left], i) => (
          <div key={i} className="flex items-center gap-3">
            {/* Left: fixed word */}
            <div className="flex-1 bg-blue-50 border-2 border-blue-300 rounded-xl px-4 py-3 text-center font-extrabold text-blue-700 text-base">
              {left}
            </div>
            <span className="text-gray-400 text-xl font-bold">↔</span>
            {/* Right: drop slot */}
            <div
              data-drop-zone={`slot-${i}`}
              className={`flex-1 min-h-[48px] rounded-xl border-dashed flex items-center justify-center font-extrabold text-base transition-all cursor-pointer ${slotColor(slots[i], i)}`}
              style={{ borderWidth: 3 }}
              onDragOver={e => { e.preventDefault(); e.currentTarget.classList.add('drag-over') }}
              onDragLeave={e => e.currentTarget.classList.remove('drag-over')}
              onDrop={e => { e.currentTarget.classList.remove('drag-over'); handleDropOnSlot(i) }}
            >
              {slots[i] ? (
                <span
                  draggable={!showFeedback}
                  onDragStart={() => handleDragStart(slots[i], i)}
                  onTouchStart={e => touchStart(e, slots[i], i)}
                  className="cursor-grab select-none"
                >
                  {slots[i]}
                </span>
              ) : (
                <span className="text-gray-300 text-sm">Thả vào đây</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Word pool */}
      {!showFeedback && (
        <div
          className="flex gap-2 flex-wrap justify-center p-3 bg-gray-100 rounded-2xl min-h-[52px]"
          data-drop-zone="pool"
          onDragOver={e => e.preventDefault()}
          onDrop={handleDropOnPool}
        >
          {pool.map((word, i) => (
            <span
              key={`pool-${word}-${i}`}
              draggable
              onDragStart={() => handleDragStart(word, 'pool')}
              onTouchStart={e => touchStart(e, word, 'pool')}
              className="drag-item bg-white border-2 border-purple-300 rounded-xl px-4 py-2
                font-extrabold text-base text-purple-700 shadow-sm hover:shadow cursor-grab select-none"
            >
              {word}
            </span>
          ))}
          {pool.length === 0 && (
            <span className="text-gray-400 text-sm self-center">Tất cả đã nối ✓</span>
          )}
        </div>
      )}

      {/* Show correct answer on wrong */}
      {showFeedback && selectedAnswer && JSON.stringify(selectedAnswer) !== JSON.stringify(rightValues) && (
        <div className="text-green-600 font-bold text-sm text-center bounce-in">
          Đáp án đúng: {question.pairs.map(([l, r]) => `${l} ↔ ${r}`).join(' | ')}
        </div>
      )}

      {!showFeedback && (
        <button
          onClick={handleSubmit}
          disabled={!allFilled}
          className="bg-purple-500 hover:bg-purple-600 disabled:opacity-40 text-white
            font-extrabold px-8 py-3 rounded-2xl text-lg transition-all active:scale-95"
        >
          Kiểm tra ✓
        </button>
      )}
    </div>
  )
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}
