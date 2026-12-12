import {useEffect, useRef, useState, type ReactNode} from 'react'
import {createRoot} from 'react-dom/client'
import {BookOpen, GitBranch, LockKeyhole, MessageCircle, Package, Play, Repeat2, RotateCcw, Sigma, Star, Trophy, Zap, Compass} from 'lucide-react'
import {course, exerciseKey, isLesson, lessonIds, lessons, reward, type ExerciseKey, type LessonId} from './lessons'
import {readProgress, saveProgress, prerequisite, unlocked, key as progressKey, type Draft, type Progress} from './progress'
import {Exercises} from './exercises'
import {Example} from './example'
import {Zey, Workshop, Station} from './zey'
import {copy, isLanguage, languages, localLesson, localQuestion, readLanguage, saveLanguage, type Language} from './i18n'
import './style.css'

const icons = [MessageCircle, Package, Sigma, GitBranch, Repeat2]
const stations = ['workshop', 'school', 'library', 'press'] as const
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
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#fffaf0' : '#161715')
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

  const stopCallout = (id: LessonId) => (
    <span className="stop-callout">{progress.resume === id || progress.steps[id] ? t.resumeStop : t.startStop}</span>
  )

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
      </button><a className="nav-practice" href="#mistakes" onClick={event => {event.preventDefault(); navigate('mistakes')}}><RotateCcw size={17}/><span>{t.practiceMistakes}</span>{progress.mistakes.length > 0 && <b>{progress.mistakes.length}</b>}</a><div className="xp"><Zap size={18} fill="currentColor"/><strong>{xp} XP</strong></div></div>
    </div></header>
    {active ? <Lesson language={language} key={active} id={active} step={progress.steps[active] ?? 0} progress={progress} saveDraft={saveDraft} goMap={() => navigate('')} open={open}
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
    : route === 'mistakes' ? <Page back={() => navigate('')} backLabel={t.lessonMap}>
      <div className="lesson-heading"><span className="eyebrow">{t.review}</span><h1>{t.practiceMistakes}</h1><p>{t.reviewDescription}</p></div>
      <section className="exercise mistake-list">
        {progress.mistakes.length === 0 ? <Zey t={t}><p>{t.emptyReview}</p></Zey> : progress.mistakes.map(id => {
          const [lesson, step] = id.split(':') as [LessonId, string]
          const position = lessons[lesson].order.indexOf(Number(step)) + 1
          return <button className="review-item" key={id} onClick={() => navigate('mistakes/' + id)}><RotateCcw size={20}/><span><strong>{localQuestion(id, language)!.prompt}</strong><small>{localLesson(lesson, language).title} · {position ? t.question(position) : t.review}</small></span><span>{t.practice}</span></button>
        })}
      </section>
    </Page>
    : <main className="dashboard toy-workshop">
      <section className="hero">
        <div className="hero-content"><div className="eyebrow"><Compass size={19}/> {t.course}</div>
          <h1>{t.workshop}</h1><p className="baku-date">{t.baku}</p>
          <div className="hero-speech"><strong>{t.mascot}</strong><p>{hasStarted && next ? t.readyNext : t.readyFirst}</p></div>
          {hasStarted && next && <p className="hero-resume">{t.upNext}: <strong>{localLesson(next, language).title}</strong></p>}
          <button className="primary hero-start" onClick={() => next ? open(next) : navigate('mistakes')}>{hasStarted ? t.continue : t.start}</button>
        </div>
        <Workshop alt={t.art}/>
      </section>
      <div className="dashboard-grid">
        <aside className="sidebar"><section className="progress-panel">
          <div className="eyebrow"><Star size={17}/> {t.log}</div><h2>{t.stops(completed)}</h2>
          <div className="panel-rule"/><div className="progress-caption"><strong>{t.courseProgress}</strong><span>{completed} / {course.length}</span></div>
          <progress value={completed} max={course.length} aria-label={t.courseProgress}/>
        </section></aside>
        <section aria-labelledby="map-title"><div className="section-heading"><h2 id="map-title">{t.map}</h2><span><BookOpen size={16}/> {t.stops(completed)}</span></div>
          <div className="route-board">
          <svg className="route-trail" viewBox="0 0 100 600" preserveAspectRatio="none" aria-hidden="true">
            <path d="M38 55 C38 105 62 95 62 155 S38 205 38 255 S62 305 62 355 S38 405 38 455 S62 505 62 555"/>
            <path className="route-stitches" d="M38 55 C38 105 62 95 62 155 S38 205 38 255 S62 305 62 355 S38 405 38 455 S62 505 62 555"/>
          </svg>
          <ol className="route">{course.map((id, index) => {
            const Icon = icons[index]
            const lesson = localLesson(id, language)
            const previous = prerequisite(id)
            const available = unlocked(id, progress.completed)
            const done = progress.completed.includes(id)
            const current = next === id
            const StatusIcon = done ? Star : available ? Play : LockKeyhole
            return <li key={id} className={current ? 'current' : done ? 'done' : 'unavailable'}>
              <span className="route-dot" aria-hidden="true">{done ? <Star size={18} fill="currentColor"/> : available ? index + 1 : <LockKeyhole size={15}/>}</span>
              <button className="lesson-card" aria-current={current ? "step" : undefined} disabled={!available} onClick={() => open(id)}>
                {current && stopCallout(id)}
                <span className={`lesson-icon tool-${index}`}>
                  {stations[index] ? <Station kind={stations[index]}/> : <Icon size={28}/>}
                </span><span className="lesson-label"><strong>{lesson.title}</strong>{index < 4 && <span className="station-name">{t.stations[index]}</span>}<small>{lesson.topic}</small></span>
                <span className="status"><StatusIcon size={15} fill={done ? "currentColor" : "none"}/>{done ? t.completed : current ? (progress.steps[id] ? t.keepGoing : t.nextStop) : available ? t.ready : previous && t.lockedAfter(localLesson(previous, language).title)}</span>
              </button>
            </li>
          })}
          <li className="challenge-stop"><button className={'lesson-card challenge ' + (next === 'profile' ? 'current-challenge' : '')} disabled={!unlocked('profile', progress.completed)} onClick={() => open('profile')}>
            {next === 'profile' && stopCallout('profile')}
            <span className="lesson-icon"><Trophy size={22}/></span><span className="lesson-label"><strong>{localLesson("profile", language).title}</strong><small>{localLesson("profile", language).topic}</small></span>
            <span className="status">{progress.completed.includes('profile') ? <><Star size={15} fill="currentColor"/> {t.completed}</> : progress.completed.includes('variables') ? <><Play size={15}/> {t.ready}</> : <><LockKeyhole size={15}/> {t.lockedAfter(localLesson('variables', language).title)}</>}</span>
          </button></li></ol></div>
        </section>
      </div>
    </main>}
  </>
}

function Page({children, back, backLabel}: {children: ReactNode; back: () => void; backLabel: string}) {
  return <main className="lesson-page enter"><button className="back text-button" onClick={back}>{backLabel}</button>{children}</main>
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
      <div className="lesson-heading"><span className="eyebrow">{data.topic}</span><h1 ref={heading} tabIndex={-1}>{data.title}</h1>
        <div className="lesson-meter"><progress value={position + 1} max={stepCount} aria-label={t.lessonProgress}/><span>{t.step(position + 1, stepCount)}</span></div>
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
