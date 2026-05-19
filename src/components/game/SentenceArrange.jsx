import { useState, useEffect, useRef, useCallback } from 'react'
import useTouchDrag from '../../hooks/useTouchDrag'

/**
 * SentenceArrange — kéo thả các từ (chips) để sắp xếp thành câu đúng.
 * question.words: ["từ1", "từ2", ...] (đã xáo trộn)
 * question.answer: ["Từ1", "từ2", ...] (thứ tự đúng)
 * onAnswer(arrangedArray)
 */
export default function SentenceArrange({ question, onAnswer, showFeedback, selectedAnswer }) {
  const [arranged, setArranged] = useState([])
  const [pool, setPool] = useState([...question.words])
  const dragItem = useRef(null)
  const dragFrom = useRef(null) // 'pool' | 'arranged-index'

  useEffect(() => {
    setArranged([])
    setPool([...question.words])
  }, [question.id])

  function startDrag(word, from) {
    dragItem.current = word
    dragFrom.current = from
  }

  function dropOnArranged(word, from) {
    if (from === 'pool') {
      setPool(prev => prev.filter(w => w !== word))
      setArranged(prev => [...prev, word])
    }
  }

  function dropOnArrangedHandler() {
    const word = dragItem.current
    const from = dragFrom.current
    if (!word) return
    dropOnArranged(word, from)
    dragItem.current = null
    dragFrom.current = null
  }

  function removeFromArranged(index) {
    const word = arranged[index]
    setArranged(prev => prev.filter((_, i) => i !== index))
    setPool(prev => [...prev, word])
  }

  // Touch drag handler
  const handleTouchDrop = useCallback((item, from, zoneId) => {
    if (zoneId === 'arranged') {
      dropOnArranged(item, from)
    } else if (zoneId === 'pool') {
      if (typeof from === 'string' && from.startsWith('arranged-')) {
        const index = parseInt(from.split('-')[1], 10)
        removeFromArranged(index)
      }
    }
  }, [arranged, pool])

  const { touchStart } = useTouchDrag({ onDrop: handleTouchDrop, disabled: showFeedback })

  function handleSubmit() {
    if (arranged.length === 0) return
    onAnswer(arranged)
  }

  const isCorrect = showFeedback && JSON.stringify(selectedAnswer) === JSON.stringify(question.answer)

  return (
    <div className="flex flex-col gap-5">
      {/* Arranged sentence area */}
      <div
        className="min-h-[60px] border-2 border-dashed border-purple-300 rounded-2xl p-3
          flex flex-wrap gap-2 items-center justify-center bg-purple-50"
        data-drop-zone="arranged"
        onDragOver={e => e.preventDefault()}
        onDrop={dropOnArrangedHandler}
      >
        {arranged.length === 0 ? (
          <span className="text-purple-300 text-sm">Kéo từ vào đây để tạo câu ☝️</span>
        ) : (
          arranged.map((word, i) => (
            <span
              key={`arr-${word}-${i}`}
              className={`px-3 py-2 rounded-xl font-extrabold text-base border-2 select-none
                ${showFeedback
                  ? isCorrect
                    ? 'bg-green-100 border-green-400 text-green-700'
                    : 'bg-red-100 border-red-400 text-red-700'
                  : 'bg-white border-purple-400 text-purple-700 cursor-pointer hover:bg-red-50 hover:border-red-400'
                }`}
              onClick={!showFeedback ? () => removeFromArranged(i) : undefined}
              draggable={!showFeedback}
              onDragStart={() => startDrag(word, `arranged-${i}`)}
              onTouchStart={!showFeedback ? e => touchStart(e, word, `arranged-${i}`) : undefined}
              title={showFeedback ? undefined : 'Nhấn để trả về'}
            >
              {word}
            </span>
          ))
        )}
      </div>

      {/* Word pool */}
      {!showFeedback && (
        <div
          className="flex flex-wrap gap-2 justify-center p-3 bg-gray-100 rounded-2xl min-h-[52px]"
          data-drop-zone="pool"
        >
          {pool.map((word, i) => (
            <span
              key={`pool-${word}-${i}`}
              draggable
              onDragStart={() => startDrag(word, 'pool')}
              onTouchStart={e => touchStart(e, word, 'pool')}
              onClick={() => {
                setPool(prev => prev.filter((_, idx) => idx !== i))
                setArranged(prev => [...prev, word])
              }}
              className="drag-item bg-white border-2 border-blue-300 rounded-xl px-4 py-2
                font-extrabold text-base text-blue-700 shadow-sm hover:shadow cursor-pointer select-none"
              title="Nhấn hoặc kéo để thêm vào câu"
            >
              {word}
            </span>
          ))}
          {pool.length === 0 && (
            <span className="text-gray-400 text-sm self-center">Tất cả đã dùng ✓</span>
          )}
        </div>
      )}

      {/* Show correct answer on wrong */}
      {showFeedback && !isCorrect && (
        <div className="text-green-600 font-bold text-sm text-center bounce-in">
          Câu đúng: {question.answer.join(' ')}
        </div>
      )}

      {!showFeedback && (
        <button
          onClick={handleSubmit}
          disabled={arranged.length === 0}
          className="bg-purple-500 hover:bg-purple-600 disabled:opacity-40 text-white
            font-extrabold px-8 py-3 rounded-2xl text-lg transition-all active:scale-95"
        >
          Kiểm tra ✓
        </button>
      )}
    </div>
  )
}
