/* 把老站实拍图铺到首页与各栏目页（保留 img.shunking.cn 远程链接） */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const IMG = u => `https://img.shunking.cn/cdswgg/static/upload/image/${u}`;

const SIGN = IMG('20240712/1720714683205956.jpg');
const WALL = IMG('20240709/1720459005119395.jpg');
const BOX = IMG('20240708/1720453717224009.jpg');
const LIGHT = IMG('20240709/1720456622116851.jpg');
const PRINT = IMG('20240712/1720717886136850.jpg');
const STORE = IMG('20240220/1708411335877785.jpg');
const BAND = IMG('20240712/1720714608508396.jpg');
const METAL = IMG('20240709/1720457078199034.jpg');
const DOOR2 = IMG('20240712/1720714459392388.jpg');

const replaceBg = (file, url) => {
  const p = path.join(ROOT, file);
  let s = fs.readFileSync(p, 'utf8');
  s = s.replace(/background-image:url\('assets\/[^']+'\)/, `background-image:url('${url}')`);
  fs.writeFileSync(p, s, 'utf8');
};

// 首页六张案例图改老站实拍
{
  const p = path.join(ROOT, 'index.html');
  let s = fs.readFileSync(p, 'utf8');
  const map = {
    'assets/case-door.jpg': [SIGN, '门头招牌现场实拍'],
    'assets/case-wall.jpg': [WALL, '前台形象墙现场实拍'],
    'assets/case-box.jpg': [BOX, '户外灯箱现场实拍'],
    'assets/cn-lianghua.jpg': [LIGHT, '楼体亮化夜间实拍'],
    'assets/cn-print.jpg': [PRINT, '印刷物料实拍'],
    'assets/case-workshop.jpg': [STORE, '门店与制作现场实拍'],
  };
  for (const [local, [remote, alt]] of Object.entries(map)) {
    s = s.replace(new RegExp(`src="${local}" alt="[^"]*"`, 'g'), `src="${remote}" alt="${alt}"`);
  }
  s = s.replace('<strong>字牌装配 · 制作现场</strong>', '<strong>门店现场 · 制作与安装</strong>');
  fs.writeFileSync(p, s, 'utf8');
  console.log('index case imgs -> remote:', (s.match(/img\.shunking\.cn/g) || []).length);
}

// 栏目页英雄背景换实拍
replaceBg('services.html', SIGN);
replaceBg('about.html', WALL);
replaceBg('news.html', PRINT);
replaceBg('partners.html', LIGHT);
replaceBg('contact.html', DOOR2);

// 图片带：栏目页与新闻页
const strip = (title, kicker, imgs) => `
<section class="psec">
  <div class="wrap">
    <div class="sec-title reveal"><span class="kicker">${kicker}</span><h2>${title}</h2></div>
    <div class="gal reveal">
${imgs.map(([u, c]) => `      <figure><img src="${u}" alt="${c}" loading="lazy"><figcaption>${c}<SPAN>实拍</SPAN></figcaption></figure>`).join('\n')}
    </div>
    <p class="note">以上为本站项目与制作现场实拍，品牌名称与标识归权利人所有，仅作工艺说明。</p>
  </div>
</section>

`;

const insertAfterHero = (file, block) => {
  const p = path.join(ROOT, file);
  let s = fs.readFileSync(p, 'utf8');
  if (s.includes('data-photos')) return;
  const i = s.indexOf('</section>', s.indexOf('class="phero'));
  const at = i + 10;
  s = s.slice(0, at) + '\n' + block.replace('<section class="psec">', '<section class="psec" data-photos>') + s.slice(at);
  fs.writeFileSync(p, s, 'utf8');
};

insertAfterHero('services.html', strip('六个板块<span>都在做</span>', '现场实拍', [
  [SIGN, '门头招牌'], [BAND, '灯箱门头与灯带'], [WALL, '前台形象墙'],
  [BOX, '户外灯箱'], [LIGHT, '楼体亮化'], [PRINT, '画册印刷'],
]));

insertAfterHero('about.html', strip('门店与<span>制作现场</span>', '关于我们', [
  [STORE, '门店现场'], [METAL, '金属字制作'], [WALL, '形象墙安装'],
]));

insertAfterHero('news.html', strip('现场与<span>成品</span>', '图集', [
  [SIGN, '门头'], [WALL, '形象墙'], [BOX, '灯箱'], [PRINT, '印刷'],
]));

// 联系页门店图换实拍
{
  const p = path.join(ROOT, 'contact.html');
  let s = fs.readFileSync(p, 'utf8');
  s = s.replace(/src="assets\/case-workshop\.jpg" alt="[^"]*"/, `src="${STORE}" alt="门店与制作现场实拍"`);
  fs.writeFileSync(p, s, 'utf8');
}

console.log('done');
