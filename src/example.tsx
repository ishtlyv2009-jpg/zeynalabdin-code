import {useEffect, useRef, useState} from 'react'
import {Play, Terminal} from 'lucide-react'
import {runPython, type Running} from './python'

export function Example({code, expected}: {code: string; expected: string}) {
  const [output, setOutput] = useState(expected)
  const [running, setRunning] = useState<Running | ''>('')
  const pending = useRef<(() => void) | null>(null)
  useEffect(() => () => {pending.current?.()}, [])

  function tryExample() {
    if (pending.current) return
    pending.current = () => {}
    const cancel = runPython(code, undefined, setRunning, result => {
      pending.current = null
      setRunning('')
      setOutput(result.error ?? result.output?.trimEnd() ?? '')
    })
    if (pending.current) pending.current = cancel
  }

  return <div className="code-example"><span><Terminal size={16}/> Python</span><pre>{code}</pre>
    <div className="example-output"><span>Output</span><pre aria-live="polite">{running || output}</pre></div>
    <div className="actions"><button className="secondary" onClick={tryExample} disabled={!!running}><Play size={16}/> Try it</button></div>
  </div>
}
