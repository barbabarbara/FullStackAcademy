import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('all guided DevOps lessons have local captioned SVG diagrams',()=>{
 const used=new Set();for(let i=0;i<11;i++){const {body}=JSON.parse(read(`public/tutorial-content/guided-devops/${i}.json`));const figures=[...body.matchAll(/^!\[([^\]]+)\]\((\/images\/devops\/[a-z0-9-]+\.svg)\)$/gm)];assert.ok(figures.length>=3);for(const [,caption,url] of figures){assert.ok(caption.length>30);assert.match(read('public'+url),/<svg[\s>]/);assert.ok(!used.has(url));used.add(url)}}assert.equal(used.size,35);assert.equal(readdirSync(new URL('../public/images/devops/',import.meta.url)).length,35)
});
test('illustrated lesson renderer preserves lazy loading, base paths and accessible captions',()=>{const s=read('src/Markdown.tsx');assert.match(s,/BASE_URL/);assert.match(s,/loading="lazy"/);assert.match(s,/<figcaption>/);assert.match(s,/noopener noreferrer/);assert.match(s,/alt=\{figure\[1\]\}/)});
