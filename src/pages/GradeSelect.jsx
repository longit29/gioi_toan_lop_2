import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getTotalStars } from '../utils/progressStore'
import { GRADES, REGISTRY } from '../data/registry'
import { useSound } from '../hooks/useSound'
import Header from '../components/layout/Header'
import Mascot from '../components/mascot/Mascot'

function gradeStars(grade) {
  const subjects = Object.keys(REGISTRY[grade] ?? {})
  return subjects.reduce((sum, subject) => sum + getTotalStars(grade, subject), 0)
}

function gradeMaxStars(grade) {
  return Object.values(REGISTRY[grade] ?? {}).reduce(
    (sum, { meta }) => sum + meta.length * 3,
    0
  )
}

export default function GradeSelect() {
  const navigate = useNavigate()
  const { play, muted, toggleMute } = useSound()

  return (
    <div
      className="min-h-screen font-nunito"
      style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
    >
      <Header title="🐰 Giỏi Lớp 2–5" muted={muted} onToggleMute={toggleMute} />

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
          Con đang học lớp mấy? 🌟
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="text-white/80 text-sm mt-1 mb-8"
        >
          Chọn lớp để bắt đầu học nhé!
        </motion.p>

        <div className="w-full max-w-md space-y-4">
          {GRADES.map((grade, i) => {
            const stars = grade.available ? gradeStars(grade.id) : 0
            const maxStars = grade.available ? gradeMaxStars(grade.id) : 0

            return (
              <motion.button
                key={grade.id}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.12, type: 'spring', stiffness: 180 }}
                onClick={() => {
                  if (!grade.available) return
                  play('click')
                  navigate('/' + grade.id)
                }}
                disabled={!grade.available}
                className={`w-full rounded-3xl p-5 text-left bg-white/10 backdrop-blur border-2
                  border-white/20 shadow-xl transition-all duration-200
                  ${grade.available
                    ? 'hover:bg-white/20 hover:scale-[1.02] active:scale-[0.98] cursor-pointer'
                    : 'opacity-50 cursor-not-allowed'}`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${grade.gradient}
                    flex items-center justify-center text-4xl shadow-lg`}>
                    {grade.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-white font-extrabold text-xl">{grade.label}</h3>
                      {!grade.available && (
                        <span className="text-xs bg-white/20 text-white/70 px-2 py-0.5 rounded-full">
                          Sắp ra mắt
                        </span>
                      )}
                    </div>
                    <p className="text-white/70 text-sm mt-0.5">{grade.desc}</p>
                    {grade.available && (
                      <div className="flex items-center gap-1 mt-2">
                        {Array.from({ length: Math.min(stars, 10) }).map((_, j) => (
                          <span key={j} className="text-yellow-400 text-xs">⭐</span>
                        ))}
                        <span className="text-white/60 text-xs ml-1">{stars}/{maxStars} sao</span>
                      </div>
                    )}
                  </div>
                  {grade.available && <span className="text-white/60 text-3xl">›</span>}
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
