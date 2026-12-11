import {english,say} from './language.js';

function node(tag,text){
  const el=document.createElement(tag);
  el.textContent=text;
  return el;
}

export async function mountSupporters(box){
  const status=node('p',say('正在读取…','Loading…'));
  status.setAttribute('role','status');
  box.replaceChildren(status);
  let directory;
  try{
    const response=await fetch(new URL('./supporters.json',import.meta.url),{cache:'no-cache'});
    if(!response.ok)throw Error('Directory unavailable');
    directory=await response.json();
  }catch{
    status.textContent=say('暂时无法读取名单。','The directory could not be loaded.');
    const retry=node('button',say('重试','Retry'));
    retry.onclick=()=>mountSupporters(box);
    box.append(retry);return;
  }
  const {entries,sources,checkedOn}=directory;
  const reviewed=node('p',say('最近资料核对：','Sources last checked: ')+checkedOn);
  const label=node('label',say('搜索中英文名称','Search by Chinese or English name'));
  const input=document.createElement('input');input.type='search';label.append(input);
  const content=document.createElement('div');
  box.replaceChildren(reviewed,label,status,content);
  const index=english?1:0;
  function render(){
    content.replaceChildren();
    const query=input.value.trim().toLocaleLowerCase();
    const matches=entries.filter(item=>item.name.some(name=>name.toLocaleLowerCase().includes(query)));
    status.textContent=query?say('找到 ','Matches: ')+matches.length:'';
    for(const [group,title] of [['business',say('企业与商家','Businesses')],['person',say('明星与公众人物','Artists, athletes and public figures')]]){
      const members=matches.filter(item=>item.group===group);
      if(!members.length)continue;
      const section=document.createElement('section');section.className='supporter-group';
      section.append(node('h2',title+' · '+members.length));
      for(const item of members){
        const source=sources[item.source];
        const row=document.createElement('article');
        row.append(node('h3',item.name[index]),node('p',item.action[index]));
        const link=node('a',source.publisher+(source.date?' · '+source.date:'')+' ↗');
        link.className='source';link.href=source.url;link.target='_blank';link.rel='noopener noreferrer';
        row.append(link);section.append(row);
      }
      content.append(section);
    }
  }
  input.oninput=render;render();
}
