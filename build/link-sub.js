/* 把子栏目链接接入父栏目页、首页标签、案例页、资讯页、文章页 */
const fs = require('fs');
const path = require('path');
const P = f => path.join(__dirname, 'pages', f);
const SITE = path.join(__dirname, '..');
const read = f => fs.readFileSync(P(f), 'utf8');
const write = (f, s) => fs.writeFileSync(P(f), s, 'utf8');
const log = [];

/* 1) 父栏目页插入“细分项目”区块 */
const LEAVES = {
  'sign.html': [['sign-alu', '铝塑板门头'], ['sign-aluminum', '铝板门头'], ['sign-lightband', '灯箱门头与灯带'], ['sign-renew', '旧门头翻新']],
  'letters.html': [['letters-resin', '树脂发光字'], ['letters-edge', '无边发光字'], ['letters-mini', '迷你发光字'], ['letters-back', '背光字'], ['letters-exposed', '外露发光字']],
  'metal.html': [['metal-stainless', '不锈钢字'], ['metal-titanium', '钛金字与铜字'], ['metal-crystal', '亚克力水晶字']],
  'wall.html': [['wall-reception', '前台背景墙'], ['wall-culture', '企业文化墙']],
  'lightbox.html': [['box-ultrathin', '超薄灯箱'], ['box-fabric', '拉布灯箱'], ['box-pillar', '立式导视牌'], ['box-blister', '吸塑灯箱']],
  'lighting.html': [['light-facade', '楼体亮化'], ['light-landscape', '景观与街区照明'], ['light-shopfront', '店招与门头联动亮化']],
  'signsystem.html': [['ss-guide', '导向标识'], ['ss-floor', '楼层牌与门牌'], ['ss-plaque', '牌匾制作']],
  'print.html': [['print-book', '画册与宣传册'], ['print-card', '名片印刷'], ['print-flyer', '宣传单与海报'], ['print-sticker', '不干胶标签'], ['print-bag', '手提袋与包装'], ['print-form', '票据联单与信封']],
};
for (const [file, items] of Object.entries(LEAVES)) {
  let s = read(file);
  const sec = `
<section class="psec">
  <div class="wrap">
    <div class="sec-title reveal"><span class="kicker">Sub Items</span><h2>细分项目<span>与具体做法</span></h2></div>
    <div class="tiles">
${items.map(([slug, name]) => `      <article class="tile reveal"><h3><a href="${slug}.html">${name}</h3><p>单独成页：做法、材料参数、工艺环节与常见问题。</p><a class="svc-more" href="${slug}.html">查看详情 →</a></article>`).join('\n')}
    </div>
  </div>
</section>

`;
  const pos = s.lastIndexOf('<section class="ctaband">');
  if (pos < 0) { log.push('no cta in ' + file); continue; }
  s = s.slice(0, pos) + sec + s.slice(pos);
  write(file, s);
  log.push(file + ' +' + items.length + ' 子项');
}

/* 2) 首页标签文字变链接 */
const TAGMAP = {
  '门头招牌': 'sign.html', '发光字': 'letters.html', '形象墙': 'wall.html', '灯箱': 'lightbox.html',
  '标识标牌': 'signsystem.html', '亮化': 'lighting.html', '亮化工程': 'lighting.html', '彩色印刷': 'print.html',
  '印刷设计': 'print.html', '平面设计': 'design.html', '网络营销': 'digital.html', '活动策划': 'events.html',
  '树脂字': 'letters-resin.html', '无边字': 'letters-edge.html', '迷你字': 'letters-mini.html', '背光字': 'letters-back.html',
  '金属字': 'metal.html', '水晶字': 'metal-crystal.html', '灯箱门头': 'sign-lightband.html',
  '网站建设': 'digital.html', '小程序': 'digital.html', '公众号': 'digital.html', '短视频运营': 'digital.html',
  '400 电话': 'tel400.html', '开业活动': 'events.html', '品牌发布': 'events.html', '周年庆': 'events.html',
  '现场执行': 'events.html', 'VI 设计': 'design.html', '包装设计': 'design.html', '空间导视': 'design.html',
  '活动物料': 'design.html', '画册': 'print-book.html', '名片': 'print-card.html', '宣传单': 'print-flyer.html',
  '不干胶': 'print-sticker.html', '手提袋': 'print-bag.html', '纸杯': 'print-form.html',
  '楼体亮化': 'light-facade.html', '景观照明': 'light-landscape.html', '夜景设计': 'lighting.html',
  '灯光调试': 'lighting.html', '门头设计': 'sign.html', '现场量尺': 'sign.html', '金字工艺': 'sign.html',
  '店面设计': 'sign.html', '字牌装配': 'process.html', '现场安装': 'process.html', '通电调试': 'process.html',
};
let idx = fs.readFileSync(path.join(SITE, 'index.html'), 'utf8');
let count = 0;
idx = idx.replace(/<(span|em)>([^<]{2,12})<\/(span|em)>/g, (m, tag, text) => {
  const href = TAGMAP[text.trim()];
  if (!href) return m;
  count++;
  return `<a class="taglink" href="${href}">${text}</a>`;
});
fs.writeFileSync(path.join(SITE, 'index.html'), idx, 'utf8');
log.push('首页标签链接 ' + count + ' 处');

