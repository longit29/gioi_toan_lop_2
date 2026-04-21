import { useState, useCallback } from 'react'
import {
  getProgress,
  getLessonStars,
  saveLessonResult,
  getTotalCoins,
  isLessonUnlocked,
  getBestStars,
} from '../utils/progressStore'

export function useProgress() {
  const [progress, setProgress] = useState(() => getProgress())

  const saveResult = useCallback((lessonId, level, stars, coinsEarned) => {
    const updated = saveLessonResult(lessonId, level, stars, coinsEarned)
    setProgress({ ...updated })
    return updated
  }, [])

  const refresh = useCallback(() => {
    setProgress(getProgress())
  }, [])

  return {
    progress,
    getLessonStars: (lessonId, level) => getLessonStars(lessonId, level),
    getBestStars: (lessonId) => getBestStars(lessonId),
    isLessonUnlocked: (lessonId) => isLessonUnlocked(lessonId),
    getTotalCoins: () => getTotalCoins(),
    saveResult,
    refresh,
  }
}
