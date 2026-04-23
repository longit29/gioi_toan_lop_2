import { useNavigate, useParams } from 'react-router-dom'
import { getLessonStars } from '../utils/progressStore'
import { REGISTRY, GRADE_LABELS, SUBJECT_LABELS } from '../data/registry'
import { useSound } from '../hooks/useSound'
import Header from '../components/layout/Header'
import StarRating from '../components/ui/StarRating'

const LEVELS = [
  {
    id: 'easy',
    label: 'Dễ',
    emoji: '😊',
    desc: 'Phù hợp để bắt đầu',
    bg: 'bg-green-100',
    border: 'border-green-400',
    text: 'text-green-700',
    btnBg: 'bg-green-400 hover:bg-green-500',
  },
  {
    id: 'medium',
    label: 'Trung bình',
    emoji: '😎',
    desc: 'Thử thách thú vị',
    bg: 'bg-yellow-100',
    border: 'border-yellow-400',
    text: 'text-yellow-700',
    btnBg: 'bg-yellow-400 hover:bg-yellow-500',
  },
  {
    id: 'hard',
    label: 'Khó',
    emoji: '🔥',
    desc: '',
    bg: 'bg-red-100',
    border: 'border-red-400',
    text: 'text-red-700',
    btnBg: 'bg-red-400 hover:bg-red-500',
  },
]

export default function LevelSelect() {
  const { grade, lessonId } = useParams()
  const navigate = useNavigate()
  const { play, muted, toggleMute } = useSound()

  const subject = lessonId.startsWith('tv') ? 'tiengviet' : 'toan'
  const gradeLabel = GRADE_LABELS[grade] ?? grade
  const subjectLabel = SUBJECT_LABELS[subject]

  const allMeta = [
    ...(REGISTRY[grade]?.toan?.meta ?? []),
    ...(REGISTRY[grade]?.tiengviet?.meta ?? []),
  ]
  const lesson = allMeta.find(l => l.id === lessonId)

  if (!lesson) return <div className="p-8 text-center">Bài không tồn tại</div>

  const levels = LEVELS.map(l =>
    l.id === 'hard'
      ? { ...l, desc: `Dành cho siêu nhân ${subjectLabel}!` }
      : l
  )

  function handleLevel(level) {
    play('click')
    navigate(`/${grade}/game/${lessonId}/${level}`)
  }

  return (
    <div className="min-h-screen font-nunito bg-gradient-to-b from-purple-50 to-blue-50">
      <Header
        breadcrumbs={[gradeLabel, subjectLabel, lesson.title]}
        showBack
        muted={muted}
        onToggleMute={toggleMute}
      />

      <div className="max-w-md mx-auto px-4 pt-8">
        <div className="text-center mb-8">
          <div className="text-6xl mb-3">{lesson.icon}</div>
          <h2 className="text-2xl font-extrabold text-gray-800">{lesson.title}</h2>
          <p className="text-gray-500 mt-1">Chọn mức độ để bắt đầu nhé!</p>
        </div>

        <div className="space-y-4">
          {levels.map(level => {
            const stars = getLessonStars(lessonId, level.id, grade)
            return (
              <button
                key={level.id}
                onClick={() => handleLevel(level.id)}
                className={`w-full rounded-2xl p-5 text-left border-2 transition-all duration-200
                  hover:scale-[1.02] hover:shadow-lg active:scale-[0.98] ${level.bg} ${level.border}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{level.emoji}</span>
                    <div>
                      <div className={`font-extrabold text-lg ${level.text}`}>{level.label}</div>
                      <div className="text-gray-500 text-sm">{level.desc}</div>
                      <div className="text-gray-400 text-xs mt-1">10 câu hỏi</div>
                    </div>
                  </div>
                  <StarRating stars={stars} size="sm" />
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
