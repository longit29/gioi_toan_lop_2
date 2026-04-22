import { useEffect, useState } from 'react'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import { saveLessonResult } from '../utils/progressStore'
import { checkAndAwardBadges } from '../utils/badgeEngine'
import { useSound } from '../hooks/useSound'
import StarRating from '../components/ui/StarRating'
import Confetti from '../components/ui/Confetti'
import Mascot from '../components/mascot/Mascot'
import Badge from '../components/ui/Badge'
import Header from '../components/layout/Header'

const LEVEL_LABELS = { easy: 'Dễ', medium: 'Trung bình', hard: 'Khó' }
const NEXT_LEVEL = { easy: 'medium', medium: 'hard', hard: null }

export default function Result() {
  const { lessonId, level } = useParams()
  const { state } = useLocation()
  const navigate = useNavigate()
  const { play, muted, toggleMute } = useSound()

  const stars = state?.stars ?? 0
  const coins = state?.coins ?? 0
  const correct = state?.correct ?? 0
  const total = state?.total ?? 10

  const [showConfetti, setShowConfetti] = useState(false)
  const [newBadges, setNewBadges] = useState([])
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    // Run once per mount: save result and check badges
    saveLessonResult(lessonId, level, stars, coins)
    const awarded = checkAndAwardBadges()
    setNewBadges(awarded)

    let confettiTimer
    if (stars >= 2) {
      setShowConfetti(true)
      play('levelup')
      confettiTimer = setTimeout(() => setShowConfetti(false), 3000)
    }

    return () => clearTimeout(confettiTimer)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId, level]) // re-run only if navigating to a different lesson/level result

  const messages = {
    3: ['Xuất sắc! 🌟🌟🌟', 'Con thật tuyệt vời!', 'Siêu nhân toán học!'],
    2: ['Rất giỏi! 🌟🌟', 'Cố thêm chút nữa nhé!', 'Gần hoàn hảo rồi!'],
    1: ['Cố lên! 🌟', 'Thử lại để đạt cao hơn!', 'Luyện tập thêm nhé!'],
    0: ['Không sao! 💪', 'Thử lại nhé bé!', 'Con sẽ làm được!'],
  }

  const msgSet = messages[stars] || messages[0]
  const title = msgSet[0]
  const subtitle = msgSet[1]

  const nextLevel = NEXT_LEVEL[level]

  return (
    <div className="min-h-screen font-nunito bg-gradient-to-b from-purple-100 to-blue-100">
      <Confetti active={showConfetti} />
      <Header
        breadcrumbs={['Lớp 2', lessonId.startsWith('tv') ? 'Tiếng Việt' : 'Toán', LEVEL_LABELS[level], 'Kết quả']}
        showBack
        muted={muted}
        onToggleMute={toggleMute}
        showCoins={false}
      />

      <div className="max-w-md mx-auto px-4 py-8 flex flex-col items-center gap-6">
        {/* Mascot */}
        <Mascot mood={stars >= 2 ? 'happy' : stars === 1 ? 'idle' : 'sad'} size={120} />

        {/* Title */}
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-800">{title}</h2>
          <p className="text-gray-500 mt-1">{subtitle}</p>
        </div>

        {/* Stars */}
        <StarRating stars={stars} size="lg" animate />

        {/* Score card */}
        <div className="bg-white rounded-3xl shadow-lg p-6 w-full space-y-4">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-green-50 rounded-2xl p-3">
              <div className="text-3xl font-extrabold text-green-600">{correct}</div>
              <div className="text-xs text-green-500 font-bold">Đúng</div>
            </div>
            <div className="bg-red-50 rounded-2xl p-3">
              <div className="text-3xl font-extrabold text-red-500">{total - correct}</div>
              <div className="text-xs text-red-400 font-bold">Sai</div>
            </div>
            <div className="bg-yellow-50 rounded-2xl p-3">
              <div className="text-3xl font-extrabold text-yellow-600">🪙{coins}</div>
              <div className="text-xs text-yellow-500 font-bold">Xu nhận</div>
            </div>
          </div>

          <div className="text-center text-gray-500 text-sm">
            Mức độ: <strong className="text-purple-600">{LEVEL_LABELS[level]}</strong>
            {'  '}·{'  '}
            Tỉ lệ đúng: <strong className="text-purple-600">{Math.round((correct / total) * 100)}%</strong>
          </div>
        </div>

        {/* New badges */}
        {newBadges.length > 0 && (
          <div className="w-full space-y-2">
            <h3 className="text-center font-extrabold text-yellow-600">🎖️ Huy hiệu mới mở khóa!</h3>
            {newBadges.map(b => <Badge key={b.id} badge={b} isNew />)}
          </div>
        )}

        {/* Action buttons */}
        <div className="w-full space-y-3">
          {nextLevel && stars >= 1 && (
            <button
              onClick={() => navigate(`/game/${lessonId}/${nextLevel}`)}
              className="w-full bg-purple-500 hover:bg-purple-600 text-white font-extrabold
                text-lg py-4 rounded-2xl shadow-lg transition-all active:scale-95"
            >
              Thử mức {LEVEL_LABELS[nextLevel]} →
            </button>
          )}

          <button
            onClick={() => navigate(`/game/${lessonId}/${level}`)}
            className="w-full bg-mint hover:bg-teal-400 text-white font-extrabold
              text-lg py-4 rounded-2xl shadow-lg transition-all active:scale-95"
          >
            🔁 Chơi lại
          </button>

          <button
            onClick={() => navigate(lessonId.startsWith('tv') ? '/tiengviet' : '/toan')}
            className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-extrabold
              text-lg py-4 rounded-2xl transition-all active:scale-95"
          >
            🏠 Về trang chủ
          </button>
        </div>
      </div>
    </div>
  )
}
