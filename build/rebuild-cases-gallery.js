/* 案例页图库：每类统一 6 张，补齐图改用对应栏目的老站实拍，避免串图 */
const fs = require('fs');
const path = require('path');
const p = path.join(__dirname, 'pages', 'cases.html');
let s = fs.readFileSync(p, 'utf8');
const img = JSON.parse(fs.readFileSync(path.join(__dirname, 'imgmap.json'), 'utf8'));

const KEYS = [['/mtzp/','/xchc/'], ['/xxq/'], ['/fgz/','/jsz/'], ['/dxzz/'], ['/lhgc/','/jzlh/'], ['/bgjys/'], ['/pbzz/'], ['/stdzz/']];
const CAPS = [
  ['门头 · 另一案例', '门头 · 夜间效果'],
  ['前台 · 另一案例', '前台 · 材质近景'],
  ['字牌 · 另一案例', '字牌 · 灯光效果'],
  ['灯箱 · 另一案例', '灯箱 · 夜间效果'],
  ['亮化 · 另一案例', '亮化 · 夜间效果'],
  ['印刷 · 另一案例', '印刷 · 成品细节'],
  ['牌匾 · 另一案例', '牌匾 · 细节'],
  ['现场 · 另一案例', '现场 · 完工效果'],
];

const used = new Set([...s.matchAll(/src="(https:[^"]+)"/g)].map(m => m[1]));

for (let i = 1; i <= 8; i++) {
  const st = s.indexOf(`id="c${i}"`);
  const en = i < 8 ? s.indexOf(`id="c${i + 1}"`) : s.length;
  const seg = s.slice(st, en);
  const figs = [...seg.matchAll(/<figure[\s\S]*?<\/figure>/g)].map(m => m[0]);
  if (!figs.length) continue;

  // 保留前 4 张原始图
  const keep = figs.slice(0, 4).join('\n      ');
  const pool = KEYS[i - 1].flatMap(k => (img[k] || [])).filter(u => !used.has(u));
  let add = '';
  for (let k = 0; k < 2 && k < pool.length; k++) {
    const u = pool[k];
    used.add(u);
    add += `\n      <figure><img src="${u}" alt="案例实拍" loading="lazy"><figcaption>${CAPS[i - 1][k]}<SPAN>CASE</SPAN></figcaption></figure>`;
  }
  const newBlock = `<div class="gal${seg.match(/class="(gal[^"]*)"/)[1].replace(/^gal/, '')}"` +
    seg.slice(seg.indexOf('class="gal'), seg.indexOf('>', seg.indexOf('class="gal')) + 1).replace(/^[^>]*>/, '>') +
    '\n      ' + keep + add + '\n    </div>';
  // 用图库整段替换：从 <div class="gal... 到对应的 </div>
  const gStart = seg.indexOf('<div class="gal');
  const gEnd = seg.indexOf('</div>', seg.indexOf('</figure>'));
  const header = seg.slice(gStart, seg.indexOf('>', gStart) + 1);
  const rest = seg.slice(gEnd + 6);
  const rebuilt = header + '\n      ' + keep + add + '\n    </div>' + rest;
  s = s.slice(0, st) + seg.slice(0, gStart) + rebuilt + s.slice(en);
}
fs.writeFileSync(p, s, 'utf8');
console.log('galleries rebuilt to 6 with matched keys');

