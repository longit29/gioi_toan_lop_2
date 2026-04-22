import { useState, useCallback } from 'react'
import { calcStars, calcCoins } from '../utils/questionEngine'

export function useGame(questions) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState([])
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [isComplete, setIsComplete] = useState(false)

  const currentQuestion = questions[currentIndex] || null
  const correctCount = answers.filter(a => a.correct).length

  const submitAnswer = useCallback((userAnswer) => {
    if (showFeedback || isComplete) return

    const question = questions[currentIndex]
    let correct = false

    if (['drag_drop', 'word_match', 'sentence_arrange'].includes(question.type)) {
      // Compare arrays
      correct = JSON.stringify(userAnswer) === JSON.stringify(question.answer)
    } else if (question.type === 'true_false') {
      correct = String(userAnswer) === String(question.answer)
    } else {
      correct = String(userAnswer).trim().toLowerCase() === String(question.answer).trim().toLowerCase()
    }

    setSelectedAnswer(userAnswer)
    setShowFeedback(true)
    setAnswers(prev => [...prev, { questionId: question.id, userAnswer, correct }])
  }, [currentIndex, questions, showFeedback, isComplete])

  const nextQuestion = useCallback(() => {
    setShowFeedback(false)
    setSelectedAnswer(null)
    if (currentIndex + 1 >= questions.length) {
      setIsComplete(true)
    } else {
      setCurrentIndex(prev => prev + 1)
    }
  }, [currentIndex, questions.length])

  const stars = isComplete ? calcStars(correctCount, questions.length) : 0
  const coins = isComplete ? calcCoins(correctCount, answers) : 0

  return {
    currentIndex,
    currentQuestion,
    answers,
    selectedAnswer,
    showFeedback,
    isComplete,
    correctCount,
    stars,
    coins,
    submitAnswer,
    nextQuestion,
    total: questions.length,
  }
}
