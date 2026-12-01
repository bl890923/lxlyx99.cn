/* 组装脚本：套页头页脚 + 统一 TKD（Title / Keywords / Description） */
const fs=require('fs');
const path=require('path');

const site=path.resolve(__dirname,'..');
const pagesDir=path.join(__dirname,'pages');
const head=fs.readFileSync(path.join(__dirname,'head.html'),'utf8');
const foot=fs.readFileSync(path.join(__dirname,'foot.html'),'utf8');
const BRAND=' - 舜王广告 - 成都舜王科技有限公司综合业务部';

const TKD={
 'index.html':{name:'首页',desc:'成都舜王科技有限公司广告营业部（舜王广告）：门头招牌、发光字、形象墙、灯箱导视、标识标牌、亮化工程、彩色印刷、平面设计与网络营销，地址成都市成华区双桥路171号附7号商铺。',kw:'成都门头招牌,成都发光字,成都形象墙,成都灯箱,成都亮化工程,成都标识标牌,成都印刷,舜王广告'},
 'services.html':{name:'业务板块',desc:'舜王广告六大业务：广告工程（门头招牌、发光字、金属字、水晶字、形象墙、灯箱、标识标牌）、亮化工程、彩色印刷、平面设计、网络营销、影视传媒与活动策划。',kw:'成都广告公司,门头招牌制作,发光字制作,形象墙制作,灯箱制作,亮化工程,彩色印刷'},
 'sign.html':{name:'门头招牌制作',desc:'成都门头招牌制作：现场量尺、结构核算、底板与立体字制作、灯带与照明安装、通电验收，含材料选型对照与常见问题说明。',kw:'成都门头招牌制作,店面招牌,门头设计,招牌安装,铝塑板门头'},
 'letters.html':{name:'发光字制作',desc:'成都发光字制作：树脂字、无边字、迷你字与背光字的工艺差别、亮度与色温搭配、防水散热与维护说明，附原站案例图。',kw:'成都发光字,树脂字,无边字,迷你字,背光字,发光字制作'},
 'metal.html':{name:'金属字与水晶字',desc:'成都金属字与水晶字制作：不锈钢拉丝、镜面、烤漆工艺与亚克力水晶字厚度选择、安装方式与适用场景对照。',kw:'成都金属字,不锈钢字,水晶字,亚克力字,烤漆字'},
 'wall.html':{name:'形象墙制作',desc:'成都形象墙制作：前台背景墙、企业文化墙与展厅墙面的材料组合、灯光处理、施工顺序与常见问题。',kw:'成都形象墙,前台背景墙,企业文化墙,展厅墙面'},
 'lightbox.html':{name:'灯箱制作',desc:'成都灯箱制作：超薄灯箱、拉布灯箱、立式导视牌与吸塑灯箱的结构、画面材质、亮度控制与维护方式。',kw:'成都灯箱,超薄灯箱,拉布灯箱,立式导视,吸塑灯箱'},
 'lighting.html':{name:'亮化工程',desc:'成都亮化工程：楼体亮化、建筑立面照明、景观与街区夜景、灯光调试与维护，含光污染控制与施工提示。',kw:'成都亮化工程,楼体亮化,建筑亮化,景观照明,灯光调试'},
 'signsystem.html':{name:'标识标牌与牌匾',desc:'成都标识标牌与牌匾制作：导向标识、楼层牌、门牌、警示牌与木作金属牌匾的材料、字号视距与安装要点。',kw:'成都标识标牌,导视系统,楼层牌,门牌,牌匾制作'},
 'print.html':{name:'彩色印刷',desc:'成都彩色印刷：宣传画册、单页折页、不干胶标签、手提袋、纸杯、封套、标书、名片与会员卡的纸张工艺与印前注意。',kw:'成都印刷,画册印刷,宣传单印刷,不干胶印刷,手提袋印刷,名片印刷'},
 'digital.html':{name:'网络营销',desc:'成都网络营销：企业网站建设、小程序开发、公众号搭建、短视频账号与网络新闻发布，含备案与内容合规提示。',kw:'成都网站建设,小程序开发,公众号搭建,短视频运营,网络推广'},
 'video.html':{name:'影视传媒',desc:'成都影视制作：企业宣传片、产品片、门店形象片与活动记录的脚本、拍摄、后期流程与交付规格说明。',kw:'成都宣传片拍摄,企业宣传片,产品视频,活动记录'},
 'events.html':{name:'活动策划',desc:'成都活动策划与现场执行：开业揭幕、周年庆、品牌发布、市集路演的流程设计、物料清单与合规提示。',kw:'成都活动策划,开业活动,周年庆,品牌发布,现场执行'},
 'design.html':{name:'平面设计',desc:'成都平面设计：VI 基础体系、包装与物料设计、空间导视视觉、活动主视觉，含交付文件与版权说明。',kw:'成都平面设计,VI设计,包装设计,空间导视,活动视觉'},
 'cases.html':{name:'成功案例',desc:'舜王广告成功案例：门头招牌、形象墙、发光字、灯箱导视、楼体亮化、彩色印刷与牌匾标识的工艺做法图集，附用材与施工要点。',kw:'成都招牌案例,门头案例,发光字案例,形象墙案例,亮化案例,印刷案例'},
 'process.html':{name:'服务流程',desc:'舜王广告服务流程：咨询沟通、初步方案、优化设计、签订合同、制作调试、售后服务六个环节的交付内容与客户配合事项。',kw:'广告制作流程,招牌制作流程,设计施工流程,售后服务'},
 'news.html':{name:'新闻资讯',desc:'舜王广告新闻资讯：公司动态、行业观察与实用经验，含门头招牌、发光字、亮化与印刷的选型与维护常识。',kw:'广告行业资讯,招牌知识,发光字维护,印前知识'},
 'news-1.html':{name:'门头招牌防返工：尺寸、材质与灯光',desc:'门头招牌返工的三个常见原因：量尺不准、材质选错、灯光过亮，以及安装前需要确认的两件事。',kw:'门头招牌,招牌返工,招牌尺寸,招牌材质,招牌灯光'},
 'news-2.html':{name:'发光字不亮的三个原因',desc:'发光字不亮的常见原因：电源故障、防水失效、散热不良，附现场自检顺序与安全提示。',kw:'发光字维修,发光字不亮,电源故障,防水,散热'},
 'news-3.html':{name:'印前检查清单',desc:'印前检查清单：出血与安全边、字体转曲、CMYK 色彩模式、图片分辨率、刀模与工艺标注，减少印刷返工。',kw:'印前检查,出血,转曲,CMYK,印刷文件'},
 'news-4.html':{name:'广告字分类与选型',desc:'广告字的两大类与常见材料：亚克力水晶字、PVC 字、不锈钢字、吸塑与平面发光字、外露字、背打光字，以及户外、商场、前台三种环境的选型顺序。',kw:'广告字分类,立体字,发光字,亚克力字,不锈钢字,外露发光字'},
 'news-5.html':{name:'写字楼标识系统怎么配',desc:'写字楼标识系统的五类构成与设置位置：楼层索引、楼层标识、区域房号、功能标识、安全警示，附视线高度、信息层级与夜间识别三条原则。',kw:'写字楼标识,标识系统,楼层索引,导视设计,标识标牌'},
 'news-6.html':{name:'招牌色彩与可读性',desc:'招牌色彩怎么选：周边环境取色、底色与字的明度差、连锁统一与单店借势、夜间发光配色，附三个容易被忽略的细节。',kw:'招牌设计,招牌色彩,门头配色,发光字色温,招牌可读性'},
 'partners.html':{name:'合作伙伴',desc:'舜王广告服务对象与行业类型参考：零售连锁、餐饮、金融商务、制造园区、地产物业与酒店商业体，含名录使用说明。',kw:'成都广告客户,服务行业,合作伙伴,客户类型'},
 'about.html':{name:'关于我们',desc:'成都舜王科技有限公司广告营业部（舜王广告）简介、企业文化、组织架构与协作方式，含服务范围与合规说明。',kw:'舜王广告,成都舜王科技,公司简介,企业文化,组织架构'},
 'contact.html':{name:'联系我们',desc:'舜王广告联系方式：地址成都市成华区双桥路171号附7号商铺，业务咨询400-999-0004，售后专线135-5025-3625，营业时间09:00-20:00。',kw:'舜王广告地址,成都广告公司电话,联系方式,双桥路'},
 'areas.html':{name:'服务地区',desc:'舜王广告服务地区：成华、锦江、青羊、金牛、武侯、高新、天府新区及成都各区县的门头招牌、发光字、亮化与印刷服务安排。',kw:'成都广告服务,成华区广告,成都各区县,服务范围'},
 'after-sales.html':{name:'售后服务',desc:'舜王广告售后服务：质保范围与期限、不属于免费服务的范围、报修流程、服务标准、投诉回访与日常维护建议。',kw:'广告售后,招牌维修,质保,报修,维护保养'},
 'tel400.html':{name:'400电话办理',desc:'企业400电话办理：号码选择、开通资料、转接规则、功能配置与费用说明，含办理流程与常见问题。',kw:'400电话办理,企业400电话,号码申请,呼叫转接'},
 'group.html':{name:'集团站群',desc:'舜王科技集团站群：舜王建站、舜王通信、舜王彩印、舜王互联、舜王广告等站点入口与友情链接说明。',kw:'集团站群,舜王建站,舜王通信,舜王彩印,友情链接'},
};

