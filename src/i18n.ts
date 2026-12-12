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
  lockedAfter: (title: string) => `Finish ${title} first`, challengeComplete: 'Challenge complete!', lessonComplete: 'Lesson complete!',
  earned: (n: number) => `+${n} XP earned`, practiceComplete: '0 XP · Practice complete', nextLesson: 'Next lesson',
  backMap: 'Back to map', choose: 'Choose an answer', tryExample: 'Try an example',
  step: (n: number, total: number) => `Step ${n} of ${total}`, lessonProgress: 'Lesson progress',
  next: 'Next', check: 'Check', output: 'Output', run: 'Run', runHint: 'Tap Run to see what happens.',
  loading: 'Loading Python…', running: 'Running…', checking: 'Checking…',
  runError: 'Python could not run. Try again.',
  mascot: 'Zey the snow leopard',
  art: 'Zey the snow leopard wears a burgundy arkhalig and a papakha in a workshop in old Baku.',
  portrait: 'Zey in an embroidered arkhalig and a papakha.',
  baku: 'Old Baku · Around 1900', stations: ['Workshop', 'School', 'Library', 'Print shop'],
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
  lockedAfter: (title: string) => `Əvvəl «${title}» dərsini bitir`, challengeComplete: 'Tapşırıq bitdi!', lessonComplete: 'Dərs bitdi!',
  earned: n => `+${n} XP qazandın`, practiceComplete: '0 XP · Məşq bitdi', nextLesson: 'Növbəti dərs',
  backMap: 'Xəritəyə qayıt', choose: 'Cavab seç', tryExample: 'Nümunəni sına',
  step: (n,total) => `${total} addımdan ${n}-ci`, lessonProgress: 'Dərsdə irəliləyiş',
  next: 'İrəli', check: 'Yoxla', output: 'Nəticə', run: 'İşə sal', runHint: 'Nə olacağını görmək üçün «İşə sal» düyməsinə toxun.',
  loading: 'Python yüklənir…', running: 'Kod işləyir…', checking: 'Yoxlanılır…',
  runError: 'Python işləmədi. Bir də yoxla.',
  mascot: 'Qar bəbiri Zey',
  art: 'Qar bəbiri Zey köhnə Bakı emalatxanasında tünd qırmızı arxalıq və papaq geyinib.',
  portrait: 'Naxışlı arxalıq və papaq geyinmiş Zey.',
  baku: 'Köhnə Bakı · 1900-cü il ətrafı', stations: ['Emalatxana', 'Məktəb', 'Kitabxana', 'Mətbəə'],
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
  lockedAfter: (title: string) => `Сначала пройди «${title}»`, challengeComplete: 'Задание пройдено!', lessonComplete: 'Урок пройден!',
  earned: n => `+${n} XP за урок`, practiceComplete: '0 XP · Повторение пройдено', nextLesson: 'Следующий урок',
  backMap: 'Вернуться на карту', choose: 'Выбери ответ', tryExample: 'Попробуй пример',
  step: (n,total) => `Шаг ${n} из ${total}`, lessonProgress: 'Прогресс урока',
  next: 'Дальше', check: 'Проверить', output: 'Вывод', run: 'Запустить', runHint: 'Нажми «Запустить» и посмотри, что получится.',
  loading: 'Python загружается…', running: 'Код выполняется…', checking: 'Проверяем…',
  runError: 'Python не запустился. Попробуй ещё раз.',
  mascot: 'Снежный барс Зей',
  art: 'Снежный барс Зей в бордовом архалуке и папахе в мастерской старого Баку.',
  portrait: 'Зей в вышитом архалуке и папахе.',
  baku: 'Старый Баку · Около 1900 года', stations: ['Мастерская', 'Школа', 'Библиотека', 'Типография'],
}
export const copy = {en, az, ru}

