import {useEffect, useRef, useState} from 'react'
import {ArrowRight, Play, Terminal} from 'lucide-react'
import {runPython, type Running} from './python'
import {type Copy} from './i18n'
import {Zey} from './zey'

export function Example({t, code, feedback, onNext}: {t: Copy; code: string; feedback?: string; onNext?: () => void}) {
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')
  const [running, setRunning] = useState<Running | ''>('')
  const pending = useRef<(() => void) | null>(null)
  useEffect(() => () => {pending.current?.()}, [])

  function runExample() {
    if (pending.current) return
    setError('')
    setOutput('')
    pending.current = () => {}
    const cancel = runPython(code, undefined, setRunning, result => {
      pending.current = null
      setRunning('')
      setError(result.error ?? '')
      setOutput(result.output ?? '')
    })
    if (pending.current) pending.current = cancel
  }

  return <>
    <div className="workbench">
      <div className="code-example">
        <div className="code-heading"><span><Terminal size={17} aria-hidden="true"/> Python</span>
          <button type="button" className="run-code" onClick={runExample} disabled={!!running}><Play size={16} aria-hidden="true"/> {t.run}</button>
        </div>
        <pre>{code}</pre>
      </div>
      <div className="output" aria-busy={!!running}><span>{t.output}</span><pre aria-live="polite">{running ? t[running === 'Loading Python…' ? 'loading' : running === 'Checking…' ? 'checking' : 'running'] : error ? t.runError : output || t.runHint}</pre></div>
    </div>
    {output && feedback && <div className="zey-feedback" role="status"><Zey t={t} mood="happy"><p>{feedback}</p></Zey></div>}
    {!!output && onNext && <div className="actions"><button type="button" className="primary" onClick={onNext}>
      {t.next}<ArrowRight size={20} aria-hidden="true"/>
    </button></div>}
  </>
}
