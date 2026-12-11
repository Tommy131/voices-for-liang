import {mountSupporters} from './supporters.js';
import {gallery} from './gallery.js';
import {say} from './language.js';
import {translated} from './localize.js';
import {mountMemorial} from './memorial.js';
import {marchPhoto} from './editorial.js';
import {apiOrigin} from './config.js';
import {routes,timeline,events,petition} from './content.js';
import {api,post,feed,article} from './service.js';
const main=document.querySelector('main'), dialog=document.querySelector('dialog'), modal=document.querySelector('#modal');
const repository='https://github.com/Tommy131/voices-for-liang';
const labels={event:'提交线下活动',petition:'推荐请愿书',message:'写下留言'};
if(!apiOrigin){
  document.querySelector('header [data-form]').hidden=true;
  document.querySelector('[data-review]').hidden=true;
}
const nav=document.querySelector('nav');
nav.innerHTML=Object.entries(routes).map(([id,title])=>`<a href="#${id}">${title}</a>`).join('');
const action=(kind)=>!apiOrigin?'':`<button class="gold" data-form="${kind}">＋ ${labels[kind]}</button>`;
const source=(url,title)=>`<a class="source" href="${url}" target="_blank" rel="noopener noreferrer">${title} ↗</a>`;
const updateDetails=new Map();
const escapeText=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function updateMeta(item){
 const updated=escapeText(item.updatedAt.replace('T',' ').replace('Z',' UTC'));
 return `<small>${say('本站更新','Site updated')} · ${updated}</small><div class="case-sources">${item.sources.map(s=>source(escapeText(s.url),escapeText(s.name))).join('')}</div>`;
}
async function loadCaseUpdates(){
 const response=await fetch('assets/case-updates.json',{cache:'no-cache',signal:AbortSignal.timeout(6000)});
 if(!response.ok)throw new Error('Unable to load court updates');
 const updates=await response.json();
 for(const item of updates){
   const record=[item.date.replaceAll('-','.'),'案件记录',escapeText(say(item.zh.title,item.en.title)),escapeText(say(item.zh.body,item.en.body))];
   updateDetails.set(record,item);
   timeline.push(record);
 }
 timeline.sort((a,b)=>a[0].localeCompare(b[0]));
}
function records(list,tag="h3"){return list.map(record=>{const [date,type,title,body,publisher,url]=record;return `<article class="record"><div class="date">${date}</div><div class="entry"><small>${type}</small>${record===timeline.at(-1)?` <span class="latest-pill">${say('最新','Latest')}</span>`:''}<${tag}>${title}</${tag}><p>${body}</p>${updateDetails.has(record)?updateMeta(updateDetails.get(record)):source(url,publisher)}</div></article>`;}).join('');}
function heading(en,title,body){return `<div class="heading"><small>${en}</small><h1>${title}</h1><p>${body}</p></div>`;}
function caseStatus(){
 const current=[...timeline].reverse().find(record=>updateDetails.has(record));
 if(current){
   return `<section class="case-status"><h2>${say('案件审理到哪一步了？','Where does the case stand?')}</h2><h3>${current[0]} · ${current[2]}</h3><p>${current[3]}</p>${updateMeta(updateDetails.get(current))}</section>`;
 }
 const court='https://apnews.com/article/0957818169cbb579ef4f7de23dc515ed';
 const da='https://www.brooklynda.org/2026/12/04/statement-by-brooklyn-da-eric-gonzalez-following-todays-death-of-jacky-jie-cai-liang/';
 return `<section class="case-status"><small>${say('核对至 2026.12.11 纽约时间 11:00','CHECKED DEC 11, 2026 · 11:00 A.M. NEW YORK')}</small><h2>${say('案件审理到哪一步了？','Where does the case stand?')}</h2><p>${say('17岁被告已被控二级谋杀，检方列出的下次出庭日期为12月14日。案发时12岁的少年在家庭法院面对谋杀指控。另一名15岁少女涉及的是此前冲突；市方已申请推迟她的事实审理。法官表示将在12月11日作决定，截至核对时尚未查到该项裁定。','A 17-year-old has been indicted on a second-degree murder charge; the DA lists December 14 as the next court date. A boy aged 12 at the time faces a murder allegation in Family Court. A separate case concerns a 15-year-old girl and the earlier confrontation. The judge said she would decide on December 11 whether to delay fact-finding in her case. A ruling had yet to be verified at the time above.')}</p><div class="case-sources">${source('https://apnews.com/article/938481103c649846969bd1b281ade301',say('12月7日起诉报道','Dec 7 indictment report'))}${source(court,say('家庭法院庭审报道','Family Court report'))}${source(da,say('检方庭期说明','DA’s court date notice'))}${source('https://www.gofundme.com/f/help-liang-jiecais-family-after-the-brutal-brooklyn-subway',say('家属的讲述与筹款','Family account and fundraiser'))}</div></section>`;
}
function home(){return `<section class="hero memorial-hero"><figure class="memorial-portrait"><img src="assets/jacky-liang.jpg" width="736" height="1000" alt="${say('梁杰财生前坐在家人聚餐的餐桌旁','Jacky Liang seated at the table during a family meal')}" fetchpriority="high"><figcaption><strong>${say('梁杰财 · Jacky Liang','Jacky Jie Cai Liang · 梁杰财')}</strong><a href="https://hi-china.com/p/justice-for-jacky-liang" target="_blank" rel="noopener noreferrer">${say('照片来源：家属，经 GoFundMe 公开','Family photograph via GoFundMe')} ↗</a></figcaption></figure><div class="hero-copy"><small><i></i> IN MEMORY OF JACKY LIANG</small><h1>为梁杰财发声</h1><p>${say('梁杰财（Jacky Liang）是纽约布鲁克林的一名厨师。2026 年 11 月 25 日，他在下班回家的地铁途中遇袭，12 月 4 日伤重离世，年仅 42 岁。家人和社区随后发起募款与纪念活动。','Jacky Jie Cai Liang was a chef in Brooklyn, New York. Attacked on his subway commute home on November 25, 2026, he died on December 4 at age 42. His family and community organized a fundraiser and memorial gatherings.')}</p><div class="actions"><a class="gold" href="#timeline">了解案件时间线　→</a><a class="outline" href="#events">查看各地行动</a></div></div></section>
${caseStatus()}<section class="news-gallery" aria-label="${say('新闻影像轮播','News photo carousel')}"></section><div class="homegrid"><section><div class="section-title"><div><small>CASE TIMELINE</small><h2>案件时间线</h2></div><a href="#timeline">查看全部 →</a></div>${records(timeline.slice(-2).reverse())}</section><aside><small>TAKE PART</small><h2>参与声援</h2>${[['events','⌖','线下行动','查找活动，分享现场记录'],['petitions','✎','公众请愿','了解诉求，阅读请愿原文'],['wall','♡','纪念留言','留下你想对他说的话'],['related','↗','相关案例','了解其他家庭经历的事']].map(([id,icon,name,desc])=>`<a class="shortcut" href="#${id}"><b aria-hidden="true">${icon}</b><span><strong>${name}</strong><em>${desc}</em></span><i>↗</i></a>`).join('')}</aside></div><section class="contribute"><div><h2>${say('参与内容共建','Contribute to the site')}</h2><p>${say('在 GitHub 提交新闻线索、活动、图片或更正，供志愿者核实。GitHub 投稿将公开显示。','Share a news source, event, photo or correction for volunteers to review. GitHub submissions are public.')}</p><a class="source" href="${repository}" target="_blank" rel="noopener">GitHub · Tommy131/voices-for-liang ↗</a></div><a class="gold" href="${repository}/issues/new?template=content.yml" target="_blank" rel="noopener">${say('在 GitHub 投稿','Submit via GitHub')} ↗</a></section>`;}
const filters=(options)=>`<div class="filters" aria-label="筛选">${options.map((v,i)=>`<button data-filter="${v}" aria-pressed="${!i}">${v}</button>`).join('')}</div>`;
function relatedCases(){
 const cases=[
   {
     date:'2022.01.15', place:say('纽约 · 时报广场地铁站','New York · Times Square subway station'),
     name:say('高慧民 · Michelle Go','Michelle Go'),
     body:say('40岁的高慧民在站台候车时被推下站台，遭列车撞击身亡。纽约市议会在讨论地铁工作人员如何应对乘客危机时，引用了她的遭遇。','Michelle Go was 40 when she was pushed from a Times Square platform while waiting for a train and killed. The City Council later cited her death in a proposal about how transit staff respond to passengers in crisis.'),
     refs:[['https://home4.nyc.gov/assets/dcas/downloads/pdf/cityrecord/stated-meetings/2022/stated_meeting_2022_01_20.pdf#page=4',say('市议会悼念记录（PDF）','City Council remembrance (PDF)')],['https://legistar.council.nyc.gov/LegislationDetail.aspx?GUID=EC612040-8A22-4D5D-8B13-434E96C905EF&ID=6584167',say('市议会交通安全提案','Council transit safety proposal')]]
   },
   {
     date:'2021.04.23', place:say('纽约 · 东哈林','New York · East Harlem'),
     name:say('马耀泮 · Yao Pan Ma','Yao Pan Ma'),
     body:say('马耀泮是两个孩子的父亲，遇袭时61岁。他在东哈林街头受伤，约八个月后离世。2023年，袭击者承认因马耀泮的族裔而选择他为目标，就构成仇恨犯罪的一级过失杀人罪认罪，获刑22年。','Yao Pan Ma, a 61-year-old father of two, was attacked on an East Harlem street. He died about eight months later. In 2023, his attacker admitted targeting Ma because he was Asian, pleaded guilty to first-degree manslaughter as a hate crime and received a 22-year prison sentence.'),
     refs:[['https://manhattanda.org/d-a-bragg-announces-sentencing-of-jarrod-powell-for-hate-crime-killing-of-yao-pan-ma/',say('曼哈顿地区检察官量刑公告','Manhattan DA sentencing announcement')]]
   }
 ];
 return heading('RELATED CASES',say('相关案例','Related cases'),say('从地铁站台到街区，这些家庭的经历也让纽约人关注出行安全和亚裔居民的处境。每起案件的经过与司法认定，请见各自的来源。','These families’ experiences have shaped conversations about transit safety and the safety of Asian New Yorkers. Each entry links to the public record for that case.'))
   +cases.map(c=>`<article class="panel"><small>${c.date} · ${c.place}</small><h2>${c.name}</h2><p>${c.body}</p><div class="case-sources">${c.refs.map(([url,label])=>source(url,label)).join('')}</div></article>`).join('')
   +source(repository+'/issues/new?template=content.yml',say('推荐有公开来源的案例','Suggest a documented case'));
}
const views={
 related:relatedCases,
 supporters:()=>heading('PUBLIC SUPPORT',say('公开声援名单','Public supporters'),say('记录可查证的企业、商家和公众人物的行动。名单随公开资料补充。','Documented acts of support by businesses and public figures. Coverage grows as new sources become available.'))+'<div id="supporters"></div>',
 home,
 globe:()=>heading('WORLDWIDE',say('声援地球','Participation globe'),say('查看来自不同大洲的请愿登记。','Explore petition reports by continent.'))+'<section id="atlas"></section>',
 timeline:()=>heading('CASE TIMELINE','案件时间线',say('按纽约当地日期排列，附报道与公告原文。','Events are listed by New York date, with links to the original sources.'))+caseStatus()+filters(['全部','案件记录','家属消息','社区行动','公共回应'])+'<div id="results"></div>',
 events:()=>heading('COMMUNITY ACTION','线下行动','查看各地公开活动，也可以分享你亲历的现场。')+action('event')+'<form id="city-search"><label>按城市查找<input type="search" name="city" maxlength="100" placeholder="输入城市名称"></label><button>查找活动</button></form>'+filters(['全部','活动预告','行动记录'])+'<div id="results"></div><section id="mine"></section>',
 petitions:()=>heading('PUBLIC PETITIONS','公众请愿','阅读发起人的诉求，前往原平台了解详情或签署。')+`<article class="panel"><small>CHANGE.ORG · 2026.12.07</small><h2>为梁杰财寻求公正</h2><p>发起人 Erin Christine 向布鲁克林地区检察官提出请愿，要求依法追责，并调查袭击是否涉及族裔动机。</p>${source(petition,'阅读并签署原请愿')}</article>`+action('petition')+` <a class="source" href="#globe">${say('查看全球请愿足迹','Explore the petition globe')} →</a>`+'<section id="mine"></section>',
 wall:()=>heading('IN REMEMBRANCE','纪念留言墙','给梁杰财及其家人留下一段话。你可以署名，也可以匿名。')+'<section id="candles"></section>'+action('message')+'<section id="mine"></section>'
};
let route='home';
function filter(value){
 const target=document.querySelector('#results');
 const city=document.querySelector('#city-search input')?.value.trim()||'';
 const box=document.querySelector('#mine');
 if(box)feed(box,({events:'event',petitions:'petition',wall:'message'})[route],route==='events'?value:null,city);
 if(!target) return;
 document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===value)));
 if(route==='timeline') target.innerHTML=records(timeline.filter(r=>value==='全部'||value===r[1]),'h2');
 else target.innerHTML=events.filter(r=>(value==='全部'||r.kind===value)&&(r.city+' '+translated(r.city)).toLowerCase().includes(city.toLowerCase())).map(r=>`<article class="panel"><small>${r.date}　/　${r.kind}　/　${r.city}</small><h2>${r.title}</h2><p>${r.body}</p>${source(r.url,r.source)}${r.photo?marchPhoto():''}</article>`).join('');
}
async function render(){const requested=location.hash.slice(1);
 if(/^post\/\d+$/.test(requested)){
   nav.querySelectorAll('a').forEach(a=>{a.removeAttribute('aria-current');a.removeAttribute('data-active');});
   document.title='投稿详情 · 为梁杰财发声';
   main.innerHTML='<h1>投稿详情</h1><p role="status">正在读取…</p>';
   const result=await api('submissions/'+requested.split('/')[1]);
   if(location.hash!=='#'+requested)return;
   if(result.error){main.querySelector('p').textContent=result.error;return;}
   const item=result.item;main.querySelector('p').remove();main.append(article(item));
   const back=document.createElement('a');back.href='#'+({message:'wall',event:'events',petition:'petitions'})[item.type];back.textContent='← 返回栏目';main.append(back);return;
 }
 route=Object.hasOwn(views,requested)?requested:'home';main.innerHTML=views[route]();nav.querySelectorAll('a').forEach(a=>a.toggleAttribute('data-active',a.hash==='#'+route));nav.querySelectorAll('a').forEach(a=>a.hash==='#'+route?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));document.title=routes[route]+' · 为梁杰财发声';filter('全部');
 if(route==='supporters')mountSupporters(document.querySelector('#supporters'));
 if(route==='home')gallery(document.querySelector('.news-gallery'));
 if(route==='wall')mountMemorial(document.querySelector('#candles'),'candle');
 if(route==='globe')mountMemorial(document.querySelector('#atlas'),'petition');
 const search=document.querySelector('#city-search');
 if(search)search.onsubmit=e=>{e.preventDefault();filter(document.querySelector('[data-filter][aria-pressed=true]').dataset.filter);};
}
const field=(name,label,type='text',required=true)=>`<label>${label}<input name="${name}" type="${type}" maxlength="300" ${required?'required':''}></label>`;
function openForm(type){
 const details=type==='event'?`<label>投稿类型<select name="kind"><option value="行动记录">行动记录</option><option value="活动预告">活动预告</option></select></label>${field('title','活动名称')}${field('city','城市')}${field('date','当地活动日期','date')}${field('place','公开地点与当地时间（选填）','text',false)}${field('url','公告或报道链接（选填）','url',false)}`:type==='petition'?field('title','请愿标题')+field('url','原请愿链接','url'):field('name','署名（选填）','text',false);
 modal.innerHTML=`<h2 id="modal-title">${labels[type]}</h2><p>投稿经志愿者审核后公开。请只提交愿意公开的内容，并确认有权分享。</p><form>${details}<label>${type==='message'?'留言内容':'内容说明'}<textarea name="body" required maxlength="2000" rows="4"></textarea></label><p role="alert"></p><button class="gold">提交审核</button></form>`;
 dialog.showModal();const form=modal.querySelector('form'),id=crypto.randomUUID();
 form.onsubmit=async e=>{e.preventDefault();const fields=Object.fromEntries(new FormData(form));for(const el of form.querySelectorAll('[required]')){if(!el.value.trim()){el.focus();form.querySelector('[role=alert]').textContent='请填写有效内容。';return;}}
 const submit=form.querySelector('button');submit.disabled=true;
 const result=await api('submissions',post({...fields,type,id}));
 if(!form.isConnected||!dialog.open)return;
 submit.disabled=false;
 if(result.error){form.querySelector('[role=alert]').textContent=result.error;return;}
 modal.innerHTML='<h2 id="modal-title">投稿已收到</h2><p role="status">志愿者审核后，内容会出现在对应栏目。</p><button class="gold" id="done">完成</button>';
 modal.querySelector('#done').focus();modal.querySelector('#done').onclick=()=>dialog.close();};
}
document.addEventListener('click',e=>{const f=e.target.closest('[data-form]'),b=e.target.closest('[data-filter]');if(f)openForm(f.dataset.form);if(b)filter(b.dataset.filter);});
document.querySelector('#close').onclick=()=>dialog.close();
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0);main.focus({preventScroll:true});});loadCaseUpdates().catch(console.warn).finally(render);
