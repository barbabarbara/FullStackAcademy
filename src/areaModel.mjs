// Pure helpers shared by the catalogue, dashboard and tests.
export function buildAreas(areas, groups) {
  const all=groups.flatMap(g=>g.topics);
  const canonical=new Map();
  for(const t of all)if(!canonical.has(t.title.toLowerCase()))canonical.set(t.title.toLowerCase(),t);
  return areas.map(area=>{
    const seen=new Set();
    const take=items=>items.map(t=>canonical.get(t.title.toLowerCase())||t)
      .sort((a,b)=>a.title.localeCompare(b.title)).filter(t=>{if(seen.has(t.id))return false;seen.add(t.id);return true;});
    const guide=all.find(t=>t.id===area.guideId);
    if(guide)seen.add(guide.id);
    const topics=groups.filter(g=>area.groups.includes(g.id)).map(g=>({title:g.title,items:take(g.topics.filter(t=>t.status!=='guided'))})).filter(t=>t.items.length);
    const extra=take(all.filter(t=>area.extra.includes(t.title)));
    if(extra.length)topics.push({title:'Related tutorials',items:extra});
    return {...area,guide,topics,count:seen.size,tutorialIds:[...seen]};
  });
}
export function summarizeProgress(ids, manifest, rows) {
  const completed=new Map();
  for(const row of rows){
    if(!row.completed||!manifest[row.tutorial_id]?.includes(row.lesson_id))continue;
    if(!completed.has(row.tutorial_id))completed.set(row.tutorial_id,new Set());
    completed.get(row.tutorial_id).add(row.lesson_id);
  }
  let total=0,done=0,finished=0,started=0;
  for(const id of new Set(ids)){
    const count=manifest[id]?.length||0, n=completed.get(id)?.size||0;
    total+=count;done+=n;
    if(count&&n===count)finished++;
    else if(n>0)started++;
  }
  return {total,done,finished,started,percent:total?Math.floor(done/total*1000)/10:0};
}
export function nextLesson(ids,manifest,rows){
  const completed=new Set(rows.filter(r=>r.completed).map(r=>`${r.tutorial_id}/${r.lesson_id}`));
  const touched=new Set(rows.filter(r=>manifest[r.tutorial_id]?.includes(r.lesson_id)).map(r=>r.tutorial_id));
  const ordered=[...new Set(ids)];
  for(const id of [...ordered.filter(id=>touched.has(id)),...ordered.filter(id=>!touched.has(id))]){
    const index=(manifest[id]||[]).findIndex(p=>!completed.has(`${id}/${p}`));
    if(index>=0)return {id,index};
  }
  return null;
}
export function tutorialRoute(route){
  const match=/^tutorial\/([a-zA-Z0-9_-]+)(?:\/([0-9]+))?$/.exec(route);
  if(!match)return null;
  const index=Number(match[2]||0);
  return Number.isSafeInteger(index)?{id:match[1],index}:null;
}
