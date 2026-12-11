export const lessons = [
  { id: 'hello', title: 'Hello, Python!', description: 'Write your first line of Python and make it speak.', icon: 'terminal' },
  { id: 'variables', title: 'Variables', description: 'Give your data a name and use it in your code.', icon: 'variable' },
  { id: 'types', title: 'Numbers & Strings', description: 'Work with numbers and text in Python.', icon: 'types' },
  { id: 'if', title: 'If Statements', description: 'Teach your code to make decisions.', icon: 'branch' },
  { id: 'loops', title: 'Loops', description: 'Repeat actions without repeating yourself.', icon: 'loop' },
] as const

export const content = {
  hello: {
    explanation: 'Python runs instructions one at a time. Use print() to display something in the output. Put text inside quotes so Python knows it is a string.',
    example: 'print("Hello!")',
    exampleOutput: 'Hello!',
    question: 'What does this line display?',
    snippet: 'print("Hello!")',
    options: ['"Hello!"', 'Hello!', 'print'],
    answer: 1,
    choiceHint: 'Python uses the quotes to mark the text. What is inside them?',
    fillPrompt: 'Fill in the missing function name to display the text.',
    before: '',
    after: '("Hello!")',
    fillAnswer: 'print',
    fillHint: 'Use the function that displays a value in the output.',
    challenge: 'Write Python code that displays exactly Hello, Zeynalabdin!',
    starter: '# Write your code here\n',
    codeHint: 'Put the exact greeting inside quotes and pass it to print().',
  },
  variables: {
    explanation: 'A variable is a name for a value. Put the name on the left of = and the value on the right. To print its value, pass the name to print() without quotes.',
    example: 'name = "Ada"\nprint(name)',
    exampleOutput: 'Ada',
    question: 'What value is stored in the variable score?',
    snippet: 'score = 10',
    options: ['score', '10', '0'],
    answer: 1,
    choiceHint: 'Look to the right of the equals sign.',
    fillPrompt: 'Fix the second line so it displays the value Ada.',
    before: 'name = "Ada"\n',
    after: '',
    fillAnswer: 'print(name)',
    fillHint: 'Pass name to print() without quotes, so Python reads the variable.',
    challenge: 'Create a variable called name, assign it any non-empty text, then display its value using print(name).',
    starter: '# Create and print your variable\n',
    codeHint: 'Try assigning quoted text to name on the first line, then write print(name) on the next.',
  },
} as const

export type LessonId = keyof typeof content
export const reward = 20
