import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import worker from '../worker/index.js';
import {validate} from '../worker/validation.js';
const origin='https://www.example.org';
const entry={id:crypto.randomUUID(),type:'message',body:'愿安息'};
test('FR1–4 投稿、重试、审核竞争、公开与撤下',async()=>{
  const db=new DatabaseSync(':memory:');
  db.exec(readFileSync(new URL('../migrations/0001_submissions.sql',import.meta.url),'utf8'));
  const env={SITE_ORIGIN:origin,ADMIN_TOKEN:'test-only',POST_LIMIT:{limit:()=>({success:true})},
    DB:{prepare(sql){const stmt=db.prepare(sql);return {bind(...args){return {all:()=>({results:stmt.all(...args)}),first:()=>stmt.get(...args),run:()=>({meta:stmt.run(...args)})};}};}}};
  const request=(path,data,admin=false)=>worker.fetch(new Request(origin+'/api/'+path,{method:data?'POST':'GET',headers:{Origin:origin,'Content-Type':'application/json',Authorization:admin?'Bearer test-only':''},body:data?JSON.stringify(data):undefined}),env);
  assert.equal((await request('submissions',entry)).status,202);
  assert.equal((await request('submissions',entry)).status,202);
  assert.equal((await request('submissions',{...entry,body:'changed'})).status,409);
  const list=async()=> (await (await request('submissions?type=message')).json()).items;
  assert.equal((await list()).length,0);
  assert.equal((await request('review?status=pending')).status,401);
  const pending=await (await request('review?status=pending',null,true)).json();
  assert.equal(pending.items.length,1);
  const seq=pending.items[0].seq;
  assert.equal((await request('review',{seq,from:'pending',to:'published'},true)).status,200);
  assert.equal((await request('review',{seq,from:'pending',to:'hidden'},true)).status,409);
  assert.equal((await list())[0].body,entry.body);
  await request('review',{seq,from:'published',to:'hidden'},true);
  assert.equal((await list()).length,0);
  env.POST_LIMIT.limit=()=>({success:false});
  assert.equal((await request('submissions',entry)).status,429);
  db.close();
});
test('字段边界与活动日期',()=>{
 const event={...entry,type:'event',title:'守夜',kind:'行动记录',city:'纽约',date:'2026-02-28'};
 assert.ok(validate(event));
 for(const changes of [{date:'2026-02-30'},{url:'http://example.org'},{body:' '},{type:'unknown'}])assert.equal(validate({...event,...changes}),null);
 assert.ok(validate({...entry,type:'petition',title:'请愿',url:'https://example.org'}));
});
