'use client'
import {useEffect,useState,useRef} from 'react'
import sheet from '../../content/babbar.json'
import {drills,program} from './drills'
import {day,streak,changed} from './progress.mjs'

const base=process.env.NEXT_PUBLIC_APP_PATH+'/'
function Icon({path}) {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={path}/></svg>
}
const topics=[...new Set(sheet.map(q=>q.topic))]
const key='kramloom.study.v1'
const blank={days:[],items:{}}
const scratch='public class Main {\n    public static void main(String[] args) {\n        // Add your own tests here\n    }\n}'
const title=q=>drills[q.id]?.title||q.title
  .replace(/\s*\[[v.\s]*imp(?:ortant)?\.?\]/gi,'')
  .replace(/^write a program to\s+/i,'')
  .trim().replace(/\.$/,'').replace(/^./,c=>c.toUpperCase())
const href=q=>drills[q.id]?base+'problems/'+title(q).toLowerCase().replaceAll(' ','-')+'/':base+'?q='+q.id
const theory={
  137:'Advance two pointers, one from each head. On reaching null, redirect each to the opposite head. After traversing both prefixes they meet at the shared node, or both reach null. Compare identities, not values.',
  264:'Mark mines and their four neighbors unsafe using a separate mask. Enqueue all safe first-column cells at distance zero. Breadth-first search through safe cells until the first last-column cell is dequeued. Return -1 if the queue empties.',
  265:'Sort distinct positive candidates. Backtrack with a remaining sum and a start index. Record a copy at zero. Recurse with the same index to reuse a value, then undo the choice. Stop when the candidate exceeds the remainder.',
  271:'For positive values, reject totals indivisible by k. Sort descending and try placing each value in a bucket with enough space. Backtrack when stuck and skip buckets with identical current sums.',
  272:'Convert k to a zero-based rank. With m unused digits, each possible leading digit owns (m−1)! permutations. Remove the digit at rank divided by that block size, take the remainder as the new rank, and repeat.',

  50:'Java strings cannot change after construction. Sharing pooled strings is safe, and hash keys remain stable. Operations like replace return a value without modifying the original.',
  151:'Reversing a standard singly linked list requires rewriting each next pointer. That requires at least n pointer visits, so the time is Ω(n).',
  152:'Array quicksort partitions contiguous storage efficiently. Linked lists lack constant-time indexing, but merge sort combines ordered runs by relinking nodes without an auxiliary array.'
}
export default function Workspace({initial}){
  const [id,select]=useState(initial), [store,set]=useState(blank), [tab,view]=useState('Problem')
  const [search,query]=useState(''), [filter,choose]=useState('All topics'), [mode,switchMode]=useState('Sheet')
  const [output,show]=useState(''), [busy,wait]=useState(false), [warning,warn]=useState('')
  const [mobile,open]=useState(false), [ready,enable]=useState(false)
  const [collapsed,collapse]=useState(false)
  const searchBox=useRef(null), list=useRef(null)
  function toggleSheet(){
    collapse(!collapsed)
    try{localStorage.setItem('kramloom.sidebar',collapsed?'open':'closed')}catch{}
  }
  const dialog=useRef(null)
  const q=sheet[id-1], d=drills[id], entry=store.items[id]||{}, starter=d?.starter||scratch
  const code=entry.code??starter, canSubmit=changed(code,starter)
  const solved=Object.values(store.items).filter(x=>x.done).length
  const terms=search.trim().toLowerCase().split(/\s+/)
  const rows=sheet.filter(x=>{
    if(mode==='Checked'&&!drills[x.id] || mode==='Review'&&!store.items[x.id]?.review)return false
    if(filter!=='All topics'&&filter!==x.topic)return false
    const text=[title(x),x.title,x.topic].join(' ').toLowerCase()
    return terms.every(term=>{
      if(/^#\d+$/.test(term))return Number(term.slice(1))===x.id
      if(terms.length===1 && /^\d+$/.test(term))return Number(term)===x.id
      return text.includes(term)
    })
  })
  const filtered=!!search||filter!=='All topics'||mode!=='Sheet'
  function resetFilters(){
    query('');choose('All topics');switchMode('Sheet')
    searchBox.current.focus()
  }
  useEffect(()=>{list.current.scrollTop=0},[search,filter,mode])
  useEffect(()=>{
    const active=list.current.querySelector('[aria-current]')
    if(active && list.current.clientHeight)
      list.current.scrollTop=active.offsetTop-list.current.clientHeight/2
  },[mobile,collapsed,ready])
  useEffect(()=>{
    try{
      collapse(localStorage.getItem('kramloom.sidebar')==='closed')
      const saved=JSON.parse(localStorage.getItem(key) ?? localStorage.getItem('algoforge.study.v1'))
      if(saved?.items && Array.isArray(saved.days))set(saved)
      const n=Number(new URLSearchParams(location.search).get('q'))
      if(sheet[n-1])select(n)
      else if(location.pathname===base && sheet[saved?.last-1])select(saved.last)
    }catch{warn('Storage unavailable. Changes will last for this session.')}
    enable(true)
  },[])
  function save(patch,active=false){
    const next={...store,last:id,days:active?[...new Set([...store.days,day(new Date())])]:store.days,items:{...store.items,[id]:{...entry,...patch}}}
    set(next)
    try{localStorage.setItem(key,JSON.stringify(next))}catch{warn('Unable to save. Copy your draft before leaving.')}
  }
  function go(e,x){
    if(e.metaKey||e.ctrlKey)return
    e.preventDefault()
    if(busy)return
    select(x.id);view('Problem');show('');open(false)
    history.replaceState(null,'',href(x))
    document.title=title(x)+' · Kramloom'
  }
  function run(submit){
    if(busy||!ready||submit&&!canSubmit)return
    wait(true); show('Starting Java locally…')
    let worker,timer
    function finish(message){
      clearTimeout(timer);worker?.terminate();wait(false);show(message)
    }
    try{
      worker=new Worker(base+'java-worker.js',{type:'module'})
      timer=setTimeout(()=>finish('Time limit reached. Check your loops or try again.'),30000)
      worker.onerror=()=>finish('Java failed to load. Try a current browser with WebAssembly enabled.')
      worker.onmessage=({data:{phase,output}})=>{
        if(phase==='loading')return finish('Runtime unavailable · '+output)
        const tests=d?.tests.slice(0,submit?undefined:1)
        const expected=tests?.map(t=>t[1]).join('\n')
        const pass=d&&phase==='done'&&output===expected
        if(submit)save({attempts:(entry.attempts||0)+1,done:entry.done||!!pass},true)
        const label=phase==='compile'?'Compile error':phase==='running'?'Runtime error':!d?'Console':pass?tests.length+' checks passed':'Check your output'
        finish(label+'\n'+(output||'(no output)')+(d&&!pass&&phase==='done'?'\nExpected\n'+expected:''))
      }
      worker.postMessage(program(d,code,submit))
    }catch{finish('Could not start the Java worker.')}
  }
  return <>
    <header><a className="brand" href={base}><svg viewBox="0 0 40 40" width="36" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#135c48"/><path d="M9 9h5v22H9zm7 11L25 9h7L22 20l10 11h-7z" fill="#dbff97"/></svg>Kramloom</a>
    <button className="sheet-toggle" aria-controls="sheet" aria-expanded={!collapsed} onClick={toggleSheet}>
      <Icon path="M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2M9 4v16"/>
      {collapsed?'Show sheet':'Hide sheet'}
    </button><button className="profile" onClick={()=>dialog.current.showModal()}><b>ϟ</b> {streak(store.days)} day streak <strong>Profile</strong></button></header>
    {warning&&<p role="alert">{warning}</p>}
    <main className={collapsed?'collapsed':''}>
    <button className="mobile" aria-expanded={mobile} aria-controls="sheet" onClick={()=>open(!mobile)}>{mobile?'Close sheet':'Browse sheet'} · {solved}/{sheet.length}</button>
    <aside id="sheet" aria-label="Study sheet" className={mobile?'open':''}>
      <div className="sheet-heading"><small>Study sheet</small><span>{Math.round(solved/sheet.length*100)}%</span></div>
      <h2>Love Babbar 450</h2>
      <div className="meter"><progress aria-label="Sheet completion" max={sheet.length} value={solved}/>{solved} / {sheet.length} solved</div>
      <div className="field">
        <Icon path="M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6"/>
        <input ref={searchBox} type="search" placeholder="Search by title or #" aria-label="Search problems" value={search} onChange={e=>query(e.target.value)}/>
        {search&&<button aria-label="Clear search" onClick={()=>{query('');searchBox.current.focus()}}><Icon path="M6 6l12 12M6 18 18 6"/></button>}
      </div>
      <div className="field">
        <Icon path="M3 4h7v7H3zM14 4h7v7h-7zM3 15h7v6H3zM14 15h7v6h-7z"/>
        <select aria-label="Topic" value={filter} onChange={e=>choose(e.target.value)}>
          {['All topics',...topics].map(t=><option key={t}>{t}</option>)}
        </select>
        <Icon path="m6 9 6 6 6-6"/>
      </div>
      <nav aria-label="Problem filters">{['Sheet','Checked','Review'].map(t=><button key={t} aria-pressed={mode===t} onClick={()=>switchMode(t)}>{t}</button>)}</nav>
      <div className="matches"><span role="status">{rows.length} {rows.length===1?'problem':'problems'}</span>
        {filtered&&<button onClick={resetFilters}>Reset</button>}
      </div>
      <div ref={list} className="rows">
        {rows.map(x=><a key={x.id} aria-current={id===x.id?'page':undefined} href={href(x)} onClick={e=>go(e,x)}>
          <em>{String(x.id).padStart(3,'0')}</em>
          <span>{title(x)}</span>
          {store.items[x.id]?.done?<span role="img" aria-label="Solved" title="Solved"><Icon path="m5 12 4 4L19 6"/></span>:
            drills[x.id]&&<span role="img" aria-label="Automatic checks" title="Automatic checks"><Icon path="m8 7-5 5 5 5m8-10 5 5-5 5m-2-13-4 16"/></span>}
        </a>)}
        {!rows.length&&<p>{mode==='Review'&&!search&&filter==='All topics'?'Save a problem for review to see it here.':'No matches. Try another title or reset the filters.'}</p>}
      </div>
    </aside>
    <section>
      <div className="between"><small>{q.topic} / {String(id).padStart(3,'0')}</small><button disabled={!ready||busy} onClick={()=>save({review:!entry.review})}>{entry.review?'★ Saved':'☆ Review'}</button></div>
      <h1>{title(q)}</h1>
      <span className="badge">{entry.done?'✓ Solved':d?'◆ Automatic checks':'Self-review'}</span>
      <nav>{['Problem','Notes','Solution'].map(t=><button key={t} onClick={()=>view(t)} aria-pressed={tab===t}>{t}{t==='Solution'&&(!entry.attempts?' · Locked':' · Open')}</button>)}</nav>
      {tab==='Problem'?<>
        <p>{d?.task||'Write a Java program with your own example inputs. Compare the output with the linked exercise or explain your reasoning in comments.'}</p>
        {d&&<><small>EXAMPLE 01</small><pre>Input    {d.tests[0][0]}{'\n'}Output   {d.tests[0][1]}</pre><details><summary>Show a hint</summary><p>{d.hint}</p></details></>}
        {!d&&q.url&&<a target="_blank" rel="noreferrer" href={q.url}>Open original exercise ↗</a>}
        <div className="guide">{entry.attempts?'Solution unlocked · '+entry.attempts+' submitted':'Try it first. Submit your own code once to unlock the solution. A failed attempt counts. Run alone won’t unlock it.'}</div>
        {!d&&entry.attempts>0&&<button disabled={busy} onClick={()=>save({done:!entry.done})}>{entry.done?'Reopen exercise':'Mark solved after review'}</button>}
      </>:tab==='Notes'?<textarea aria-label="Notes" disabled={!ready||busy} value={entry.notes||''} onChange={e=>save({notes:e.target.value})} placeholder="What pattern did you spot?"/>:
      !entry.attempts?<p>Submit a changed draft first. Even a compile error unlocks the solution.</p>:d?<><p>{d.hint}</p><pre>{d.answer}</pre><p>{d.cost}</p></>:theory[id]?<p>{theory[id]}</p>:q.file?<p><a href={'https://github.com/amangit1314'+base+'blob/master/src/main/java/'+q.file} target="_blank" rel="noreferrer">View candidate Java reference ↗</a><br/>Legacy mapping, awaiting review.</p>:<p>Reference pending review. See the original exercise.</p>}
    </section>
    <article>
      <div className="between"><b>Java</b><span>{d?'Solution method':'Main.java'} · Local</span></div>
      <textarea aria-label="Java editor" spellCheck={false} disabled={!ready||busy} value={code} onChange={e=>save({code:e.target.value})}/>
      <div className="actions"><button disabled={busy||!ready} onClick={()=>run(false)}>▷ Run</button><button className="submit" disabled={busy||!ready||!canSubmit} onClick={()=>run(true)}>Submit →</button></div>
      <small>OUTPUT</small><pre role="status">{output||'Run to try an example.\n'+(d?'Submit to check all '+d.tests.length+' cases.':'Review your output manually.')}</pre>
    </article>
    </main>
    <dialog ref={dialog}><div className="between"><small>LOCAL PROFILE</small><button onClick={()=>dialog.current.close()}>Close ×</button></div><h2>{streak(store.days)} day streak</h2>
      <p>{solved} solved · {store.days.length} active days · {Object.values(store.items).reduce((n,x)=>n+(x.attempts||0),0)} submissions</p>
      <p>Submit once each local day to keep your streak. Drafts, notes and progress stay in this browser.</p>
      {topics.map(t=><div key={t} className="between">{t}<span>{sheet.filter(x=>x.topic===t&&store.items[x.id]?.done).length} / {sheet.filter(x=>x.topic===t).length}</span></div>)}
    </dialog>
  </>
}
