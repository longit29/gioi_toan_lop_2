import Dexie from 'dexie'

const db = new Dexie('GioiLop')
db.version(1).stores({
  progress: '[grade+subject+lessonId+level]',
  coins: 'grade',
  badges: '[grade+badgeId]',
  settings: 'key',
})

// ─── In-memory cache ──────────────────────────────────────────────────────────
// _prog[grade][subject][lessonId][level] = stars
let _prog = {}
// _coins[grade] = total coins
let _coins = {}
// _badges[grade] = Set<badgeId>
let _badges = {}

function _ensurePath(grade, subject, lessonId) {
  _prog[grade] ??= {}
  _prog[grade][subject] ??= {}
  _prog[grade][subject][lessonId] ??= {}
}

function _subjectFrom(lessonId) {
  return lessonId.startsWith('tv') ? 'tiengviet' : 'toan'
}

// ─── Async init (load Dexie → cache) ─────────────────────────────────────────
export async function initProgress() {
  try {
    const [rows, coinRows, badgeRows] = await Promise.all([
      db.progress.toArray(),
      db.coins.toArray(),
      db.badges.toArray(),
    ])

    _prog = {}
    for (const { grade, subject, lessonId, level, stars } of rows) {
      _ensurePath(grade, subject, lessonId)
      _prog[grade][subject][lessonId][level] = stars
    }

    _coins = {}
    for (const { grade, total } of coinRows) {
      _coins[grade] = total
    }

    _badges = {}
    for (const { grade, badgeId } of badgeRows) {
      _badges[grade] ??= new Set()
      _badges[grade].add(badgeId)
    }
  } catch {
    // IndexedDB not available (e.g. private mode) — run from empty cache
  }
}

// ─── Sync reads (from cache) ──────────────────────────────────────────────────
export function getLessonStars(lessonId, level, grade = 'lop2') {
  const subject = _subjectFrom(lessonId)
  return _prog[grade]?.[subject]?.[lessonId]?.[level] ?? 0
}

export function getBestStars(lessonId, grade = 'lop2') {
  const subject = _subjectFrom(lessonId)
  const lesson = _prog[grade]?.[subject]?.[lessonId]
  if (!lesson) return 0
  return Math.max(lesson.easy ?? 0, lesson.medium ?? 0, lesson.hard ?? 0)
}

export function isLessonUnlocked(lessonId, grade = 'lop2') {
  const prefix = lessonId.startsWith('tv') ? 'tv' : 'bai'
  const firstLesson = `${prefix}01`
  if (lessonId === firstLesson) return true
  const num = parseInt(lessonId.replace(prefix, ''), 10)
  const prevId = `${prefix}${String(num - 1).padStart(2, '0')}`
  return getBestStars(prevId, grade) >= 1
}

export function getTotalCoins(grade = 'lop2') {
  return _coins[grade] ?? 0
}

export function getTotalStars(grade = 'lop2', subject) {
  const subjectData = _prog[grade]?.[subject]
  if (!subjectData) return 0
  let total = 0
  for (const lessonId of Object.keys(subjectData)) {
    total += getBestStars(lessonId, grade)
  }
  return total
}

export function hasBadge(badgeId, grade = 'lop2') {
  return _badges[grade]?.has(badgeId) ?? false
}

export function getGradeProgress(grade = 'lop2') {
  return _prog[grade] ?? {}
}

// ─── Sync writes (update cache + persist to Dexie async) ─────────────────────
export function saveLessonResult(lessonId, level, stars, coinsEarned, grade = 'lop2') {
  const subject = _subjectFrom(lessonId)
  _ensurePath(grade, subject, lessonId)

  const current = _prog[grade][subject][lessonId][level] ?? 0
  if (stars > current) {
    _prog[grade][subject][lessonId][level] = stars
    db.progress.put({ grade, subject, lessonId, level, stars }).catch(() => {})
  }

  const newTotal = (_coins[grade] ?? 0) + coinsEarned
  _coins[grade] = newTotal
  db.coins.put({ grade, total: newTotal }).catch(() => {})
}

export function saveBadge(badgeId, grade = 'lop2') {
  _badges[grade] ??= new Set()
  if (_badges[grade].has(badgeId)) return false
  _badges[grade].add(badgeId)
  db.badges.put({ grade, badgeId, unlockedAt: Date.now() }).catch(() => {})
  return true
}

export function resetProgress() {
  _prog = {}
  _coins = {}
  _badges = {}
  Promise.all([
    db.progress.clear(),
    db.coins.clear(),
    db.badges.clear(),
  ]).catch(() => {})
}
