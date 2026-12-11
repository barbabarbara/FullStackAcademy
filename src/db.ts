import {createClient} from '@supabase/supabase-js';
const url=import.meta.env.PUBLIC_SUPABASE_URL?.trim();
const key=import.meta.env.PUBLIC_SUPABASE_ANON_KEY?.trim();
function connect(){
 if(typeof window==='undefined'||!url||!key)return null;
 try{return createClient(url,key)}catch(error){console.error('Supabase configuration invalid:',error);return null}
}
export const db=connect();
