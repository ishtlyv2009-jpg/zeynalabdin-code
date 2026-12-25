import {course, getExercise, isLesson, lessonIds, lessons, type ExerciseKey, type LessonId} from './lessons'

export type Draft = { choice?: number; passed?: boolean }
export type Progress = {
  completed: LessonId[]
  steps: Partial<Record<LessonId, number>>
  drafts: Partial<Record<ExerciseKey, Draft>>
  practiceDrafts: Partial<Record<ExerciseKey, Draft>>
  mistakes: ExerciseKey[]
  resume: LessonId | null
}

export const key = 'zeynalabdin-code-progress-v3'
const legacyKey = 'zeynalabdin-code-progress'
const empty = (): Progress => ({completed: [], steps: {}, drafts: {}, practiceDrafts: {}, mistakes: [], resume: null})
const object = (value: unknown): Record<string, unknown> =>
  value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {}

function read(key: string): unknown {
  try { return JSON.parse(localStorage.getItem(key) ?? 'null') }
  catch { return null }
}

export function readProgress(): Progress {
  const state = empty()
  try {
    const old = read(legacyKey)
    const current = read(key)
    const saved = object(current ?? read('zeynalabdin-code-progress-v2'))
    const completed = Array.isArray(saved.completed) ? saved.completed : []
    state.completed = lessonIds.filter(id => completed.includes(id) || (Array.isArray(old) && old.includes(id)))
    for (const [id, step] of Object.entries(object(saved.steps))) {
      if (!isLesson(id) || typeof step !== 'number' || !Number.isInteger(step) || step < 0) continue
      if (id === 'hello' && step >= 1 && step <= 6) {
        // Keep prior exercises available for review; resume at the matching new activity.
        state.steps[id] = step === 1 || step === 5 ? 7 : step === 4 ? 9 : 8
      }
      else if ((id === 'numbers' || id === 'conditions') && step === 5) state.steps[id] = 4
      else if (step === 0 || lessons[id].order.includes(step)) state.steps[id] = step
    }
    // Older drafts refer to a different answer set. Preserve their lesson position and XP.
    if (current) for (const field of ['drafts', 'practiceDrafts'] as const) {
      for (const [id, entry] of Object.entries(object(saved[field]))) {
        const exercise = getExercise(id)
        const draft = object(entry)
        const choice = draft.choice
        if (!exercise || typeof choice !== 'number' || !Number.isInteger(choice) || choice < 0 || choice >= exercise.options.length) continue
        state[field][id as ExerciseKey] = {choice, passed: draft.passed === true && choice === exercise.answer}
      }
    }
    if (Array.isArray(saved.mistakes)) state.mistakes = [...new Set(saved.mistakes.filter((id): id is ExerciseKey => typeof id === 'string' && !!getExercise(id)))]
    state.resume = isLesson(saved.resume) ? saved.resume : null
  } catch { /* A fresh session is usable when storage is unavailable. */ }
  return state
}

export function saveProgress(state: Progress) {
  try { localStorage.setItem(key, JSON.stringify(state)) } catch { /* Keep in-memory progress. */ }
}

export function prerequisite(id: LessonId): LessonId | undefined {
  return id === 'profile' ? 'dictionaries' : course[course.findIndex(lesson => lesson === id) - 1]
}

export function unlocked(id: LessonId, completed: LessonId[]) {
  const previous = prerequisite(id)
  return completed.includes(id) || !previous || completed.includes(previous)
}
