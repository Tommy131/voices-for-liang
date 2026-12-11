import {routes,timeline,events,petition} from './content.js';
import {saveEntry,readEntries} from './store.js';
const main=document.querySelector('main'), dialog=document.querySelector('dialog'), modal=document.querySelector('#modal');
const labels={event:'提交线下活动',petition:'推荐请愿书',message:'写下留言'};
const nav=document.querySelector('nav');
nav.innerHTML=Object.entries(routes).map(([id,title])=>`<a href="#${id}">${title}</a>`).join('');
const action=(kind)=>`<button class="gold" data-form="${kind}">＋ ${labels[kind]}</button>`;
const source=(url,title)=>`<a class="source" href="${url}" target="_blank" rel="noopener noreferrer">${title} ↗</a>`;
function records(list,tag="h3"){return list.map(([date,type,title,body,publisher,url])=>`<article class="record"><div class="date">${date}</div><div class="entry"><small>${type}</small><${tag}>${title}</${tag}><p>${body}</p>${source(url,publisher)}</div></article>`).join('');}
function heading(en,title,body){return `<div class="heading"><small>${en}</small><h1>${title}</h1><p>${body}</p></div>`;}
function home(){return `<section class="hero"><div class="hero-photo"></div><div class="hero-copy"><small><i></i> IN MEMORY OF JACKY LIANG</small><h1>为梁杰财发声</h1><p>铭记一个生命，记录案件的每一步。<br>在这里了解事件、分享线下行动，留下你的声援。</p><div class="actions"><a class="gold" href="#timeline">了解案件时间线　→</a><a class="outline" href="#events">查看各地行动</a></div></div></section>
<div class="homegrid"><section><div class="section-title"><div><small>CASE TIMELINE</small><h2>案件时间线</h2></div><a href="#timeline">查看全部 →</a></div>${records(timeline.slice(0,2))}</section><aside><small>TAKE PART</small><h2>参与声援</h2>${[['events','⌖','线下行动','查找活动，分享现场记录'],['petitions','✎','公众请愿','了解诉求，阅读请愿原文'],['wall','♡','纪念留言','留下你想对他说的话']].map(([id,icon,name,desc])=>`<a class="shortcut" href="#${id}"><b aria-hidden="true">${icon}</b><span><strong>${name}</strong><em>${desc}</em></span><i>↗</i></a>`).join('')}</aside></div>`;}
const filters=(options)=>`<div class="filters" aria-label="筛选">${options.map((v,i)=>`<button data-filter="${v}" aria-pressed="${!i}">${v}</button>`).join('')}</div>`;
const views={
 home,
 timeline:()=>heading('CASE TIMELINE','案件时间线','以纽约当地日期排列。以下节选涵盖 11 月 25 日至 12 月 5 日，每个节点均可查阅报道原文。')+filters(['全部','案件记录','社区行动'])+'<div id="results"></div>',
 events:()=>heading('COMMUNITY ACTION','线下行动','查看各地公开活动，也可以分享你亲历的现场。')+action('event')+filters(['全部','活动预告','行动记录'])+'<div id="results"></div><section id="mine"></section>',
 petitions:()=>heading('PUBLIC PETITIONS','公众请愿','阅读发起人的诉求，前往原平台了解详情或签署。')+`<article class="panel"><small>CHANGE.ORG · 2026.12.07</small><h2>为梁杰财寻求公正</h2><p>发起人 Erin Christine 向布鲁克林地区检察官提出请愿，要求依法追责，并调查袭击是否涉及族裔动机。</p>${source(petition,'阅读并签署原请愿')}</article>`+action('petition')+'<section id="mine"></section>',
 wall:()=>heading('IN REMEMBRANCE','纪念留言墙','给梁杰财及其家人留下一段话。你可以署名，也可以匿名。')+action('message')+'<section id="mine"></section>'
};
let route='home';
function filter(value){
 const target=document.querySelector('#results');
 if(!target) return;
 document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===value)));
 if(route==='timeline') target.innerHTML=records(timeline.filter(r=>value==='全部'||value===r[1]),'h2');
 else target.innerHTML=events.filter(r=>value==='全部'||r.kind===value).map(r=>`<article class="panel"><small>${r.date}　/　${r.kind}　/　${r.city}</small><h2>${r.title}</h2><p>${r.body}</p>${source(r.url,r.source)}</article>`).join('');
}
function storage(){try{return window.localStorage;}catch{return null;}}
function submissions(){
 const box=document.querySelector('#mine');if(!box)return;
 box.innerHTML='<h2>我的本地投稿</h2>';
 const result=readEntries(storage());
 const entries=result.entries.filter(x=>x.type===({events:'event',petitions:'petition',wall:'message'})[route]);
 if(!entries.length){const p=document.createElement('p');p.textContent=result.ok?'这台设备还没有此类投稿。':'暂时无法读取本地投稿，请检查浏览器存储设置。';box.append(p);}
 for(const entry of entries){
 const article=document.createElement('article');article.className='panel';
 for(const [tag,value] of [['small','本地预览 · 待审核'],['h3',entry.title||entry.name||'匿名留言'],['small',[entry.kind,entry.city,entry.date,entry.place,entry.url].filter(Boolean).join(' · ')],['p',entry.body]]){
 if(!value)continue;const el=document.createElement(tag);el.textContent=value;article.append(el);}
 box.append(article);}
}
function render(){const requested=location.hash.slice(1);route=Object.hasOwn(views,requested)?requested:'home';main.innerHTML=views[route]();nav.querySelectorAll('a').forEach(a=>a.toggleAttribute('data-active',a.hash==='#'+route));nav.querySelectorAll('a').forEach(a=>a.hash==='#'+route?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));document.title=routes[route]+' · 为梁杰财发声';filter('全部');submissions();}
const field=(name,label,type='text',required=true)=>`<label>${label}<input name="${name}" type="${type}" maxlength="300" ${required?'required':''}></label>`;
function openForm(type){
 const details=type==='event'?`<label>投稿类型<select name="kind"><option>行动记录</option><option>活动预告</option></select></label>${field('title','活动名称')}${field('city','城市')}${field('date','当地活动日期','date')}${field('place','公开地点与当地时间（选填）','text',false)}${field('url','公告或报道链接（选填）','url',false)}`:type==='petition'?field('title','请愿标题')+field('url','原请愿链接','url'):field('name','署名（选填）','text',false);
 modal.innerHTML=`<h2 id="modal-title">${labels[type]}</h2><p>演示投稿仅保存在当前浏览器。请勿填写私人联系方式。</p><form>${details}<label>${type==='message'?'留言内容':'内容说明'}<textarea name="body" required maxlength="2000" rows="4"></textarea></label><p role="alert"></p><button class="gold">保存演示投稿</button></form>`;
 dialog.showModal();const form=modal.querySelector('form'),id=crypto.randomUUID();
 form.onsubmit=e=>{e.preventDefault();const fields=Object.fromEntries(new FormData(form));for(const el of form.querySelectorAll('[required]')){if(!el.value.trim()){el.focus();form.querySelector('[role=alert]').textContent='请填写有效内容。';return;}}
 if(!saveEntry(storage(),id,{...fields,type}).ok){form.querySelector('[role=alert]').textContent='保存失败。请检查浏览器存储后重试。';return;}
 modal.innerHTML='<h2 id="modal-title">投稿已保存在本机</h2><p role="status">可在对应栏目查看待审核预览。</p><button class="gold" id="done">查看我的投稿 →</button>';modal.querySelector('#done').focus();modal.querySelector('#done').onclick=()=>{dialog.close();location.hash=({event:'events',message:'wall',petition:'petitions'})[type];render();document.querySelector('#mine')?.scrollIntoView();};};
}
document.addEventListener('click',e=>{const f=e.target.closest('[data-form]'),b=e.target.closest('[data-filter]');if(f)openForm(f.dataset.form);if(b)filter(b.dataset.filter);});
document.querySelector('#close').onclick=()=>dialog.close();
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0);main.focus({preventScroll:true});});render();
