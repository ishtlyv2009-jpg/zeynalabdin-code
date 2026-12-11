import {getExercise, lessons, type ExerciseKey, type LessonId} from './lessons'

export const languages = {en: 'English', az: 'Azərbaycan dili', ru: 'Русский'} as const
export type Language = keyof typeof languages
const languageKey = 'zeynalabdin-code-language'
export const isLanguage = (value: unknown): value is Language => typeof value === 'string' && Object.hasOwn(languages, value)

export function readLanguage(): Language {
  try {
    const value = localStorage.getItem(languageKey)
    if (isLanguage(value)) return value
  } catch { /* English remains available without storage. */ }
  return 'en'
}

export function saveLanguage(value: Language) {
  try { localStorage.setItem(languageKey, value) } catch { /* Keep the choice for this session. */ }
}

const en = {
  language: 'Language', light: 'Light', dark: 'Dark', practiceMistakes: 'Practice mistakes',
  tryAgain: 'Try again!', backPractice: 'Back to practice', review: 'Review', practice: 'Practice',
  reviewDescription: 'Try an exercise again to clear it from your list.', emptyReview: 'No mistakes to try again yet.',
  question: (n: number) => `Question ${n}`, course: 'Python Foundations', workshop: 'Zey’s workshop',
  readyNext: 'Ready for the next stop?', readyFirst: 'Ready to write your first code?', upNext: 'Up next',
  continue: 'Continue learning', start: 'Start learning', log: 'Workshop log',
  stops: (n: number) => `${n} of 5 stops`, courseProgress: 'Course progress', map: 'Workshop map', lessonMap: 'Lesson map',
  completed: 'Completed', keepGoing: 'Keep going', nextStop: 'Next stop', startStop: 'Start', resumeStop: 'Continue', ready: 'Ready',
  locked: 'Locked', comingSoon: 'Coming soon', challengeComplete: 'Challenge complete!', lessonComplete: 'Lesson complete!',
  earned: (n: number) => `+${n} XP earned`, practiceComplete: '0 XP · Practice complete', nextLesson: 'Next lesson',
  backMap: 'Back to map', choose: 'Choose an answer', tryExample: 'Try an example',
  step: (n: number, total: number) => `Step ${n} of ${total}`, lessonProgress: 'Lesson progress',
  next: 'Next', check: 'Check', output: 'Output', run: 'Run', runHint: 'Tap Run to see what happens.',
  loading: 'Loading Python…', running: 'Running…', checking: 'Checking…',
  runError: 'Python could not run. Try again.',
  art: 'Zey on a toy workbench with blocks, a desk lamp and a tiny screen that says Hi!',
  upcoming: [['If Statements', 'Make decisions in code'], ['Loops', 'Repeat instructions']],
}
export type Copy = typeof en
const az: Copy = {
  language: 'Dil', light: 'Açıq', dark: 'Tünd', practiceMistakes: 'Səhvləri məşq et',
  tryAgain: 'Bir də yoxla!', backPractice: 'Məşqə qayıt', review: 'Təkrar', practice: 'Məşq et',
  reviewDescription: 'Tapşırığı yenidən et ki, siyahıdan silinsin.', emptyReview: 'Təkrar etmək üçün hələ səhv yoxdur.',
  question: n => `Sual ${n}`, course: 'Python-un əsasları', workshop: 'Zeyin emalatxanası',
  readyNext: 'Növbəti dayanacağa hazırsan?', readyFirst: 'İlk kodunu yazmağa hazırsan?', upNext: 'Növbəti',
  continue: 'Öyrənməyə davam et', start: 'Öyrənməyə başla', log: 'Emalatxana gündəliyi',
  stops: n => `5 dayanacaqdan ${n}`, courseProgress: 'Kursda irəliləyiş', map: 'Emalatxana xəritəsi', lessonMap: 'Dərs xəritəsi',
  completed: 'Bitdi', keepGoing: 'Davam et', nextStop: 'Növbəti dayanacaq', startStop: 'Başla', resumeStop: 'Davam et', ready: 'Hazırdır',
  locked: 'Bağlıdır', comingSoon: 'Tezliklə', challengeComplete: 'Tapşırıq bitdi!', lessonComplete: 'Dərs bitdi!',
  earned: n => `+${n} XP qazandın`, practiceComplete: '0 XP · Məşq bitdi', nextLesson: 'Növbəti dərs',
  backMap: 'Xəritəyə qayıt', choose: 'Cavab seç', tryExample: 'Nümunəni sına',
  step: (n,total) => `${total} addımdan ${n}-ci`, lessonProgress: 'Dərsdə irəliləyiş',
  next: 'İrəli', check: 'Yoxla', output: 'Nəticə', run: 'İşə sal', runHint: 'Nə olacağını görmək üçün «İşə sal» düyməsinə toxun.',
  loading: 'Python yüklənir…', running: 'Kod işləyir…', checking: 'Yoxlanılır…',
  runError: 'Python işləmədi. Bir də yoxla.',
  art: 'Zey oyuncaq masanın üstündədir. Yanında kublar, lampa və Hi! yazılan balaca ekran var.',
  upcoming: [['Şərt əmrləri', 'Kodda seçim et'], ['Dövrlər', 'Əmrləri təkrarla']],
}
const ru: Copy = {
  language: 'Язык', light: 'Светлая', dark: 'Тёмная', practiceMistakes: 'Работа над ошибками',
  tryAgain: 'Попробуй ещё раз!', backPractice: 'Вернуться к заданиям', review: 'Повторение', practice: 'Повторить',
  reviewDescription: 'Реши задание ещё раз, чтобы убрать его из списка.', emptyReview: 'Пока нет ошибок для повторения.',
  question: n => `Вопрос ${n}`, course: 'Основы Python', workshop: 'Мастерская Зея',
  readyNext: 'Готов к следующей остановке?', readyFirst: 'Готов написать свой первый код?', upNext: 'Дальше',
  continue: 'Продолжить учиться', start: 'Начать учиться', log: 'Дневник мастерской',
  stops: n => `${n} из 5 остановок`, courseProgress: 'Прогресс курса', map: 'Карта мастерской', lessonMap: 'Карта уроков',
  completed: 'Пройдено', keepGoing: 'Продолжить', nextStop: 'Следующая остановка', startStop: 'Начать', resumeStop: 'Продолжить', ready: 'Доступно',
  locked: 'Закрыто', comingSoon: 'Скоро', challengeComplete: 'Задание пройдено!', lessonComplete: 'Урок пройден!',
  earned: n => `+${n} XP за урок`, practiceComplete: '0 XP · Повторение пройдено', nextLesson: 'Следующий урок',
  backMap: 'Вернуться на карту', choose: 'Выбери ответ', tryExample: 'Попробуй пример',
  step: (n,total) => `Шаг ${n} из ${total}`, lessonProgress: 'Прогресс урока',
  next: 'Дальше', check: 'Проверить', output: 'Вывод', run: 'Запустить', runHint: 'Нажми «Запустить» и посмотри, что получится.',
  loading: 'Python загружается…', running: 'Код выполняется…', checking: 'Проверяем…',
  runError: 'Python не запустился. Попробуй ещё раз.',
  art: 'Зей на игрушечном верстаке. Рядом кубики, лампа и маленький экран с надписью Hi!',
  upcoming: [['Условия', 'Научи код выбирать'], ['Циклы', 'Повторяй команды']],
}
export const copy = {en, az, ru}

