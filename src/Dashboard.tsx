import React from 'react';
import LearningOverview from './LearningOverview';
import PersonalLibrary from './PersonalLibrary';
import {AreaExamHistory} from './AreaAssessments';
import {dashboardTabs,dashboardHref} from './dashboardModel.mjs';
export type DashboardView='overview'|'courses'|'tutorials'|'library'|'assessments'|'activity';
export default function Dashboard({uid,view,legacyNotes,legacyExams}:{uid:string,view:DashboardView,legacyNotes:React.ReactNode,legacyExams:React.ReactNode}){
 return <div className="study-dashboard">
   <div className="dashboard-heading"><div><div className="eyebrow">MY STUDY WORKSPACE</div><h1>My dashboard</h1><p>Your university studies, reference tutorials and personal learning records.</p></div><a className="secondary" href="#courses">Explore courses →</a></div>
   <nav className="dashboard-tabs" aria-label="Dashboard navigation">{dashboardTabs.map(t=><a key={t.id} href={dashboardHref(t.id)} aria-current={view===t.id?'page':undefined}>{t.label}</a>)}</nav>
   <div className="dashboard-content" key={view}>
     {(view==='overview'||view==='courses'||view==='tutorials'||view==='library')&&<LearningOverview uid={uid} view={view}/>}
     {view==='library'&&<><PersonalLibrary key={uid+':library'} uid={uid} route="my-library" view="saved"/>{legacyNotes}</>}
     {view==='assessments'&&<><div className="panel"><h2>Assessments</h2><p>Review saved subject exam results or take a practice assessment. Coursebook lesson quizzes and lab checklists are practice activities, not saved grades.</p><div className="actions"><a className="primary" href="#exams">Take a subject exam</a><a className="secondary" href="#assessment">Practice assessment</a></div></div><AreaExamHistory uid={uid}/>{legacyExams}</>}
     {view==='activity'&&<PersonalLibrary key={uid+':activity'} uid={uid} route="dashboard/activity" view="activity"/>}
   </div>
 </div>
}
