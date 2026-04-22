import { useState, useRef, useEffect } from 'react'

export default function FillBlank({ question, onAnswer, showFeedback, selectedAnswer }) {
  const [value, setValue] = useState('')
  const inputRef = useRef(null)

  const isNumeric = /^\d+$/.test(String(question.answer).trim())

  // Reset when question changes or feedback clears
  useEffect(() => {
    setValue('')
    if (!showFeedback) inputRef.current?.focus()
  }, [question.id]) // reset on new question

  useEffect(() => {
    if (!showFeedback) {
      setValue('')
      inputRef.current?.focus()
    }
  }, [showFeedback])

  function handleSubmit() {
    if (!value.trim() || showFeedback) return
    onAnswer(value.trim())
  }

  function handleKey(e) {
    if (e.key === 'Enter') handleSubmit()
  }

  const isCorrect = showFeedback && String(selectedAnswer).trim().toLowerCase() === String(question.answer).trim().toLowerCase()
  const isWrong = showFeedback && !isCorrect

  // During feedback, show what the user typed (always controlled by local state)
  const displayValue = showFeedback ? (selectedAnswer ?? '') : value

  return (
    <div className="flex flex-col items-center gap-4">
      <div className={`flex items-center gap-3 w-full max-w-sm ${isWrong ? 'shake' : ''}`}>
        <input
          ref={inputRef}
          type="text"
          inputMode={isNumeric ? 'numeric' : 'text'}
          value={displayValue}
          onChange={e => {
            if (showFeedback) return
            setValue(isNumeric ? e.target.value.replace(/[^0-9]/g, '') : e.target.value)
          }}
          onKeyDown={handleKey}
          disabled={showFeedback}
          placeholder={isNumeric ? 'Nhập số...' : 'Nhập chữ...'}
          className={`flex-1 text-center text-2xl font-extrabold rounded-2xl border-4 p-4 outline-none transition-all ${
            showFeedback
              ? isCorrect
                ? 'border-green-400 bg-green-50 text-green-700'
                : 'border-red-400 bg-red-50 text-red-700'
              : 'border-purple-300 focus:border-purple-500 bg-white'
          }`}
        />
      </div>

      {showFeedback && isWrong && (
        <div className="text-green-600 font-bold text-lg bounce-in">
          Đáp án đúng: <span className="text-2xl">{question.answer}</span>
        </div>
      )}

      {!showFeedback && (
        <button
          onClick={handleSubmit}
          disabled={!value.trim()}
          className="bg-purple-500 hover:bg-purple-600 disabled:opacity-40 text-white font-extrabold px-8 py-3 rounded-2xl text-lg transition-all active:scale-95"
        >
          Kiểm tra ✓
        </button>
      )}
    </div>
  )
}
