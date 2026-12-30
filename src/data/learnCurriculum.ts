import { LEARN_CATEGORIES_A_TO_C, type LearnCategory, type LearnLesson } from './learnCurriculum1'
import { LEARN_CATEGORIES_D_TO_F } from './learnCurriculum2'

export * from './learnCurriculum1'

export const LEARN_CATEGORIES: LearnCategory[] = [
  ...LEARN_CATEGORIES_A_TO_C,
  ...LEARN_CATEGORIES_D_TO_F,
]

export const ALL_LEARN_LESSONS: LearnLesson[] = LEARN_CATEGORIES.flatMap((cat) => cat.lessons)
export const ALL_LEARN_LESSON_IDS: string[] = ALL_LEARN_LESSONS.map((l) => l.id)

export function findLessonById(lessonId: string): {
  category: LearnCategory
  lesson: LearnLesson
  globalIndex: number
} | null {
  for (const cat of LEARN_CATEGORIES) {
    const found = cat.lessons.find((l) => l.id === lessonId)
    if (found) {
      const globalIndex = ALL_LEARN_LESSONS.findIndex((l) => l.id === lessonId)
      return { category: cat, lesson: found, globalIndex }
    }
  }
  return null
}