function applyTKD(html,file){
  const t=TKD[file]; if(!t) return html;
  html=html.replace(/<title>[\s\S]*?<\/title>/i,'<title>'+t.name+BRAND+'</title>');
  const desc='<meta name="description" content="'+t.desc+'">';
  const kw='<meta name="keywords" content="'+t.kw+'">';
  html=html.replace(/<meta[^>]+name=["']description["'][^>]*>/i,desc);
  html=html.replace(/<meta[^>]+name=["']keywords["'][^>]*>/i,'');
  if(!html.includes('name="description"')) html=html.replace('</head>',desc+'\n</head>');
  html=html.replace(desc,desc+'\n'+kw);
  if(!html.includes('<meta charset')) html=html.replace('<head>','<head>\n<meta charset="utf-8">');
  return html;
}

const files=fs.readdirSync(pagesDir).filter(f=>f.endsWith('.html'));
let ok=0;
for(const f of files){
  let src=fs.readFileSync(path.join(pagesDir,f),'utf8');
  src=src.replace('<!--#HEAD-->',head).replace('<!--#FOOT-->',foot);
  fs.writeFileSync(path.join(site,f),applyTKD(src,f),'utf8');
  ok++; console.log('built',f);
}
// 首页单独处理 TKD（结构由手工维护）
const idx=fs.readFileSync(path.join(site,'index.html'),'utf8');
fs.writeFileSync(path.join(site,'index.html'),applyTKD(idx,'index.html'),'utf8');
console.log('total',ok,'+ index');


