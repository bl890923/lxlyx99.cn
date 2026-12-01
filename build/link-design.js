/* 把 12 个新落地页接入父栏目页与首页标签 */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const PAGES = path.join(__dirname, 'pages');

const GROUPS = {
  'design.html': [
    ['vi-design.html', 'VI 设计'],
    ['packaging-design.html', '包装设计'],
    ['space-signage.html', '空间导视'],
    ['event-material.html', '活动物料'],
  ],
  'digital.html': [
    ['web-build.html', '网站建设'],
    ['mini-program.html', '小程序'],
    ['wechat-oa.html', '公众号'],
    ['short-video.html', '短视频运营'],
    ['video.html', '影视宣传片'],
  ],
  'events.html': [
    ['opening-event.html', '开业活动'],
    ['brand-launch.html', '品牌发布'],
    ['anniversary.html', '周年庆'],
    ['on-site-execution.html', '现场执行'],
  ],
};

for (const [file, items] of Object.entries(GROUPS)) {
  const p = path.join(PAGES, file);
  let s = fs.readFileSync(p, 'utf8');
  if (s.includes('data-subgroup')) { console.log(file, 'skip (already)'); continue; }
  const block = `
<section class="psec psec--cream2" data-subgroup>
  <div class="wrap">
    <div class="sec-title reveal"><span class="kicker">细分项目</span><h2>同一栏目<span>的其他项目</span></h2></div>
    <div class="tiles reveal">
      ${items.map(([h, n]) => `<a class="tile" href="${h}"><h3>${n}</h3><p>查看做法与交付 →</p></a>`).join('\n      ')}
    </div>
  </div>
</section>

`;
  const i = s.lastIndexOf('<section class="ctaband"');
  s = s.slice(0, i) + block + s.slice(i);
  fs.writeFileSync(p, s, 'utf8');
  console.log(file, 'tiles +', items.length);
}

// 首页标签指向新页
let idx = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const MAP = {
  'VI 设计': 'vi-design.html', '包装设计': 'packaging-design.html',
  '空间导视': 'space-signage.html', '活动物料': 'event-material.html',
  '网站建设': 'web-build.html', '小程序': 'mini-program.html',
  '公众号': 'wechat-oa.html', '短视频运营': 'short-video.html',
  '400 电话': 'tel400.html', '开业活动': 'opening-event.html',
  '品牌发布': 'brand-launch.html', '周年庆': 'anniversary.html',
  '现场执行': 'on-site-execution.html',
};
for (const [name, href] of Object.entries(MAP)) {
  idx = idx.replace(new RegExp(`<a class="taglink" href="[^"]+">${name}</a>`, 'g'), `<a class="taglink" href="${href}">${name}</a>`);
}
fs.writeFileSync(path.join(ROOT, 'index.html'), idx, 'utf8');
console.log('home tags relinked');
