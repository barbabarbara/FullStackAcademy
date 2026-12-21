import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('homepage uses prerendering and React imports are explicit',()=>{
 assert.match(read('src/pages/index.astro'),/<App client:load/);
 for(const name of ['App','Admin','Security']) assert.match(read('src/'+name+'.tsx'),/import React,/);
 assert.match(read('src/App.tsx'),/useState\('home'\)/);
 assert.match(read('src/db.ts'),/typeof window==='undefined'/);
 assert.match(JSON.parse(read('package.json')).dependencies.astro,/^\^7\./);
});
