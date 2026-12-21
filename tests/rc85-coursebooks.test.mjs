import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {buildAreas} from '../src/areaModel.mjs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');const json=p=>JSON.parse(read(p));
const books=json('curriculum/coursebooks.json'),manifest=json('public/progress-index.json'),groups=json('curriculum/tutorials.json');
test('all coursebooks have valid ordered current lessons, archived records and answer keys',()=>{
 assert.equal(books.length,13);assert.equal(new Set(books.map(b=>b.id)).size,13);let total=0;
 for(const b of books){const outline=json(`public/tutorial-content/${b.id}.json`), ls=b.parts.flatMap(p=>p.chapters.flatMap(c=>c.lessons));const indices=[...ls.map(l=>l.index),...b.archive];assert.equal(new Set(indices).size,indices.length);assert.equal(indices.length,outline.lessons.length);assert.deepEqual([...indices].sort((a,b)=>a-b),outline.lessons.map((_,i)=>i));for(const l of ls){assert.ok(l.title);assert.equal(l.title,outline.lessons[l.index].name);for(const q of l.quiz||[]){assert.ok(q.question&&q.explanation);assert.ok(Number.isInteger(q.correct)&&q.correct>=0&&q.correct<q.choices.length);}}total+=ls.length;}
 assert.equal(total,152);assert.deepEqual(books.find(b=>b.id==='guided-devops').archive,Array.from({length:11},(_,i)=>i));
});
test('reference content is independent of coursebooks and retains all 539 topics',()=>{const refs=groups.flatMap(g=>g.topics).filter(t=>t.status!=='guided');assert.equal(refs.length,539);const areas=buildAreas(json('curriculum/course-areas.json'),groups);for(const a of areas)assert.ok(a.topics.every(t=>t.items.every(x=>x.status!=='guided')));assert.match(read('src/Tutorials.tsx'),/catalogueAll\.filter\(t=>t.status!==\'guided\'\)/);assert.doesNotMatch(read('src/Courses.tsx'),/className="guided-course"/);});
test('home has three featured sections and dashboard is private',()=>{const home=read('src/Home.tsx'),app=read('src/App.tsx');assert.ok(home.indexOf('<h2>Featured courses')<home.indexOf('<h2>Featured topics'));assert.ok(home.indexOf('<h2>Featured topics')<home.indexOf('<h2>Featured tutorials'));assert.match(home,/images\/home-light.webp/);assert.match(read('src/Tutorials.tsx'),/images\/library-hero.webp/);assert.match(app,/\['Home','Courses','Topics','Tutorials',\.\.\.\(uid\?\['Dashboard'\]:\[\]\)\]/);assert.match(app,/view!==null&&\(uid\?/);assert.match(app,/authorized&&member\?\.allowed/);assert.match(read('src/Coursebooks.tsx'),/uid\?<TutorialProgress/);});