type LessonText = readonly [title: string, topic: string, explanation: string, exampleFeedback: string, celebrate: string]
const lessonText: Record<Exclude<Language, 'en'>, Record<LessonId, LessonText>> = {
  az: {
    hello: ['Salam, Python!', 'print() ilə mətn göstər', 'Gəl kompüterə Hi! dedirdək.', 'print() sözləri ekranda göstərir!', 'Artıq print() ilə bir söz və ya bütöv mesaj göstərə bilərsən!'],
    variables: ['Dəyişənlər', 'Dəyərləri saxla və işlət', 'Dəyişən adı olan qutu kimidir. Ada sözünü name adlı qutuya qoyaq.', 'print(name) name-də saxlanan sözü göstərir.', 'Sözü dəyişəndə saxladın və ekranda göstərdin!'],
    numbers: ['Ədədlər və mətn', 'Ədədlər və sözlərlə işlə', 'Python ədədlərlə hesablaya bilir. Dırnaq içindəki mətnə sətir deyilir.', 'Ədədlərin cəmi 5-dir. Mətn parçaları birləşib 23 olur.', 'Ədədləri toplaya, mətnləri birləşdirə və ədədi mətnə çevirə bilirsən!'],
    profile: ['Oyunçu kartı yarat', 'Son sınaq', 'Oyunçu kartına ad və səviyyə yazaq. Mesajı f ilə başlat və dəyişənləri fiqurlu mötərizələrə qoy.', 'Fiqurlu mötərizələr heyvanın adını və yaşını mesaja qoyur.', 'İki dəyişənlə oyunçu kartı düzəldə bilərsən!'],
  },
  ru: {
    hello: ['Привет, Python!', 'Покажи текст с print()', 'Давай попросим компьютер сказать Hi!', 'Команда print() показывает слова на экране!', 'Теперь ты умеешь показывать слово или целое сообщение с помощью print()!'],
    variables: ['Переменные', 'Сохраняй и используй значения', 'Переменная — как коробка с именем. Положим слово Ada в коробку name.', 'Команда print(name) показывает слово из переменной name.', 'Ты сохранил слово в переменной и показал его на экране!'],
    numbers: ['Числа и строки', 'Работай с числами и словами', 'Python умеет считать. Текст в кавычках называется строкой.', 'Числа складываются в 5, а строки соединяются в 23.', 'Ты умеешь складывать числа, соединять строки и превращать число в текст!'],
    profile: ['Создай карточку игрока', 'Последнее испытание', 'Запишем имя и уровень на карточку игрока. Начни сообщение с f и поставь переменные в фигурные скобки.', 'Фигурные скобки вставляют в сообщение имя и возраст питомца.', 'Ты умеешь делать карточку игрока с двумя переменными!'],
  },
}
export function localLesson(id: LessonId, language: Language) {
  const lesson = lessons[id]
  if (language === 'en') return lesson
  const [title, topic, explanation, exampleFeedback, celebrate] = lessonText[language][id]
  return {...lesson, title, topic, explanation, exampleFeedback, celebrate}
}

