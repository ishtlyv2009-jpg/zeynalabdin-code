import React, {useEffect, useRef, useState} from 'react'
import {createRoot} from 'react-dom/client'
import {ArrowLeft, BookOpen, Braces, Check, ChevronRight, CircleCheck, Clock3, CodeXml, CornerDownRight, GitBranch, LockKeyhole, Play, Repeat2, Sigma, Terminal, Zap} from 'lucide-react'
import {content, lessons, reward, type LessonId} from './lessons'
import './style.css'

const storageKey = 'zeynalabdin-code-progress'
const icons = {terminal: Terminal, variable: Braces, types: Sigma, branch: GitBranch, loop: Repeat2}
const readProgress = (): LessonId[] => {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
    return Array.isArray(value) ? (['hello', 'variables'] as const).filter(id => value.includes(id)) : []
  } catch { return [] }
}

function App() {
  const [completed, setCompleted] = useState(readProgress)
  const [active, setActive] = useState<LessonId | null>(null)
  const open = (id: LessonId | null) => { setActive(id); window.scrollTo(0, 0) }
  useEffect(() => {
    const sync = (event: StorageEvent) => { if (event.key === storageKey) setCompleted(readProgress()) }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])
  function finish(id: LessonId) {
    const current = Array.from(new Set([...readProgress(), ...completed]))
    if (current.includes(id)) return false
    const next = [...current, id]
    try { localStorage.setItem(storageKey, JSON.stringify(next)) } catch { /* Keep this session usable. */ }
    setCompleted(next)
    return true
  }
  const next = completed.includes('hello') ? completed.includes('variables') ? null : lessons[1] : lessons[0]

  return <>
    <header className="top"><div className="top-inner">
      <button className="brand" onClick={() => open(null)} aria-label="Zeynalabdin Code, course map"><span className="brand-icon"><CodeXml size={23}/></span><span>Zeynalabdin <b>Code</b></span></button>
      <div className="header-right"><div className="mini-progress"><span>Course progress <strong>{completed.length}/5</strong></span><progress value={completed.length} max={5} aria-label="Course progress"/></div><div className="xp"><Zap size={17} fill="currentColor"/><strong>{completed.length * reward} XP</strong></div></div>
    </div></header>
    {active ? <Lesson key={active} id={active} finish={finish} open={open}/> : <main className="dashboard">
      <section className="hero">
        <div className="hero-content"><div className="eyebrow"><BookOpen size={15}/> LEARNING PATH</div>
          <h1>Python Foundations<span>.</span></h1>
          <p>From your first line of code to the building blocks of Python. One small step at a time.</p>
          <div className="hero-meta"><span><BookOpen size={17}/> 5 lessons</span><span><Clock3 size={17}/> 3–5 min per lesson</span></div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-node node-a"/><div className="art-node node-b"/><div className="art-node node-c"/><div className="art-node node-d"/>
          <div className="trace trace-a"/><div className="trace trace-b"/><div className="trace trace-c"/>
          <div className="chip"><Terminal size={65} strokeWidth={1.6}/></div>
        </div>
      </section>
      <div className="dashboard-grid">
        <section aria-labelledby="map-title"><div className="section-heading"><h2 id="map-title">Lesson map</h2><span>{completed.length} of 5 complete</span></div>
          <ol className="route">{lessons.map((lesson, index) => {
            const Icon = icons[lesson.icon]
            const done = index < 2 && completed.includes(lesson.id as LessonId)
            const current = next?.id === lesson.id
            const available = current || done
            const status = done ? 'Completed' : current ? 'Ready to start' : index === 1 ? 'Locked' : 'Coming soon'
            return <li key={lesson.id} className={current ? 'current' : done ? 'done' : 'unavailable'}>
              <span className="route-dot" aria-hidden="true">{done ? <Check size={15}/> : String(index + 1).padStart(2, '0')}</span>
              <button className="lesson-card" disabled={!available} onClick={() => open(lesson.id as LessonId)}>
                <span className="lesson-icon"><Icon size={23}/></span>
                <span className="lesson-label"><strong>{lesson.title}</strong><small>{lesson.description}</small></span>
                <span className="status">{index === 1 && !available && <LockKeyhole size={12}/ >}{status}</span>
                {available && <ChevronRight size={18} className="card-chevron"/>}
              </button>
            </li>
          })}</ol>
        </section>
        <aside className="sidebar"><h2>Your progress</h2><div className="progress-panel"><div className="progress-top"><div className="progress-icon"><Zap size={22}/></div><div><strong>{completed.length * reward} XP</strong><small>Total experience</small></div></div><div className="panel-rule"/><div className="progress-caption"><strong>Course completion</strong><span>{Math.round(completed.length / 5 * 100)}%</span></div><progress value={completed.length} max={5} aria-label="Course completion"/><small>{completed.length} of 5 lessons completed</small></div>
          <div className="tip"><CornerDownRight size={21}/><div><strong>{next ? 'Up next' : 'Practice anytime'}</strong><p>{next ? next.title : 'Revisit either lesson while new topics are in development.'}</p>{next && <button className="text-button" onClick={() => open(next.id)}>Start lesson</button>}</div></div>
        </aside>
      </div>
      <footer><CodeXml size={16}/> Zeynalabdin Code <span>Python Foundations</span></footer>
    </main>}
  </>
}

