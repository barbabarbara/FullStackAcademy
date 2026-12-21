import {createClient} from '@supabase/supabase-js';
const url=import.meta.env.PUBLIC_SUPABASE_URL?.trim();
const key=import.meta.env.PUBLIC_SUPABASE_ANON_KEY?.trim();
function connect(){
 if(typeof window==='undefined'||!url||!key)return null;
 try{const legacyKey=`sb-${new URL(url).hostname.split('.')[0]}-auth-token`;try{window.localStorage.removeItem(legacyKey);window.localStorage.removeItem(`${legacyKey}-code-verifier`)}catch{}
 return createClient(url,key,{auth:{storage:window.sessionStorage,storageKey:`sb-${new URL(url).hostname.split('.')[0]}-auth-token-tab-v1`,persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}})}catch(error){console.error('Supabase configuration invalid:',error);return null}
}
export const db=connect();
