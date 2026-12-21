import fs from 'node:fs';
const base=new URL('../',import.meta.url);
const read=p=>JSON.parse(fs.readFileSync(new URL(p,base),'utf8'));
const ids=read('curriculum/tutorials.json').flatMap(g=>g.topics.map(t=>t.id));
const manifest=Object.fromEntries(ids.map(id=>[id,read(`public/tutorial-content/${id}.json`).lessons.map(l=>l.path.split('/').slice(-2).join('/'))]));
for(const [id,paths] of Object.entries(manifest))if(new Set(paths).size!==paths.length)throw Error('Duplicate lesson keys: '+id);
fs.writeFileSync(new URL('public/progress-index.json',base),JSON.stringify(manifest));
console.log(`Progress index: ${ids.length} tutorials, ${Object.values(manifest).reduce((n,x)=>n+x.length,0)} lessons`);