type QuestionText = readonly [explanation: string, prompt: string, hint: string, correct: string]
type ActiveQuestion = 'hello:7' | 'hello:8' | 'hello:9' | 'variables:1' | 'variables:2' | 'variables:3' | 'variables:4' | `numbers:${1 | 2 | 3 | 4 | 5}` | 'profile:1'
const questionText: Record<Exclude<Language, 'en'>, Record<ActiveQuestion, QuestionText>> = {
  az: {
    'hello:7': ['print() dırnaq işarələri arasındakı sözləri göstərir.', 'Ekranda nə görəcəksən?', 'Dırnaq işarələri arasındakı sözə bax. İşarələr ekranda görünmür.', 'Düzdür! print() Cat sözünü dırnaq işarələri olmadan göstərir.'],
    'hello:8': ['Başqa söz göstərmək üçün dırnaq işarələri arasındakı sözü dəyiş.', 'Hansı sətir Dog sözünü göstərir?', 'Böyük D ilə başlayan Dog sözünü dırnaq işarələri arasında tap. Əlavə işarə olmasın.', 'Düzdür! print("Dog") böyük D ilə Dog göstərir.'],
    'hello:9': ['Python mesajdakı boşluqları və işarələri olduğu kimi saxlayır.', 'Hansı sətir tam olaraq Hello, Zey göstərir?', 'İki sözü tap. Aralarında vergül və boşluq olmalıdır.', 'Əla! Python vergülü və boşluğu yazdığın kimi göstərir.'],
    'variables:1': ['= işarəsindən sonrakı ədəd dəyişəndə saxlanır.', 'Hansı ədədi görəcəksən?', 'Bərabərlik işarəsindən sonrakı ədədə bax.', 'Düzdür! score dəyişənində 10 var, ona görə print(score) 10 göstərir.'],
    'variables:2': ['Dəyəri göstərmək üçün dəyişənin adını dırnaq işarəsi olmadan yaz.', 'Hansı sətir Ada sözünü göstərir?', 'Dəyişənin içindəkini görmək üçün name adını dırnaq işarəsi olmadan yaz.', 'Düzdür! print(name) name-dəki dəyəri oxuyur.'],
    'variables:3': ['Adı sola, dəyəri isə sağa yaz.', 'Hansı sətir Python sözünü language-də saxlayır?', '= işarəsindən əvvəl language, sonra isə "Python" yaz.', 'Tam düzdür! language addır, "Python" isə dəyərdir.'],
    'variables:4': ['Dəyişənə yeni dəyər verəndə köhnə dəyər silinir.', 'İndi ekranda nə görəcəksən?', 'İkinci sətir eyni qutuya yeni söz qoyur.', 'Düzdür! name-də indi Zey var. Yeni dəyər Ada-nı əvəz etdi.'],
    'numbers:1': ['Ədədlər üçün + toplamaq deməkdir.', 'Python nə göstərəcək?', 'Dırnaq işarəsi yoxdur. İki ədədi topla.', 'Düzdür! 4 üstəgəl 2, 6 edir.'],
    'numbers:2': ['Dırnaq içindəki yazı ədədə oxşasa da, mətn sətiridir.', 'Hansı dəyər mətn sətiridir?', 'Dırnaq işarələri arasındakı dəyəri tap.', 'Düzdür! "6" dırnaq içində olduğu üçün mətndir.'],
    'numbers:3': ['Mətn sətirləri üçün + onları birləşdirir.', 'Ekranda nə görəcəksən?', 'Sözləri verilən sırada birləşdir. Python boşluq artırmır.', 'Düzdür! İki sətir birləşib ToyBox olur.'],
    'numbers:4': ['Mətn sətirini ədədə vuranda mətn təkrarlanır.', 'Ekranda nə görəcəksən?', 'Ha sözünü üç dəfə yan-yana yaz.', 'Düzdür! Python Ha sözünü boşluqsuz üç dəfə təkrarlayır.'],
    'numbers:5': ['Ədədi başqa mətnlə birləşdirməzdən əvvəl str() ilə mətnə çevir.', 'Hansı sətir Level 3 göstərir?', '3-ü mətnə çevirmək üçün str(level) yaz. Level sözündən sonra boşluq saxla.', 'Əla! str(level) 3-ü mətnə çevirir. Python onu "Level " ilə birləşdirə bilir.'],
    'profile:1': ['f ilə başlayan mesajda fiqurlu mötərizələr dəyişənin dəyərini göstərir.', 'Oyunçu kartında nə görünəcək?', 'Mötərizələrin yerinə dəyərlər gəlir. İki nöqtə və boşluq qalır.', 'Düzdür! Zey və 3 görünür. Aralarında iki nöqtə qalır.'],
  },
  ru: {
    'hello:7': ['Команда print() показывает слова внутри кавычек.', 'Что появится на экране?', 'Посмотри на слово внутри кавычек. Сами кавычки останутся в коде.', 'Верно! print() покажет Cat без кавычек.'],
    'hello:8': ['Чтобы показать другое слово, поменяй слово внутри кавычек.', 'Какая строка покажет Dog?', 'Найди Dog с большой D в кавычках и без лишних знаков.', 'Верно! print("Dog") покажет Dog с большой D.'],
    'hello:9': ['Python сохраняет пробелы и знаки внутри сообщения.', 'Какая строка покажет ровно Hello, Zey?', 'Найди оба слова. Между ними должны быть запятая и пробел.', 'Отлично! Python покажет запятую и пробел точно как в коде.'],
    'variables:1': ['Число после знака = попадает в переменную.', 'Какое число появится?', 'Посмотри на число после знака равенства.', 'Верно! В score хранится 10, поэтому print(score) покажет 10.'],
    'variables:2': ['Чтобы показать значение переменной, напиши её имя без кавычек.', 'Какая строка покажет Ada?', 'Напиши name без кавычек, чтобы заглянуть внутрь переменной.', 'Верно! print(name) читает значение из переменной name.'],
    'variables:3': ['Напиши имя слева, а значение справа.', 'Какая строка сохранит Python в language?', 'Выбери строку, где language стоит до =, а "Python" после.', 'Точно! language — имя переменной, а "Python" — её значение.'],
    'variables:4': ['Новое значение заменяет старое.', 'Что появится на экране теперь?', 'Вторая строка кладёт новое слово в ту же коробку.', 'Верно! В name теперь хранится Zey. Новое значение заменило Ada.'],
    'numbers:1': ['Между числами + означает сложение.', 'Что покажет Python?', 'Кавычек нет. Сложи два числа.', 'Верно! 4 плюс 2 равно 6.'],
    'numbers:2': ['Строка — это текст в кавычках, даже если он похож на число.', 'Какое значение — строка?', 'Найди значение в кавычках.', 'Верно! "6" — текст, потому что он в кавычках.'],
    'numbers:3': ['Между строками + соединяет текст.', 'Что появится на экране?', 'Соедини слова по порядку. Python не добавляет пробел.', 'Точно! Две строки соединяются в ToyBox.'],
    'numbers:4': ['Если умножить строку на число, текст повторится.', 'Что появится на экране?', 'Напиши Ha три раза подряд.', 'Верно! Python повторяет Ha три раза без пробелов.'],
    'numbers:5': ['Команда str() превращает число в текст, чтобы его можно было соединить с другой строкой.', 'Какая строка покажет Level 3?', 'Напиши str(level), чтобы превратить 3 в текст. Сохрани пробел после Level.', 'Отлично! str(level) превращает 3 в текст, и Python соединяет его с "Level ".'],
    'profile:1': ['Если сообщение начинается с f, фигурные скобки подставляют значение переменной.', 'Что покажет карточка игрока?', 'Вместо скобок появятся значения. Двоеточие и пробел останутся.', 'Верно! Появятся Zey и 3, а между ними останется двоеточие.'],
  },
}

const oldHello: Readonly<Record<number, 7 | 8 | 9>> = {1: 7, 2: 8, 3: 9, 4: 9, 5: 7, 6: 8}
export function localQuestion(id: ExerciseKey, language: Language) {
  const exercise = getExercise(id)
  if (!exercise || language === 'en') return exercise
  const [lesson, step] = id.split(':')
  const canonical = lesson === 'hello' && oldHello[Number(step)] ? `hello:${oldHello[Number(step)]}` : id
  const [explanation, prompt, hint, correct] = questionText[language][canonical as ActiveQuestion]
  // The options are literal Python code or literal output, so their text and indices stay stable.
  return {...exercise, explanation, prompt, hint, correct}
}
