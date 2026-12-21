import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {initialOutlineVisibility,saveOutlineVisibility} from '../src/outlinePreference.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('outline default adapts to viewport and saves explicit preference',()=>{
 const store=new Map();globalThis.window={localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},matchMedia:()=>({matches:true})};
 try{assert.equal(initialOutlineVisibility(),false);saveOutlineVisibility(true);assert.equal(initialOutlineVisibility(),true);saveOutlineVisibility(false);assert.equal(initialOutlineVisibility(),false);assert.equal(store.size,1)}finally{delete globalThis.window}
});
test('reader remains usable if storage is denied or unavailable',()=>{
 assert.equal(initialOutlineVisibility(),true);globalThis.window={get localStorage(){throw Error('disabled')},matchMedia:()=>({matches:false})};
 try{assert.equal(initialOutlineVisibility(),true);assert.doesNotThrow(()=>saveOutlineVisibility(false))}finally{delete globalThis.window}
});
test('all eleven expanded DevOps lessons contain substantive original instruction and practice',()=>{
 for(let i=0;i<11;i++){const {body}=JSON.parse(read(`public/tutorial-content/guided-devops/${i}.json`));assert.ok(body.split(/\s+/).length>650);assert.match(body,/## Learning objectives/);assert.match(body,/## (Knowledge check|Final independent assessment)/);assert.match(body,/## Related tutorials/);assert.doesNotMatch(body,/Brikman|O.Reilly|devops-book|ChatGPT|\bGPT\b|reading companion/i);assert.equal((body.match(/^```/gm)||[]).length%2,0)}
});
test('reading outline toggle has an accessible control, single-column mode and shared progress',()=>{
 const tree=read('src/TutorialTree.tsx');assert.match(tree,/aria-expanded=\{outlineVisible\}/);assert.match(tree,/aria-controls=\{outlineId\}/);assert.match(tree,/hidden=\{!outlineVisible\}/);assert.match(tree,/TutorialProgress/);assert.match(read('src/styles.css'),/\.tutorial-tree\.outline-hidden\{grid-template-columns:minmax\(0,1fr\)\}/);assert.doesNotMatch(read('src/Courses.tsx'),/Reading companion|Brikman/);
});
