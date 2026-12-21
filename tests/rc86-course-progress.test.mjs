import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import {summarizeBook,summarizeBooks} from '../src/bookProgress.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');const json=p=>JSON.parse(read(p));
const books=json('curriculum/coursebooks.json'), manifest=json('public/progress-index.json');
const devops=books.find(b=>b.id==='guided-devops'), python=books.find(b=>b.id==='guided-python');
const ordered=devops.parts.flatMap(p=>p.chapters.flatMap(c=>c.lessons));
const row=(b,i,completed=true,note='')=>({tutorial_id:b.id,lesson_id:manifest[b.id][i],completed,note});
test('current course progress excludes archived lessons, duplicate rows and unrelated references',()=>{
 const s=summarizeBook(devops,manifest,[row(devops,0),row(devops,11),row(devops,11),row(python,0),row(devops,12,false,'A study note')]);
 assert.equal(s.total,76);assert.equal(s.completed,1);assert.equal(s.next.index,12);assert.deepEqual(s.completedIndices,[11]);assert.equal(s.parts.reduce((n,p)=>n+p.completed,0),1);assert.equal(s.percent,1.3);
});
test('resume follows academic ordering rather than storage index order',()=>{
 const untilGitOps=ordered.slice(0,ordered.findIndex(l=>l.index===85)).map(l=>row(devops,l.index));
 assert.equal(summarizeBook(devops,manifest,untilGitOps).next.index,85);
 assert.equal(summarizeBook(devops,manifest,[...untilGitOps,row(devops,85),row(devops,86)]).next.index,77);
 const s=summarizeBook(devops,manifest,ordered.map(l=>row(devops,l.index)));assert.equal(s.finished,true);assert.equal(s.percent,100);assert.equal(s.next,undefined);
});
test('dashboard aggregates all active lessons and prioritizes genuinely started courses',()=>{
 const a=summarizeBooks(books,manifest,[row(python,0,false,'Study note'),row(devops,0)]);
 assert.equal(a.total,152);assert.equal(a.completed,0);assert.equal(a.inProgress,1);assert.equal(a.next.id,python.id);
 const missing=summarizeBooks(books,undefined,undefined);assert.equal(missing.known,false);assert.equal(missing.next,undefined);
 const partial={...manifest,[devops.id]:[]};assert.equal(summarizeBooks(books,partial,[]).known,false);
 const all=summarizeBooks(books,manifest,books.flatMap(b=>b.parts.flatMap(p=>p.chapters.flatMap(c=>c.lessons.map(l=>row(b,l.index))))));assert.equal(all.finished,13);assert.equal(all.completed,152);assert.equal(all.percent,100);assert.equal(all.next,undefined);
});
test('all active DevOps lessons contain independent practice, valid quizzes and ordered headings',()=>{
 const images=new Set();let n=0;for(const [position,l] of ordered.entries()){
  const body=json(`public/tutorial-content/guided-devops/${l.index}.json`).body;
  assert.ok(body.startsWith(`# ${position+1}. ${l.title}\n`));assert.match(body,/## Applied engineering case/);assert.ok(l.tasks.length>=3);assert.ok(l.quiz.length>=1);
  for(const q of l.quiz){assert.ok(q.question&&q.explanation);assert.ok(q.correct>=0&&q.correct<q.choices.length);assert.equal(new Set(q.choices).size,q.choices.length);n++;}
  for(const m of body.matchAll(/!\[[^\]]+\]\((\/images\/devops\/[a-z0-9-]+\.svg)\)/g)){assert.match(read('public'+m[1]),/<svg[\s>]/);images.add(m[1]);}
 }assert.equal(images.size,35);assert.equal(n,95);assert.equal(readdirSync(new URL('../public/images/devops/',import.meta.url)).length,35);
});
test('private dashboard has separate course and reference progress; lesson save refreshes course status',()=>{
 const d=read('src/LearningOverview.tsx'),r=read('src/Coursebooks.tsx');assert.match(d,/University course progress/);assert.match(d,/Reference tutorial progress/);assert.match(d,/Progress by part/);assert.match(d,/bookHref\(next.id,next.next.index\)/);assert.match(d,/Coursebook notes/);assert.match(r,/LabChecklist/);assert.match(r,/onSaved=\{onSaved\}/);assert.match(read('src/TutorialProgress.tsx'),/if\(!error\)onSaved\?\.\(\)/);assert.match(read('src/App.tsx'),/view!==null&&\(uid\?/);
});
