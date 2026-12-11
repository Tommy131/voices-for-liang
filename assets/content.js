import {moreEvents,sf,fortLee} from './editorial.js';
export const locale = 'zh-CN';
export const routes = {home:'首页',timeline:'案件时间线',events:'线下行动',petitions:'请愿书',wall:'留言墙',globe:'声援地球',supporters:'声援名单'};
export const ap='https://apnews.com/article/16a45ae71f458404233451efbe35f29b';
export const march='https://documentedny.com/2026/12/07/jacky-jie-cai-liang-protest-chinese-language/';
export const petition='https://www.change.org/p/justice-for-jacky-liang-demand-adult-prosecution-for-all-three-suspects-and-a-hate-crime';
export const timeline=[
 ['2026.11.25','案件记录','下班途中，在布鲁克林地铁遇袭','42 岁的餐厅厨师梁杰财在乘地铁回家途中遭袭，头部受重伤。','美联社',ap],
 ['2026.12.04','案件记录','梁杰财伤重离世','梁杰财于当地时间周五去世。家人与社区随后公开表达哀悼。','美联社',ap],
 ['2026.12.05','社区行动','人们走过布鲁克林大桥，悼念梁杰财','参与者从布鲁克林出发，步行跨桥，呼吁关注公共安全与案件进展。','Documented 中文',march],
 [fortLee.date,'社区行动',fortLee.title,fortLee.body,fortLee.source,fortLee.url],
 ['2026.12.10','社区行动',moreEvents[0].title,moreEvents[0].body,'世界新闻网 · 12 月 11 日报道',sf]
];
export const events=[
 ...moreEvents,fortLee,
 {photo:true,city:'纽约',kind:'行动记录',title:'布鲁克林大桥纪念游行',date:'2026.12.05',body:'社区成员步行跨越布鲁克林大桥，悼念梁杰财。',url:march,source:'阅读现场报道'},
 {city:'多地',kind:'活动预告',title:'全美梁杰财纪念日',date:'2026.12.12',body:'各地社区分别安排纪念活动。请在出发前查看主办方发布的城市、时间和地点。',url:'https://jackyliang42.org/',source:'查看活动公告'}
];
