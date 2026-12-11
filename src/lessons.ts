type Guidance = { hints: readonly [string, string]; zey?: { correct: string } }
type Predict = Guidance & { kind: 'predict'; prompt: string; code: string; options: string[]; answer: number; explanations: string[] }
type Build = Guidance & { kind: 'build'; prompt: string; lines: string[]; order: number[]; error: string }
type Code = Guidance & { kind: 'fix' | 'write'; prompt: string; starter: string; rule: Rule }
type Fill = Guidance & { kind: 'fill'; prompt: string; suffix: string; answer: string; error: string }
type Message = Guidance & { kind: 'message'; prompt: string; starter: string; rule: Rule }
export type Exercise = Predict | Build | Code | Fill | Message
export type Rule = 'hello' | 'hello-fix' | 'print-dog' | 'print-zey' | 'variables' | 'variables-fix' | 'profile'
export type Lesson = { title: string; topic: string; skill: string; celebrate?: string; exampleFeedback?: string; explanation: string; example: string; output: string; exercises: Exercise[]; guide?: { exercises: Record<number, Exercise>; order: number[]; complete: string; afterExample?: string } }

export const lessons = {
  hello: {
    title: 'Hello, Python!', topic: 'Output with print()', skill: 'Display text with print()',
    explanation: 'Let’s make the computer say Hi!',
    guide: {
      order: [7, 8, 9],
      afterExample: 'print() shows words on the screen.',
      complete: 'You made the computer show your own message!',
      exercises: {
        7: {kind: 'predict', prompt: 'What will you see?', code: 'print("Cat")',
          options: ['Cat', 'Dog'], answer: 0,
          explanations: ['', 'Look at the word between the quotes. Try again!'],
          hints: ['Look at the word between the quotes.', 'print("Hi!") shows Hi!'],
          zey: {correct: 'You got it! The word in the quotes is Cat.'}},
        8: {kind: 'message', prompt: 'Change Cat to Dog. Then tap Try it.', starter: 'Cat', rule: 'print-dog',
          hints: ['Look at the word between the quotes.', 'Type Dog between the quotes.'],
          zey: {correct: 'You changed the word to Dog. That’s what the computer showed!'}},
        9: {kind: 'message', prompt: 'Make the computer say Hello, Zey!', starter: '', rule: 'print-zey',
          hints: ['Look at the words between the quotes.', 'Type Hello, Zey! between the quotes.'],
          zey: {correct: 'You made the computer show your own message!'}},
        5: {kind: 'predict', prompt: 'What will print("Hi, Zey!") show?', code: 'print("Hi, Zey!")',
          options: ['"Hi, Zey!"', 'Hi, Zey!', 'print("Hi, Zey!")'], answer: 1,
          explanations: ['The quotes mark the text. Try the same words without the quotes.', '', 'Look inside the parentheses. Try choosing just the text that print() displays.'],
          hints: ['Look at the words inside the quotes.', 'print("Hi!") shows Hi!'],
          zey: {correct: 'Nice! Python shows the text without the quotation marks.'}},
        6: {kind: 'fill', prompt: 'Which command prints this message?', suffix: '("Welcome!")', answer: 'print',
          error: 'Type just the command name before the parentheses. Give it another try!',
          hints: ['Which command did we use to show Hello!?', 'In print("Hi!"), print is the command.'],
          zey: {correct: 'Exactly! print() displays the text inside the parentheses.'}},
        4: {kind: 'write', prompt: 'Your turn! Write one line of Python that displays Hello, Zeynalabdin!', starter: '', rule: 'hello',
          hints: ['Put the greeting inside quotes, then put it between the parentheses.', 'To display Hello, Ada!, write print("Hello, Ada!").'],
          zey: {correct: 'You got it! Your code displayed Hello, Zeynalabdin!'}},
      },
    },
    example: 'print("Hi!")', output: 'Hi!',
    exercises: [
      { kind: 'predict', prompt: 'What will this line display?', code: 'print("Hello!")', options: ['"Hello!"', 'Hello!', 'print'], answer: 1,
        explanations: ['Quotation marks mark the start and end of the string. They are missing from the output.', '', 'print is the function name. The text inside its parentheses is the value it displays.'],
        hints: ['Look at the text between the quotation marks.', 'print("Hi!") displays Hi!'] },
      { kind: 'fix', prompt: 'The function name is misspelled. Fix the line so it displays Hello!', starter: 'prnt("Hello!")', rule: 'hello-fix',
        hints: ['Look at the letters before the opening parenthesis.', 'To display Hi!, use print("Hi!").'] },
      { kind: 'build', prompt: 'Build a program that displays First on one line and Second on the next. Select the lines in order.', lines: ['print("Second")', 'print("First")'], order: [1, 0],
        error: 'Python runs the top line first. Put the command that displays First above the one that displays Second.',
        hints: ['Which line displays First?', 'To display A before B, place print("A") above print("B").'] },
      { kind: 'write', prompt: 'Write Python code that displays exactly Hello, Zeynalabdin!', starter: '', rule: 'hello',
        hints: ['Pass the greeting as a quoted string to print().', 'To display Hello, Ada!, write print("Hello, Ada!").'] },
    ],
  },
  variables: {
    title: 'Variables', topic: 'Store and reuse values', skill: 'Assign a value and display it by name',
    explanation: 'A variable is like a box with a name. Let’s put Ada in a box called name.',
    exampleFeedback: 'print(name) shows the word stored in name.',
    celebrate: 'You stored a word in a variable and showed it on the screen!',
    example: 'name = "Ada"\nprint(name)', output: 'Ada',
    exercises: [
      { kind: 'predict', prompt: 'What number will you see?', code: 'score = 10\nprint(score)', options: ['score', '10', '0'], answer: 1,
        explanations: ['score is the variable name. Python looks up the value assigned to it.', '', 'The assignment stores 10 in score, so print(score) displays 10.'],
        hints: ['Look at the number after =.', 'If points = 7, then print(points) displays 7.'], zey: {correct: 'Yes! score holds the number 10.'} },
      { kind: 'fix', prompt: 'Fix the second line so it displays Ada using the variable name.', starter: 'name = "Ada"\nprint("name")', rule: 'variables-fix',
        hints: ['Take the quotes off name in print().', 'If city = "Baku", then print(city) displays Baku.'], zey: {correct: 'You took out the quotes, so Python looked inside the variable.'} },
      { kind: 'build', prompt: 'Build a program that stores the text Python in language and then displays it.', lines: ['print(language)', 'language = "Python"', 'print("language")'], order: [1, 0],
        error: 'Assign language before reading it, then pass language to print without quotes.',
        hints: ['Put a word in the box before trying to show it.', 'With color = "teal" on the first line, print(color) displays teal.'], zey: {correct: 'You stored Python first, then showed it!' } },
      { kind: 'write', prompt: 'Create a variable called name with any non-empty text, then display its value using print(name).', starter: '', rule: 'variables',
        hints: ['Put a word in name first. Then use print(name).', 'With city = "Baku" on the first line, print(city) displays Baku.'], zey: {correct: 'You chose a name and made the computer show it.'} },
    ],
  },
  profile: {
    title: 'Create a player profile', topic: 'Final challenge', skill: 'Combine text and variables in one line',
    explanation: 'Let’s put a name and level on a player card. Start the message with f and put each variable inside braces.',
    exampleFeedback: 'The braces put the pet’s name and age into the message.',
    celebrate: 'You used two variables to make a player card!',
    example: 'pet = "Pixel"\nage = 2\nprint(f"Pet: {pet} | Age: {age}")', output: 'Pet: Pixel | Age: 2',
    exercises: [
      { kind: 'write', prompt: 'Set name to any non-empty text and level to a positive whole number. Display one line in this format: Player: Ada | Level: 3. Use your own name and level values.', starter: '', rule: 'profile',
        hints: ['Assign both variables first. Include one space on either side of the vertical bar.', 'For food = "Rice" and count = 2, print(f"Food: {food} | Count: {count}") displays Food: Rice | Count: 2.'], zey: {correct: 'Your player card shows the name and level together.'} },
    ],
  },
} satisfies Record<string, Lesson>

export type LessonId = keyof typeof lessons
export const lessonIds = Object.keys(lessons) as LessonId[]
export const reward = 20
export const exerciseTitle = { predict: 'Predict the output', fix: 'Fix the bug', fill: 'Fill in the blank', message: 'Make it speak', build: 'Build the code', write: 'Write your code' }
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
  return lesson.guide?.exercises[Number(step)] ?? lesson.exercises[Number(step) - 1]
}
