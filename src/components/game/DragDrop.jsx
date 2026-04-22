import { useState, useRef, useEffect } from 'react'

export default function DragDrop({ question, onAnswer, showFeedback, selectedAnswer }) {
  const [slots, setSlots] = useState(Array(question.answer.length).fill(null))
  const [remaining, setRemaining] = useState([...question.items])
  const dragItem = useRef(null)
  const dragFrom = useRef(null) // 'pool' | slot index number

  // Reset when question changes
  useEffect(() => {
    setSlots(Array(question.answer.length).fill(null))
    setRemaining([...question.items])
  }, [question.id])

  function handleDragStart(item, from) {
    dragItem.current = item
    dragFrom.current = from
  }

  function handleDropOnSlot(slotIndex) {
    const item = dragItem.current
    const from = dragFrom.current
    if (!item) return

    // Compute next slots and remaining in one pass — no nested setState
    const nextSlots = [...slots]
    const displaced = nextSlots[slotIndex] // item currently in target slot

    nextSlots[slotIndex] = item

    let nextRemaining = remaining.filter(i => i !== item)

    if (typeof from === 'number' && from !== slotIndex) {
      // Slot-to-slot: swap displaced into source slot
      nextSlots[from] = displaced ?? null
    } else if (from === 'pool' && displaced) {
      // Pool-to-filled-slot: displaced goes back to pool
      nextRemaining = [...nextRemaining, displaced]
    }

    setSlots(nextSlots)
    setRemaining(nextRemaining)

    dragItem.current = null
    dragFrom.current = null
  }

  function handleDropOnPool() {
    const item = dragItem.current
    const fromSlot = dragFrom.current
    if (!item || typeof fromSlot !== 'number') return

    const nextSlots = [...slots]
    nextSlots[fromSlot] = null
    setSlots(nextSlots)
    setRemaining(prev => [...prev, item])

    dragItem.current = null
    dragFrom.current = null
  }

  function handleSubmit() {
    if (slots.some(s => s === null)) return
    onAnswer(slots)
  }

  const allFilled = slots.every(s => s !== null)
  const isCorrect = showFeedback && JSON.stringify(selectedAnswer) === JSON.stringify(question.answer)

  function slotClass(slot, i) {
    if (!showFeedback) {
      return slot
        ? 'border-purple-400 bg-purple-50 text-purple-700'
        : 'border-gray-300 bg-gray-50 text-gray-400'
    }
    if (slot === question.answer[i]) return 'border-green-400 bg-green-50 text-green-700'
    return 'border-red-400 bg-red-50 text-red-700'
  }

  return (
    <div className="flex flex-col items-center gap-5">
      {/* Drop slots */}
      <div className="flex gap-3 flex-wrap justify-center">
        {slots.map((slot, i) => (
          <div
            key={`slot-${i}`}
            onDragOver={e => { e.preventDefault(); e.currentTarget.classList.add('drag-over') }}
            onDragLeave={e => e.currentTarget.classList.remove('drag-over')}
            onDrop={e => { e.currentTarget.classList.remove('drag-over'); handleDropOnSlot(i) }}
            className={`drop-zone w-20 h-16 rounded-xl border-dashed flex items-center justify-center
              font-extrabold text-lg transition-all ${slotClass(slot, i)}`}
            style={{ borderWidth: 3 }}
          >
            {slot ? (
              <span
                draggable={!showFeedback}
                onDragStart={() => handleDragStart(slot, i)}
                className="drag-item cursor-grab select-none"
              >
                {slot}
              </span>
            ) : (
              <span className="text-gray-300 text-2xl">?</span>
            )}
          </div>
        ))}
      </div>

      {/* Pool */}
      {!showFeedback && (
        <div
          className="flex gap-3 flex-wrap justify-center p-3 bg-gray-100 rounded-2xl min-h-[64px]"
          onDragOver={e => e.preventDefault()}
          onDrop={handleDropOnPool}
        >
          {remaining.map((item, i) => (
            <span
              key={`pool-${item}-${i}`}
              draggable
              onDragStart={() => handleDragStart(item, 'pool')}
              className="drag-item bg-white border-2 border-purple-300 rounded-xl px-4 py-2
                font-extrabold text-base text-purple-700 shadow-sm hover:shadow cursor-grab select-none"
            >
              {item}
            </span>
          ))}
          {remaining.length === 0 && (
            <span className="text-gray-400 text-sm self-center">Kéo thả lên trên ☝️</span>
          )}
        </div>
      )}

      {showFeedback && !isCorrect && (
        <div className="text-green-600 font-bold text-base bounce-in text-center">
          Thứ tự đúng: {question.answer.join(' → ')}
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
