import fs from 'node:fs';
import assert from 'node:assert/strict';
const read=p=>JSON.parse(fs.readFileSync(new URL('../'+p,import.meta.url),'utf8'));
const ids=read('curriculum/tutorials.json').flatMap(g=>g.topics.map(t=>t.id));
const manifest=read('public/progress-index.json');
assert.deepEqual(Object.keys(manifest).sort(),[...ids].sort());
let count=0;
console.log(`Checking ${ids.length} tutorial outlines and all lesson bodies (full disk scan)...`);
for(const [n,id] of ids.entries()){
 const d=read('public/tutorial-content/'+id+'.json');
 assert.equal(d.meta.id,id);assert.equal(d.bodies,undefined);
 assert.deepEqual(manifest[id],d.lessons.map(l=>l.path.split('/').slice(-2).join('/')));
 for(const [i,l] of d.lessons.entries()){assert.equal(typeof read('public/tutorial-content/'+id+'/'+i+'.json').body,'string');count++;}
 if((n+1)%25===0||n+1===ids.length)console.log(`${n+1}/${ids.length} tutorials checked (${count} lessons)`);
}
console.log(`Verified ${ids.length} tutorials and ${count} lessons`);
