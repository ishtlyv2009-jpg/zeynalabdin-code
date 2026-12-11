import {useEffect, useRef, useState, type ReactNode} from 'react'
import {createRoot} from 'react-dom/client'
import {BookOpen, CodeXml, GitBranch, LockKeyhole, MessageCircle, Package, Play, Repeat2, RotateCcw, Sigma, Star, Trophy, Zap, Compass} from 'lucide-react'
import {exerciseKey, exerciseTitle, getExercise, isLesson, lessonIds, lessons, reward, upcoming, type ExerciseKey, type Lesson, type LessonId} from './lessons'
import {readProgress, saveProgress, unlocked, key as progressKey, type Draft, type Progress} from './progress'
import {Exercises} from './exercises'
import {Example} from './example'
import {Zey, Workshop} from './zey'
import './style.css'

const icons = [MessageCircle, Package, Sigma, GitBranch, Repeat2]
const toyIcons = ['speech', 'storage', null, 'branch']
const currentRoute = () => window.location.hash.slice(1)

function App() {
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
  const practiceExercise = practiceKey && getExercise(practiceKey)
  const next = progress.resume && unlocked(progress.resume, progress.completed) && !progress.completed.includes(progress.resume)
    ? progress.resume : lessonIds.find(id => unlocked(id, progress.completed) && !progress.completed.includes(id))
  const completed = progress.completed.filter(id => id !== 'profile').length
  const xp = progress.completed.length * reward
  const hasStarted = !!progress.resume || progress.completed.length > 0 || Object.values(progress.steps).some(Boolean)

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
      <a className="brand" href="#" onClick={event => {event.preventDefault(); navigate('')}}><span className="brand-icon"><CodeXml size={24}/></span><span>Zeynalabdin <b>Code</b></span></a>
      <div className="header-right"><button type="button" className="theme-toggle" aria-pressed={dark} onClick={toggleTheme}>
        <span className={!dark ? 'selected' : undefined}>Light</span><span aria-hidden="true">/</span><span className={dark ? 'selected' : undefined}>Dark</span>
      </button><a className="nav-practice" href="#mistakes" onClick={event => {event.preventDefault(); navigate('mistakes')}}><RotateCcw size={17}/><span>Practice mistakes</span>{progress.mistakes.length > 0 && <b>{progress.mistakes.length}</b>}</a><div className="xp"><Zap size={18} fill="currentColor"/><strong>{xp} XP</strong></div></div>
    </div></header>
    {active ? <Lesson key={active} id={active} step={progress.steps[active] ?? 0} progress={progress} saveDraft={saveDraft} goMap={() => navigate('')} open={open}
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
    : practiceKey && practiceExercise ? <Page back={() => navigate('mistakes')} backLabel="Practice mistakes" key={practiceKey}>
      <div className="lesson-heading"><span className="eyebrow">{lessons[practiceKey.split(':')[0] as LessonId].title}</span><h1>{exerciseTitle[practiceExercise.kind]}</h1></div>
      <Exercises exercise={practiceExercise} draft={progress.practiceDrafts[practiceKey] ?? {}} save={(draft, wrong) => saveDraft(practiceKey, draft, true, wrong)}
        advance={() => {saveDraft(practiceKey, {}, true); navigate('mistakes')}} nextLabel="Back to practice"/>
    </Page>
    : route === 'mistakes' ? <Page back={() => navigate('')}>
      <div className="lesson-heading"><span className="eyebrow">Review</span><h1>Practice mistakes</h1><p>Retry an exercise here to clear it from your list.</p></div>
      <section className="exercise mistake-list">
        {progress.mistakes.length === 0 ? <Zey><p>No mistakes to try again yet.</p></Zey> : progress.mistakes.map(id => {
          const [lesson, step] = id.split(':') as [LessonId, string]
          return <button className="review-item" key={id} onClick={() => navigate('mistakes/' + id)}><RotateCcw size={20}/><span><strong>{exerciseTitle[getExercise(id)!.kind]}</strong><small>{lessons[lesson].title} · {getExercise(id)?.kind === 'message' ? 'Python practice' : 'Exercise ' + step}</small></span><span>Practice</span></button>
        })}
      </section>
    </Page>
    : <main className="dashboard toy-workshop">
      <section className="hero">
        <div className="hero-content"><div className="eyebrow"><Compass size={19}/> PYTHON FOUNDATIONS</div>
          <h1>Zey’s workshop</h1>
          <div className="hero-speech"><strong>Zey</strong><p>{hasStarted && next ? 'Ready for the next stop?' : 'Ready to write your first code?'}</p></div>
          {hasStarted && next && <p className="hero-resume">Up next: <strong>{lessons[next].title}</strong></p>}
          <button className="primary hero-start" onClick={() => next ? open(next) : navigate('mistakes')}>{hasStarted ? 'Continue learning' : 'Start learning'}</button>
        </div>
        <Workshop/>
      </section>
      <div className="dashboard-grid">
        <aside className="sidebar"><section className="progress-panel">
          <div className="eyebrow"><Star size={17}/> WORKSHOP LOG</div><h2>{completed} of 5 stops</h2>
          <div className="panel-rule"/><div className="progress-caption"><strong>Course progress</strong><span>{completed} / 5</span></div>
          <progress value={completed} max={5} aria-label="Course progress"/>
        </section></aside>
        <section aria-labelledby="map-title"><div className="section-heading"><h2 id="map-title">Workshop map</h2><span><BookOpen size={16}/> {completed} of 5 stops</span></div>
          <ol className="route">{(['hello', 'variables', ...upcoming] as const).map((id, index) => {
            const Icon = icons[index]
            const lesson = isLesson(id) ? lessons[id] : null
            const available = isLesson(id) && unlocked(id, progress.completed)
            const done = isLesson(id) && progress.completed.includes(id)
            const current = next === id
            const StatusIcon = done ? Star : available ? Play : LockKeyhole
            return <li key={id} className={current ? 'current' : done ? 'done' : 'unavailable'}>
              <span className="route-dot" aria-hidden="true">{done ? <Star size={18} fill="currentColor"/> : available ? index + 1 : <LockKeyhole size={15}/>}</span>
              <button className="lesson-card" aria-current={current ? "step" : undefined} disabled={!available} onClick={() => { if (isLesson(id)) open(id) }}>
                <span className={`lesson-icon tool-${index}`}>
                  {toyIcons[index]
                    ? <img src={import.meta.env.BASE_URL + `workshop/${toyIcons[index]}.webp`} width={56} height={56} alt="" loading="lazy"/>
                    : <Icon size={28}/>}
                </span><span className="lesson-label"><strong>{lesson?.title ?? id}</strong><small>{lesson?.topic ?? ['Work with values and text', 'Make decisions in code', 'Repeat a set of instructions'][index - 2]}</small></span>
                <span className="status"><StatusIcon size={15} fill={done ? "currentColor" : "none"}/>{done ? 'Completed' : current ? (progress.steps[id as LessonId] ? 'Keep going' : 'Next stop') : available ? 'Ready' : index === 1 ? 'Locked' : 'Coming soon'}</span>
              </button>
            </li>
          })}</ol>
          <button className={'lesson-card challenge ' + (next === 'profile' ? 'current-challenge' : '')} disabled={!unlocked('profile', progress.completed)} onClick={() => open('profile')}>
            <span className="lesson-icon"><Trophy size={22}/></span><span className="lesson-label"><strong>Create a player profile</strong><small>Final challenge</small></span>
            <span className="status">{progress.completed.includes('profile') ? <><Star size={15} fill="currentColor"/> Completed</> : progress.completed.includes('variables') ? <><Play size={15}/> Ready</> : <><LockKeyhole size={15}/> Locked</>}</span>
          </button>
        </section>
      </div>
    </main>}
  </>
}

