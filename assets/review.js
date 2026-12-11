import './localize.js';
import {api,post,article} from './service.js';
const $=s=>document.querySelector(s),queue=$('#queue'),login=$('#login'),rows=$('#rows'),status=$('#status'),more=$('#more'),select=$('select');
let token='',before=null,epoch=0;
const headers=()=>({Authorization:'Bearer '+token});
async function load(append=false){
  const revision=++epoch;
  if(!append){rows.replaceChildren();before=null;}
  const state=select.value;
  status.textContent='正在读取审核队列…';more.hidden=true;
  const params=new URLSearchParams({status:state});
  if(before)params.set('before',before);
  const result=await api('review?'+params,{headers:headers()});
  if(revision!==epoch)return;
  if(result.error){status.textContent=result.error;more.hidden=queue.hidden;more.textContent='重试';return;}
  login.hidden=true;queue.hidden=false;
  for(const item of result.items){
    const row=article(item);
    const kind=document.createElement('small');kind.textContent=({message:'留言',event:'线下活动',petition:'请愿'})[item.type];row.prepend(kind);
    for(const to of ['published','hidden'].filter(v=>v!==state)){
      const button=document.createElement('button');button.className='gold';button.textContent=to==='published'?'审核通过并公开':'隐藏此投稿';
      button.onclick=async()=>{
        if(!confirm(button.textContent+'？'))return;
        button.disabled=true;
        const result=await api('review',post({seq:item.seq,from:state,to},headers()));
        if(revision!==epoch)return;
        if(result.error){status.textContent=result.error;button.disabled=false;return;}
        await load();
      };row.append(button);
    }
    rows.append(row);
  }
  before=result.next;more.textContent='加载更多';more.hidden=!before;
  status.textContent=rows.children.length?'':'此队列暂无投稿。';
}
login.onsubmit=async e=>{e.preventDefault();token=login.elements.token.value;await load();if(login.hidden)login.reset();};
select.onchange=()=>load();more.onclick=()=>load(true);
$('#leave').onclick=()=>{epoch++;token='';rows.replaceChildren();queue.hidden=true;login.hidden=false;login.reset();status.textContent='已退出';login.elements.token.focus();};
