import test from 'node:test'
import assert from 'node:assert/strict'
import {streak,changed} from '../src/app/progress.mjs'
import {existsSync,readFileSync} from 'node:fs'
test('streak spans a year and expires after a missed day',()=>{
  const days=['2025-12-31','2026-1-1','2026-1-1']
  assert.equal(streak(days,new Date(2026,0,2)),2)
  assert.equal(streak(days,new Date(2026,0,3)),0)
})
test('empty, unchanged and comment-only edits stay locked',()=>{
  for(const input of ['','  ','// only','int a; /* test */'])assert.equal(changed(input,'int a;'),false)
  assert.equal(changed('int b;','int a;'),true)
})
test('sheet positions and files',()=>{
  const rows=JSON.parse(readFileSync('content/babbar.json'))
  assert.equal(rows.length,448)
  rows.forEach(({id,file,url},i)=>{
    assert.equal(id,i+1)
    if(file)assert.ok(existsSync('src/main/java/'+file))
    if(url)assert.equal(new URL(url).protocol,'https:')
  })
})
