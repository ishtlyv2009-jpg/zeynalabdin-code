import {useEffect, useRef, useState} from 'react'
import {Play, Terminal} from 'lucide-react'
import {runPython, type Running} from './python'
import {Zey} from './zey'

export function Example({code, feedback, onNext}: {code: string; feedback?: string; onNext?: () => void}) {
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
      <div className="code-example"><span><Terminal size={16}/> Python</span><pre>{code}</pre></div>
      <div className="output" aria-busy={!!running}><span>Output</span><pre aria-live="polite">{running || error || output || 'Tap Run to see what happens.'}</pre></div>
    </div>
    {output && feedback && <div className="zey-feedback" role="status"><Zey mood="happy"><p>{feedback}</p></Zey></div>}
    <div className="actions"><button className="primary" onClick={output && onNext ? onNext : runExample} disabled={!!running}>
      {output && onNext ? 'Next' : <><Play size={18}/> Run</>}
    </button></div>
  </>
}
