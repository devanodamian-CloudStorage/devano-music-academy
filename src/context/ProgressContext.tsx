import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { ALL_GUITAR_TOPIC_IDS } from '../data/guitarLessons'
import { ALL_THEORY_TOPIC_IDS } from '../data/musicTheory'

export interface QuizAttempt {
  id: string
  categoryLabel: string
  score: number
  total: number
  percentage: number
  timestamp: string
}

interface StoredProgressState {
  completedLessonIds: string[]
  quizHistory: QuizAttempt[]
}

interface ProgressContextValue {
  completedLessonIds: string[]
  quizHistory: QuizAttempt[]
  totalLessonsCount: number
  completedCount: number
  remainingCount: number
  overallPercentage: number
  guitarCompletedCount: number
  guitarTotalCount: number
  theoryCompletedCount: number
  theoryTotalCount: number
  isLessonCompleted: (id: string) => boolean
  toggleLesson: (id: string) => void
  markLessonComplete: (id: string) => void
  recordQuizAttempt: (categoryLabel: string, score: number, total: number) => void
  resetProgress: () => void
}

const STORAGE_KEY = 'devano_music_academy_progress_v1'
const ALL_TOPIC_IDS = [...ALL_GUITAR_TOPIC_IDS, ...ALL_THEORY_TOPIC_IDS]

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined)

function loadInitialState(): StoredProgressState {
  if (typeof window === 'undefined') {
    return { completedLessonIds: [], quizHistory: [] }
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return { completedLessonIds: [], quizHistory: [] }
    const parsed = JSON.parse(raw) as Partial<StoredProgressState>
    return {
      completedLessonIds: Array.isArray(parsed.completedLessonIds)
        ? parsed.completedLessonIds.filter((id) => ALL_TOPIC_IDS.includes(id))
        : [],
      quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory : [],
    }
  } catch {
    return { completedLessonIds: [], quizHistory: [] }
  }
}

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<StoredProgressState>(() => loadInitialState())

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [state])

  const value = useMemo<ProgressContextValue>(() => {
    const completedSet = new Set(state.completedLessonIds)
    const totalLessonsCount = ALL_TOPIC_IDS.length
    const completedCount = state.completedLessonIds.length
    const remainingCount = Math.max(0, totalLessonsCount - completedCount)
    const overallPercentage =
      totalLessonsCount > 0 ? Math.round((completedCount / totalLessonsCount) * 100) : 0

    const guitarCompletedCount = ALL_GUITAR_TOPIC_IDS.filter((id) =>
      completedSet.has(id),
    ).length
    const theoryCompletedCount = ALL_THEORY_TOPIC_IDS.filter((id) =>
      completedSet.has(id),
    ).length

    return {
      completedLessonIds: state.completedLessonIds,
      quizHistory: state.quizHistory,
      totalLessonsCount,
      completedCount,
      remainingCount,
      overallPercentage,
      guitarCompletedCount,
      guitarTotalCount: ALL_GUITAR_TOPIC_IDS.length,
      theoryCompletedCount,
      theoryTotalCount: ALL_THEORY_TOPIC_IDS.length,
      isLessonCompleted: (id: string) => completedSet.has(id),
      toggleLesson: (id: string) => {
        setState((prev) => {
          const exists = prev.completedLessonIds.includes(id)
          return {
            ...prev,
            completedLessonIds: exists
              ? prev.completedLessonIds.filter((item) => item !== id)
              : [...prev.completedLessonIds, id],
          }
        })
      },
      markLessonComplete: (id: string) => {
        setState((prev) =>
          prev.completedLessonIds.includes(id)
            ? prev
            : { ...prev, completedLessonIds: [...prev.completedLessonIds, id] },
        )
      },
      recordQuizAttempt: (categoryLabel: string, score: number, total: number) => {
        const percentage = total > 0 ? Math.round((score / total) * 100) : 0
        const attempt: QuizAttempt = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          categoryLabel,
          score,
          total,
          percentage,
          timestamp: new Date().toISOString(),
        }
        setState((prev) => ({
          ...prev,
          quizHistory: [attempt, ...prev.quizHistory].slice(0, 20),
        }))
      },
      resetProgress: () => {
        setState({ completedLessonIds: [], quizHistory: [] })
      },
    }
  }, [state])

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext)
  if (!ctx) {
    throw new Error('useProgress must be used inside ProgressProvider')
  }
  return ctx
}
