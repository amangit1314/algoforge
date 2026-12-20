import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {execFileSync} from 'node:child_process'
import {drills,program} from '../src/app/drills.js'

for(const drill of Object.values(drills)){
  test(drill.title, t=>{
    const dir=mkdtempSync(join(tmpdir(),'algoforge-'))
    t.after(()=>rmSync(dir,{recursive:true,force:true}))
    const file=join(dir,'Main.java')
    writeFileSync(file,program(drill,drill.answer,true))
    const actual=execFileSync('java',['--source','17',file],{encoding:'utf8',timeout:15000})
    assert.equal(actual.trim().replaceAll('\r\n','\n'),drill.tests.map(row=>row[1]).join('\n'))
  })
}
