import { useNavigate, useParams } from 'react-router-dom'
import { isLessonUnlocked, getBestStars } from '../utils/progressStore'
import { getSubjectData, GRADE_LABELS, SUBJECT_LABELS } from '../data/registry'
import { useSound } from '../hooks/useSound'
import Header from '../components/layout/Header'
import StarRating from '../components/ui/StarRating'
import Mascot from '../components/mascot/Mascot'

export default function Home({ subject }) {
  const { grade } = useParams()
  const navigate = useNavigate()
  const { play, muted, toggleMute } = useSound()

  const subjectData = getSubjectData(grade, subject)
  const lessons = subjectData?.meta ?? []
  const gradeLabel = GRADE_LABELS[grade] ?? grade
  const subjectLabel = SUBJECT_LABELS[subject] ?? subject

  function handleLessonClick(lesson) {
    if (!isLessonUnlocked(lesson.id, grade)) return
    play('click')
    navigate(`/${grade}/level/${lesson.id}`)
  }

  return (
    <div className="min-h-screen font-nunito" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <Header
        breadcrumbs={[gradeLabel, subjectLabel]}
        showBack
        muted={muted}
        onToggleMute={toggleMute}
      />

      {/* Hero */}
      <div className="flex flex-col items-center pt-6 pb-4 px-4">
        <Mascot mood="idle" size={100} />
        <h2 className="text-white font-extrabold text-2xl mt-2 text-center drop-shadow">
          Chọn bài học nào bé ơi! 🌟
        </h2>
        <p className="text-white/80 text-sm mt-1">Cùng nhau học {subjectLabel} thật vui nào!</p>
      </div>

      {/* Lesson Grid */}
      <div className="max-w-2xl mx-auto px-4 pb-8">
        {lessons.length === 0 ? (
          <div className="text-center text-white/70 py-16 text-lg font-bold">
            📚 Bài học đang được chuẩn bị...
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {lessons.map((lesson, idx) => {
              const unlocked = isLessonUnlocked(lesson.id, grade)
              const bestStars = getBestStars(lesson.id, grade)

              return (
                <button
                  key={lesson.id}
                  onClick={() => handleLessonClick(lesson)}
                  disabled={!unlocked}
                  className={`relative rounded-2xl p-4 text-left transition-all duration-200 shadow-lg border-2 ${
                    unlocked
                      ? 'hover:scale-105 hover:shadow-xl cursor-pointer active:scale-95'
                      : 'opacity-60 cursor-not-allowed'
                  }`}
                  style={{
                    backgroundColor: lesson.bgColor,
                    borderColor: unlocked ? lesson.color : '#ccc',
                  }}
                >
                  {!unlocked && (
                    <div className="absolute inset-0 rounded-2xl bg-gray-400/20 flex items-center justify-center">
                      <span className="text-3xl">🔒</span>
                    </div>
                  )}
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white font-extrabold text-sm mb-2"
                    style={{ backgroundColor: lesson.color }}
                  >
                    {idx + 1}
                  </div>
                  <div className="text-2xl mb-1">{lesson.icon}</div>
                  <h3 className="font-bold text-gray-800 text-sm leading-tight">{lesson.title}</h3>
                  <div className="mt-2">
                    <StarRating stars={bestStars} size="sm" />
                  </div>
                </button>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
