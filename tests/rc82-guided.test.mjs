import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {buildAreas,nextLesson,summarizeProgress} from '../src/areaModel.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const json=p=>JSON.parse(read(p));
const areas=buildAreas(json('curriculum/course-areas.json'),json('curriculum/tutorials.json'));
const manifest=json('public/progress-index.json'),seq=json('curriculum/guided-sequences.json');
test('all twelve guided courses are first in the shared progress model and separate from reference topics',()=>{
 assert.equal(areas.length,12);assert.equal(new Set(areas.map(a=>a.guide.id)).size,12);
 for(const a of areas){assert.equal(a.guide.id,`guided-${a.id}`);assert.equal(a.tutorialIds[0],a.guide.id);assert.equal(a.topics.flatMap(t=>t.items).length,a.count-1);assert.ok(a.topics.every(t=>t.items.every(x=>x.status!=='guided')));assert.equal(manifest[a.guide.id].length,a.id==='devops'?87:seq[a.id].length);assert.deepEqual(nextLesson(a.tutorialIds,manifest,[]),{id:a.guide.id,index:0});}
 assert.equal(seq.devops.length,11);
});
test('guided progress resumes, and shared counts include new lessons once',()=>{
 const id='guided-devops', rows=[{tutorial_id:id,lesson_id:manifest[id][0],completed:true}];const a=areas.find(x=>x.id==='devops');
 assert.deepEqual(nextLesson([id],manifest,rows),{id,index:1});assert.equal(summarizeProgress(a.tutorialIds,manifest,rows).done,1);
 assert.equal(summarizeProgress(areas.flatMap(a=>a.tutorialIds),manifest,rows).total,14385);
});
test('session storage is scoped to the current Supabase project and auth remains gated',()=>{
 const db=read('src/db.ts');assert.match(db,/storage:window\.sessionStorage/);assert.match(db,/auth-token-tab-v1/);assert.match(db,/removeItem\(legacyKey\)/);assert.doesNotMatch(db,/localStorage\.clear\(/);assert.match(db,/detectSessionInUrl:true/);
 const app=read('src/App.tsx');assert.match(app,/academy_member_ok/);assert.match(app,/getAuthenticatorAssuranceLevel/);assert.match(app,/authorized&&member\?\.allowed/);
});
test('guided reader uses deep links and the same lazy lesson loader and progress table',()=>{
 assert.doesNotMatch(read('src/Courses.tsx'),/START HERE · GUIDED COURSE/);assert.match(read('src/Coursebooks.tsx'),/UNIVERSITY COURSEBOOKS/);assert.match(read('src/Coursebooks.tsx'),/TutorialProgress/);assert.match(read('src/TutorialTree.tsx'),/location\.hash=`tutorial\/\$\{id\}\/\$\{j\}`/);assert.match(read('src/TutorialProgress.tsx'),/from\('tutorial_progress'\)/);assert.match(read('src/tutorialContent.ts'),/fetch\(url/);
});
