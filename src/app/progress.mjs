export const day = date => [date.getFullYear(),date.getMonth()+1,date.getDate()].join('-')
export function streak(days,now=new Date()){
  const d=new Date(now), set=new Set(days)
  if(!set.has(day(d))) d.setDate(d.getDate()-1)
  let count=0
  while(set.has(day(d))){count++;d.setDate(d.getDate()-1)}
  return count
}
export function changed(code,starter){
  const clean=s=>s.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*|\s/g,'')
  return !!clean(code)&&clean(code)!==clean(starter)
}
