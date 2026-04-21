import badgesData from '../data/badges.json'
import { getProgress, saveBadge } from './progressStore'

// Compute best stars per lesson from a pre-loaded progress object (no repeated localStorage reads)
function bestStarsFromProgress(progress, lessonId) {
  const lesson = progress.lessons[lessonId]
  if (!lesson) return 0
  return Math.max(lesson.easy ?? 0, lesson.medium ?? 0, lesson.hard ?? 0)
}

export function checkAndAwardBadges() {
  // Read localStorage exactly once for the entire badge check
  const progress = getProgress()
  const newBadges = []

  for (const badge of badgesData) {
    const { condition } = badge
    let earned = false

    if (condition.type === 'lesson_stars') {
      earned = bestStarsFromProgress(progress, condition.lessonId) >= condition.minStars
    } else if (condition.type === 'multi_lesson') {
      earned = condition.lessonIds.every(
        id => bestStarsFromProgress(progress, id) >= condition.minStars
      )
    } else if (condition.type === 'all_lessons') {
      const completedCount = Object.keys(progress.lessons).filter(
        id => bestStarsFromProgress(progress, id) >= condition.minStars
      ).length
      earned = completedCount >= condition.count
    }

    if (earned) {
      const isNew = saveBadge(badge.id)
      if (isNew) newBadges.push(badge)
    }
  }

  return newBadges
}
