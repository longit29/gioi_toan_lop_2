import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getSubjectData, GRADE_LABELS, SUBJECT_LABELS } from '../data/registry'
import { getQuestions, shuffleOptions } from '../utils/questionEngine'
import { useGame } from '../hooks/useGame'
import { useSound } from '../hooks/useSound'
import Header from '../components/layout/Header'
import ProgressBar from '../components/ui/ProgressBar'
import CoinCounter from '../components/ui/CoinCounter'
import Mascot from '../components/mascot/Mascot'
import MultipleChoice from '../components/game/MultipleChoice'
import FillBlank from '../components/game/FillBlank'
import TrueFalse from '../components/game/TrueFalse'
import DragDrop from '../components/game/DragDrop'
import WordMatch from '../components/game/WordMatch'
import SentenceArrange from '../components/game/SentenceArrange'

const LEVEL_LABELS = { easy: 'Dễ 😊', medium: 'Trung bình 😎', hard: 'Khó 🔥' }
const LEVEL_SHORT = { easy: 'Dễ', medium: 'Trung bình', hard: 'Khó' }

export default function Game() {
  const { grade, lessonId, level } = useParams()
  const navigate = useNavigate()
  const { play, muted, toggleMute } = useSound()

  const subject = lessonId.startsWith('tv') ? 'tiengviet' : 'toan'
  const gradeLabel = GRADE_LABELS[grade] ?? grade
  const subjectLabel = SUBJECT_LABELS[subject]

  const [questions, setQuestions] = useState(null)
  const [lessonMeta, setLessonMeta] = useState(null)
  const [sessionCoins, setSessionCoins] = useState(0)
  const [lastCoinDelta, setLastCoinDelta] = useState(0)
  const [mascotMood, setMascotMood] = useState('idle')
  const mascotTimerRef = useRef(null)

  useEffect(() => {
    const subjectData = getSubjectData(grade, subject)
    if (!subjectData) { navigate('/'); return }
    subjectData.loadLesson(lessonId).then(data => {
      if (!data) { navigate(`/${grade}/${subject}`); return }
      setLessonMeta(data)
      const qs = getQuestions(data, level, 10).map(q =>
        q.type === 'multiple_choice' ? shuffleOptions(q) : q
      )
      setQuestions(qs)
    }).catch(() => navigate('/'))
  }, [grade, lessonId, level, subject, navigate])

  const game = useGame(questions || [])

  useEffect(() => {
    if (game.isComplete) {
      navigate(`/${grade}/result/${lessonId}/${level}`, {
        state: {
          stars: game.stars,
          coins: game.coins,
          correct: game.correctCount,
          total: game.total,
        },
      })
    }
  }, [game.isComplete, game.stars, game.coins, game.correctCount, game.total, grade, lessonId, level, navigate])

  useEffect(() => {
    if (!game.showFeedback || !game.answers.length) return
    const last = game.answers[game.answers.length - 1]

    clearTimeout(mascotTimerRef.current)

    if (last.correct) {
      play('correct')
      setMascotMood('happy')
      const comboCount = game.answers.filter(a => a.correct).length
      const delta = 10 + (comboCount >= 3 ? 5 : 0)
      setSessionCoins(prev => prev + delta)
      setLastCoinDelta(delta)
      mascotTimerRef.current = setTimeout(() => setMascotMood('idle'), 600)
    } else {
      play('wrong')
      setMascotMood('sad')
      setLastCoinDelta(0)
      mascotTimerRef.current = setTimeout(() => setMascotMood('idle'), 500)
    }

    return () => clearTimeout(mascotTimerRef.current)
  }, [game.showFeedback, game.answers.length, play])

  function speakQuestion(text) {
    if (!window.speechSynthesis) return
    window.speechSynthesis.cancel()
    const utter = new SpeechSynthesisUtterance(text)
    utter.lang = 'vi-VN'
    utter.rate = 0.9
    window.speechSynthesis.speak(utter)
  }

  if (!questions || !lessonMeta) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-purple-50">
        <div className="text-center">
          <div className="text-5xl animate-spin mb-4">⭐</div>
          <p className="text-purple-600 font-bold">Đang tải câu hỏi...</p>
        </div>
      </div>
    )
  }

  const currentQ = game.currentQuestion
  if (!currentQ) return null

  return (
    <div className="min-h-screen font-nunito bg-gradient-to-b from-purple-50 to-blue-50">
      <Header
        breadcrumbs={[gradeLabel, subjectLabel, lessonMeta.title, LEVEL_SHORT[level]]}
        showBack
        muted={muted}
        onToggleMute={toggleMute}
        showCoins={false}
      />

      <div className="max-w-lg mx-auto px-4 py-4 space-y-5">
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <ProgressBar current={game.currentIndex} total={game.total} />
          </div>
          <CoinCounter
            coins={sessionCoins}
            showDelta={game.showFeedback && lastCoinDelta > 0}
            delta={lastCoinDelta}
          />
        </div>

        <div className="flex justify-center">
          <Mascot mood={mascotMood} size={90} />
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6 space-y-5">
          <div className="flex items-start gap-2">
            <p className="text-xl font-extrabold text-gray-800 flex-1 leading-snug">
              {currentQ.question}
            </p>
            <button
              onClick={() => speakQuestion(currentQ.question)}
              aria-label="Đọc câu hỏi"
              title="Đọc câu hỏi"
              className="text-2xl hover:scale-110 transition-transform shrink-0"
            >
              🔈
            </button>
          </div>

          {currentQ.type === 'multiple_choice' && (
            <MultipleChoice question={currentQ} onAnswer={game.submitAnswer}
              selectedAnswer={game.selectedAnswer} showFeedback={game.showFeedback} />
          )}
          {currentQ.type === 'fill_blank' && (
            <FillBlank question={currentQ} onAnswer={game.submitAnswer}
              selectedAnswer={game.selectedAnswer} showFeedback={game.showFeedback} />
          )}
          {currentQ.type === 'true_false' && (
            <TrueFalse question={currentQ} onAnswer={game.submitAnswer}
              selectedAnswer={game.selectedAnswer} showFeedback={game.showFeedback} />
          )}
          {currentQ.type === 'drag_drop' && (
            <DragDrop question={currentQ} onAnswer={game.submitAnswer}
              selectedAnswer={game.selectedAnswer} showFeedback={game.showFeedback} />
          )}
          {currentQ.type === 'word_match' && (
            <WordMatch question={currentQ} onAnswer={game.submitAnswer}
              selectedAnswer={game.selectedAnswer} showFeedback={game.showFeedback} />
          )}
          {currentQ.type === 'sentence_arrange' && (
            <SentenceArrange question={currentQ} onAnswer={game.submitAnswer}
              selectedAnswer={game.selectedAnswer} showFeedback={game.showFeedback} />
          )}

          {game.showFeedback && (
            <div className={`rounded-2xl p-3 text-center font-bold text-base bounce-in ${
              game.answers.at(-1)?.correct
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-red-700'
            }`}>
              {game.answers.at(-1)?.correct
                ? `🎉 Chính xác! ${lastCoinDelta > 0 ? `+${lastCoinDelta} xu` : ''}`
                : `💡 Gợi ý: ${currentQ.hint || 'Cố gắng lần sau nhé!'}`
              }
            </div>
          )}
        </div>

        {game.showFeedback && (
          <button
            onClick={game.nextQuestion}
            className="w-full bg-purple-500 hover:bg-purple-600 text-white font-extrabold
              text-xl py-4 rounded-2xl shadow-lg transition-all active:scale-95 bounce-in"
          >
            {game.currentIndex + 1 >= game.total ? 'Xem kết quả 🏆' : 'Câu tiếp theo →'}
          </button>
        )}
      </div>
    </div>
  )
}
