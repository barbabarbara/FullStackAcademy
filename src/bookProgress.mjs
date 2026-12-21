// Coursebook progress uses only active lesson indices, never archived chapters.
// A note counts as engagement, not completion. Duplicate rows cannot inflate totals.
export function summarizeBook(book, manifest, rows) {
  const lessons = book.parts.flatMap(p => p.chapters.flatMap(c => c.lessons));
  const keys = manifest?.[book.id];
  const known = Array.isArray(keys) && Array.isArray(rows) &&
    lessons.every(l => typeof keys[l.index] === 'string');
  const currentKeys = new Set(known ? lessons.map(l => keys[l.index]) : []);
  const relevant = known ? rows.filter(r => r.tutorial_id === book.id && currentKeys.has(r.lesson_id)) : [];
  const done = new Set(relevant.filter(r => r.completed).map(r => r.lesson_id));
  const completed = known ? lessons.filter(l => done.has(keys[l.index])).length : 0;
  const engaged = relevant.some(r => r.completed || (typeof r.note === 'string' && r.note.trim()));
  const total = lessons.length;
  const next = known ? lessons.find(l => !done.has(keys[l.index])) : lessons[0];
  const parts = book.parts.map(p => {
    const ls = p.chapters.flatMap(c => c.lessons);
    return {title:p.title,total:ls.length,completed:known ? ls.filter(l => done.has(keys[l.index])).length : 0};
  });
  return {id:book.id,title:book.title,known,total,completed,engaged,finished:known && total>0 && completed===total,
    percent:known && total ? Math.floor(completed/total*1000)/10 : 0,next,first:lessons[0],parts,
    completedIndices:known ? lessons.filter(l=>done.has(keys[l.index])).map(l=>l.index) : []};
}
export function summarizeBooks(books, manifest, rows) {
  const items = books.map(b => summarizeBook(b,manifest,rows));
  const known = items.every(s=>s.known);
  const total = items.reduce((sum,s)=>sum+s.total,0);
  const completed = items.reduce((sum,s)=>sum+s.completed,0);
  const finished = items.filter(s=>s.finished).length;
  const inProgress = items.filter(s=>s.engaged&&!s.finished).length;
  const next = known ? items.find(s=>s.engaged&&!s.finished&&s.next) || items.find(s=>s.next) : undefined;
  return {items,known,total,completed,finished,inProgress,percent:known&&total?Math.floor(completed/total*1000)/10:0,next};
}
