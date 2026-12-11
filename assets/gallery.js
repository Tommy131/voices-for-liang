import {say} from './language.js';
import {photoPage} from './editorial.js';

const frames=[
 ['012','ny-march-012','集会上的手写标语','Placards at the gathering','人们在树下聚集，举着标语和旗帜。前排有人低头站立，周围的参与者用手机记录现场。','Participants gather beneath the trees with signs and flags. Some in the front row bow their heads while others record the scene on phones.'],
 ['024','ny-march','街边的参与者','People along the street','人群沿着金属围栏站在街边。有人举起相机，后方可以看到纪念标牌和一面美国国旗。','People line the street beside metal barriers. Cameras, memorial placards and a US flag are visible in the crowd.'],
 ['035','ny-march-035','手持照片的队伍','Carrying photographs','几名参与者并肩前行，手里拿着印有照片的纸幅。街区的建筑映在他们身后。','Several participants walk side by side carrying printed photographs, with city buildings behind them.'],
 ["058", "ny-march-058", "人群中的呼声", "A sign above the crowd", "一块写着“ASIAN AMERICAN LIVES MATTER”的标语举过人群，旁边飘着美国国旗。", "A sign reading “ASIAN AMERICAN LIVES MATTER” rises above the crowd beside a US flag."],
 ["059", "ny-march-059", "手写纸板", "A handwritten message", "一名参与者举起手写的“ASIAN LIVES MATTER”纸板，后方的人群虚化在镜头之外。", "A participant holds up a cardboard sign reading “ASIAN LIVES MATTER”; other marchers are out of focus behind it."],
 ["060", "ny-march-060", "从人群后方看集会", "A view from the back", "镜头从人群后方望向树木和街对面的建筑，标牌和旗帜伸出人群上方。", "Seen from behind the gathering, placards and flags rise above the crowd against trees and city buildings."],
 ["01", "station-01", "站台上的纪念花束", "Flowers on the platform", "在布鲁克林 Fort Hamilton Parkway 站，鲜花沿着一根站台立柱摆放，旁边是通向下层的楼梯。", "Flowers line a platform column beside a stairway at Brooklyn’s Fort Hamilton Parkway station.", "station"],
 ["09", "station-09", "站名牌下的花束", "Bouquets beneath the station sign", "包着纸的花束靠在标有站名的立柱下，背后可见站台栏杆。", "Paper-wrapped bouquets rest against the column bearing the station name, beside a platform railing.", "station"]
];
export function gallery(box){
 let index=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,timer;
 box.innerHTML=`<small>IN PHOTOGRAPHS</small><h2>${say('新闻影像','News photographs')}</h2><figure><img width="1200" height="800"><figcaption><small data-scene></small><h3></h3><p data-caption></p><p>© <span data-author></span> · <a data-source target="_blank" rel="noopener">Wikimedia Commons ↗</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a><br>${say('缩小并转为 WebP','Resized and converted to WebP')}</p><div class="gallery-controls"><button data-prev aria-label="${say('上一张','Previous photo')}">←</button><span data-index></span><button data-next aria-label="${say('下一张','Next photo')}">→</button><button data-play></button></div></figcaption></figure>`;
 const find=selector=>box.querySelector(selector);
 function show(step){
   index=(index+step+frames.length)%frames.length;
   const [id,file,zh,en,desc,description,scene]=frames[index];
   const img=find('img');img.src='assets/'+file+'.webp';img.alt=say(desc,description);
   find('h3').textContent=say(zh,en);find('[data-caption]').textContent=img.alt;
   const station=scene==='station';
   find('[data-scene]').textContent=station?say('2026.12.09 · 布鲁克林地铁站','2026.12.09 · Brooklyn subway station'):say('2026.12.05 · 纽约纪念游行','2026.12.05 · New York memorial march');
   find('[data-author]').textContent=station?'Oleg Yunakov':'Yang Li';
   find('[data-source]').href=station?'https://commons.wikimedia.org/wiki/File:Memorial_for_Jacky_Liang_at_Fort_Hamilton_Parkway_Station_-_'+id+'.jpg':photoPage.replace('024.jpg',id+'.jpg');
   find('[data-index]').textContent=(index+1)+' / '+frames.length;
 }
 function playback(){
   clearInterval(timer);find('[data-play]').textContent=playing?say('暂停','Pause'):say('播放','Play');
   if(playing)timer=setInterval(()=>{if(!box.isConnected){clearInterval(timer);return;}if(!document.hidden&&!box.matches(':hover'))show(1);},7000);
 }
 function manual(step){playing=false;playback();show(step);}
 find('[data-prev]').onclick=()=>manual(-1);find('[data-next]').onclick=()=>manual(1);
 find('[data-play]').onclick=()=>{playing=!playing;playback();};
 box.onfocusin=e=>{if(playing&&e.target!==find('[data-play]')){playing=false;playback();}};
 show(0);playback();
}
