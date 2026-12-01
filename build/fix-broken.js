/* 修复首页业务卡片嵌套 a 标签导致的错版；清理 </html> 之后的游离内容 */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');

// 1) 首页业务卡片：a.svc > a.taglink 非法嵌套 → 改为 div.svc + h3 链接
let idx = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
idx = idx.replace(/<a class="svc reveal" href="([^"]+)">([\s\S]*?)<\/a>/g, (m, href, inner) => {
  const h3 = inner.match(/<h3>([\s\S]*?)<\/h3>/);
  const withTitle = h3 ? inner.replace(h3[0], `<h3><a href="${href}">${h3[1]}</a></h3>`) : inner;
  return `<div class="svc reveal">${withTitle}</div>`;
});
fs.writeFileSync(path.join(ROOT, 'index.html'), idx, 'utf8');
console.log('svc fixed:', (idx.match(/<div class="svc reveal">/g) || []).length);

// 2) 全站清理 </html> 之后的游离 HTML
const files = fs.readdirSync(ROOT).filter(f => f.endsWith('.html'));
const strays = [];
for (const f of files) {
  const p = path.join(ROOT, f);
  let s = fs.readFileSync(p, 'utf8');
  const i = s.lastIndexOf('</html>');
  if (i < 0) continue;
  const rest = s.slice(i + 7);
  if (rest.trim()) {
    strays.push(f);
    s = s.slice(0, i + 7) + '\n';
    fs.writeFileSync(p, s, 'utf8');
  }
}
console.log('strays cleaned:', strays.join(', ') || 'none');
