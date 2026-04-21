export default function TrueFalse({ question, onAnswer, selectedAnswer, showFeedback }) {
  const correctIsTrue = question.answer === 'true' || question.answer === true

  function getBtnStyle(value) {
    const isThisSelected = String(selectedAnswer) === String(value)
    const isCorrect = String(value) === String(question.answer)

    if (!showFeedback) {
      return value === 'true'
        ? 'bg-green-100 border-green-400 text-green-700 hover:bg-green-200'
        : 'bg-red-100 border-red-400 text-red-700 hover:bg-red-200'
    }
    if (isCorrect) return 'bg-green-400 border-green-500 text-white scale-105'
    if (isThisSelected && !isCorrect) return 'bg-red-400 border-red-500 text-white shake'
    return value === 'true'
      ? 'bg-green-50 border-green-200 text-green-400 opacity-60'
      : 'bg-red-50 border-red-200 text-red-400 opacity-60'
  }

  return (
    <div className="flex gap-4 justify-center">
      <button
        onClick={() => !showFeedback && onAnswer('true')}
        disabled={showFeedback}
        className={`flex-1 max-w-[160px] rounded-2xl border-4 p-6 font-extrabold text-xl
          transition-all duration-200 flex flex-col items-center gap-2 ${getBtnStyle('true')}`}
      >
        <span className="text-4xl">✅</span>
        Đúng
      </button>
      <button
        onClick={() => !showFeedback && onAnswer('false')}
        disabled={showFeedback}
        className={`flex-1 max-w-[160px] rounded-2xl border-4 p-6 font-extrabold text-xl
          transition-all duration-200 flex flex-col items-center gap-2 ${getBtnStyle('false')}`}
      >
        <span className="text-4xl">❌</span>
        Sai
      </button>
    </div>
  )
}
