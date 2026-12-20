import {load} from './runtime/compiler.wasm-runtime.js'

async function binary(name) {
  const response = await fetch('./runtime/'+name+'-classlib-teavm.bin')
  if (!response.ok) throw Error('Java library unavailable')
  return new Int8Array(await response.arrayBuffer())
}
self.onmessage = async ({data: source}) => {
  let phase = 'loading'
  let output = ''
  try {
    const [engine,sdk,lib] = await Promise.all([
      load(new URL('./runtime/compiler.wasm',location.href).href),binary('compile'),binary('runtime')
    ])
    const compiler = engine.exports.createCompiler()
    compiler.setSdk(sdk)
    compiler.setTeaVMClasslib(lib)
    const errors = []
    compiler.onDiagnostic(d => errors.push('Line '+d.lineNumber+' · '+d.message))
    compiler.addSourceFile('Main.java',source)
    if (!compiler.compile() || !await compiler.generateWebAssembly({outputName:'app', mainClass:'Main'})) {
      postMessage({phase:'compile',output:errors.join('\n').slice(0,4000)||'Check your Main class and main method.'})
      return
    }
    function write(c) {
      if (output.length >= 16000) throw Error('Output limit reached')
      output += String.fromCharCode(c)
    }
    const app = await load(compiler.getWebAssemblyOutputFile('app.wasm'),{
      installImports({teavmConsole}) {
        teavmConsole.putcharStdout = teavmConsole.putcharStderr = write
      }
    })
    phase = 'running'
    app.exports.main([])
    postMessage({phase:'done',output:output.trim()})
  } catch (error) {
    postMessage({phase,output:output+'\n'+error.message})
  }
}
