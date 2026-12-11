import { loadPyodide } from 'pyodide'
import type { Rule } from './lessons'

const python = loadPyodide({ indexURL: new URL(import.meta.env.BASE_URL + 'pyodide/', self.location.origin).href })
void python.catch(() => {})

const executeCode = `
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
    if rule in ("variables", "variables-fix"):
        namespace["__record_name__"] = record_name
        tree = ast.fix_missing_locations(TrackNamePrint().visit(tree))
    with redirect_stdout(stream):
        exec(compile(tree, "<your code>", "exec"), namespace)
finally:
    output = stream.getvalue()

result = output.removesuffix("\\n")
name = namespace.get("name")
level = namespace.get("level")
feedback = ""
if rule in ("hello", "hello-fix"):
    expected = "Hello, Zeynalabdin!" if rule == "hello" else "Hello!"
    if result != expected:
        feedback = f'The program should display exactly {expected!r} on one line. Check the punctuation, spaces and output.'
elif rule == "print-dog" and result != "Dog":
    feedback = "Look at the word between the quotes. Change it to Dog and try again!"
elif rule == "print-zey" and result.strip().removesuffix("!") != "Hello, Zey":
    feedback = "Type Hello, Zey! between the quotes. Check the comma and space, then try again!"
elif rule in ("variables", "variables-fix", "profile"):
    if not isinstance(name, str) or not name.strip():
        feedback = 'Assign non-empty text to a variable named name.'
    elif rule == "variables-fix" and name != "Ada":
        feedback = 'Keep Ada as the value of name.'
    elif rule == "profile":
        if type(level) is not int or level < 1:
            feedback = 'Assign a positive whole number to level, without quotes.'
        elif result != f"Player: {name} | Level: {level}":
            feedback = f'The output should be one line: Player: {name} | Level: {level}.'
    elif name not in name_calls:
        feedback = 'Call print(name) so Python reads the variable name without quotes.'
    elif result != name:
        feedback = 'Display only the value of name on one line.'
`

self.onmessage = async ({ data }: MessageEvent<{ code: string; rule?: Rule }>) => {
  try {
    const runtime = await python
    self.postMessage({ ready: true })
    const globals = runtime.runPython('dict()')
    try {
      globals.set('source', data.code)
      globals.set('rule', data.rule ?? null)
      runtime.runPython(executeCode, { globals })
      self.postMessage({ feedback: globals.get('feedback'), output: globals.get('output') })
    } catch (error) {
      self.postMessage({ error: errorMessage(error), learnerError: true, output: globals.get('output') ?? '' })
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
