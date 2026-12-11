import { copyFileSync, mkdirSync } from 'node:fs'
import { defineConfig } from 'vite'

const runtime = ['pyodide.asm.js', 'pyodide.asm.wasm', 'pyodide-lock.json', 'python_stdlib.zip']

export default defineConfig({
  plugins: [{
    name: 'pyodide-runtime',
    configResolved() {
      mkdirSync('public/pyodide', { recursive: true })
      for (const asset of runtime) {
        copyFileSync(`node_modules/pyodide/${asset}`, `public/pyodide/${asset}`)
      }
    },
  }],
  worker: { format: 'es' },
})
