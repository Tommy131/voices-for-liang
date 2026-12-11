import {moreEvents,sf,fortLee} from './editorial.js';
export const locale = 'zh-CN';
export const routes = {home:'首页',timeline:'案件时间线',events:'线下行动',petitions:'请愿书',wall:'留言墙',globe:'声援地球',supporters:'声援名单',related:'相关案例'};
export const ap='https://apnews.com/article/16a45ae71f458404233451efbe35f29b';
export const march='https://documentedny.com/2026/12/07/jacky-jie-cai-liang-protest-chinese-language/';
export const petition='https://www.change.org/p/justice-for-jacky-liang-demand-adult-prosecution-for-all-three-suspects-and-a-hate-crime';
export const timeline=[
 ['2026.11.25','案件记录','下班途中，在布鲁克林地铁遇袭','42 岁的餐厅厨师梁杰财在乘地铁回家途中遭袭，头部受重伤。','美联社',ap],
 ['2026.12.04','案件记录','梁杰财伤重离世','梁杰财于当地时间周五去世。家人与社区随后公开表达哀悼。','美联社',ap],
 ['2026.12.05','社区行动','人们走过布鲁克林大桥，悼念梁杰财','参与者从布鲁克林出发，步行跨桥，呼吁关注公共安全与案件进展。','Documented 中文',march],
 [fortLee.date,'社区行动',fortLee.title,fortLee.body,fortLee.source,fortLee.url],
 ['2026.12.10','社区行动',moreEvents[0].title,moreEvents[0].body,'世界新闻网 · 12 月 11 日报道',sf],
 ["2026.12.04", "案件记录", "检方公布最初起诉与后续安排", "布鲁克林检方公布，大陪审团起诉一名17岁少年，当时最重指控为二级谋杀未遂。检方表示将寻求升级指控。", "布鲁克林地区检察官办公室", "https://www.brooklynda.org/2026/12/04/statement-by-brooklyn-da-eric-gonzalez-following-todays-death-of-jacky-jie-cai-liang/"],
 ["2026.12.04", "案件记录", "检方回应偏见动机问题", "地区检察官表示，当时的证据不足以认定袭击构成仇恨犯罪；调查仍对新证据开放。", "《时代》", "https://time.com/article/2026/12/08/jacky-liang-subway-killing-calls-for-harsh-punishment-trump-china-minors-crime-asian-violence/"],
 ["2026.12.06", "公共回应", "特朗普同意纽约市长提出的家属签证请求", "纽约市长马姆达尼说，他在通话中请求特朗普总统向梁杰财的儿子和家属发放赴美签证，总统同意了请求。", "纽约市长办公室", "https://www.nyc.gov/mayors-office/news/2026/12/statement-from-mayor-mamdani"],
 ["2026.12.07", "案件记录", "17岁被告被控谋杀，两名较年轻的涉案者进入家庭法院程序", "大陪审团以二级谋杀等罪名起诉17岁被告。案发时12岁、现13岁的少年在家庭法院面对谋杀指控；15岁少女面对与此前冲突有关的指控。", "美联社", "https://apnews.com/article/938481103c649846969bd1b281ade301"],
 ["2026.12.07", "公共回应", "中国驻纽约总领馆就此案向美方交涉", "中国外交部表示，总领馆已就此案向美方交涉，并将按家属需要提供协助。", "界面新闻", "https://www.jiemian.com/article/15414038.html"],
 ["2026.12.08", "公共回应", "纽约市官员说明地铁增派巡逻警力", "据美联社报道，市方表示，袭击发生后，全市地铁系统每天增派100名警员巡逻。", "美联社", "https://apnews.com/article/54fae0ce90b296b29226c28eea42cf95"],
 ["2026.12.09", "家属消息", "家属说明赴美手续进度", "梁杰财的表弟在接受采访时说，家人签证手续已基本办妥，仍在等待护照。", "江门日报采访（凤凰网转载）", "https://news.ifeng.com/c/8yiyIBT3Iep"],
 ["2026.12.09", "公共回应", "纽约市议会公布与亚裔社区会面的回应", "市议会议长与议员发表声明，谈及亚裔居民对出行安全的担忧，并提出改善公共安全与社区支持的措施。", "纽约市议会", "https://council.nyc.gov/press/2026/12/09/3419/"],
 ["2026.12.09", "社区行动", "纽约餐厅公布为家属筹款的义卖计划", "多家餐厅宣布将通过纪念午餐或义卖手工饺子为家属筹款，具体日期与捐赠范围以各店公告为准。", "福布斯", "https://www.forbes.com/sites/melissakravitz/2026/12/09/new-york-city-restaurants-unite-in-memory-of-chef-jacky-liang/"],
 ["2026.12.10", "公共回应", "特朗普在公开讲话中谈及梁杰财案", "特朗普在联邦调查局学院讲话时谴责这起袭击，并谈到如何处理未成年人涉及的严重暴力案件。", "美联社", "https://apnews.com/article/ed5f27488699dbf66c0392e600ebbed4"],
 ["2026.12.10", "公共回应", "白宫发布有关暴力犯罪的行政令", "行政令要求司法部长与各州推动公共安全合作及示范立法。梁案中每名被告的指控和程序仍应以法院记录为准。", "白宫行政令原文", "https://www.whitehouse.gov/presidential-actions/2026/12/establishing-the-national-compact-to-defeat-violent-crime/"],
 ["2026.12.10", "家属消息", "家属公布葬礼日期", "据美国广播公司报道，家属当天宣布，梁杰财的葬礼定于12月18日在布鲁克林举行。", "ABC News", "https://www.goodmorningamerica.com/news/story/attorney-teen-suspect-brooklyn-chefs-death-blames-victim-138822352"],
 ["2026.12.10", "案件记录", "家庭法院听取延期申请，等待法官决定", "市方申请将15岁少女的事实审理推迟约两周，以取得尸检报告和大陪审团记录；辩方反对。法官表示将于12月11日决定。", "美联社", "https://apnews.com/article/0957818169cbb579ef4f7de23dc515ed"]
].sort((a,b)=>a[0].localeCompare(b[0]));
export const events=[
 ...moreEvents,fortLee,
 {photo:true,city:'纽约',kind:'行动记录',title:'布鲁克林大桥纪念游行',date:'2026.12.05',body:'社区成员步行跨越布鲁克林大桥，悼念梁杰财。',url:march,source:'阅读现场报道'},
 {city:'多地',kind:'活动预告',title:'全美梁杰财纪念日',date:'2026.12.12',body:'各地社区分别安排纪念活动。请在出发前查看主办方发布的城市、时间和地点。',url:'https://jackyliang42.org/',source:'查看活动公告'}
];
