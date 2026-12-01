/* 在 build/pages 源页上落老站实拍图（build.js 每次都会用源页重建，必须改源） */
const fs = require('fs');
const path = require('path');
const PAGES = path.join(__dirname, 'pages');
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

const bg = (file, url) => {
  const p = path.join(PAGES, file);
  let s = fs.readFileSync(p, 'utf8');
  const before = s;
  s = s.replace(/background-image:url\('assets\/[^']+'\)/, `background-image:url('${url}')`);
  fs.writeFileSync(p, s, 'utf8');
  return before !== s;
};

const strip = (title, kicker, imgs) => `
<section class="psec" data-photos>
  <div class="wrap">
    <div class="sec-title reveal"><span class="kicker">${kicker}</span><h2>${title}</h2></div>
    <div class="gal reveal">
${imgs.map(([u, c]) => `      <figure><img src="${u}" alt="${c}" loading="lazy"><figcaption>${c}<SPAN>实拍</SPAN></figcaption></figure>`).join('\n')}
    </div>
    <p class="note">以上为本站项目与制作现场实拍，品牌名称与标识归权利人所有，仅作工艺说明。</p>
  </div>
</section>

`;

const afterHero = (file, block) => {
  const p = path.join(PAGES, file);
  let s = fs.readFileSync(p, 'utf8');
  if (s.includes('data-photos')) return 'skip';
  const pi = s.indexOf('class="phero');
  if (pi < 0) return 'no-phero';
  const i = s.indexOf('</section>', pi);
  s = s.slice(0, i + 10) + '\n' + block + s.slice(i + 10);
  fs.writeFileSync(p, s, 'utf8');
  return 'ok';
};

console.log('bg services', bg('services.html', SIGN));
console.log('bg about', bg('about.html', WALL));
console.log('bg news', bg('news.html', PRINT));
console.log('bg partners', bg('partners.html', LIGHT));
console.log('bg contact', bg('contact.html', DOOR2));

console.log('strip services', afterHero('services.html', strip('六个板块<span>都在做</span>', '现场实拍', [
  [SIGN, '门头招牌'], [BAND, '灯箱门头与灯带'], [WALL, '前台形象墙'],
  [BOX, '户外灯箱'], [LIGHT, '楼体亮化'], [PRINT, '画册印刷'],
])));
console.log('strip about', afterHero('about.html', strip('门店与<span>制作现场</span>', '关于我们', [
  [STORE, '门店现场'], [METAL, '金属字制作'], [WALL, '形象墙安装'],
])));
console.log('strip news', afterHero('news.html', strip('现场与<span>成品</span>', '图集', [
  [SIGN, '门头'], [WALL, '形象墙'], [BOX, '灯箱'], [PRINT, '印刷'],
])));

// 联系页门店图
{
  const p = path.join(PAGES, 'contact.html');
  let s = fs.readFileSync(p, 'utf8');
  s = s.replace(/src="assets\/case-workshop\.jpg" alt="[^"]*"/, `src="${STORE}" alt="门店与制作现场实拍"`);
  fs.writeFileSync(p, s, 'utf8');
}
console.log('done');
