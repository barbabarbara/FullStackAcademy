import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const read=n=>JSON.parse(readFileSync(new URL('../curriculum/'+n+'.json',import.meta.url)));
test('16 courses and 96 valid lesson and assignment records',()=>{const c=read('courses'),l=read('lessons'),p=read('practice');assert.equal(c.length,16);assert.equal(Object.keys(l).length,96);for(const x of c){assert.equal(x.topics.length,6);x.topics.forEach((_,i)=>{const k=x.id+':'+i;assert.ok(l[k].explanation);assert.ok(l[k].options[l[k].correct]);assert.ok(p[k].task)})}});
