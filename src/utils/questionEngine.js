export function shuffleArray(arr) {
  const result = [...arr]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

export function getQuestions(lessonData, level, count = 10) {
  const pool = lessonData.levels[level] || []
  const shuffled = shuffleArray(pool)
  return shuffled.slice(0, Math.min(count, shuffled.length))
}

export function calcStars(correct, total) {
  if (total === 0) return 0
  const pct = (correct / total) * 100
  if (pct >= 90) return 3
  if (pct >= 70) return 2
  if (pct >= 50) return 1
  return 0
}

export function calcCoins(correct, answers) {
  let coins = 0
  let combo = 0
  for (const ans of answers) {
    if (ans.correct) {
      combo++
      coins += 10
      if (combo >= 3) coins += 5  // combo bonus
    } else {
      combo = 0
    }
  }
  return coins
}

// Shuffle the options of a multiple_choice question so they appear random
export function shuffleOptions(question) {
  if (question.type !== 'multiple_choice') return question
  return {
    ...question,
    options: shuffleArray(question.options),
  }
}
