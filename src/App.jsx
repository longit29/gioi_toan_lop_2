import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import SubjectSelect from './pages/SubjectSelect'
import Home from './pages/Home'
import LevelSelect from './pages/LevelSelect'
import Game from './pages/Game'
import Result from './pages/Result'
import { LESSONS_META as TV_META } from './data/tiengviet/index'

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
          <Route path="/" element={<SubjectSelect />} />
          <Route path="/toan" element={<Home />} />
          <Route path="/tiengviet" element={<Home lessons={TV_META} />} />
          <Route path="/level/:lessonId" element={<LevelSelect />} />
          <Route path="/game/:lessonId/:level" element={<Game />} />
          <Route path="/result/:lessonId/:level" element={<Result />} />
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
