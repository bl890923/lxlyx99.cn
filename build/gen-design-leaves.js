/* 生成设计 / 数字 / 活动三组的三级落地页（12 页） */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const PAGES = path.join(__dirname, 'pages');
const imgmap = JSON.parse(fs.readFileSync(path.join(__dirname, 'imgmap.json'), 'utf8'));
const fallback = 'https://img.shunking.cn/cdswgg/static/upload/image/20240712/1720714683205956.jpg';

const pick = (key, n = 4) => {
  const arr = (imgmap[key] || []).filter(Boolean);
  if (!arr.length) return Array(n).fill(fallback);
  const out = [];
  for (let i = 0; i < n; i++) out.push(arr[i % arr.length]);
  return out;
};

const P = [
  {
    slug: 'vi-design', name: 'VI 设计', parent: 'design.html', parentName: '平面设计',
    key: '/yssj/', page: 'design',
    sub: '把标志、标准色、字体与辅助图形整理成一套能落地的规范，让门店、物料与线上保持同一张脸。',
    points: [
      '先确认标志在不同底色、不同尺寸下的可用版本，再谈规范',
      '标准色给出 CMYK 与 RGB 两组数值，印刷与屏幕各用一套',
      '字体、间距、最小使用尺寸写清楚，避免执行时各自发挥',
    ],
    spec: [['交付内容', '标志规范 / 色彩规范 / 字体规范 / 应用示例'], ['文件格式', 'AI / PDF / PNG / JPG'], ['常规周期', '7–15 个工作日，视应用项数量'], ['适用对象', '新开门店、连锁品牌、需要统一形象的企业']],
    steps: ['沟通与资料收集：现有标志、门店照片、常用物料', '规范梳理：色彩、字体、组合与禁用示例', '应用延展：门头、名片、包装、线上头像等场景', '交付与交接：源文件、导出文件与使用说明'],
    faq: [['没有标志可以做 VI 吗？', '可以。先做标志设计，再进入规范整理，两块工作分开报价。'], ['VI 一定要做很厚一本吗？', '不必。按实际应用场景定页数，常用场景做细，不常用的留原则。'], ['色彩数值为什么有两套？', '印刷用 CMYK，屏幕用 RGB/HEX，两者不能互相换算得到完全一致的效果。'], ['后续新增物料怎么办？', '按已有规范延展即可；新增品类较多时可另做补充页。']],
    siblings: [['packaging-design.html', '包装设计'], ['space-signage.html', '空间导视'], ['event-material.html', '活动物料'], ['design.html', '平面设计总览']],
  },
  {
    slug: 'packaging-design', name: '包装设计', parent: 'design.html', parentName: '平面设计',
    key: '/hyk/', page: 'design',
    sub: '从结构到画面，把盒子、袋子、标签做成能上机印刷的文件，减少打样来回。',
    points: [
      '先定结构与材质，再定画面，避免画面做完发现尺寸不符',
      '刀模、出血、专色与工艺标注一次给全',
      '文字信息按食品、化妆品等品类要求预留位置',
    ],
    spec: [['交付内容', '刀模文件 / 画面文件 / 工艺标注 / 效果图'], ['常用材质', '白卡、牛皮纸、瓦楞、PET、铝箔'], ['常规周期', '5–12 个工作日'], ['起订参考', '按印刷厂起订量，通常 500–1000 起']],
    steps: ['需求与结构确认：用途、容量、运输方式', '刀模与画面设计：尺寸、图文、色彩', '打样确认：材质、颜色、工艺手感', '批量印刷与后道：覆膜、烫金、击凸、裱糊'],
    faq: [['没有刀模能做设计吗？', '可以按常规盒型先建刀模，量产后由印刷厂复核。'], ['颜色如何尽量准确？', '提供色样或 Pantone 号，并在打样阶段确认。'], ['小批量能做吗？', '可以数码印刷小批量，成本与工艺选择会有差异。'], ['包装上的文字有要求吗？', '食品、化妆品等品类有标签规范，建议按品类核对后再定稿。']],
    siblings: [['vi-design.html', 'VI 设计'], ['space-signage.html', '空间导视'], ['print.html', '彩色印刷'], ['design.html', '平面设计总览']],
  },
  {
    slug: 'space-signage', name: '空间导视', parent: 'design.html', parentName: '平面设计',
    key: '/bszz/', page: 'design',
    sub: '按人的行走路径布点：从入口、楼层、区域到房门，让人不用问路也能找到。',
    points: [
      '先画路径再布点，标识数量由路径决定，不由墙面决定',
      '信息分级：一级指路、二级分区、三级房门',
      '安装高度与视线角度统一，远看近看都清楚',
    ],
    spec: [['交付内容', '导视规划图 / 标识清单 / 版面设计 / 安装节点'], ['常用材质', '亚克力、铝板、不锈钢、PVC'], ['常规周期', '10–20 个工作日'], ['适用场景', '写字楼、园区、商场、医院、学校']],
    steps: ['现场踏勘与路径梳理', '分级与布点：入口、电梯厅、楼层、分区', '版面与结构设计：字号、色彩、材质', '制作安装与验收：高度、平整、夜间可视'],
    faq: [['老楼改造能做吗？', '可以，先按现状墙面与管线条件调整布点。'], ['标识越多越好吗？', '不是。按路径需要布点，过多反而干扰判断。'], ['夜间需要发光吗？', '安全类标识建议常亮或蓄光，其余按运营需要选择。'], ['可以先做一层试点吗？', '可以，试点后再批量，减少返工。']],
    siblings: [['ss-guide.html', '导向标识'], ['ss-floor.html', '楼层牌与门牌'], ['ss-plaque.html', '牌匾标识'], ['signsystem.html', '标识标牌总览']],
  },
  {
    slug: 'event-material', name: '活动物料', parent: 'design.html', parentName: '平面设计',
    key: '/yscm/', page: 'design',
    sub: '海报、展架、背景板、桌卡、手提袋，一次活动需要的物料按清单配齐。',
    points: [
      '先出物料清单与尺寸表，再统一视觉',
      '同一活动的主视觉要能适配竖版、横版与方形',
      '按使用时间倒排：印刷、制作、进场各留缓冲',
    ],
    spec: [['常见物料', '海报 / 展架 / 背景板 / 桌卡 / 胸牌 / 手提袋'], ['交付内容', '主视觉 / 各尺寸延展 / 制作文件'], ['常规周期', '3–7 个工作日'], ['加急说明', '加急视排产情况，需提前确认']],
    steps: ['活动信息确认：时间、地点、主题、参与人群', '主视觉设计：一版多尺寸延展', '物料清单与制作：材质、工艺、数量', '现场核对：尺寸、颜色、数量与摆放'],
    faq: [['只做一张主视觉可以吗？', '可以，后续按需延展其他尺寸。'], ['临时加物料来得及吗？', '小批量数码输出通常较快，需先确认排产。'], ['背景板尺寸怎么定？', '按场地宽度与层高定，预留安装与检修空间。'], ['物料能重复使用吗？', '展架、背景板骨架可复用，画面按活动更换。']],
    siblings: [['vi-design.html', 'VI 设计'], ['packaging-design.html', '包装设计'], ['events.html', '活动策划总览'], ['print.html', '彩色印刷']],
  },
  {
    slug: 'web-build', name: '网站建设', parent: 'digital.html', parentName: '网络营销',
    key: '/wzjs/', page: 'digital',
    sub: '企业官网从结构、内容到上线：栏目清晰、手机端可读、后台能自己改。',
    points: [
      '先定栏目与页面清单，再谈设计与开发',
      '手机端优先：字号、按钮大小、图片体积都要控',
      '保留后台编辑能力，日常改文字不用找开发',
    ],
    spec: [['交付内容', '栏目结构 / 设计稿 / 前后端 / 备案协助'], ['适配', 'PC、平板、手机三端响应式'], ['常规周期', '15–30 个工作日'], ['后续维护', '可选年度维护，含备份与安全巡检']],
    steps: ['需求与栏目梳理：目标客户、核心信息', '设计与确认：首页与内页模板', '开发与内容录入：产品、案例、资讯', '上线与备案：域名解析、证书、ICP 备案'],
    faq: [['需要自己准备文案吗？', '建议提供基础资料，我们按栏目结构整理成稿。'], ['能不能自己改内容？', '可以，后台支持文字与图片编辑。'], ['一定要备案吗？', '使用国内服务器对外访问需要 ICP 备案。'], ['已有网站能改版吗？', '可以，保留原内容重新设计结构。']],
    siblings: [['mini-program.html', '小程序'], ['wechat-oa.html', '公众号'], ['short-video.html', '短视频运营'], ['digital.html', '网络营销总览']],
  },
  {
    slug: 'mini-program', name: '小程序', parent: 'digital.html', parentName: '网络营销',
    key: '/wlyx/', page: 'digital',
    sub: '点单、预约、会员、展示，按业务需要选功能，不做用不上的模块。',
    points: [
      '先列功能清单，再评估开发量与后续维护',
      '涉及支付与会员，需按平台规则完成资质与审核',
      '内容与图片由商家维护，减少上线后频繁改版',
    ],
    spec: [['常见类型', '展示型 / 预约型 / 点单型 / 会员型'], ['交付内容', '功能清单 / 界面设计 / 开发上线'], ['常规周期', '20–40 个工作日'], ['资质说明', '按微信平台要求提交主体与类目资质']],
    steps: ['功能梳理与报价：按模块确认范围', '界面设计与确认', '开发与联调：支付、消息、数据', '提交审核与上线：版本发布、基础培训'],
    faq: [['没有营业执照能做吗？', '部分类目支持个人主体，具体以平台规则为准。'], ['能不能先做一个简单版？', '可以，先上线核心功能，后续迭代。'], ['支付怎么开通？', '需商户主体申请支付能力并完成签约。'], ['后期改功能贵吗？', '按改动量评估，建议上线前把清单定清楚。']],
    siblings: [['web-build.html', '网站建设'], ['wechat-oa.html', '公众号'], ['short-video.html', '短视频运营'], ['digital.html', '网络营销总览']],
  },
  {
    slug: 'wechat-oa', name: '公众号', parent: 'digital.html', parentName: '网络营销',
    key: '/gzhdj/', page: 'digital',
    sub: '认证、菜单、自动回复与内容排版，把公众号做成能承接咨询的入口。',
    points: [
      '先定账号定位：展示、服务还是内容',
      '菜单承接高频需求：地址、报价、预约、售后',
      '排版模板统一，减少每次推文的重复劳动',
    ],
    spec: [['服务内容', '账号认证 / 菜单配置 / 自动回复 / 排版模板'], ['交付内容', '配置清单 / 模板文件 / 操作说明'], ['常规周期', '3–7 个工作日'], ['内容说明', '推文内容由商家提供或另议代运营']],
    steps: ['定位与栏目规划', '认证与基础配置：头像、简介、菜单', '自动回复与关键词设置', '排版模板与交接培训'],
    faq: [['认证需要什么材料？', '主体证件、对公信息与管理员信息，按平台要求提交。'], ['可以代写推文吗？', '可以另议内容服务，按篇或按月计费。'], ['菜单能放小程序吗？', '可以关联已上线的小程序。'], ['粉丝能买吗？', '不做这类服务，也不建议购买。']],
    siblings: [['web-build.html', '网站建设'], ['mini-program.html', '小程序'], ['short-video.html', '短视频运营'], ['digital.html', '网络营销总览']],
  },
  {
    slug: 'short-video', name: '短视频运营', parent: 'digital.html', parentName: '网络营销',
    key: '/dyjzdj/', page: 'digital',
    sub: '脚本、拍摄、剪辑与发布节奏，按门店实际场景拍，不摆拍不夸大。',
    points: [
      '先定内容方向：探店视角、工艺过程、客户问答',
      '拍摄按脚本走，减少现场临时发挥',
      '发布节奏稳定比一次爆量更可持续',
    ],
    spec: [['服务内容', '选题 / 脚本 / 拍摄 / 剪辑 / 发布建议'], ['成片规格', '竖版 9:16，常规 15–60 秒'], ['常规周期', '单条 3–5 个工作日'], ['素材说明', '拍摄场地与出镜人员由商家协调']],
    steps: ['选题与账号定位', '脚本与分镜确认', '集中拍摄：门店、工艺、成品', '剪辑与发布：标题、封面、节奏复盘'],
    faq: [['必须出镜吗？', '不一定，可用工艺过程与成品画面为主。'], ['能保证播放量吗？', '不能。平台推荐受多重因素影响，只对内容质量负责。'], ['一次拍多少条合适？', '按门店可拍素材定，通常一次拍 3–5 条更高效。'], ['可以只做剪辑吗？', '可以，需提供原始素材。']],
    siblings: [['web-build.html', '网站建设'], ['wechat-oa.html', '公众号'], ['mini-program.html', '小程序'], ['digital.html', '网络营销总览']],
  },
  {
    slug: 'opening-event', name: '开业活动', parent: 'events.html', parentName: '活动策划',
    key: '/yscm/', page: 'events',
    sub: '开业当天的流程、物料、人员与动线，先排时间表，再排预算。',
    points: [
      '先定开业日期与审批条件，再定规模',
      '流程表精确到半小时，谁在什么位置做什么',
      '物料按进场时间倒排，避免当天等货',
    ],
    spec: [['服务内容', '流程策划 / 物料清单 / 现场执行 / 复盘'], ['常见物料', '拱门、地毯、花篮、背景板、指引牌'], ['常规周期', '7–15 个工作日筹备'], ['场地说明', '外摆与占道需按属地管理要求报备']],
    steps: ['目标与预算确认：客流、传播、转化', '流程与物料方案：时间表、清单、责任人', '制作与彩排：物料进场、动线走场', '当天执行与复盘：签到、引导、收尾'],
    faq: [['下雨怎么办？', '准备室内备选动线与雨具，提前看天气。'], ['需要报备吗？', '涉及外摆、占道、音响的，按属地要求办理。'], ['花篮要多少个？', '按门口宽度与动线定，过多反而阻挡通道。'], ['活动后有什么交付？', '提供执行记录与复盘建议。']],
    siblings: [['brand-launch.html', '品牌发布'], ['anniversary.html', '周年庆'], ['on-site-execution.html', '现场执行'], ['events.html', '活动策划总览']],
  },
  {
    slug: 'brand-launch', name: '品牌发布', parent: 'events.html', parentName: '活动策划',
    key: '/pages_35/', page: 'events',
    sub: '新品或新品牌对外露出的那场活动：场地、视觉、流程与传播节奏一起排。',
    points: [
      '发布内容先定，再定形式与场地',
      '主视觉要能适配背景板、邀请函与线上图',
      '媒体与嘉宾接待分开安排，现场不乱',
    ],
    spec: [['服务内容', '主题策划 / 视觉设计 / 场地布置 / 流程执行'], ['常见形式', '线下发布 / 门店首发 / 线上直播'], ['常规周期', '15–30 个工作日'], ['场地说明', '酒店、园区、门店均可，按人数选']],
    steps: ['目标与人群确认', '主题与视觉：主画面、邀请函、导视', '场地与流程：搭建、彩排、接待', '执行与传播：现场记录、内容分发'],
    faq: [['小品牌需要开发布会吗？', '不一定，门店首发或线上发布也能达到目的。'], ['能只做视觉部分吗？', '可以，按设计项单独报价。'], ['直播需要额外设备吗？', '需要网络、机位与收音，按场地条件配置。'], ['邀请函怎么发？', '电子邀请函为主，重要嘉宾可另配纸质。']],
    siblings: [['opening-event.html', '开业活动'], ['anniversary.html', '周年庆'], ['on-site-execution.html', '现场执行'], ['events.html', '活动策划总览']],
  },
  {
    slug: 'anniversary', name: '周年庆', parent: 'events.html', parentName: '活动策划',
    key: '/hyk/', page: 'events',
    sub: '把一年的经营成果讲清楚：答谢、优惠、内容回顾，三件事各有各的做法。',
    points: [
      '先定这场活动要感谢谁、要留下谁',
      '优惠力度与规则写清楚，避免现场解释不清',
      '往期素材提前整理，现场才有内容可讲',
    ],
    spec: [['服务内容', '主题策划 / 物料设计 / 现场布置 / 内容整理'], ['常见物料', '背景板、签到墙、伴手礼、优惠券'], ['常规周期', '10–20 个工作日'], ['规则说明', '优惠规则需提前公示，避免歧义']],
    steps: ['目标与人群：老客、会员、合作方', '主题与物料：视觉、签到、伴手礼', '内容整理：年度案例、数据、照片', '执行与回访：现场、券核销、后续触达'],
    faq: [['一定要做促销吗？', '不一定，答谢型活动也可以只做内容与体验。'], ['伴手礼预算怎么定？', '按人数与单价倒推，预留 10% 余量。'], ['优惠券怎么核销？', '可用小程序或纸质券，需提前定规则。'], ['能结合开业一起做吗？', '可以，但主题与流程要分开设计。']],
    siblings: [['opening-event.html', '开业活动'], ['brand-launch.html', '品牌发布'], ['on-site-execution.html', '现场执行'], ['events.html', '活动策划总览']],
  },
  {
    slug: 'on-site-execution', name: '现场执行', parent: 'events.html', parentName: '活动策划',
    key: '/xchc/', page: 'events',
    sub: '搭建、进场、彩排、当天值守与撤场，按时间表把人、货、点位对上。',
    points: [
      '执行清单写到点位与责任人，不靠口头交接',
      '进场时间按物业要求申请，留出卸货与搭建余量',
      '当天设一个总协调，所有问题汇总到一处',
    ],
    spec: [['服务内容', '进场协调 / 搭建监理 / 当天值守 / 撤场'], ['人员配置', '按活动规模配 2–8 人'], ['时间说明', '按场地档期，通常提前 1 天进场'], ['安全说明', '用电、登高、临街作业按规范执行']],
    steps: ['场地条件确认：用电、卸货、限高', '执行清单与分工：点位、责任人、时间', '进场搭建与彩排', '当天值守与撤场验收'],
    faq: [['只做当天执行可以吗？', '可以，需提前提供流程表与物料清单。'], ['搭建是谁做？', '可由我们统筹制作方，也可只做监理。'], ['临时改流程怎么办？', '现场由总协调统一调整并同步各点位。'], ['撤场当天完成吗？', '按场地档期，通常当天撤完并恢复原状。']],
    siblings: [['opening-event.html', '开业活动'], ['brand-launch.html', '品牌发布'], ['anniversary.html', '周年庆'], ['events.html', '活动策划总览']],
  },
];

