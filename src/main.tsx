import {useEffect, useRef, useState, type ReactNode} from 'react'
import {createRoot} from 'react-dom/client'
import {ArrowLeft, ArrowRight, RotateCcw, Star, Zap} from 'lucide-react'
import {course, exerciseKey, isLesson, lessonIds, lessons, reward, type ExerciseKey, type LessonId} from './lessons'
import {readProgress, saveProgress, unlocked, key as progressKey, type Draft, type Progress} from './progress'
import {Exercises} from './exercises'
import {Example} from './example'
import {Zey, Workshop} from './zey'
import {CityMap} from './city-map'
import {copy, isLanguage, languages, localLesson, localQuestion, readLanguage, saveLanguage, type Language} from './i18n'
import './style.css'

const currentRoute = () => window.location.hash.slice(1)

function App() {
  const [language, setLanguage] = useState(readLanguage)
  const t = copy[language]
  useEffect(() => {
    document.documentElement.lang = language
    document.title = `Zeynalabdin Code · ${t.course}`
  }, [language, t.course])
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')
  const [progress, setProgress] = useState(readProgress)
  const latest = useRef(progress)
  const [route, setRoute] = useState(currentRoute)
  useEffect(() => {
    if (route === 'map') document.getElementById('course-map')?.scrollIntoView()
  }, [route])
  useEffect(() => {
    const onRoute = () => { setRoute(currentRoute()); window.scrollTo(0, 0) }
    const onStorage = (event: StorageEvent) => {
      if (event.key !== progressKey) return
      latest.current = readProgress()
      setProgress(latest.current)
    }
    window.addEventListener('hashchange', onRoute)
    window.addEventListener('popstate', onRoute)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener('hashchange', onRoute)
      window.removeEventListener('popstate', onRoute)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  function update(action: (state: Progress) => Progress) {
    const current = latest.current
    const saved = readProgress()
    const completed = lessonIds.filter(id => current.completed.includes(id) || saved.completed.includes(id))
    const next = action({...current, completed})
    latest.current = next
    saveProgress(next)
    setProgress(next)
  }

  function toggleTheme() {
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#fffaf0' : '#30251f')
    try { localStorage.setItem('zeynalabdin-code-theme', theme) } catch { /* The theme still applies for this session. */ }
    setDark(!dark)
  }

  function navigate(target: string) {
    if (currentRoute() !== target) {
      const url = target ? '#' + target : window.location.pathname + window.location.search
      window.history.pushState(null, '', url)
    }
    setRoute(target)
    window.scrollTo(0, 0)
  }

  function open(id: LessonId) {
    if (!progress.completed.includes(id)) update(state => ({...state, resume: id}))
    navigate(id)
  }

  const active = isLesson(route) && unlocked(route, progress.completed) ? route : null
  const practiceKey = route.startsWith('mistakes/') ? route.slice(9) as ExerciseKey : null
  const practiceExercise = practiceKey && localQuestion(practiceKey, language)
  const completed = course.filter(id => progress.completed.includes(id)).length
  const next = progress.resume && (progress.resume !== 'profile' || completed === course.length) && unlocked(progress.resume, progress.completed) && !progress.completed.includes(progress.resume)
    ? progress.resume : lessonIds.find(id => unlocked(id, progress.completed) && !progress.completed.includes(id))
  const xp = progress.completed.length * reward
  const hasStarted = !!progress.resume || progress.completed.length > 0 || Object.values(progress.steps).some(Boolean)
  const startLabel = hasStarted ? t.continue : t.start

  function saveDraft(key: ExerciseKey, draft: Draft, practice: boolean, wrong = false) {
    update(state => {
      const field = practice ? 'practiceDrafts' : 'drafts'
      const mistakes = practice && draft.passed ? state.mistakes.filter(item => item !== key)
        : wrong && !state.mistakes.includes(key) ? [...state.mistakes, key] : state.mistakes
      const practiceDrafts = !practice && wrong && !state.mistakes.includes(key) ? {...state.practiceDrafts, [key]: {}} : state.practiceDrafts
      return {...state, practiceDrafts, [field]: {...state[field], [key]: draft}, mistakes}
    })
  }

  return <>
    <header className="top"><div className="top-inner">
      <a className="brand" href="#" onClick={event => {event.preventDefault(); navigate('')}}><img className="brand-icon" src={import.meta.env.BASE_URL + 'workshop/zey-snow-leopard-portrait.webp'} width={37} height={37} alt=""/><span>Zeynalabdin <b>Code</b></span></a>
      <div className="header-right"><select className="language-select" aria-label={t.language} value={language} onChange={event => {
        const value = event.target.value
        if (!isLanguage(value)) return
        saveLanguage(value)
        setLanguage(value)
      }}>
        {Object.entries(languages).map(([code, name]) => <option key={code} value={code} lang={code}>{name}</option>)}
      </select><button type="button" className="theme-toggle" aria-pressed={dark} onClick={toggleTheme}>
        <span className={!dark ? 'selected' : undefined}>{t.light}</span><span aria-hidden="true">/</span><span className={dark ? 'selected' : undefined}>{t.dark}</span>
      </button><a className="nav-practice" href="#mistakes" aria-label={t.practiceMistakes} title={t.practiceMistakes} onClick={event => {event.preventDefault(); navigate('mistakes')}}><RotateCcw size={19} aria-hidden="true"/><span className="practice-label">{t.practiceMistakes}</span>{progress.mistakes.length > 0 && <b>{progress.mistakes.length}</b>}</a></div><div className="xp"><Zap size={17} fill="currentColor" aria-hidden="true"/><strong>{xp} XP</strong></div>
    </div></header>
    {active ? <Lesson language={language} key={active} id={active} step={progress.steps[active] ?? 0} progress={progress} saveDraft={saveDraft} goMap={() => navigate('map')} open={open}
      move={step => update(state => ({...state, steps: {...state.steps, [active]: step}, resume: state.completed.includes(active) ? state.resume : active}))}
      finish={() => {
        let earned = false
        update(state => {
          earned = !state.completed.includes(active)
          const steps = {...state.steps}
          delete steps[active]
          const drafts = {...state.drafts}
          for (const key of Object.keys(drafts)) if (key.startsWith(active + ':')) delete drafts[key as ExerciseKey]
          return {...state, steps, drafts, completed: earned ? [...state.completed, active] : state.completed, resume: state.resume === active ? null : state.resume}
        })
        return earned
      }}/>
    : practiceKey && practiceExercise ? <Page back={() => navigate('mistakes')} backLabel={t.practiceMistakes} key={practiceKey}>
      <div className="lesson-heading"><span className="eyebrow">{localLesson(practiceKey.split(':')[0] as LessonId, language).title}</span><h1>{t.tryAgain}</h1></div>
      <Exercises t={t} exercise={practiceExercise} draft={progress.practiceDrafts[practiceKey] ?? {}} save={(draft, wrong) => saveDraft(practiceKey, draft, true, wrong)}
        advance={() => {saveDraft(practiceKey, {}, true); navigate('mistakes')}} nextLabel={t.backPractice}/>
    </Page>
    : route === 'mistakes' ? <Page back={() => navigate('map')} backLabel={t.lessonMap}>
      <div className="lesson-heading"><h1>{t.practiceMistakes}</h1><p>{t.reviewDescription}</p></div>
      <section className="exercise mistake-list">
        {progress.mistakes.length === 0 ? <Zey t={t}><p>{t.emptyReview}</p></Zey> : progress.mistakes.map(id => {
          const [lesson, step] = id.split(':') as [LessonId, string]
          const position = lessons[lesson].order.indexOf(Number(step)) + 1
          return <button className="review-item" key={id} onClick={() => navigate('mistakes/' + id)}><RotateCcw size={20}/><span><strong>{localQuestion(id, language)!.prompt}</strong><small>{localLesson(lesson, language).title} · {position ? t.question(position) : t.review}</small></span><span>{t.practice}</span></button>
        })}
      </section>
    </Page>
    : <main className="dashboard">
      <section className="hero" aria-labelledby="workshop-title">
        <div className="hero-content">
          <p className="baku-date">{t.baku}</p>
          <h1 id="workshop-title">{t.workshop}</h1>
          <blockquote className="hero-speech">{hasStarted && next ? t.readyNext : t.readyFirst}</blockquote>
          <button className="primary hero-start" onClick={() => next ? open(next) : navigate('mistakes')}>
            {next ? startLabel : t.practiceMistakes}<ArrowRight size={21} aria-hidden="true"/>
          </button>
          {hasStarted && next && <p className="hero-resume">{t.upNext} <strong>{localLesson(next, language).title}</strong></p>}
        </div>
        <Workshop alt={t.art} dark={dark}/>
      </section>
      <CityMap language={language} progress={progress} completedCount={completed} next={next} open={open}/>
    </main>}
  </>
}

function Page({children, back, backLabel}: {children: ReactNode; back: () => void; backLabel: string}) {
  return <main className="lesson-page"><button className="back text-button" onClick={back}><ArrowLeft size={19} aria-hidden="true"/>{backLabel}</button>{children}</main>
}

function Lesson({language, id, step, progress, move, finish, goMap, open, saveDraft}: {
  language: Language; id: LessonId; step: number; progress: Progress; move: (step: number) => void; finish: () => boolean; goMap: () => void; open: (id: LessonId) => void;
  saveDraft: (key: ExerciseKey, draft: Draft, practice: boolean, wrong?: boolean) => void;
}) {
  const [earned, setEarned] = useState<boolean | null>(null)
  const finished = useRef(false)
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => { heading.current?.focus({preventScroll: true}) }, [step, earned])
  const t = copy[language]
  const data = localLesson(id, language)
  const order = data.order
  const total = order.length
  const stepCount = total + 1
  const position = order.indexOf(step) + 1
  const key = exerciseKey(id, step)
  const exercise = position ? localQuestion(key, language)! : null
  const courseIndex = course.findIndex(lesson => lesson === id)
  const next = courseIndex < 0 ? undefined : course[courseIndex + 1] ?? (!progress.completed.includes('profile') ? 'profile' : undefined)
  function advance() {
    if (position < total) { move(order[position]); window.scrollTo(0, 0); return }
    if (finished.current) return
    finished.current = true
    setEarned(finish())
    window.scrollTo(0, 0)
  }
  return <Page back={goMap} backLabel={t.lessonMap}>
    {earned !== null ? <section className="exercise completion">
      <div className="completion-icon"><Star size={44} fill="currentColor"/></div>
      <h1 ref={heading} tabIndex={-1}>{id === 'profile' ? t.challengeComplete : t.lessonComplete}</h1>
      <Zey t={t} mood="happy"><p>{data.celebrate}</p></Zey>
      <div className={earned ? "xp xp-award" : "xp"}><Zap size={18} fill="currentColor"/>{earned ? t.earned(reward) : t.practiceComplete}</div>
      <div className="actions"><button className="primary" onClick={next ? () => open(next) : goMap}>{next ? t.nextLesson : t.backMap}</button></div>
    </section> : <>
      <div className="lesson-heading lesson-heading-with-logo">
        <img className="lesson-logo" src={import.meta.env.BASE_URL + `workshop/stop-${id}.svg`} width={72} height={72} alt="" aria-hidden="true"/>
        <h1 ref={heading} tabIndex={-1}>{data.title}</h1>
        <div className="lesson-meter"><progress value={position + 1} max={stepCount} aria-label={t.lessonProgress}/><span>{t.step(position + 1, stepCount)}</span></div>
        <nav className="lesson-step-map" aria-label={t.lessonProgress}>
          <ol style={{gridTemplateColumns: `repeat(${stepCount}, minmax(74px, 1fr))`}}>
            {Array.from({length: stepCount}, (_, index) => {
              const done = index < position
              const current = index === position
              return <li key={index} className={done ? 'done' : current ? 'current' : 'upcoming'} aria-current={current ? 'step' : undefined}>
                <span className="step-node">{done ? <Star size={15} fill="currentColor" aria-hidden="true"/> : index + 1}</span>
                <span>{index === 0 ? t.startStop : t.question(index)}</span>
              </li>
            })}
          </ol>
        </nav>
      </div>
      {!exercise ? <section className="exercise guided-intro">
        <Zey t={t}><p>{data.explanation}</p></Zey>
        <Example t={t} code={data.example} feedback={data.exampleFeedback} onNext={advance}/>
      </section>
      : <Exercises t={t} key={key} exercise={exercise} draft={progress.drafts[key] ?? {}} save={(draft, wrong) => saveDraft(key, draft, false, wrong)} advance={advance} nextLabel={t.next}/>}
    </>}
  </Page>
}

createRoot(document.getElementById('root')!).render(<App/>)
