import Markdown from './Markdown';
import TutorialProgress from './TutorialProgress';
import React,{useEffect,useState,useId} from 'react';
import {initialOutlineVisibility,saveOutlineVisibility} from './outlinePreference.mjs';
import {tutorialContent,lessonContent} from './tutorialContent';
export default function TutorialTree({id,uid,initialIndex=0}:{id:string,uid?:string,initialIndex?:number}){
 return <TutorialView key={id} id={id} uid={uid} initialIndex={initialIndex}/>;
}
function TutorialView({id,uid,initialIndex=0}:{id:string,uid?:string,initialIndex?:number}){
 const [data,D]=useState<Awaited<ReturnType<typeof tutorialContent>>|null>(null),[index,I]=useState(initialIndex),[error,E]=useState(''),[retry,R]=useState(0);
 useEffect(()=>{let active=true;E('');tutorialContent(id).then(d=>{if(active){D(d);I(i=>i<d.lessons.length?i:0)}}).catch(e=>{if(active)E(String(e.message||e))});return()=>{active=false}},[id,retry]);
 const [outlineVisible,setOutlineVisible]=useState(initialOutlineVisibility);
 const outlineId=useId();
 const [body,B]=useState<{index:number;retry:number;text:string;error?:boolean}|null>(null);
 useEffect(()=>{if(!data?.lessons[index])return;const controller=new AbortController();lessonContent(id,index,controller.signal).then(text=>{if(!controller.signal.aborted)B({index,retry,text})}).catch(e=>{if(!controller.signal.aborted)B({index,retry,text:String(e.message||e),error:true})});return()=>controller.abort()},[data,id,index,retry]);
 if(error)return <section className="panel"><p role="alert">Unable to load tutorial: {error}</p><button onClick={()=>R(n=>n+1)}>Retry</button></section>;
 if(!data)return <section className="panel" role="status">Loading tutorial…</section>;
 const lesson=data.lessons[index],chapters=[...new Set(data.lessons.map(l=>l.chapter))];
 return <section className="panel"><h2>Learning outline</h2><p>{data.meta.description}</p><p>{data.lessons.length} {data.meta.status==='guided'?'guided lessons':'planned lesson files'}</p><div className="reader-toolbar"><button type="button" className="outline-toggle" aria-expanded={outlineVisible} aria-controls={outlineId} onClick={()=>{const next=!outlineVisible;setOutlineVisible(next);saveOutlineVisibility(next)}}>{outlineVisible?'◀ Hide outline':'☰ Show outline'}</button><span>Lesson {index+1} of {data.lessons.length}</span></div><div className={`tutorial-tree${outlineVisible?'':' outline-hidden'}`}><aside id={outlineId} hidden={!outlineVisible} aria-label="Chapters">{chapters.map(c=><details key={c} open={lesson?.chapter===c||undefined}><summary>{c.replace(/-/g,' ')}</summary>{data.lessons.map((l,j)=>l.chapter===c&&<button key={l.path} aria-current={index===j?'page':undefined} onClick={()=>{location.hash=`tutorial/${id}/${j}`}}>{l.name}</button>)}</details>)}</aside><article>{!lesson?<p>No lessons yet.</p>:body?.index!==index||body.retry!==retry?<p role="status">Loading lesson…</p>:body.error?<><p role="alert">{body.text}</p><button onClick={()=>R(n=>n+1)}>Retry lesson</button></>:<Markdown body={body.text}/>}{uid&&lesson&&<TutorialProgress key={uid+lesson.path} uid={uid} id={id} path={lesson.path}/>}<div className="actions"><button disabled={index===0} onClick={()=>{location.hash=`tutorial/${id}/${index-1}`}}>Previous</button><button disabled={index>=data.lessons.length-1} onClick={()=>{location.hash=`tutorial/${id}/${index+1}`}}>Next</button></div></article></div></section>;
}
