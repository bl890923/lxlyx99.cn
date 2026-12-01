/* 案例页每个分类补齐到 6 张（用老站未用过的实拍图，避免重复） */
const fs = require('fs');
const path = require('path');
const p = path.join(__dirname, 'pages', 'cases.html');
let s = fs.readFileSync(p, 'utf8');
const img = JSON.parse(fs.readFileSync(path.join(__dirname, 'imgmap.json'), 'utf8'));

const keys = ['/mtzp/', '/xchc/', '/fgz/', '/bsbp/', '/lhgc/', '/yscm/', '/pbzz/', '/stdzz/'];
const caps = ['现场实拍', '成品细节', '制作过程', '完工效果', '夜间效果', '材质近景', '安装现场', '客户验收'];

const used = new Set([...s.matchAll(/src="(https:[^"]+)"/g)].map(m => m[1]));

const gals = [...s.matchAll(/<div class="gal reveal">[\s\S]*?<\/div>/g)];
gals.forEach((m, idx) => {
  let block = m[0];
  const n = (block.match(/<figure/g) || []).length;
  if (n >= 6) return;
  const pool = (img[keys[idx]] || []).filter(u => !used.has(u));
  let add = '';
  for (let i = 0; i < 6 - n && i < pool.length; i++) {
    const u = pool[i];
    used.add(u);
    add += `\n      <figure><img src="${u}" alt="案例实拍" loading="lazy"><figcaption>${caps[i % caps.length]}<SPAN>CASE</SPAN></figcaption></figure>`;
  }
  if (add) {
    const nb = block.replace(/\s*<\/div>$/, add + '\n    </div>');
    s = s.replace(block, nb);
  }
});
fs.writeFileSync(p, s, 'utf8');
console.log('cases topped to 6 per category');
