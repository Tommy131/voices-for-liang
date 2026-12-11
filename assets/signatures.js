import {petition} from './content.js';
import {say} from './language.js';

const latest='https://raw.githubusercontent.com/Tommy131/voices-for-liang/refs/heads/petition-data/signatures.json';
export function readableTime(date){
 return new Intl.DateTimeFormat(document.documentElement.lang,{dateStyle:'medium',timeStyle:'short',timeZone:'UTC'}).format(date)+' UTC';
}
async function read(url){
 const response=await fetch(url,{signal:AbortSignal.timeout(6000),cache:'no-cache'});
 if(!response.ok)throw Error('Snapshot unavailable');
 const data=await response.json();
 if(data.source!==petition||!Number.isSafeInteger(data.count)||data.count<0||!Number.isFinite(Date.parse(data.checkedAt)))throw Error('Invalid snapshot');
 return data;
}
export async function platformCount(box){
 const value=box.querySelector('strong'),stamp=box.querySelector('time'),note=box.querySelector('[data-note]');
 function display(data){
   value.textContent=data.count.toLocaleString(document.documentElement.lang);
   stamp.dateTime=data.checkedAt;stamp.textContent=readableTime(new Date(data.checkedAt));
   note.textContent=Date.now()-Date.parse(data.checkedAt)>3*3600000?say('目前显示上次成功读取的记录。','Showing the last successful observation.'):'';
 }
 const [live,backup]=await Promise.allSettled([read(latest),read(new URL('./signatures.json',import.meta.url))]);
 const valid=[live,backup].filter(r=>r.status==='fulfilled').map(r=>r.value).sort((a,b)=>Date.parse(b.checkedAt)-Date.parse(a.checkedAt));
 if(valid.length)display(valid[0]);
 else{value.textContent='—';stamp.textContent='—';note.textContent=say('暂时无法读取，请查看原平台。','Count unavailable. Please visit the original petition.');}
}