function Page({children, back, backLabel = 'Lesson map'}: {children: ReactNode; back: () => void; backLabel?: string}) {
  return <main className="lesson-page enter"><button className="back text-button" onClick={back}>{backLabel}</button>{children}</main>
}

function Lesson({id, step, progress, move, finish, goMap, open, saveDraft}: {
  id: LessonId; step: number; progress: Progress; move: (step: number) => void; finish: () => boolean; goMap: () => void; open: (id: LessonId) => void;
  saveDraft: (key: ExerciseKey, draft: Draft, practice: boolean, wrong?: boolean) => void;
}) {
  const [earned, setEarned] = useState<boolean | null>(null)
  const finished = useRef(false)
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => { heading.current?.focus({preventScroll: true}) }, [step, earned])
  const data: Lesson = lessons[id]
  const order = data.guide?.order ?? data.exercises.map((_, index) => index + 1)
  const total = order.length
  const stepCount = total + 1
  const position = order.indexOf(step) + 1
  const key = exerciseKey(id, step)
  const exercise = position ? getExercise(key)! : null
  const next = id === 'hello' ? 'variables' : id === 'variables' ? 'profile' : null
  function advance() {
    if (position < total) { move(order[position]); window.scrollTo(0, 0); return }
    if (finished.current) return
    finished.current = true
    setEarned(finish())
    window.scrollTo(0, 0)
  }
  return <Page back={goMap}>
    {earned !== null ? <section className="exercise completion complete-motion">
      <div className="completion-icon"><Star size={44} fill="currentColor"/></div>
      <h1 ref={heading} tabIndex={-1}>{id === 'profile' ? 'Challenge complete!' : 'Lesson complete!'}</h1>
      <Zey mood="happy"><p>{data.guide?.complete ?? data.celebrate}</p></Zey>
      <div className="xp"><Zap size={18} fill="currentColor"/>{earned ? '+20 XP earned' : '0 XP · Practice complete'}</div>
      <div className="actions"><button className="primary" onClick={next ? () => open(next) : goMap}>{next ? 'Next lesson' : 'Back to map'}</button></div>
    </section> : <>
      <div className="lesson-heading"><span className="eyebrow">{data.topic}</span><h1 ref={heading} tabIndex={-1}>{data.title}</h1>
        <div className="step-caption"><span>{exercise ? exerciseTitle[exercise.kind] : 'Try an example'}</span><span>{`Step ${position + 1} of ${stepCount}`}</span></div>
        <progress value={position + 1} max={stepCount} aria-label="Lesson progress"/>
      </div>
      {!exercise ? <section className="exercise guided-intro">
        <Zey><p>{data.explanation}</p></Zey>
        <Example code={data.example} feedback={data.guide?.afterExample ?? data.exampleFeedback ?? data.output} onNext={advance}/>
      </section>
      : <Exercises key={key} exercise={exercise} draft={progress.drafts[key] ?? {}} save={(draft, wrong) => saveDraft(key, draft, false, wrong)} advance={advance} nextLabel="Next"/>}
    </>}
  </Page>
}

createRoot(document.getElementById('root')!).render(<App/>)
