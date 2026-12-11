import {getExercise, isLesson, lessonIds, lessons, type ExerciseKey, type LessonId} from './lessons'

export type Draft = { code?: string; fill?: string; choice?: number; lines?: number[]; hints?: number; passed?: boolean }
export type Progress = {
  completed: LessonId[]
  steps: Partial<Record<LessonId, number>>
  drafts: Partial<Record<ExerciseKey, Draft>>
  practiceDrafts: Partial<Record<ExerciseKey, Draft>>
  mistakes: ExerciseKey[]
  resume: LessonId | null
}

export const key = 'zeynalabdin-code-progress-v2'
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
    const saved = object(read(key))
    const completed = Array.isArray(saved.completed) ? saved.completed : []
    state.completed = lessonIds.filter(id => completed.includes(id) || (Array.isArray(old) && old.includes(id)))
    for (const [id, step] of Object.entries(object(saved.steps))) {
      if (!isLesson(id) || typeof step !== 'number' || !Number.isInteger(step) || step < 0) continue
      if (id === 'hello' && step >= 1 && step <= 6) {
        // Keep prior exercises available for review; resume at the matching new activity.
        state.steps[id] = step === 1 || step === 5 ? 7 : step === 4 ? 9 : 8
      }
      else if (step <= lessons[id].exercises.length || getExercise(`${id}:${step}`)) state.steps[id] = step
    }
    for (const field of ['drafts', 'practiceDrafts'] as const) {
      for (const [id, entry] of Object.entries(object(saved[field]))) {
        const exercise = getExercise(id)
        if (!exercise) continue
        const draft = object(entry)
        const sanitized: Draft = {}
        if (typeof draft.code === 'string') sanitized.code = draft.code
        if (typeof draft.fill === 'string') sanitized.fill = draft.fill
        if (typeof draft.choice === 'number') sanitized.choice = draft.choice
        if (exercise.kind === 'build' && Array.isArray(draft.lines)) {
          const length = exercise.lines.length
          sanitized.lines = [...new Set(draft.lines.filter(line => Number.isInteger(line) && line >= 0 && line < length))]
        }
        if (draft.hints === 1 || draft.hints === 2) sanitized.hints = draft.hints
        if (draft.passed === true) sanitized.passed = true
        state[field][id as ExerciseKey] = sanitized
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

export function unlocked(id: LessonId, completed: LessonId[]) {
  return completed.includes(id) || id === 'hello' || (id === 'variables' ? completed.includes('hello') : completed.includes('variables'))
}
