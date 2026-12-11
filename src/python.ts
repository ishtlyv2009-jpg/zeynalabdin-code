import type { Rule } from './lessons'

export type PythonResult = { output?: string; feedback?: string; error?: string; learnerError?: boolean }
export type Running = 'Loading Python…' | 'Running…' | 'Checking…'

export function runPython(
  code: string, rule: Rule | undefined,
  onStatus: (status: Running) => void, onResult: (result: PythonResult) => void,
) {
  let worker: Worker | undefined
  let timer: number | undefined
  let closed = false

  function close() {
    closed = true
    window.clearTimeout(timer)
    worker?.terminate()
  }

  function finish(result: PythonResult) {
    if (closed) return
    close()
    onResult(result)
  }

  onStatus('Loading Python…')
  try {
    worker = new Worker(new URL('./python.worker.ts', import.meta.url), { type: 'module' })
    worker.onmessage = ({ data }: MessageEvent<PythonResult & { ready?: boolean }>) => {
      if (closed) return
      if (!data.ready) { finish(data); return }
      window.clearTimeout(timer)
      onStatus(rule ? 'Checking…' : 'Running…')
      timer = window.setTimeout(() => finish({error:'Execution timed out after 4 seconds. Check for a loop that never ends.', learnerError: true}), 4000)
    }
    worker.onerror = () => finish({error:'Python could not start. Try again.'})
    timer = window.setTimeout(() => finish({error:'Python took too long to load. Try again.'}), 35000)
    worker.postMessage({code, rule})
  } catch {
    finish({error:'Python could not start. Try again.'})
  }
  return close
}
