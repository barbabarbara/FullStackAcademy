const key='academy-reader-outline-v1';
export function initialOutlineVisibility(){
 if(typeof window==='undefined')return true;
 try{const saved=window.localStorage.getItem(key);if(saved==='open'||saved==='closed')return saved==='open'}catch{}
 return !window.matchMedia('(max-width: 700px)').matches;
}
export function saveOutlineVisibility(visible){
 if(typeof window!=='undefined')try{window.localStorage.setItem(key,visible?'open':'closed')}catch{}
}
