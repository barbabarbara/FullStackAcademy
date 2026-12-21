// Hash routes keep private dashboard views shareable and browser Back/Forward compatible.
export const dashboardTabs = [
  {id:'overview',label:'Overview'}, {id:'courses',label:'My courses'},
  {id:'tutorials',label:'My tutorials'}, {id:'library',label:'My library'},
  {id:'assessments',label:'Assessments'}, {id:'activity',label:'Activity'}
];
/** @param {string} route @returns {'overview'|'courses'|'tutorials'|'library'|'assessments'|'activity'|null} */
export function dashboardView(route) {
  if(route==='dashboard') return 'overview';
  if(route==='my-library') return 'library'; // preserve old bookmarks and reader links
  if(!route.startsWith('dashboard/')) return null;
  const view=route.slice('dashboard/'.length);
  switch(view){
    case 'overview':case 'courses':case 'tutorials':case 'library':case 'assessments':case 'activity':return view;
    default:return 'overview';
  }
}
export function dashboardHref(view) {return view==='overview'?'#dashboard':`#dashboard/${view}`;}
// Calendar days, not invented lesson counts or time spent. Use Stockholm day from caller.
export function recentStudyDays(days,today) {
  const seen=new Set(days);
  return Array.from({length:7},(_,i)=>{
    const date=new Date(today+'T00:00:00Z');date.setUTCDate(date.getUTCDate()-6+i);
    const day=date.toISOString().slice(0,10);
    return {day,studied:seen.has(day)};
  });
}
