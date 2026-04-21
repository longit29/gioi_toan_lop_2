export default function MultipleChoice({ question, onAnswer, selectedAnswer, showFeedback }) {
  function getButtonStyle(option) {
    if (!showFeedback) {
      return 'bg-white border-2 border-gray-200 hover:border-purple-400 hover:bg-purple-50 text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-1'
    }
    if (option === question.answer) {
      return 'bg-green-400 border-2 border-green-500 text-white scale-105'
    }
    if (option === selectedAnswer && option !== question.answer) {
      return 'bg-red-400 border-2 border-red-500 text-white shake'
    }
    return 'bg-white border-2 border-gray-200 text-gray-400 opacity-60'
  }

  return (
    <div className="grid grid-cols-2 gap-3">
      {question.options.map((option, i) => (
        <button
          key={i}
          onClick={() => !showFeedback && onAnswer(option)}
          disabled={showFeedback}
          className={`rounded-2xl p-4 text-center font-bold text-base transition-all duration-200
            min-h-[60px] flex items-center justify-center
            ${getButtonStyle(option)}`}
        >
          {option}
        </button>
      ))}
    </div>
  )
}
