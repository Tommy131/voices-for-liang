export const types=['message','petition','event'];
export const states=['pending','published','hidden'];
export function validate(input){
  if (!input || !types.includes(input.type) || !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(input.id)) return null;
  const keys={message:['name'],petition:['title','url'],event:['title','kind','city','place','date','url']}[input.type];
  const data={};
  for(const key of ['body',...keys]){
    const value=input[key]??'';
    if(typeof value!=='string'||value.length>(key==='body'?2000:300)) return null;
    data[key]=value.trim();
  }
  if(!data.body || (input.type!=='message' && !data.title))return null;
  if(input.type==='event' && (!data.city || !['活动预告','行动记录'].includes(data.kind) || !validDate(data.date)))return null;
  if(input.type==='petition' && !data.url)return null;
  if(data.url){
    try{const u=new URL(data.url);if(u.protocol!=='https:'||u.username||u.password)return null;}catch{return null;}
  }
  return data;
}
function validDate(value){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;
  const date=new Date(value+'T00:00:00Z');
  return Number.isFinite(date.getTime()) && date.toISOString().startsWith(value);
}
