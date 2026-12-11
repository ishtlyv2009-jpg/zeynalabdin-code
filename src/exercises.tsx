import {useEffect, useRef, useState} from 'react'
import {CodeXml, Play, Plus, Terminal} from 'lucide-react'
import {type Exercise} from './lessons'
import {Zey} from './zey'
import {type Draft} from './progress'
import {runPython, type PythonResult, type Running} from './python'

type Props = {exercise: Exercise; draft: Draft; save: (draft: Draft, wrong?: boolean) => void; advance: () => void; nextLabel: string}

export function Exercises({exercise, draft, save, advance, nextLabel}: Props) {
  const [feedback, setFeedback] = useState('')
  const [result, setResult] = useState<PythonResult | null>(null)
  const [running, setRunning] = useState<Running | ''>('')
  const pending = useRef<(() => void) | null>(null)
  const actions = useRef<HTMLDivElement>(null)
  useEffect(() => () => {pending.current?.()}, [])
  const isCode = exercise.kind === 'fix' || exercise.kind === 'write'
  useEffect(() => {
    const viewport = window.visualViewport
    if (!viewport) return
    function keepActionsVisible() {
      if (!viewport || !actions.current || !document.activeElement?.matches('#python-code, .message-code input')) return
      if (window.innerHeight - viewport.height < 120) return
      const gap = actions.current.getBoundingClientRect().bottom - viewport.offsetTop - viewport.height + 12
      if (gap > 0) window.scrollBy(0, gap)
    }
    viewport.addEventListener('resize', keepActionsVisible)
    return () => viewport.removeEventListener('resize', keepActionsVisible)
  }, [])
  const code = isCode ? draft.code ?? exercise.starter : ''
  const lines = draft.lines ?? []
  const passed = !!draft.passed
  const isMessage = exercise.kind === 'message'
  const message = isMessage ? draft.fill ?? exercise.starter : ''
  const correct = exercise.zey?.correct ?? 'You got it!'
  const failure = result?.learnerError ? exercise.hints[0] + ' Try again.'
    : result?.error ? 'The code could not run. Try again.' : feedback
  const canCheck = exercise.kind === 'predict' ? draft.choice !== undefined
    : exercise.kind === 'fill' ? !!draft.fill?.trim() : lines.length > 0

  function edit(change: Partial<Draft>) {
    setFeedback('')
    setResult(null)
    save({...draft, ...change, passed: false})
  }

  function check(message: string) {
    setFeedback(message)
    save({...draft, passed: !message}, !!message)
  }

  function execute() {
    if (pending.current || passed || (isMessage ? !message.trim() : !isCode || !code.trim())) return
    if (document.activeElement instanceof HTMLTextAreaElement || document.activeElement instanceof HTMLInputElement) document.activeElement.blur()
    setFeedback('')
    setResult(null)
    // Set the guard before the Worker can report a synchronous startup failure.
    pending.current = () => {}
    const source = isMessage ? `print(${JSON.stringify(message)})` : code
    const rule = isCode || isMessage ? exercise.rule : undefined
    const cancel = runPython(source, rule, setRunning, answer => {
      pending.current = null
      setRunning('')
      setResult(answer)
      if (!answer.error) check(answer.feedback ?? '')
      if (answer.learnerError) save({...draft}, true)
    })
    if (pending.current) pending.current = cancel
  }

  function checkSelection() {
    if (exercise.kind === 'predict' && draft.choice !== undefined) check(exercise.explanations[draft.choice] ?? 'Choose an output from the list.')
    if (exercise.kind === 'fill' && draft.fill?.trim()) check(draft.fill.trim() === exercise.answer ? '' : exercise.error)
    if (exercise.kind === 'build') check(exercise.order.length === lines.length && exercise.order.every((line, i) => line === lines[i]) ? '' : exercise.error)
  }

  return <section className={'exercise exercise-work ' + (isCode ? 'work-code' : '') + ' kids-exercise'}>
    <div className="exercise-brief"><Zey><h2>{exercise.prompt}</h2></Zey>
    </div>
    {exercise.kind === 'predict' && <>
      <pre className="snippet">{exercise.code}</pre>
      <fieldset className="choices" aria-label="Possible outputs">{exercise.options.map((option, index) =>
        <label key={option}><input type="radio" name="output" checked={draft.choice === index} disabled={passed} onChange={() => edit({choice: index})}/><code>{option}</code></label>
      )}</fieldset>
    </>}
    {exercise.kind === 'fill' && <form className="fill-code" onSubmit={event => {
      event.preventDefault()
      if (canCheck && !passed) checkSelection()
    }}>
      <input aria-label="Missing command" value={draft.fill ?? ''} placeholder="___" readOnly={passed}
        spellCheck={false} autoCapitalize="off" autoCorrect="off" autoComplete="off"
        onChange={event => edit({fill: event.target.value})}/>
      <code>{exercise.suffix}</code>
    </form>}
    {isMessage && <>
      <div className="workbench"><form className="fill-code message-code" onSubmit={event => {event.preventDefault(); if (!passed) execute()}}>
        <code>print("</code>
        <input aria-label="Words to show" value={message} placeholder="___" readOnly={!!running || passed}
          spellCheck={false} autoCapitalize="off" autoCorrect="off" autoComplete="off"
          onFocus={event => event.currentTarget.select()}
          onChange={event => edit({fill: event.target.value})}/>
        <code>")</code>
      </form>
      <div className="output message-output"><span><Terminal size={17}/> Output</span>
        <pre aria-live="polite">{running || result?.error || result?.output || 'Your words will show here.'}</pre>
      </div></div>
      {!passed && <div className="actions" ref={actions}><button className="primary" disabled={!!running || !message.trim()} onClick={execute}><Play size={18}/> Run</button></div>}
    </>}
    {exercise.kind === 'build' && <div className="builder">
      <section aria-label="Your program" className="line-group program"><h3>Your program</h3>
        <ol>{lines.map(line => <li key={line}><button disabled={passed} onClick={() => edit({lines: lines.filter(item => item !== line)})} aria-label={`Remove ${exercise.lines[line]}`}><code>{exercise.lines[line]}</code><span aria-hidden="true">−</span></button></li>)}</ol>
        {lines.length === 0 && <p>Select a line to add it here.</p>}
      </section>
      <section aria-label="Available lines" className="line-group"><h3>Available lines</h3>
        {exercise.lines.map((line, index) => <button key={line} disabled={passed || lines.includes(index)} onClick={() => edit({lines: [...lines,index]})}><Plus size={17}/><code>{line}</code></button>)}
        {!!lines.length && !passed && <button className="text-button reset" onClick={() => edit({lines: []})}>Reset lines</button>}
      </section>
    </div>}
    {isCode && <div className="workbench code-work">
      <div className="editor"><label htmlFor="python-code"><CodeXml size={17}/> Python editor</label>
        <textarea id="python-code" value={code} readOnly={!!running || passed} spellCheck={false} autoCapitalize="off" autoComplete="off" autoCorrect="off" placeholder="# Write your code here"
          onChange={event => edit({code: event.target.value})}
          onKeyDown={event => {
            if (!(event.ctrlKey || event.metaKey) || event.key !== 'Enter') return
            event.preventDefault()
            execute()
          }}/>
      </div>
      {!passed && <div className="actions code-actions" ref={actions}>
        <button className="primary" disabled={!!running || !code.trim()} onClick={execute}><Play size={18}/> Run</button>
      </div>}
      <div className="output"><span><Terminal size={17}/> Output</span><pre aria-live="polite">{running || (result ? [result.output?.replace(/\n$/, ''), result.error].filter(Boolean).join('\n') || 'Program finished without output.' : 'Run your code to see the output.')}</pre></div>
    </div>}
    {!isCode && !isMessage && !passed && <div className="actions">
      <button className="primary" disabled={!canCheck} onClick={checkSelection}>Check</button>
    </div>}
    {(passed || failure) && <div role="status" className="zey-feedback">
      <Zey mood={passed && !failure ? 'happy' : 'thinking'}><p>{failure || correct}</p></Zey>
    </div>}
    {passed && <div className="actions guided-next"><button className="primary" onClick={advance}>{nextLabel}</button></div>}
  </section>
}
