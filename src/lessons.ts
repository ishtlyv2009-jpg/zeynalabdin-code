export const optionLabels = ['A', 'B', 'C', 'D', 'E', 'F'] as const

export type Exercise = {
  prompt: string
  code: string
  options: readonly [string, string, string, string, string, string]
  answer: 0 | 1 | 2 | 3 | 4 | 5
  hint: string
  correct: string
  example: string
  explanation: string
}
export type Rule = 'hello' | 'hello-fix' | 'print-dog' | 'print-zey' | 'variables' | 'variables-fix' | 'profile'
export type Lesson = {
  title: string; topic: string; celebrate: string; explanation: string; example: string; exampleFeedback: string
  order: number[]; questions: Record<number, Exercise>
}

const cat: Exercise = {
  prompt: 'What will you see?', code: 'print("Cat")',
  options: ['Dog', '"Cat"', 'Cat', 'cat', 'print', 'CAT'], answer: 2,
  hint: 'Look at the word inside the quotes. The quotes stay in the code.',
  correct: 'Yes! print() shows Cat without the quotes.',
  example: 'print("Hi!")', explanation: 'print() shows the words inside the quotes.',
}
const dog: Exercise = {
  prompt: 'Which line shows Dog?', code: '',
  options: ['print("Cat")', 'print("dog")', 'print(Dog)', 'print("Dog!")', 'print("Dog")', 'print("Dogs")'], answer: 4,
  hint: 'Find Dog with a capital D, inside quotes, with no extra marks.',
  correct: 'Right! print("Dog") shows Dog, with a capital D.',
  example: 'print("Cat")', explanation: 'Change the word in quotes to show a different word.',
}
const greeting: Exercise = {
  prompt: 'Which line shows exactly Hello, Zey?', code: '',
  options: ['print("Hello, Zey")', 'print("Hello Zey")', 'print("Hi, Zey")', 'print("Hello, Cat")', 'print("Hello")', 'print("Zey")'], answer: 0,
  hint: 'Look for both words, with a comma and a space between them.',
  correct: 'Nice! Python shows the comma and space just as you wrote them.',
  example: 'print("Hi, Ada")', explanation: 'Python keeps the spaces and marks inside a message.',
}

export const lessons = {
  hello: {
    title: 'Hello, Python!', topic: 'Output with print()',
    explanation: 'Let’s make the computer say Hi!', example: 'print("Hi!")',
    exampleFeedback: 'print() shows words on the screen!',
    celebrate: 'You can use print() to show a word or a whole message!',
    order: [7, 8, 9],
    // Keep old review links usable while replacing their question format.
    questions: {1: cat, 2: dog, 3: greeting, 4: greeting, 5: cat, 6: dog, 7: cat, 8: dog, 9: greeting},
  },
  variables: {
    title: 'Variables', topic: 'Store and reuse values',
    explanation: 'A variable is like a box with a name. Let’s put Ada in a box called name.',
    example: 'name = "Ada"\nprint(name)', exampleFeedback: 'print(name) shows the word stored in name.',
    celebrate: 'You stored a word in a variable and showed it on the screen!',
    order: [1, 2, 3, 4],
    questions: {
      1: {
        prompt: 'What number will you see?', code: 'score = 10\nprint(score)',
        options: ['1', '5', '0', '10', '100', '11'], answer: 3,
        hint: 'Look at the number after the equals sign.',
        correct: 'Yes! score holds 10, so print(score) shows 10.',
        example: 'points = 7\nprint(points)', explanation: 'The number after = goes into the variable.',
      },
      2: {
        prompt: 'Which line shows Ada?', code: 'name = "Ada"',
        options: ['print("name")', 'print(name)', 'print("ADA")', 'print(Ada)', 'print("Ada!")', 'print("Hi")'], answer: 1,
        hint: 'Use name without quotes to look inside the variable.',
        correct: 'Yes! print(name) reads the value stored in name.',
        example: 'city = "Baku"\nprint(city)', explanation: 'Use a variable name without quotes to show its value.',
      },
      3: {
        prompt: 'Which line stores Python in language?', code: '',
        options: ['language = "Dog"', 'print("Python")', 'Python = "language"', 'language = 10', 'language = "python"', 'language = "Python"'], answer: 5,
        hint: 'Put language before = and "Python" after it.',
        correct: 'Exactly! language is the name and "Python" is the value.',
        example: 'color = "teal"\nprint(color)', explanation: 'Put the name on the left and the value on the right.',
      },
      4: {
        prompt: 'What will you see now?', code: 'name = "Ada"\nname = "Zey"\nprint(name)',
        options: ['Ada', 'Name', 'Zey', 'Ada Zey', 'name', '"Zey"'], answer: 2,
        hint: 'The second line puts a new word in the same box.',
        correct: 'Right! name now holds Zey. The new value replaced Ada.',
        example: 'pet = "Cat"\npet = "Dog"\nprint(pet)', explanation: 'A new assignment replaces the old value.',
      },
    },
  },
  profile: {
    title: 'Create a player profile', topic: 'Final challenge',
    explanation: 'Let’s put a name and level on a player card. Start the message with f and put each variable inside braces.',
    example: 'pet = "Pixel"\nage = 2\nprint(f"Pet: {pet} | Age: {age}")', exampleFeedback: 'The braces put the pet’s name and age into the message.',
    celebrate: 'You can use two variables to show a player card!',
    order: [1],
    questions: {
      1: {
        prompt: 'What will the player card show?', code: 'name = "Zey"\nlevel = 3\nprint(f"{name}: {level}")',
        options: ['name: level', 'Zey: level', '3: Zey', 'Zey: 3', 'Zey 3', 'Ada: 3'], answer: 3,
        hint: 'The braces get replaced by the values. Keep the colon and space.',
        correct: 'Yes! The braces bring in Zey and 3, and the colon stays between them.',
        example: 'pet = "Pixel"\nprint(f"Pet: {pet}")', explanation: 'In a message that starts with f, braces bring in a variable’s value.',
      },
    },
  },
} satisfies Record<string, Lesson>

export type LessonId = keyof typeof lessons
export const lessonIds = Object.keys(lessons) as LessonId[]
export const reward = 20
export const upcoming = ['Numbers & Strings', 'If Statements', 'Loops']
export type ExerciseKey = `${LessonId}:${number}`
export const exerciseKey = (id: LessonId, step: number): ExerciseKey => `${id}:${step}`
export function isLesson(value: unknown): value is LessonId {
  return typeof value === 'string' && Object.hasOwn(lessons, value)
}
export function getExercise(key: string) {
  const [id, step] = key.split(':')
  if (!isLesson(id) || key !== exerciseKey(id, Number(step))) return undefined
  const lesson: Lesson = lessons[id]
  return lesson.questions[Number(step)]
}