const shell = o => `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${o.name} - 舜王广告 - 成都舜王科技有限公司综合业务部</title>
<meta name="description" content="${o.sub.replace(/"/g, '')}">
<meta name="keywords" content="${o.name},${o.parentName},成都广告,舜王广告">
<link rel="stylesheet" href="css/style.css">
</head>
<body data-page="${o.page}">
<!--#HEAD-->
<main>

<section class="phero phero--leaf">
  <div class="phero__bg" style="background-image:url('${o.bg}')"></div>
  <div class="phero__scrim"></div>
  <div class="wrap">
    <div class="crumbs"><a href="index.html">网站首页</a><i>／</i><a href="services.html">业务板块</a><i>／</i><a href="${o.parent}">${o.parentName}</a><i>／</i><span>${o.name}</span></div>
    <h1>${o.name}</h1>
    <p class="phero__sub">${o.sub}</p>
    <div class="phero__meta"><span><a href="${o.parent}">${o.parentName}总览</a></span><span><a href="cases.html">看同类案例</a></span><span><a href="contact.html">预约沟通</a></span></div>
  </div>
</section>

<section class="psec psec--cream">
  <div class="wrap cols">
    <div class="prose reveal">
      <p class="kicker">做法与要点</p>
      <h2>${o.name}<span>怎么做更稳</span></h2>
      <p class="lead">${o.sub}</p>
      <ul class="hl-list">
        ${o.points.map(p => `<li>${p}</li>`).join('\n        ')}
      </ul>
      <table class="spec">
        <caption>交付与周期参考</caption>
        <tbody>
          ${o.spec.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('\n          ')}
        </tbody>
      </table>
      <p class="note">以上为常规做法与周期参考，具体以现场条件、材质与排产确认后为准。</p>
    </div>
    <aside class="aside reveal">
      <div class="acard">
        <h4>所属栏目</h4>
        <ul>
          <li><a href="${o.parent}">${o.parentName}总览 →</a></li>
          <li><a href="cases.html">同类案例 →</a></li>
          <li><a href="process.html">服务流程 →</a></li>
          <li><a href="after-sales.html">售后与质保 →</a></li>
        </ul>
      </div>
      <div class="acard">
        <h4>工艺示意</h4>
        <img src="${o.gal[0]}" alt="${o.name}示意" loading="lazy" style="width:100%;height:auto;display:block">
      </div>
    </aside>
  </div>
</section>

<section class="psec psec--cream2">
  <div class="wrap">
    <div class="sec-title reveal"><span class="kicker">流程</span><h2>四步<span>交付</span></h2></div>
    <div class="steps reveal">
      ${o.steps.map((s, i) => `<div class="step"><span class="step__no">0${i + 1}</span><h3>${s.split('：')[0]}</h3><p>${s.split('：')[1] || s}</p></div>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="psec">
  <div class="wrap">
    <div class="sec-title reveal"><span class="kicker">图库</span><h2>效果<span>示意</span></h2></div>
    <div class="gal reveal">
      ${o.gal.map((u, i) => `<figure><img src="${u}" alt="${o.name}示意 ${i + 1}" loading="lazy"><figcaption>示意 ${i + 1}<SPAN>REF</SPAN></figcaption></figure>`).join('\n      ')}
    </div>
    <p class="note">图片为工艺与效果示意，品牌名称与标识归权利人所有，不代表合作关系。</p>
  </div>
