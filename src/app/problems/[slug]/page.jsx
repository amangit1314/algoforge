import Workspace from '../../workspace'
import {drills} from '../../drills'
const pages=Object.entries(drills).map(([id,d])=>({id:Number(id),slug:d.title.toLowerCase().replaceAll(' ','-')}))
export const generateStaticParams=()=>pages.map(({slug})=>({slug}))
async function resolve(params){
  const {slug}=await params
  return pages.find(p=>p.slug===slug)
}
export async function generateMetadata({params}){
  const {id,slug}=await resolve(params)
  return {title:drills[id].title+' in Java · AlgoForge',description:drills[id].task,alternates:{canonical:'https://amangit1314.github.io/algoforge/problems/'+slug+'/'}}
}
export default async function Page({params}){return <Workspace initial={(await resolve(params)).id}/>}