type Feedback = { ok: boolean; text: string }

function Lesson({id, finish, open}: {id: LessonId; finish: (id: LessonId) => boolean; open: (id: LessonId | null) => void}) {
  const data = content[id]
  const lesson = lessons[id === 'hello' ? 0 : 1]
  const [step, setStep] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [fill, setFill] = useState(id === 'variables' ? 'print("name")' : '')
  const [code, setCode] = useState<string>(data.starter)
  const [output, setOutput] = useState('')
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const [running, setRunning] = useState('')
  const [earned, setEarned] = useState(false)
  const worker = useRef<Worker | null>(null)
  const timeout = useRef<number | undefined>(undefined)
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => { heading.current?.focus() }, [step])
  useEffect(() => () => {
    worker.current?.terminate()
    clearTimeout(timeout.current)
  }, [])

  function advance() {
    if (step === 3) setEarned(finish(id))
    setFeedback(null)
    setStep(step + 1)
  }

  function runCode() {
    setFeedback(null)
    setOutput('')
    setRunning('Loading Python…')
    function settle(result: { passed?: boolean; output?: string; error?: string }) {
      clearTimeout(timeout.current)
      setRunning('')
      setOutput([result.output?.replace(/\n$/, ''), result.error].filter(Boolean).join('\n'))
      setFeedback(result.passed ? {ok: true, text: 'Correct! Your code passed.'} : {ok: false, text: data.codeHint})
    }
    function stop(message: string) {
      worker.current?.terminate()
      worker.current = null
      settle({error: message})
    }
    try {
      const instance = worker.current ?? new Worker(new URL('./python.worker.ts', import.meta.url), {type: 'module'})
      worker.current = instance
      instance.onmessage = ({data: result}) => {
        if (result.ready) {
          setRunning('Running…')
          clearTimeout(timeout.current)
          timeout.current = window.setTimeout(() => stop('Execution timed out after 4 seconds.'), 4000)
        } else {
          settle(result)
          if (result.error) {
            instance.terminate()
            worker.current = null
          }
        }
      }
      instance.onerror = () => stop('Python could not start. Try running your code again.')
      timeout.current = window.setTimeout(() => stop('Python took too long to load. Try again.'), 35000)
      instance.postMessage({code, lesson: id})
    } catch {
      stop('Python could not start. Try running your code again.')
    }
  }

  return <main className="lesson-page">
    <button className="back text-button" onClick={() => open(null)}><ArrowLeft size={17}/> Lesson map</button>
    {step === 4 ? <section className="exercise completion">
      <div className="completion-icon"><CircleCheck size={40}/></div>
      <h1 ref={heading} tabIndex={-1}>Lesson complete</h1><p>You finished {lesson.title}</p>
      <div className="xp"><Zap size={17} fill="currentColor"/>{earned ? '+20 XP earned' : 'Practice complete'}</div>
      <div className="actions">{id === 'hello' && <button className="primary" onClick={() => open('variables')}>Continue to Variables</button>}<button className={id === 'hello' ? 'secondary' : 'primary'} onClick={() => open(null)}>Back to lesson map</button></div>
    </section> : <>
      <div className="lesson-heading"><div className="eyebrow"><BookOpen size={15}/> PYTHON FOUNDATIONS</div><h1>{lesson.title}</h1><div className="step-caption"><span>{['Learn', 'Quick check', 'Fill in the code', 'Write your code'][step]}</span><span>Step {step + 1} of 4</span></div><progress value={step + 1} max={4} aria-label="Lesson steps"/></div>
      <section className="exercise">
        {step === 0 && <>
          <h2 ref={heading} tabIndex={-1}>{id === 'hello' ? 'Say hello with Python' : 'Store a value in a variable'}</h2><p>{data.explanation}</p>
          <div className="code-example"><span><Terminal size={15}/> Python</span><pre>{data.example}</pre><div className="example-output"><span>Output</span><pre>{data.exampleOutput}</pre></div></div>
          <div className="actions"><button className="primary" onClick={advance}>Start practice</button></div>
        </>}
        {step === 1 && <>
          <h2 ref={heading} tabIndex={-1}>{data.question}</h2><pre className="snippet">{data.snippet}</pre>
          <fieldset className="choices" aria-label={data.question}>{data.options.map((option, index) => <label key={option}><input type="radio" name="answer" checked={selected === index} disabled={feedback?.ok} onChange={() => {setSelected(index);setFeedback(null)}}/><code>{option}</code></label>)}</fieldset>
          <div className="actions">{feedback?.ok ? <button className="primary" onClick={advance}>Continue</button> : <button className="primary" disabled={selected === null} onClick={() => setFeedback(selected === data.answer ? {ok:true,text:'Correct!'} : {ok:false,text:data.choiceHint})}>Check answer</button>}</div>
        </>}
        {step === 2 && <>
          <h2 ref={heading} tabIndex={-1}>{data.fillPrompt}</h2>
          <form onSubmit={event => {
            event.preventDefault()
            if (feedback?.ok) { advance(); return }
            const answer = id === 'hello' ? fill.trim() : fill.trim().replace(/^print\s*\(\s*name\s*\)$/, 'print(name)')
            setFeedback(answer === data.fillAnswer ? {ok:true,text:'Correct!'} : {ok:false,text:data.fillHint})
          }}>
            <div className="fill-box">{data.before && <div>{data.before.trimEnd()}</div>}<input aria-label={id === 'hello' ? 'Missing function name' : 'Corrected second line'} spellCheck={false} autoCapitalize="off" autoComplete="off" placeholder="…" value={fill} readOnly={feedback?.ok} onChange={event => {setFill(event.target.value);setFeedback(null)}}/>{data.after}</div>
            <div className="actions"><button className="primary" disabled={!fill.trim()}>{feedback?.ok ? 'Continue' : 'Check answer'}</button></div>
          </form>
        </>}
        {step === 3 && <>
          <h2 ref={heading} tabIndex={-1}>Put it into practice</h2><p>{data.challenge}</p>
          <div className="editor-grid"><div className="editor"><label htmlFor="python-code"><CodeXml size={16}/> Python editor</label><textarea id="python-code" value={code} disabled={!!running} spellCheck={false} autoCapitalize="off" autoComplete="off" onChange={event => {setCode(event.target.value);setFeedback(null);setOutput('')}}/></div>
          <div className="output"><span><Terminal size={16}/> Output</span><pre aria-live="polite">{output || (running || 'Run your code to see the output.')}</pre></div></div>
          <div className="actions"><button className="primary" disabled={!!running || !code.trim()} onClick={runCode}><Play size={16} fill="currentColor"/>{running || 'Run code'}</button>{feedback?.ok && <button className="secondary" onClick={advance}>Finish lesson</button>}</div>
        </>}
        {feedback && <div role="status" className={'feedback ' + (feedback.ok ? 'correct' : 'incorrect')}>{feedback.ok && <CircleCheck size={18}/>}<span>{feedback.ok ? '' : 'Try again. '}{feedback.text}</span></div>}
      </section>
    </>}
  </main>
}

createRoot(document.getElementById('root')!).render(<App/>)
