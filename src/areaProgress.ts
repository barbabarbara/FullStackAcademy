import {useEffect,useState} from 'react';
import {db} from './db';
export type TutorialRow={tutorial_id:string,lesson_id:string,completed:boolean,note:string};
export type Manifest=Record<string,string[]>;
let indexRequest:Promise<Manifest>|undefined;
export function progressIndex(){
  if(!indexRequest)indexRequest=fetch(`${import.meta.env.BASE_URL.replace(/\/$/,'')}/progress-index.json`).then(r=>{if(!r.ok)throw Error(`Progress index unavailable (${r.status})`);return r.json() as Promise<Manifest>}).catch(e=>{indexRequest=undefined;throw e});
  return indexRequest;
}
// Supabase limits result size by default. Page in a deterministic order.
export async function fetchTutorialRows(uid:string):Promise<TutorialRow[]>{
  if(!db)throw Error('Account service is not configured.');
  const out:TutorialRow[]=[];const pageSize=500;
  for(let offset=0;;offset+=pageSize){
    const {data,error}=await db.from('tutorial_progress').select('tutorial_id,lesson_id,completed,note').eq('user_id',uid).order('tutorial_id').order('lesson_id').range(offset,offset+pageSize-1);
    if(error)throw error;
    out.push(...(data||[]));
    if(!data||data.length<pageSize)break;
  }
  return out;
}
export function useAreaProgress(uid?:string){
  const [state,setState]=useState<{uid:string,manifest?:Manifest,rows?:TutorialRow[],error?:string}|null>(null);
  const [revision,retry]=useState(0);
  useEffect(()=>{if(!uid)return;let active=true;setState(null);
    Promise.all([progressIndex(),fetchTutorialRows(uid)]).then(([manifest,rows])=>{if(active)setState({uid,manifest,rows});}).catch(e=>{if(active)setState({uid,error:String(e?.message||e)});});
    return()=>{active=false};
  },[uid,revision]);
  return {state:state?.uid===uid?state:null,retry:()=>retry(x=>x+1)};
}
