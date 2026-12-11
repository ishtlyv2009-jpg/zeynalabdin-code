import {useEffect, useRef, useState, type ReactNode} from 'react'
import {createRoot} from 'react-dom/client'
import {BookOpen, Braces, Check, CircleCheck, Clock3, CodeXml, GitBranch, Lightbulb, LockKeyhole, Play, Repeat2, RotateCcw, Sigma, Terminal, Trophy, Zap, Compass} from 'lucide-react'
import {exerciseKey, exerciseTitle, getExercise, isLesson, lessonIds, lessons, reward, upcoming, type ExerciseKey, type Lesson, type LessonId} from './lessons'
import {readProgress, saveProgress, unlocked, key as progressKey, type Draft, type Progress} from './progress'
import {Exercises} from './exercises'
import {Example} from './example'
import {Zey} from './zey'
import './style.css'

const icons = [Terminal, Braces, Sigma, GitBranch, Repeat2]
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
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#ffffff' : '#101214')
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
        {progress.mistakes.length === 0 ? <p className="empty"><CircleCheck size={23}/> No mistakes to practice yet.</p> : progress.mistakes.map(id => {
          const [lesson, step] = id.split(':') as [LessonId, string]
          return <button className="review-item" key={id} onClick={() => navigate('mistakes/' + id)}><RotateCcw size={20}/><span><strong>{exerciseTitle[getExercise(id)!.kind]}</strong><small>{lessons[lesson].title} · {getExercise(id)?.kind === 'message' ? 'Python practice' : 'Exercise ' + step}</small></span><span>Practice</span></button>
        })}
      </section>
    </Page>
    : <main className="dashboard adventure">
      <section className="hero">
        <div className="hero-content"><div className="eyebrow"><Compass size={19}/> ZEY’S PYTHON ADVENTURE</div>
          <h1>Python<br/>Foundations<span>.</span></h1>
          <p>Travel with Zey and make the computer do new things.</p>
          <div className="hero-meta"><span><Clock3 size={17}/> 3–5 min per lesson</span><span><BookOpen size={17}/> {completed} of 5 lessons complete</span></div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-node node-a"/><div className="art-node node-b"/><div className="art-node node-c"/><div className="art-node node-d"/>
          <div className="trace trace-a"/><div className="trace trace-b"/><div className="trace trace-c"/>
          <div className="chip"><Zey><span className="hero-zey-message">Ready, explorer?</span></Zey></div>
        </div>
      </section>
      <div className="dashboard-grid">
        <aside className="sidebar"><section className="progress-panel">
          <div className="eyebrow"><Zap size={15}/> YOUR NEXT STOP</div><h2>{next ? lessons[next].title : 'Practice your skills'}</h2>
          <p>{next ? lessons[next].topic : 'Revisit a lesson or retry an exercise.'}</p>
          <button className="primary continue-main" onClick={() => next ? open(next) : navigate('mistakes')}>Continue learning</button>
          <div className="panel-rule"/><div className="progress-caption"><strong>Course progress</strong><span>{completed} / 5</span></div>
          <progress value={completed} max={5} aria-label="Course progress"/>
        </section></aside>
        <section aria-labelledby="map-title"><div className="section-heading"><h2 id="map-title">Zey’s route</h2></div>
          <ol className="route">{(['hello', 'variables', ...upcoming] as const).map((id, index) => {
            const Icon = icons[index]
            const lesson = isLesson(id) ? lessons[id] : null
            const available = isLesson(id) && unlocked(id, progress.completed)
            const done = isLesson(id) && progress.completed.includes(id)
            const current = next === id
            const StatusIcon = done ? CircleCheck : available ? Play : index === 1 ? LockKeyhole : Clock3
            return <li key={id} className={current ? 'current' : done ? 'done' : 'unavailable'}>
              <span className="route-dot" aria-hidden="true">{done ? <Check size={16}/> : index + 1}</span>
              <button className="lesson-card" disabled={!available} onClick={() => { if (isLesson(id)) open(id) }}>
                <span className="lesson-icon"><Icon size={23}/></span><span className="lesson-label"><strong>{lesson?.title ?? id}</strong><small>{lesson?.topic ?? ['Work with values and text', 'Make decisions in code', 'Repeat a set of instructions'][index - 2]}</small></span>
                <span className="status"><StatusIcon size={15}/>{done ? 'Completed' : available ? (progress.steps[id as LessonId] ? 'In progress' : 'Ready') : index === 1 ? 'Locked' : 'Coming soon'}</span>
              </button>
            </li>
          })}</ol>
          <button className={'lesson-card challenge ' + (next === 'profile' ? 'current-challenge' : '')} disabled={!unlocked('profile', progress.completed)} onClick={() => open('profile')}>
            <span className="lesson-icon"><Trophy size={22}/></span><span className="lesson-label"><strong>Create a player profile</strong><small>Final challenge</small></span>
            <span className="status">{progress.completed.includes('profile') ? <><CircleCheck size={15}/> Completed</> : progress.completed.includes('variables') ? <><Play size={15}/> Ready</> : <><LockKeyhole size={15}/> Locked</>}</span>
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
  const kidGuide = data.guide?.afterExample
  const order = data.guide?.order ?? data.exercises.map((_, index) => index + 1)
  const total = order.length
  const stepCount = total + (kidGuide ? 1 : 2)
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
      <div className="completion-icon"><CircleCheck size={43}/></div><h1 ref={heading} tabIndex={-1}>{id === 'profile' ? 'Challenge complete' : 'Lesson complete'}</h1>
      {data.guide && <><progress className="completion-progress" value={stepCount} max={stepCount} aria-label="Lesson progress"/><Zey mood="happy"><p>{data.guide.complete}</p></Zey></>}
      {!kidGuide && <p><strong>Skill learned</strong> · {data.skill}</p>}<div className="xp"><Zap size={18} fill="currentColor"/>{earned ? '+20 XP earned' : '0 XP · Practice complete'}</div>
      <div className="actions">{next && <button className="primary" onClick={() => open(next)}>Next lesson</button>}<button className={next ? 'secondary' : 'primary'} onClick={goMap}>Back to lesson map</button></div>
    </section> : <>
      <div className="lesson-heading"><span className="eyebrow">{data.topic}</span><h1 ref={heading} tabIndex={-1}>{data.title}</h1>
        <div className="step-caption"><span>{exercise ? exerciseTitle[exercise.kind] : 'Lesson introduction'}</span><span>{data.guide ? `Step ${position + 1} of ${stepCount}` : position ? `Exercise ${position} of ${total}` : `${total} ${total === 1 ? 'exercise' : 'exercises'}`}</span></div>
        <progress value={data.guide ? position + 1 : Math.max(0, position - (progress.drafts[key]?.passed ? 0 : 1))} max={data.guide ? stepCount : total} aria-label="Lesson progress"/>
      </div>
      {!exercise && data.guide ? <section className="exercise guided-intro">
        <Zey><p>{data.explanation}</p></Zey>
        <Example code={data.example} feedback={kidGuide ?? data.output} onNext={advance}/>
      </section>
      : !exercise ? <section className="exercise intro"><div><h2><Lightbulb size={23}/> {data.skill}</h2><p>{data.explanation}</p><div className="actions"><button className="primary" onClick={advance}>Start practice</button></div></div>
        <div className="code-example"><span><Terminal size={16}/> Python</span><pre>{data.example}</pre><div className="example-output"><span>Output</span><pre>{data.output}</pre></div></div>
      </section>
      : <Exercises key={key} exercise={exercise} draft={progress.drafts[key] ?? {}} save={(draft, wrong) => saveDraft(key, draft, false, wrong)} advance={advance} nextLabel={kidGuide ? 'Next' : !data.guide && position === total ? 'Finish lesson' : 'Continue'}/>}
    </>}
  </Page>
}

createRoot(document.getElementById('root')!).render(<App/>)
