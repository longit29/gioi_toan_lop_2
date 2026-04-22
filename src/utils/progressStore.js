const STORAGE_KEY = 'gioi_toan_lop2_progress'

// structuredClone fallback for older browsers
const deepClone = typeof structuredClone === 'function'
  ? structuredClone
  : (obj) => JSON.parse(JSON.stringify(obj))

const defaultProgress = {
  lessons: {},     // { bai01: { easy: 3, medium: 2, hard: 0 }, ... }
  coins: 0,
  badges: [],      // ['badge_id', ...]
}

export function getProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return deepClone(defaultProgress)
    return JSON.parse(raw)
  } catch {
    return deepClone(defaultProgress)
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  } catch {
    // Ignore storage errors (e.g. private mode)
  }
}

export function getLessonStars(lessonId, level) {
  const progress = getProgress()
  return progress.lessons[lessonId]?.[level] ?? 0
}

export function saveLessonResult(lessonId, level, stars, coinsEarned) {
  const progress = getProgress()
  if (!progress.lessons[lessonId]) {
    progress.lessons[lessonId] = {}
  }
  // Only save if better than previous
  const current = progress.lessons[lessonId][level] ?? 0
  if (stars > current) {
    progress.lessons[lessonId][level] = stars
  }
  progress.coins = (progress.coins || 0) + coinsEarned
  saveProgress(progress)
  return progress
}

export function getTotalCoins() {
  return getProgress().coins || 0
}

export function getBestStars(lessonId) {
  const progress = getProgress()
  const lesson = progress.lessons[lessonId]
  if (!lesson) return 0
  return Math.max(lesson.easy ?? 0, lesson.medium ?? 0, lesson.hard ?? 0)
}

export function isLessonUnlocked(lessonId) {
  const prefix = lessonId.startsWith('tv') ? 'tv' : 'bai'
  const firstLesson = `${prefix}01`
  if (lessonId === firstLesson) return true
  const num = parseInt(lessonId.replace(prefix, ''), 10)
  const prevId = `${prefix}${String(num - 1).padStart(2, '0')}`
  return getBestStars(prevId) >= 1
}

export function saveBadge(badgeId) {
  const progress = getProgress()
  if (!progress.badges.includes(badgeId)) {
    progress.badges.push(badgeId)
    saveProgress(progress)
    return true // newly earned
  }
  return false
}

export function hasBadge(badgeId) {
  return getProgress().badges.includes(badgeId)
}

export function resetProgress() {
  saveProgress(deepClone(defaultProgress))
}
