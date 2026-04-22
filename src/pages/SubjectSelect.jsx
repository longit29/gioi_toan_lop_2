import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getTotalStars } from '../utils/progressStore'
import { REGISTRY, GRADE_LABELS } from '../data/registry'
import { useSound } from '../hooks/useSound'
import Header from '../components/layout/Header'
import Mascot from '../components/mascot/Mascot'

const SUBJECTS = [
  {
    id: 'toan',
    label: 'Toán',
    emoji: '🔢',
    desc: '14 bài — Số, Cộng, Trừ, Nhân, Chia, Đo lường...',
    gradient: 'from-purple-500 to-indigo-500',
    border: 'border-purple-300',
  },
  {
    id: 'tiengviet',
    label: 'Tiếng Việt',
    emoji: '📚',
    desc: '14 bài — Chính tả, Từ vựng, Ngữ pháp, Đọc hiểu...',
    gradient: 'from-pink-500 to-rose-500',
    border: 'border-pink-300',
  },
]

export default function SubjectSelect() {
  const { grade } = useParams()
  const navigate = useNavigate()
  const { play, muted, toggleMute } = useSound()
  const gradeLabel = GRADE_LABELS[grade] ?? grade

  return (
    <div
      className="min-h-screen font-nunito"
      style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
    >
      <Header
        breadcrumbs={[gradeLabel]}
        showBack
        muted={muted}
        onToggleMute={toggleMute}
      />

      <div className="flex flex-col items-center pt-4 pb-10 px-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        >
          <Mascot mood="idle" size={110} />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="text-white font-extrabold text-2xl mt-3 text-center drop-shadow"
        >
          Hôm nay bé muốn học gì? 🌟
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="text-white/80 text-sm mt-1 mb-8"
        >
          Chọn môn học để bắt đầu nhé!
        </motion.p>

        <div className="w-full max-w-md space-y-4">
          {SUBJECTS.map((subject, i) => {
            const subjectData = REGISTRY[grade]?.[subject.id]
            const meta = subjectData?.meta ?? []
            const stars = getTotalStars(grade, subject.id)
            const maxStars = meta.length * 3

            return (
              <motion.button
                key={subject.id}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.15, type: 'spring', stiffness: 180 }}
                onClick={() => { play('click'); navigate(`/${grade}/${subject.id}`) }}
                className={`w-full rounded-3xl p-6 text-left bg-white/10 backdrop-blur border-2
                  ${subject.border} hover:bg-white/20 transition-all duration-200
                  hover:scale-[1.02] active:scale-[0.98] shadow-xl`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${subject.gradient}
                    flex items-center justify-center text-4xl shadow-lg`}>
                    {subject.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-extrabold text-xl">{subject.label}</h3>
                    <p className="text-white/70 text-sm mt-0.5 leading-snug">{subject.desc}</p>
                    <div className="flex items-center gap-1 mt-2">
                      {Array.from({ length: Math.min(stars, 10) }).map((_, j) => (
                        <span key={j} className="text-yellow-400 text-xs">⭐</span>
                      ))}
                      <span className="text-white/60 text-xs ml-1">{stars}/{maxStars} sao</span>
                    </div>
                  </div>
                  <span className="text-white/60 text-3xl">›</span>
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