/* 3) 案例页：分类标题加链接 + 顶部加分类导航 */
let cases = read('cases.html');
let ccount = 0;
const CATLINKS = [['case-sign', '门头招牌'], ['case-letters', '发光字'], ['case-wall', '形象墙'], ['case-lightbox', '灯箱导视'], ['case-lighting', '楼体亮化'], ['case-print', '印刷物料'], ['case-plaque', '牌匾标识'], ['case-mix', '综合案例']];
cases = cases.replace(/<h2>([^<]{2,20})<span>(案例|实拍|做法)[^<]*<\/span><\/h2>/g, (m, name) => {
  const hit = CATLINKS.find(c => name.includes(c[1]) || c[1].includes(name.replace(/[^\u4e00-\u9fa5]/g, '')));
  if (!hit) return m;
  ccount++;
  return `<h2><a href="${hit[0]}.html" class="cat-link">${name}<span>案例</span></a></h2>`;
});
const nav = `
<section class="psec">
  <div class="wrap">
    <div class="anchors anchors--rich">
${CATLINKS.map(c => `      <a href="${c[0]}.html">${c[1]}</a>`).join('\n')}
    </div>
  </div>
</section>
`;
if (!cases.includes('anchors--rich')) {
  const pos = cases.indexOf('<section class="psec">');
  cases = cases.slice(0, pos) + nav + cases.slice(pos);
}
write('cases.html', cases);
log.push('案例页分类链接 ' + ccount + ' 处 + 分类导航');

/* 4) 资讯页：分类入口 */
let news = read('news.html');
if (!news.includes('news-insight.html')) {
  const chips = `
<section class="psec">
  <div class="wrap">
    <div class="anchors anchors--rich">
      <a href="news-insight.html">行业观察</a>
      <a href="news-tips.html">经验分享</a>
      <a href="news-company.html">公司动态</a>
    </div>
  </div>
</section>
`;
  const pos = news.indexOf('<section class="psec">');
  news = news.slice(0, pos) + chips + news.slice(pos);
  write('news.html', news);
  log.push('资讯页 + 分类入口');
}

/* 5) 六篇文章加文章头（标题 / 日期 / 分类 / 来源） */
const ART = {
  'news-1.html': ['门头招牌怎么做才不返工：尺寸、材质与灯光的三个前提', '2026 / 11 / 26', '行业观察', '约 5 分钟'],
  'news-2.html': ['发光字用两年就不亮了？先看这三个地方', '2026 / 11 / 20', '经验分享', '约 4 分钟'],
  'news-3.html': ['印刷文件总是出错？印前检查清单', '2026 / 11 / 15', '经验分享', '约 4 分钟'],
  'news-4.html': ['广告字怎么分类，不同环境该怎么选', '2026 / 11 / 24', '行业观察', '约 5 分钟'],
  'news-5.html': ['写字楼的标识系统怎么配：五类标识与设置位置', '2026 / 11 / 22', '行业观察', '约 5 分钟'],
  'news-6.html': ['招牌的色彩，为什么比图形更先被看见', '2026 / 11 / 18', '行业观察', '约 4 分钟'],
};
for (const [file, [t, d, cat, rt]] of Object.entries(ART)) {
  let s = read(file);
  if (s.includes('art-head')) continue;
  const head = `<div class="art-head">
        <h1>${t}</h1>
        <p class="meta"><span>${d}</span><span>${cat}</span><span>来源：舜王广告</span><span>阅读${rt}</span></p>
      </div>
      `;
  s = s.replace('<div class="prose reveal">\n', '<div class="prose reveal">\n      ' + head);
  if (!s.includes('art-head')) {
    s = s.replace(/<div class="prose reveal">\s*/, m => m + head);
  }
  write(file, s);
  log.push(file + ' + 文章头');
}

console.log(log.join('\n'));