</section>

<section class="psec psec--cream">
  <div class="wrap">
    <div class="sec-title reveal"><span class="kicker">常见问题</span><h2>先问<span>再定</span></h2></div>
    <div class="faq reveal">
      ${o.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="psec psec--cream2">
  <div class="wrap">
    <div class="sec-title reveal"><span class="kicker">相关细分</span><h2>同一栏目<span>的其他项目</span></h2></div>
    <div class="tiles reveal">
      ${o.siblings.map(([h, n]) => `<a class="tile" href="${h}"><h3>${n}</h3><p>查看做法与交付 →</p></a>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="ctaband">
  <div class="wrap">
    <h3>${o.name}想<span>先问问</span>？</h3>
    <p>把需求、场地与时间说清楚，先给方案与预算区间，再约现场。</p>
    <div class="ctaband__btns"><a class="btn btn--gold" href="tel:4009990004">400-999-0004</a><a class="btn btn--line" href="contact.html">留言 / 到店</a></div>
  </div>
</section>
</main>
<!--#FOOT-->
<script src="js/main.js"></script>
</body>
</html>
`;

let count = 0;
for (const o of P) {
  o.bg = pick(o.key, 1)[0];
  o.gal = pick(o.key, 4);
  fs.writeFileSync(path.join(PAGES, o.slug + '.html'), shell(o), 'utf8');
  count++;
}
console.log('generated:', count);


