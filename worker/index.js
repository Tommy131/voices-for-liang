import {memorial} from './memorial.js';
import {types,states,validate} from './validation.js';
const json=(data,status=200)=>Response.json(data,{status});
const fail=(error,status)=>json({error},status);
async function body(request){
  if(!request.headers.get('content-type')?.startsWith('application/json'))return null;
  const reader=request.body?.getReader();
  if(!reader)return null;
  const decoder=new TextDecoder();
  let length=0,text='';
  while(true){
    const {done,value}=await reader.read();
    if(done)break;
    length+=value.byteLength;
    if(length>20000){await reader.cancel();return null;}
    text+=decoder.decode(value,{stream:true});
  }
  try{return JSON.parse(text+decoder.decode());}catch{return null;}
}
async function handle(request,env){
  const url=new URL(request.url);
  if(url.pathname==='/api/memorial')return memorial(request,env,body);
  const detail=url.pathname.match(/^\/api\/submissions\/(\d+)$/);
  if(detail && request.method==='GET'){
    const row=await env.DB.prepare("SELECT seq,type,data FROM submissions WHERE seq=? AND status='published'").bind(Number(detail[1])).first();
    return row?json({item:{seq:row.seq,type:row.type,...JSON.parse(row.data)}}):fail('该投稿暂未公开或已撤下',404);
  }
  const admin=url.pathname==='/api/review';
  if(!admin && url.pathname!=='/api/submissions')return fail('路径不存在',404);
  if(admin && (!env.ADMIN_TOKEN || request.headers.get('Authorization')!=='Bearer '+env.ADMIN_TOKEN))return fail('审核凭据无效',401);
  if(request.method==='GET'){
    const status=admin?url.searchParams.get('status'):'published';
    const type=url.searchParams.get('type');
    const before=Number(url.searchParams.get('before')??Number.MAX_SAFE_INTEGER);
    if(!states.includes(status)||(!admin&&!types.includes(type))||!Number.isSafeInteger(before)||before<1)return fail('筛选条件无效',400);
    const kind=url.searchParams.get('kind');
    if(kind&&!['行动记录','活动预告'].includes(kind))return fail('活动类型无效',400);
    const clauses=['status=?','seq<?'],args=[status,before];
    if(!admin){clauses.push('type=?');args.push(type);}
    const city=url.searchParams.get('city')?.trim();
    if(city){clauses.push("instr(lower(json_extract(data,'$.city')),lower(?))>0");args.push(city);}
    if(kind){clauses.push("json_extract(data,'$.kind')=?");args.push(kind);}
    const {results}=await env.DB.prepare('SELECT seq,type,data FROM submissions WHERE '+clauses.join(' AND ')+' ORDER BY seq DESC LIMIT 31').bind(...args).all();
    const rows=results.slice(0,30);
    return json({items:rows.map(r=>({seq:r.seq,type:r.type,...JSON.parse(r.data)})),next:results.length>30?rows.at(-1).seq:null});
  }
  if(request.method!=='POST')return fail('方法不支持',405);
  if(request.headers.get('Origin')!==env.SITE_ORIGIN)return fail('网站来源不匹配',403);
  if(!admin){
    const key=request.headers.get('CF-Connecting-IP')||'local';
    if(!(await env.POST_LIMIT.limit({key})).success)return fail('提交较频繁，请稍后再试',429);
  }
  const input=await body(request);
  if(admin){
    if(!input || !Number.isSafeInteger(input.seq)||!states.includes(input.from)||!['published','hidden'].includes(input.to))return fail('审核参数无效',400);
    const result=await env.DB.prepare('UPDATE submissions SET status=? WHERE seq=? AND status=?').bind(input.to,input.seq,input.from).run();
    return result.meta.changes?json({ok:true}):fail('此记录已变更，请刷新',409);
  }
  const data=validate(input);
  if(!data)return fail('请检查必填项、日期和 HTTPS 链接',400);
  const encoded=JSON.stringify(data);
  await env.DB.prepare('INSERT INTO submissions(request_id,type,data) VALUES(?,?,?) ON CONFLICT(request_id) DO NOTHING').bind(input.id,input.type,encoded).run();
  const saved=await env.DB.prepare('SELECT type,data FROM submissions WHERE request_id=?').bind(input.id).first();
  return saved?.type===input.type && saved.data===encoded?json({ok:true},202):fail('投稿内容已变更，请重新打开表单',409);
}
export default {async fetch(request,env){
  const origin=request.headers.get('Origin');
  let response;
  try{
    if(origin && origin!==env.SITE_ORIGIN)response=fail('网站来源不匹配',403);
    else response=request.method==='OPTIONS'?new Response(null,{status:204}):await handle(request,env);
  }catch{console.error(JSON.stringify({event:'submission_service_error'}));response=fail('服务暂不可用，请稍后重试',503);}
  if(origin===env.SITE_ORIGIN)response.headers.set('Access-Control-Allow-Origin',origin);
  response.headers.set('Access-Control-Allow-Methods','GET,POST,OPTIONS');
  response.headers.set('Access-Control-Allow-Headers','Content-Type,Authorization');
  response.headers.set('Cache-Control','no-store');
  response.headers.set('Vary','Origin');
  return response;
}};
