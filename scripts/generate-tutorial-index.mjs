import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const root='curriculum/tutorials', output='public/tutorial-content';
if(!fs.existsSync(root)) throw Error('Extract curriculum/tutorial-source.zip into curriculum/ before regenerating tutorials.');
const index={}; let count=0;
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);}
function write(file, value){const text=JSON.stringify(value);if(!fs.existsSync(file)||fs.readFileSync(file,'utf8')!==text)fs.writeFileSync(file,text);}
console.log('Discovering tutorial metadata...');
const all=walk(root).filter(f=>path.basename(f)==='tutorial.json').sort();
fs.mkdirSync(output,{recursive:true});
for(const file of all){
 const meta=JSON.parse(fs.readFileSync(file,'utf8'));
 if(!/^[a-zA-Z0-9_-]+$/.test(meta.id)||Object.hasOwn(index,meta.id))throw Error('Invalid or duplicate ID: '+meta.id);
 const dir=path.dirname(file), lessons=[], bodies={};
 for(const chapter of fs.readdirSync(dir,{withFileTypes:true}).filter(e=>e.isDirectory()&&/^\d+/.test(e.name)).sort((a,b)=>a.name<b.name?-1:a.name>b.name?1:0)){
  for(const name of fs.readdirSync(path.join(dir,chapter.name)).filter(n=>/^\d+[^/]*\.md$/.test(n)).sort()){
   const f=path.join(dir,chapter.name,name), key='../'+f.split(path.sep).join('/');
   lessons.push({path:key,chapter:chapter.name,name:name.replace(/\.md$/,'').replace(/^\d+-/,'').replace(/-/g,' ')});
   bodies[key]=fs.readFileSync(f,'utf8');
   if(meta.status==='guided'){const heading=bodies[key].match(/^# \d+\. (.+)$/m);if(heading)lessons[lessons.length-1].name=heading[1];}
  }
 }
 fs.mkdirSync(path.join(output,meta.id),{recursive:true});
 for(const [i,l] of lessons.entries())write(path.join(output,meta.id,i+'.json'),{body:bodies[l.path]});
 write(path.join(output,meta.id+'.json'),{meta,lessons});
 index[meta.id]=true; count++;
 if(count%25===0||count===all.length)console.log(`Generated ${count}/${all.length} tutorials`);
}
write(path.join(output,'index.json'),index);
console.log('Tutorial generation complete.');

await import("./generate-progress-index.mjs");
