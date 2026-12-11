import {platformCount,readableTime} from './signatures.js';
import {api,post} from './service.js';
import {say} from './language.js';
import {areas,globe} from './globe.js';
import {petition} from './content.js';
const key=(kind,suffix)=>'vfl-'+kind+'-'+suffix;
function remembered(kind,suffix){try{return localStorage.getItem(key(kind,suffix));}catch{return '';}}
function browserId(kind){
 let id=remembered(kind,'id');
 if(!id){id=crypto.randomUUID();localStorage.setItem(key(kind,'id'),id);}
 return id;
}
export function mountMemorial(box,kind){
 const candle=kind==='candle';
 box.className=candle?'panel candle-room':'atlas';
 box.innerHTML=candle?`<span class="wax" aria-hidden="true"></span><div><h2>${say('点一盏纪念蜡烛','Light a memorial candle')}</h2><p>${say('在这里为梁杰财留一束光。','Leave a light in memory of Jacky Liang.')}</p><p data-count></p><button class="gold" data-send></button></div>`:
 `<div class="planet"><canvas role="img" aria-label="${say('可拖拽的地球，下方可选择区域','Draggable globe. Select a region with the controls below.')}"></canvas><p>${say('拖动旋转 · 点击区域标记','Drag to rotate · Select a region marker')}</p></div><div class="atlas-info"><small>GLOBAL PETITION MAP</small><h2>${say('请愿足迹','Petition participation')}</h2><section class="platform-stat"><h3>${say('Change.org 已验证签名','Verified signatures on Change.org')}</h3><strong>…</strong><p><a class="source" href="${petition}" target="_blank" rel="noopener">${say('来源：原请愿页','Source: original petition')} ↗</a><br>${say('本站读取时间：','Observed at: ')}<time>…</time></p><p data-note></p></section><h3>${say('本站自愿登记','Voluntary reports on this site')}</h3><p>${say('已在原平台签署请愿的访客，可在这里自愿登记大洲。仅统计本站自报登记，每个浏览器限一次；跨设备可能重复。地图仅展示这些登记的地区分布。','Visitors who signed the original petition can report their region here. Counts reflect voluntary reports on this site, once per browser. Multiple devices can duplicate a report. The map shows only the regions reported here.')}</p><a class="source" href="${petition}" target="_blank" rel="noopener">${say('阅读并签署原请愿','Read and sign the original petition')} ↗</a><p data-count></p><p data-local-time></p><label>${say('查看区域','Explore a region')}<select><option value="">${say('选择大洲','Choose a continent')}</option>${areas.map(([id,zh,en])=>`<option value="${id}">${say(zh,en)}</option>`).join('')}</select></label><p data-region aria-live="polite"></p><button class="gold" data-send></button><p><a class="source" href="https://www.naturalearthdata.com/">Natural Earth · ${say('底图','Map data')}</a></p></div>`;
 if(!candle)platformCount(box.querySelector('.platform-stat'));
 const status=document.createElement('p');status.setAttribute('role','status');box.append(status);
 const send=box.querySelector('[data-send]'),select=box.querySelector('select');
 const retry=document.createElement('button');retry.textContent=say('重试','Retry');retry.hidden=true;box.append(retry);
 let stats=null,done=remembered(kind,'done'),busy=false;
 function choose(id){select.value=id;world.select(id);paint();}
 const world=candle?null:globe(box.querySelector('canvas'),choose);
 if(select){select.onchange=()=>choose(select.value);if(done)choose(done);}
 function paint(){
   box.querySelector('[data-count]').textContent=stats?(candle?say('已点亮 ','Candles lit: ')+stats.candles:say('全球登记总数：','Worldwide reports: ')+stats.total):'';
   if(select){const id=select.value;box.querySelector('[data-region]').textContent=id&&stats?say('该区域登记数：','Reports in this region: ')+stats.regions[id]:'';}
   send.textContent=candle?(done?say('你已点亮蜡烛','Your candle is lit'):say('点亮蜡烛','Light a candle')):(done?say('已登记','Reported'):say('我已签署原请愿，登记此区域','I signed the petition. Record this region.'));
   send.disabled=busy||!!done||!stats||(!candle&&!select.value);
   box.classList.toggle('is-lit',candle&&!!done);
 }
 async function refresh(){
   paint();retry.hidden=true;status.textContent=say('正在读取…','Loading…');
   const result=await api('memorial');
   if(result.error){status.textContent=result.error;retry.hidden=false;return;}
   if(!candle)box.querySelector('[data-local-time]').textContent=say('来源：本站登记库 · 读取时间：','Source: site registrations · Retrieved: ')+readableTime(new Date());
   stats=result;world?.update(stats.regions);status.textContent='';paint();
 }
 retry.onclick=refresh;
 send.onclick=async()=>{
   let id;try{id=browserId(kind);}catch{status.textContent=say('请允许此站点保存浏览器数据后重试。','Allow browser storage for this site and try again.');return;}
   busy=true;paint();
   const result=await api('memorial',post({id,kind,region:select?.value||''}));busy=false;
   if(result.error){status.textContent=result.error;paint();return;}
   done=candle?'lit':result.region;try{localStorage.setItem(key(kind,'done'),done);}catch{}
   if(select)choose(done);await refresh();
 };
 refresh();
}