type LessonText = readonly [title: string, topic: string, explanation: string, exampleFeedback: string, celebrate: string]
const lessonText: Record<Exclude<Language, 'en'>, Record<LessonId, LessonText>> = {
  az: {
    hello: ['Salam, Python!', 'print() ilə mətn göstər', 'Gəl kompüterə Hi! dedirdək.', 'print() sözləri ekranda göstərir!', 'Artıq print() ilə bir söz və ya bütöv mesaj göstərə bilərsən!'],
    variables: ['Dəyişənlər', 'Dəyərləri saxla və işlət', 'Dəyişən adı olan qutu kimidir. Ada sözünü name adlı qutuya qoyaq.', 'print(name) name-də saxlanan sözü göstərir.', 'Sözü dəyişəndə saxladın və ekranda göstərdin!'],
    numbers: ['Ədədlər və mətn', 'Ədədlər və sözlərlə işlə', 'Python ədədlərlə hesablaya bilir. Dırnaq içindəki mətnə sətir deyilir.', 'Ədədlərin cəmi 5-dir. Mətn parçaları birləşib 23 olur.', 'Ədədləri toplaya, mətnləri birləşdirə və təkrarlaya bilirsən!'],
    conditions: ['Şərt əmrləri', 'Kodda seçim et', 'Açarım varsa, qapını aça bilərəm. Python şərti if ilə yoxlayır. Şərt doğrudursa, altdakı sətri işlədir.', 'Açarım var! has_key dəyəri True olduğu üçün Python Door opens göstərir.', 'Python-a şərti yoxlamağı və nə edəcəyini seçməyi öyrətdin!'],
    loops: ['Dövrlər', 'Əmri təkrarla', 'Hər karta eyni möhürü vururam. Python da əmri təkrarlaya bilir. for və range(3) altdakı sətri üç dəfə işlədir.', 'Stamp! üç dəfə göründü, hər təkrarda bir dəfə.', 'Python-a əmri dövrlə təkrarlamağı öyrətdin!'],
    profile: ['Oyunçu kartı yarat', 'Son sınaq', 'Oyunçu kartına ad və səviyyə yazaq. Mesajı f ilə başlat və dəyişənləri fiqurlu mötərizələrə qoy.', 'Fiqurlu mötərizələr heyvanın adını və yaşını mesaja qoyur.', 'İki dəyişənlə oyunçu kartı düzəldə bilərsən!'],
  },
  ru: {
    hello: ['Привет, Python!', 'Покажи текст с print()', 'Давай попросим компьютер сказать Hi!', 'Команда print() показывает слова на экране!', 'Теперь ты умеешь показывать слово или целое сообщение с помощью print()!'],
    variables: ['Переменные', 'Сохраняй и используй значения', 'Переменная — как коробка с именем. Положим слово Ada в коробку name.', 'Команда print(name) показывает слово из переменной name.', 'Ты сохранил слово в переменной и показал его на экране!'],
    numbers: ['Числа и строки', 'Работай с числами и словами', 'Python умеет считать. Текст в кавычках называется строкой.', 'Числа складываются в 5, а строки соединяются в 23.', 'Ты умеешь складывать числа, соединять и повторять строки!'],
    conditions: ['Условия', 'Научи код выбирать', 'Я могу открыть дверь, если у меня есть ключ. Python проверяет условие с помощью if. Если условие верно, Python выполняет строку под ним.', 'Ключ у меня! Значение has_key равно True, поэтому Python показывает Door opens.', 'Ты помог мне научить Python проверять условие и выбирать, что делать дальше!'],
    loops: ['Циклы', 'Повторяй команду', 'Я ставлю одинаковый штамп на каждую карточку. Python тоже умеет повторять действия. for с range(3) выполняет строку под ним три раза.', 'Stamp! появилось три раза, по одному на каждый повтор.', 'Ты научил Python повторять команду с помощью цикла!'],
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
type ActiveQuestion = 'hello:7' | 'hello:8' | 'hello:9' | 'variables:1' | 'variables:2' | 'variables:3' | 'variables:4' | `numbers:${1 | 2 | 3 | 4 | 5}` | `conditions:${1 | 2 | 3 | 4 | 5}` | `loops:${1 | 2 | 3 | 4}` | 'profile:1'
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
    'conditions:1': ['Soldakı ədədin daha böyük olub-olmadığını yoxlamaq üçün > yazıram.', 'Python nə göstərəcək?', '2 vərəqimiz var. 2, 0-dan böyükdür?', 'Düzdür! Kağız var, Python Print göstərir.'],
    'conditions:2': ['Şərt ödənməsə, Python içəri çəkilmiş sətri keçəcək.', 'Hansı sətirlər Done göstərəcək?', 'Doğru şərti tap. > «böyükdür» deməkdir.', 'Düzdür! 2, 1-dən böyükdür, buna görə Python Done göstərir.'],
    'conditions:3': ['İki dəyərin eyni olub-olmadığını yoxlamaq üçün == yazıram.', 'Hansı şərt düz 2 vərəq olduğunu yoxlayır?', 'Sağında 2 olan iki bərabərlik işarəsini axtar.', 'Düzdür! paper == 2 kağızın sayının düz 2 olub-olmadığını yoxlayır.'],
    'conditions:4': ['Şərt ödənməyəndə nə edəcəyini else altında yaz.', 'Qutu boş olanda Python nə göstərəcək?', '0, 0-dan böyük deyil. else altındakı sətrə bax.', 'Düzdür! Kağız yoxdur, buna görə else Python-a Wait göstərməyi deyir.'],
    'conditions:5': ['Əvvəlində boşluq olmayan sətir hər iki yoldan sonra işləyə bilər.', 'Python hansı sözləri hansı sırayla göstərəcək?', 'Son print() hər iki yoldan kənardadır. O həmişə işləyir.', 'Əla! Python Print seçir, sonra son sətri işlədib End göstərir.'],
    'loops:1': ['range(2) ilə Python girintili sətri iki dəfə işlədir.', 'Hi! neçə dəfə görünəcək?', 'range() içindəki ədədə bax.', 'Düzdür! range(3) üç təkrar edir.'],
    'loops:2': ['Təkrar sayını dəyişmək üçün range() içindəki ədədi dəyişirəm.', 'Hansı kod beş təkrar edir?', 'Təkrar sayını mötərizənin içində yaz.', 'Düzdür! range(5) beş təkrar edir.'],
    'loops:3': ['Yalnız girintili sətir təkrarlanır. Dövrdən sonrakı sətir bir dəfə işləyir.', 'Hansı söz iki dəfə görünür?', 'Sağa çəkilmiş print() sətrini tap.', 'Düzdür! Tap! təkrarlanır. Done! dövrdən sonra bir dəfə görünür.'],
    'loops:4': ['Birinci təkrarın nömrəsi 0-dır. range(2) ilə növbəti nömrə 1-dir.', 'Hansı ədədlər hansı sırada görünəcək?', '0-dan başla və üç təkrar say.', 'Əla! Üç təkrarın nömrəsi 0, 1 və 2-dir.'],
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
    'conditions:1': ['Я ставлю >, чтобы проверить, больше ли число слева.', 'Что покажет Python?', 'У нас 2 листа. 2 больше 0?', 'Верно! Бумага есть, и Python покажет Print.'],
    'conditions:2': ['Если условие неверно, Python пропускает строку с отступом.', 'Какие строки покажут Done?', 'Найди верное условие. Знак > читается «больше».', 'Верно! 2 больше 1, поэтому Python покажет Done.'],
    'conditions:3': ['Я пишу ==, когда хочу проверить, равны ли два значения.', 'Как проверить, что листов ровно 2?', 'Найди два знака равенства, а справа от них число 2.', 'Верно! paper == 2 проверяет, равно ли число листов двум.'],
    'conditions:4': ['После else напиши, что делать, если условие неверно.', 'Что покажет Python, когда коробка пуста?', '0 не больше 0. Посмотри на строку под else.', 'Верно! Бумаги нет, поэтому срабатывает else и появляется Wait.'],
    'conditions:5': ['Строка без отступа может выполниться после любой из двух веток.', 'Что покажет Python и в каком порядке?', 'Последний print() стоит вне обеих веток. Он срабатывает всегда.', 'Отлично! Python показывает Print, а затем доходит до последней строки и показывает End.'],
    'loops:1': ['С range(2) Python выполняет строку с отступом два раза.', 'Сколько раз появится Hi!?', 'Посмотри на число внутри range().', 'Верно! range(3) задаёт три повтора.'],
    'loops:2': ['Чтобы изменить число повторов, я меняю число внутри range().', 'Какой код задаёт пять повторов?', 'Поставь число повторов в скобки.', 'Верно! range(5) задаёт пять повторов.'],
    'loops:3': ['Повторяется только строка с отступом. Строка после цикла выполняется один раз.', 'Какое слово появится два раза?', 'Найди строку print() с отступом вправо.', 'Точно! Tap! повторяется. Done! появляется один раз после цикла.'],
    'loops:4': ['Первый повтор имеет номер 0. С range(2) следующий номер — 1.', 'Какие числа появятся и в каком порядке?', 'Начни с 0 и отсчитай три повтора.', 'Отлично! Номера трёх повторов — 0, 1 и 2.'],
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
