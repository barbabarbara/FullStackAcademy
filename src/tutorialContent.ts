type Lesson={path:string;chapter:string;name:string};
type Tutorial={meta:{id:string;title:string;description:string;status:string};lessons:Lesson[]};
const cache=new Map<string,Promise<Tutorial>>();
export function tutorialContent(id:string):Promise<Tutorial>{
 if(!/^[a-zA-Z0-9_-]+$/.test(id))return Promise.reject(new Error('Invalid tutorial ID'));
 if(!cache.has(id)){
  const url=import.meta.env.BASE_URL.replace(/\/$/,'')+'/tutorial-content/'+encodeURIComponent(id)+'.json';
  cache.set(id,fetch(url).then(r=>{if(!r.ok)throw Error('Tutorial request failed: '+r.status);return r.json() as Promise<Tutorial>}).catch(e=>{cache.delete(id);throw e}));
 }
 return cache.get(id)!;
}

export async function lessonContent(id:string,index:number,signal?:AbortSignal):Promise<string>{
 if(!/^[a-zA-Z0-9_-]+$/.test(id)||!Number.isSafeInteger(index)||index<0)throw Error('Invalid lesson');
 const url=import.meta.env.BASE_URL.replace(/\/$/,'')+'/tutorial-content/'+encodeURIComponent(id)+'/'+index+'.json';
 const response=await fetch(url,{signal});
 if(!response.ok)throw Error('Lesson request failed: '+response.status);
 const data=await response.json();if(typeof data.body!=='string')throw Error('Invalid lesson content');return data.body;
}
