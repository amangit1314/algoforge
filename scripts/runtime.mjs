import {copyFileSync,mkdirSync} from 'node:fs'
mkdirSync('public/runtime',{recursive:true})
for(const file of ['compiler.wasm','compiler.wasm-runtime.js','compile-classlib-teavm.bin','runtime-classlib-teavm.bin','LICENSE','NOTICE.md'])
  copyFileSync('node_modules/@browserrun/java/'+file,'public/runtime/'+file)
