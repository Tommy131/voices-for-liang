import {translated} from './localize.js';
import {apiOrigin} from './config.js';
export async function api(path,options={}){
  if(!apiOrigin)return {error:"社区投稿尚未开放。"};
  try{
    const response=await fetch(apiOrigin+'/api/'+path,{...options,signal:AbortSignal.timeout(15000)});
    const result=await response.json();
    return response.ok?result:{error:result.error||'请求未完成，请重试。'};
  }catch{return {error:'暂时无法连接投稿服务，请稍后重试。'};}
}
export function post(data,headers={}){
  return {method:'POST',headers:{'Content-Type':'application/json',...headers},body:JSON.stringify(data)};
}
export function article(item){
  const row=document.createElement('article');
  row.className='panel';
  const values=[['small',[translated(item.kind||''),item.city,item.date,item.place].filter(Boolean).join(' · ')],['h2',item.title||item.name||'匿名留言'],['p',item.body]];
  for(const [tag,text] of values){
    if(!text)continue;
    const el=document.createElement(tag);if(text!== '匿名留言')el.setAttribute('translate','no');el.textContent=text;row.append(el);
  }
  if(item.url?.startsWith('https://')){
    const link=document.createElement('a');
    link.className='source';link.href=item.url;link.rel='noopener noreferrer';link.target='_blank';
    link.textContent=(item.type==='petition'?'前往原请愿':'查看来源')+' ↗';row.append(link);
  }
  return row;
}
export async function feed(box,type,kind,city){
  const heading=document.createElement('h2');heading.textContent='社区投稿';
  const list=document.createElement('div'),status=document.createElement('p'),more=document.createElement('button');
  status.setAttribute('role','status');more.className='outline feed-button';
  box.replaceChildren(heading,list,status,more);
  if(!apiOrigin){more.hidden=true;status.textContent='社区投稿尚未开放。';return;}
  let before=null;
  async function load(){
    more.hidden=true;more.disabled=true;status.textContent='正在读取…';
    const params=new URLSearchParams({type});
    if(kind&&kind!=='全部')params.set('kind',kind);
    if(city)params.set('city',city);
    if(before)params.set('before',before);
    const result=await api('submissions?'+params);
    if(!list.isConnected)return;
    more.disabled=false;
    if(result.error){status.textContent=result.error;more.hidden=false;more.textContent='重试';return;}
    for(const item of result.items){
      const row=article(item);
      const link=document.createElement('a');link.className='source permalink';link.href='#post/'+item.seq;
      link.textContent='投稿详情与分享 →';row.append(link);list.append(row);
    }
    status.textContent=list.childElementCount?'':'暂无已公开的投稿。';
    before=result.next;more.hidden=!before;more.textContent='加载更多';
  }
  more.onclick=load;await load();
}
