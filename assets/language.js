const url=new URL(location.href);
function saved(){try{return localStorage.getItem('voices-language');}catch{return null;}}
if(['en','zh'].includes(url.searchParams.get('lang'))){try{localStorage.setItem('voices-language',url.searchParams.get('lang'));}catch{}}
const preference=url.searchParams.get('lang')||saved()||navigator.language;
export const english=!preference.toLowerCase().startsWith('zh');
export const say=(zh,en)=>english?en:zh;
document.documentElement.lang=say('zh-CN','en');
export function languageLink(){
  const link=document.createElement('a');
  const next=english?'zh':'en';
  const refresh=()=>{const dest=new URL(location.href);dest.searchParams.set('lang',next);link.href=dest.href;};
  refresh();window.addEventListener('hashchange',refresh);
  link.textContent=english?'中文':'English';link.lang=next;link.className='lang';
  link.onclick=()=>{try{localStorage.setItem('voices-language',next);}catch{}};
  document.querySelector('.bar').append(link);
}
