export const photoPage='https://commons.wikimedia.org/wiki/File:March_for_Justice_and_Public_Safety_in_memory_of_Jacky_Jie_Cai_Liang_in_New_York_City_on_December_5,_2026_-_024.jpg';
export const sf='https://www.worldjournal.com/wj/amp/story/121368/9934107';
export const philly='https://chineseinus.org/philadelphia-jacky-liang-community-vigil-2026/';
export const fortLee={date:'2026.12.07',city:'李堡',kind:'行动记录',title:'李堡社区烛光默哀',body:'在新泽西州李堡，人们在烛光守夜中为梁杰财默哀。路透社的现场照片记录了这一刻。',source:'路透社 · 查看现场照片',url:'https://www.reutersconnect.com/item/candlelight-vigil-in-memory-of-jacky-jie-cai-liang-in-fort-lee/dGFnOnJldXRlcnMuY29tLDIwMjY6bmV3c21sX1JDMkMzUEFFTkpEMA'};
export const moreEvents=[
 {date:'2026.12.10',city:'旧金山',kind:'行动记录',title:'华埠团体宣布纪念游行安排',body:'中华总会馆与旧金山中华总商会在华埠举行记者会，公布从华埠步行至联合广场的纪念游行计划。',source:'世界新闻网 · 12 月 11 日报道',url:sf},
 {date:'2026.12.11',city:'费城',kind:'活动预告',title:'社区机构筹办跨族裔烛光守夜',body:'据美华社 12 月 9 日报道，费城社区组织计划于 11 日共同悼念梁杰财及其他受害者，并为参与者提供交流和心理支持。',source:'美华社 · 活动报道',url:philly},
 {date:'2026.12.12',city:'旧金山',kind:'活动预告',title:'旧金山华埠和平纪念游行',body:'据主办方在记者会上公布的安排，12 日上午 10 时（太平洋时间）于中华总会馆集合，随后步行至联合广场。出发前请核对最新公告。',source:'世界新闻网 · 活动安排',url:sf}
];
export function marchPhoto(){return `<figure class="documentary"><a href="${photoPage}" target="_blank" rel="noopener"><img src="assets/ny-march.webp" width="1200" height="800" loading="lazy" alt="纽约纪念游行现场，人群站在街边围栏旁"></a><figcaption><strong>纽约纪念游行现场</strong><br>2026.12.05 · © Yang Li · <a href="${photoPage}">Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a><br><span>图片已缩小并转为 WebP。</span></figcaption></figure>`;}
