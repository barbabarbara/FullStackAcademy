import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>JSON.parse(fs.readFileSync(new URL('../'+p,import.meta.url),'utf8'));
test('generated tutorial catalogue and representative assets are valid',()=>{
 const groups=read('curriculum/tutorials.json'), index=read('public/tutorial-content/index.json');
 const ids=groups.flatMap(g=>g.topics.map(t=>t.id));
 assert.equal(Object.keys(index).length,ids.length);
 for(const id of ids) assert.equal(index[id],true);
 for(const id of [ids[0],ids[Math.floor(ids.length/2)],ids.at(-1)]){
  const d=read('public/tutorial-content/'+id+'.json');
  assert.equal(d.meta.id,id);assert.equal(d.bodies,undefined);
  assert.ok(d.lessons.length>0);
  for(const i of new Set([0,d.lessons.length-1])) assert.equal(typeof read('public/tutorial-content/'+id+'/'+i+'.json').body,'string');
 }
});
test('normal startup does not regenerate content or glob markdown',()=>{const p=read('package.json');assert.ok(!p.scripts.predev&&!p.scripts.prebuild);assert.doesNotMatch(fs.readFileSync(new URL('../src/tutorialContent.ts',import.meta.url),'utf8'),/import\.meta\.glob/);});
