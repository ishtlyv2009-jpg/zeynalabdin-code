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
  numbers: {
    title: 'Numbers & Strings', topic: 'Work with values and text',
    explanation: 'Python can do math with numbers. Text in quotes is called a string.',
    example: 'print(2 + 3)\nprint("2" + "3")',
    exampleFeedback: 'The numbers add up to 5. The strings join to make 23.',
    celebrate: 'You can add numbers, join strings and repeat text!',
    order: [1, 2, 3, 4],
    questions: {
      1: {
        prompt: 'What will Python show?', code: 'print(4 + 2)',
        options: ['42', '4', '2', '8', '6', '4 + 2'], answer: 4,
        hint: 'There are no quotes, so add the two numbers.',
        correct: 'Right! 4 plus 2 is 6.',
        example: 'print(1 + 3)', explanation: 'With numbers, + means add.',
      },
      2: {
        prompt: 'Which value is a string?', code: '',
        options: ['6', '"6"', '3 + 3', '7', '2 * 3', '60'], answer: 1,
        hint: 'Look for the value inside quotes.',
        correct: 'Yes! "6" is text because it has quotes.',
        example: 'print("Cat")', explanation: 'A string is text inside quotes, even if it looks like a number.',
      },
      3: {
        prompt: 'What will you see?', code: 'print("Toy" + "Box")',
        options: ['Toy Box', 'BoxToy', 'Toy', 'ToyBox', 'Toy+Box', 'Box'], answer: 3,
        hint: 'Join the words in order. Python does not add a space.',
        correct: 'Exactly! The two strings join to make ToyBox.',
        example: 'print("Sun" + "day")', explanation: 'With strings, + joins text together.',
      },
      4: {
        prompt: 'What will you see?', code: 'print("Ha" * 3)',
        options: ['HaHaHa', 'Ha3', 'HaHa', '3Ha', 'Ha Ha Ha', 'Ha'], answer: 0,
        hint: 'Write Ha three times in a row.',
        correct: 'Right! Python repeats Ha three times without spaces.',
        example: 'print("Yo" * 2)', explanation: 'A string times a number repeats the text.',
      },
      5: {
        prompt: 'Which line shows Level 3?', code: 'level = 3',
        options: ['print("Level " + level)', 'print("Level " + "level")', 'print("Level")', 'print(str(level))', 'print("Level" + str(level))', 'print("Level " + str(level))'], answer: 5,
        hint: 'Use str(level) to turn 3 into text. Keep the space after Level.',
        correct: 'Great! str(level) turns 3 into text, so Python can join it with "Level ".',
        example: 'print("Age " + str(8))', explanation: 'Use str() to turn a number into text before joining it with another string.',
      },
    },
  },
  conditions: {
    title: 'If Statements', topic: 'Make decisions in code',
    explanation: 'I can open the door if I have the key. Python uses if to check a rule. If the rule is true, Python runs the line underneath.',
    example: 'has_key = True\nif has_key:\n    print("Door opens")',
    exampleFeedback: 'I have the key! has_key is True, so Python shows Door opens.',
    celebrate: 'You helped me give Python a rule and choose what happens next!',
    order: [1, 2, 3, 4],
    questions: {
      1: {
        prompt: 'What will Python show?', code: 'paper = 2\nif paper > 0:\n    print("Print")',
        options: ['Paper', '2', 'Print', '0', 'True', 'False'], answer: 2,
        hint: 'We have 2 sheets. Is 2 greater than 0?',
        correct: 'Exactly! We have paper, so Python shows Print.',
        example: 'if 3 > 1:\n    print("Yes")', explanation: 'I use > to check if the number on the left is bigger.',
      },
      2: {
        prompt: 'Which lines will show Done?', code: '',
        options: ['if 2 < 1:\n    print("Done")', 'if 2 > 3:\n    print("Done")', 'if 1 > 1:\n    print("Done")', 'if 3 < 2:\n    print("Done")', 'if 2 > 1:\n    print("Done")', 'if 0 > 1:\n    print("Done")'], answer: 4,
        hint: 'Find the one true rule. Read > as “greater than.”',
        correct: 'Right! 2 is greater than 1, so Python shows Done.',
        example: 'if 1 > 2:\n    print("Yes")\nprint("End")', explanation: 'If the rule is false, Python skips the indented line.',
      },
      3: {
        prompt: 'Which rule checks for exactly 2 sheets?', code: 'paper = 2',
        options: ['paper == 2', 'paper > 2', 'paper < 2', 'paper == 0', 'paper > 0', 'paper == 3'], answer: 0,
        hint: 'Look for two equals signs with 2 on the right.',
        correct: 'Yes! paper == 2 asks if paper is exactly 2.',
        example: 'if 4 == 4:\n    print("Same")', explanation: 'I use == to ask if two values are the same.',
      },
      4: {
        prompt: 'What will Python show when the box is empty?', code: 'paper = 0\nif paper > 0:\n    print("Print")\nelse:\n    print("Wait")',
        options: ['Print', '0', 'Print Wait', 'True', 'Paper', 'Wait'], answer: 5,
        hint: '0 is not greater than 0. Look at the line under else.',
        correct: 'Yes! We have no paper, so else tells Python to show Wait.',
        example: 'if 1 > 2:\n    print("Yes")\nelse:\n    print("No")', explanation: 'Use else for what should happen when the rule is false.',
      },
      5: {
        prompt: 'What will Python show, in order?', code: 'paper = 2\nif paper > 0:\n    print("Print")\nelse:\n    print("Wait")\nprint("End")',
        options: ['End', 'Print\nEnd', 'Wait\nEnd', 'Print\nWait', 'End\nPrint', 'Print'], answer: 1,
        hint: 'The last print() is outside both paths. It always runs.',
        correct: 'Great work! Python chooses Print, then runs the last line and shows End.',
        example: 'if 1 == 2:\n    print("Yes")\nelse:\n    print("No")\nprint("Done")', explanation: 'A line without spaces at the start can run after either path.',
      },
    },
  },
  loops: {
    title: 'Loops', topic: 'Repeat a command',
    explanation: 'I stamp each card the same way. Python can repeat an action too. for with range(3) runs the line underneath three times.',
    example: 'for stamp in range(3):\n    print("Stamp!")',
    exampleFeedback: 'Stamp! appeared three times, once for each turn.',
    celebrate: 'You taught Python to repeat a command with a loop!',
    order: [1, 2, 3, 4],
    questions: {
      1: {
        prompt: 'How many times will Hi! appear?', code: 'for turn in range(3):\n    print("Hi!")',
        options: ['1', '2', '4', '3', '0', '6'], answer: 3,
        hint: 'Look at the number inside range().',
        correct: 'Yes! range(3) gives the loop three turns.',
        example: 'for turn in range(2):\n    print("Tap!")', explanation: 'With range(2), Python runs the indented line twice.',
      },
      2: {
        prompt: 'Which one gives the loop five turns?', code: '',
        options: ['range(5)', 'range(4)', 'range(3)', 'range(2)', 'range(0)', 'range(1)'], answer: 0,
        hint: 'Put the number of turns inside the parentheses.',
        correct: 'Right! range(5) gives the loop five turns.',
        example: 'for turn in range(4):\n    print("Tap!")', explanation: 'To change the number of turns, I change the number inside range().',
      },
      3: {
        prompt: 'Which word appears twice?', code: 'for turn in range(2):\n    print("Tap!")\nprint("Done!")',
        options: ['Done!', 'turn', 'Tap! Done!', 'range', 'for', 'Tap!'], answer: 5,
        hint: 'Look for the print() line that is shifted to the right.',
        correct: 'Exactly! Tap! repeats. Done! appears once after the loop.',
        example: 'for turn in range(2):\n    print("Hi!")\nprint("Bye!")', explanation: 'Only the indented line repeats. The line after the loop runs once.',
      },
      4: {
        prompt: 'Which numbers appear, in order?', code: 'for turn in range(3):\n    print(turn)',
        options: ['1\n2\n3', '0\n1\n2', '0\n1\n2\n3', '3\n2\n1', '3\n3\n3', '0\n0\n0'], answer: 1,
        hint: 'Start at 0 and count out three turns.',
        correct: 'Well done! The three turns are numbered 0, 1, and 2.',
        example: 'for turn in range(2):\n    print(turn)', explanation: 'The first turn is numbered 0. With range(2), the next is 1.',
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
export const course = ['hello', 'variables', 'numbers', 'conditions', 'loops'] as const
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
