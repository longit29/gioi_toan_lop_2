import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import GradeSelect from './pages/GradeSelect'
import SubjectSelect from './pages/SubjectSelect'
import Home from './pages/Home'
import LevelSelect from './pages/LevelSelect'
import Game from './pages/Game'
import Result from './pages/Result'

const pageVariants = {
  initial: { opacity: 0, x: 40 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -40 },
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ duration: 0.25, ease: 'easeInOut' }}
      >
        <Routes location={location}>
          {/* Grade selection — first screen */}
          <Route path="/" element={<GradeSelect />} />

          {/* Subject selection per grade */}
          <Route path="/:grade" element={<SubjectSelect />} />

          {/* Lesson home per grade + subject */}
          <Route path="/:grade/toan" element={<Home subject="toan" />} />
          <Route path="/:grade/tiengviet" element={<Home subject="tiengviet" />} />

          {/* Lesson → level → game → result (grade in URL) */}
          <Route path="/:grade/level/:lessonId" element={<LevelSelect />} />
          <Route path="/:grade/game/:lessonId/:level" element={<Game />} />
          <Route path="/:grade/result/:lessonId/:level" element={<Result />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  )
}
