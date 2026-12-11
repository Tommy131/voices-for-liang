import test from 'node:test';
import assert from 'node:assert/strict';
import {saveEntry,readEntries} from '../assets/store.js';
test('FR2–4 同一投稿可重试且能按版本读取',()=>{
 const map=new Map();
 const storage={get length(){return map.size;},key:i=>Array.from(map.keys())[i],setItem:(k,v)=>map.set(k,v),getItem:k=>map.get(k)};
 const fields={type:'event',title:'现场记录'};
 assert.ok(saveEntry(storage,'1',fields).ok);
 assert.ok(saveEntry(storage,'1',fields).ok);
 assert.deepEqual(readEntries(storage).entries,[{schemaVersion:1,...fields}]);
});
test('NFR1 禁用存储返回明确失败',()=>{
 assert.equal(saveEntry(null,'1',{}).ok,false);
 assert.equal(readEntries(null).ok,false);
});
