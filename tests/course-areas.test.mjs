import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read = p => readFileSync(new URL('../'+p,import.meta.url),'utf8');
const json = p => JSON.parse(read(p));
const areas=json('curriculum/course-areas.json'),groups=json('curriculum/tutorials.json');
const all=groups.flatMap(g=>g.topics);
test('12 approved courses cover every original tutorial category',()=>{
 assert.equal(areas.length,12);
 assert.equal(new Set(areas.map(a=>a.id)).size,12);
 assert.deepEqual([...new Set(areas.flatMap(a=>a.groups))].sort((a,b)=>a-b),groups.map(g=>g.id).sort((a,b)=>a-b));
 for(const a of areas){assert.ok(a.groups.length);for(const n of a.extra)assert.ok(all.some(t=>t.title===n));}
});
test('featured tutorial links use existing canonical IDs and valid lesson outlines',()=>{
 const featured=json('curriculum/featured-tutorials.json');
 assert.equal(featured.length,6);
 assert.deepEqual(featured.map(t=>t.title),json('curriculum/library.json').featured);
 for(const t of featured){assert.equal(t.id,all.find(x=>x.title.toLowerCase()===t.title.toLowerCase()).id);assert.equal(json(`public/tutorial-content/${t.id}.json`).meta.id,t.id);}
});
test('course and library navigation share canonical content; startup stays lazy',()=>{
 assert.match(read('src/Courses.tsx'),/href=\{tutorialHref\(item\)\}/);
 assert.match(read('src/Tutorials.tsx'),/canonical\(t\)\.id/);
 assert.match(read('src/App.tsx'),/React\.lazy\(\(\) => import\('\.\/Courses'\)\)/);
 assert.match(read('src/App.tsx'),/React\.lazy\(\(\) => import\('\.\/Tutorials'\)\)/);
 assert.match(read('src/App.tsx'),/foundation-curriculum/);
 assert.match(read('src/App.tsx'),/\['Home','Courses','Topics','Tutorials',\.\.\.\(uid\?\['Dashboard'\]:\[\]\)\]/);
 assert.doesNotMatch(read('src/Home.tsx'),/home-features/);
});
