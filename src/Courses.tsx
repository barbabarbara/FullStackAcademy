import React, {useState} from 'react';
import {courseAreas} from './courseAreas';
import {tutorialHref} from './tutorialCatalogue';
import TechnologyLogo from './TechnologyLogo';
import {Icon} from './Home';
import {useAreaProgress} from './areaProgress';
import {summarizeProgress} from './areaModel.mjs';

export default function Courses({initialArea,uid}: {initialArea?:string,uid?:string}) {
  const [opened, setOpened] = useState<string[]>([courseAreas.some(a=>a.id===initialArea)?initialArea!:'frontend']);
  const [search, setSearch] = useState('');
  const {state,retry}=useAreaProgress(uid);
  const progress=state?.manifest&&state.rows?new Map(courseAreas.map(a=>[a.id,summarizeProgress(a.topics.flatMap(t=>t.items.map(x=>x.id)),state.manifest!,state.rows!)])):null;
  const q = search.trim().toLowerCase();
  const filtered = courseAreas.map(a=>({...a, topics:a.topics.map(t=>({...t,items:t.items.filter(x=>!q || [a.title,t.title,x.title].some(s=>s.toLowerCase().includes(q)))})).filter(t=>t.items.length)})).filter(a=>a.topics.length);
  const expanded = (id:string) => opened.includes(id) || !!q;
  return <div className="course-catalogue">
    <div><div className="eyebrow">THE DEVELOPER LEARNING PLATFORM</div><h1>Explore topics</h1><p>Develop professional software development skills, organized by subject.</p></div>
    <div className="course-search"><input type="search" aria-label="Search topics or technologies" placeholder="Search topics or technologies…" value={search} onChange={e=>setSearch(e.target.value)}/></div>
    <div className="course-toolbar"><span>{q?`${filtered.length} matching subject areas`:`${courseAreas.length} subject areas`}</span><button type="button" disabled={!!q} onClick={()=>setOpened(opened.length===courseAreas.length?[]:courseAreas.map(a=>a.id))}>{opened.length===courseAreas.length?'Collapse all':'Expand all'}</button></div>
    {uid&&state?.error&&<div className="panel" role="alert"><p>Topic progress unavailable. {state.error} Check the RC8.1 database upgrade.</p><button onClick={retry}>Retry</button></div>}
    {filtered.map(a=><section className="course-accordion" key={a.id}>
      <h2><button className="course-toggle" type="button" aria-expanded={expanded(a.id)} aria-controls={`area-${a.id}`} onClick={()=>setOpened(old=>old.includes(a.id)?old.filter(x=>x!==a.id):[...old,a.id])} disabled={!!q}><span className="course-area-icon"><Icon name={a.icon}/></span><span className="course-area-title">{a.title}<small>{a.count-(a.guide?1:0)} topic tutorials{progress?.has(a.id)?` · ${progress.get(a.id)!.done}/${progress.get(a.id)!.total} lessons · ${progress.get(a.id)!.percent}% complete`:""}</small></span><span className="course-chevron" aria-hidden="true">{expanded(a.id)?'−':'+'}</span></button></h2>
      {expanded(a.id)&&<div className="course-topics" id={`area-${a.id}`}>
        {a.topics.length>0&&<h3 className="reference-heading">Topic tutorials & reference library</h3>}
        {a.topics.map(t=><section className="course-topic" key={t.title}><h3>{t.title}</h3><div className="course-topic-grid">{t.items.map(item=><a key={item.id} className="course-topic-link" href={tutorialHref(item)}><TechnologyLogo topic={item}/><span>{item.title}</span><span aria-hidden="true">→</span></a>)}</div></section>)}
      </div>}
    </section>)}
    {!filtered.length&&<p role="status">No matching subject areas or tutorials.</p>}
    <p className="course-note">All tutorials open the same lesson reader as the <a href="#tutorials">Tutorials library</a>. <a href="#foundation-curriculum">Original 16-module curriculum and assessments</a> remain available.</p>
  </div>;
}
