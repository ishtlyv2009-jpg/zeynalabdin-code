import { loadPyodide } from 'pyodide'
import type { LessonId } from './lessons'

const python = loadPyodide({ indexURL: new URL(import.meta.env.BASE_URL + 'pyodide/', self.location.origin).href })
void python.catch(() => {})

const checkSolution = `
import ast
from contextlib import redirect_stdout
from io import StringIO

class LimitedOutput(StringIO):
    def write(self, text):
        if self.tell() + len(text) > 16000:
            raise RuntimeError("Output limit reached.")
        return super().write(text)

stream = LimitedOutput()
name_calls = []
namespace = {}

def record_name(value):
    name_calls.append(value)
    return value

class TrackNamePrint(ast.NodeTransformer):
    def visit_Call(self, node):
        self.generic_visit(node)
        if (
            isinstance(node.func, ast.Name) and node.func.id == "print"
            and len(node.args) == 1
            and isinstance(node.args[0], ast.Name) and node.args[0].id == "name"
        ):
            node.args[0] = ast.Call(ast.Name("__record_name__", ast.Load()), [node.args[0]], [])
        return node

try:
    tree = ast.parse(source, filename="<your code>")
    if lesson == "variables":
        namespace["__record_name__"] = record_name
        tree = ast.fix_missing_locations(TrackNamePrint().visit(tree))
    with redirect_stdout(stream):
        exec(compile(tree, "<your code>", "exec"), namespace)
finally:
    output = stream.getvalue()

result = output.removesuffix("\\n")
name = namespace.get("name")
result == "Hello, Zeynalabdin!" if lesson == "hello" else (
    isinstance(name, str) and bool(name.strip()) and name in name_calls and result == name
)
`

self.onmessage = async ({ data }: MessageEvent<{ code: string; lesson: LessonId }>) => {
  try {
    const runtime = await python
    self.postMessage({ ready: true })
    const globals = runtime.runPython('dict()')
    try {
      globals.set('source', data.code)
      globals.set('lesson', data.lesson)
      const passed = runtime.runPython(checkSolution, { globals })
      self.postMessage({ passed, output: globals.get('output') })
    } catch (error) {
      self.postMessage({ error: errorMessage(error), output: globals.get('output') ?? '' })
    } finally {
      globals.destroy()
    }
  } catch {
    self.postMessage({ error: 'Python could not load. Try running your code again.' })
  }
}

function errorMessage(error: unknown) {
  return error instanceof Error ? error.message.trim().split('\n').at(-1) : String(error)
}
