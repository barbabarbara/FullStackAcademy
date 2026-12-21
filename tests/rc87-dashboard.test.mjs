import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {dashboardTabs,dashboardView,dashboardHref,recentStudyDays} from '../src/dashboardModel.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('dashboard navigation supports six deep links, legacy library bookmarks and unknown views',()=>{
 assert.equal(dashboardTabs.length,6);
 for(const t of dashboardTabs)assert.equal(dashboardView(dashboardHref(t.id).slice(1)),t.id);
 assert.equal(dashboardView('my-library'),'library');assert.equal(dashboardView('dashboard/unknown'),'overview');
 for(const route of ['home','courses','topics','tutorials','dashboard-other'])assert.equal(dashboardView(route),null);
});
test('weekly activity counts unique actual study days across month and year boundaries',()=>{
 const days=recentStudyDays(['2026-12-29','2026-12-29','2027-01-02','2026-12-26','2027-01-03'],'2027-01-02');
 assert.deepEqual(days.map(d=>d.day),['2026-12-27','2026-12-28','2026-12-29','2026-12-30','2026-12-31','2027-01-01','2027-01-02']);
 assert.equal(days.filter(d=>d.studied).length,2);assert.equal(recentStudyDays([],'2026-12-21').filter(d=>d.studied).length,0);
});
test('home has one shared hero and does not render personal overview or library components',()=>{
 const home=read('src/Home.tsx'),app=read('src/App.tsx');
 assert.match(home,/<h1>FullStack Academy<\/h1>/);assert.match(home,/THE DEVELOPER LEARNING PLATFORM/);
 assert.doesNotMatch(home,/LearningOverview|PersonalLibrary|YOUR LEARNING DASHBOARD|Welcome back/);
 assert.doesNotMatch(app,/uid&&route==='home'/);assert.match(home,/href="#dashboard">My dashboard/);
});
test('all dashboard subroutes and old library link share approved member gate',()=>{
 const app=read('src/App.tsx');assert.match(app,/const view=dashboardView\(route\)/);assert.match(app,/view!==null&&\(uid\?/);assert.match(app,/authorized&&member\?\.allowed/);assert.match(app,/\['Home','Courses','Topics','Tutorials',\.\.\.\(uid\?\['Dashboard'\]:\[\]\)\]/);assert.match(app,/n==='Dashboard'&&view!==null/);
});
test('dashboard isolates notes, history, subject exams and activity instead of duplicating them on overview',()=>{
 const d=read('src/Dashboard.tsx'),o=read('src/LearningOverview.tsx'),l=read('src/PersonalLibrary.tsx');
 assert.match(d,/view==='library'&&<><PersonalLibrary/);assert.match(d,/view="saved"/);assert.match(d,/view==='activity'&&<PersonalLibrary/);assert.match(d,/view="activity"/);assert.match(d,/view==='assessments'&&/);assert.match(d,/aria-current=\{view===t.id\?'page':undefined\}/);assert.match(o,/const overview=!roadmap&&view==='overview'/);assert.match(o,/const showCourses=roadmap\|\|view==='courses'/);assert.match(o,/const showNotes=!roadmap&&view==='library'/);assert.match(l,/recentStudyDays\(days,stockholmDay\(\)\)/);assert.match(l,/not completing it/);
});
