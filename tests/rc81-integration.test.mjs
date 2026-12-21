import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {buildAreas,summarizeProgress,nextLesson,tutorialRoute} from '../src/areaModel.mjs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const json=p=>JSON.parse(read(p));
const areas=buildAreas(json('curriculum/course-areas.json'),json('curriculum/tutorials.json'));
const manifest=json('public/progress-index.json');
const allIds=[...new Set(areas.flatMap(a=>a.tutorialIds))];
test('all twelve course areas share the real catalogue and preserve unique lesson identifiers in the progress index',()=>{
 assert.equal(areas.length,12);assert.equal(allIds.length,551);
 assert.equal(summarizeProgress(allIds,manifest,[]).total,14385);
 for(const a of areas){assert.equal(a.count,a.tutorialIds.length);assert.equal(new Set(a.tutorialIds).size,a.count);assert.ok(a.count>0)}
 // Validate every manifest entry in memory; exhaustive outline comparison belongs to test:content.
 assert.deepEqual(Object.keys(manifest).sort(),[...allIds,'guided-python'].sort());
 for(const id of allIds){const keys=manifest[id];assert.ok(Array.isArray(keys)&&keys.length>0);assert.equal(new Set(keys).size,keys.length);for(const key of keys)assert.ok(typeof key==='string'&&key.includes('/'));}
});
test('progress counts a shared lesson once globally, validates lesson IDs, and ignores incomplete rows',()=>{
 const id=allIds.find(id=>areas.filter(a=>a.tutorialIds.includes(id)).length>1);
 assert.ok(id);const row={tutorial_id:id,lesson_id:manifest[id][0],completed:true};
 const rows=[row,row,{...row,lesson_id:'invalid'},{...row,lesson_id:manifest[id][1],completed:false}];
 const summary=summarizeProgress([...allIds,id],manifest,rows);
 assert.equal(summary.done,1);assert.equal(summary.total,14385);
 for(const a of areas.filter(a=>a.tutorialIds.includes(id)))assert.equal(summarizeProgress(a.tutorialIds,manifest,rows).done,1);
});
test('continue learning resumes a started tutorial at the next incomplete lesson',()=>{
 const id='6-python';assert.ok(manifest[id]?.length>1);
 assert.deepEqual(nextLesson(allIds,manifest,[{tutorial_id:id,lesson_id:manifest[id][0],completed:true}]),{id,index:1});
 assert.deepEqual(tutorialRoute(`tutorial/${id}/1`),{id,index:1});
 assert.deepEqual(tutorialRoute(`tutorial/${id}`),{id,index:0});
 assert.equal(tutorialRoute('tutorial/../1'),null);
 assert.equal(nextLesson([id],manifest,manifest[id].map(lesson_id=>({tutorial_id:id,lesson_id,completed:true}))),null);
});
test('all course areas have six exam and three practice questions with valid answers',()=>{
 const bank=json('curriculum/area-assessments.json');assert.deepEqual(Object.keys(bank).sort(),areas.map(a=>a.id).sort());
 for(const a of areas){const b=bank[a.id];assert.equal(b.exam.length,6);assert.equal(b.practice.length,3);for(const q of [...b.exam,...b.practice]){assert.ok(q.q);assert.ok(q.options.length>=2);assert.ok(Number.isInteger(q.correct)&&q.correct>=0&&q.correct<q.options.length)}assert.equal(new Set([...b.exam,...b.practice].map(q=>q.q)).size,9)}
});
test('dashboard, roadmap, course progress and assessment routes use the new model without removing legacy records',()=>{
 const app=read('src/App.tsx');assert.match(read('src/Dashboard.tsx'),/<LearningOverview uid=\{uid\} view=\{view\}\/>/);assert.match(app,/<LearningOverview uid=\{uid\} mode="roadmap"\/>/);assert.match(app,/<AreaAssessments /);assert.match(app,/route==='legacy-exams'/);assert.match(app,/Original curriculum — saved notes/);assert.doesNotMatch(read('src/Home.tsx'),/LearningOverview/);assert.doesNotMatch(read('src/Home.tsx'),/href=\{`#course\//);assert.match(read('src/Courses.tsx'),/useAreaProgress\(uid\)/);assert.match(read('src/areaProgress.ts'),/\.range\(offset,offset\+pageSize-1\)/);
});
test('complete database schema installs all application tables and protects private learning records',()=>{
 const sql=read('supabase/schema.sql');
 const tables=['lesson_progress','exam_attempts','memberships','membership_audit','library_saves','library_history','library_days','tutorial_progress','course_area_exam_attempts'];
 for(const name of tables) assert.ok(sql.includes('create table if not exists public.'+name),name);
 assert.doesNotMatch(sql,/\b(drop table|truncate table|delete from)\b/i);
 assert.equal((sql.match(/^begin;$/gmi)||[]).length,1);
 assert.equal((sql.match(/^commit;$/gmi)||[]).length,1);
 assert.match(sql,/alter table public\.course_area_exam_attempts enable row level security/);
 assert.match(sql,/revoke all on public\.course_area_exam_attempts from public,anon,authenticated/);
 assert.match(sql,/academy_member_ok\(\).*learning_mfa_ok\(\)/);
 assert.match(sql,/create unique index if not exists one_academy_owner/);
 assert.match(sql,/create trigger academy_new_member after insert on auth\.users/);
 assert.match(sql,/notify pgrst, 'reload schema'/);
 const verify=read('supabase/verify.sql');
 assert.doesNotMatch(verify,/^\s*(insert|update|delete|alter|drop|create|truncate)\s/mi);
 for(const name of tables) assert.ok(verify.includes(name),name);
});
