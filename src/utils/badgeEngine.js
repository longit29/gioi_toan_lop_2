import badgesData from '../data/badges.json'
import { getBestStars, saveBadge, getGradeProgress } from './progressStore'

export function checkAndAwardBadges(grade = 'lop2') {
  const gradeProgress = getGradeProgress(grade)
  const newBadges = []

  for (const badge of badgesData) {
    const { condition } = badge
    let earned = false

    if (condition.type === 'lesson_stars') {
      earned = getBestStars(condition.lessonId, grade) >= condition.minStars
    } else if (condition.type === 'multi_lesson') {
      earned = condition.lessonIds.every(
        id => getBestStars(id, grade) >= condition.minStars
      )
    } else if (condition.type === 'all_lessons') {
      let count = 0
      for (const subjectData of Object.values(gradeProgress)) {
        for (const lessonId of Object.keys(subjectData)) {
          if (getBestStars(lessonId, grade) >= condition.minStars) count++
        }
      }
      earned = count >= condition.count
    }

    if (earned) {
      const isNew = saveBadge(badge.id, grade)
      if (isNew) newBadges.push(badge)
    }
  }

  return newBadges
}
