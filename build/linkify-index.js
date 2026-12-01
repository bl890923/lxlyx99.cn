/* 首页：把各区块卡片变成指向内页的真实链接 + 页脚错版修复 */
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const p = path.join(root, 'index.html');
let s = fs.readFileSync(p, 'utf8');
let stats = {};

// 1) 业务板块六卡 -> 对应业务内页
const svcPages = ['sign.html', 'lighting.html', 'print.html', 'design.html', 'digital.html', 'events.html'];
let i = 0;
s = s.replace(/<article class="svc reveal">([\s\S]*?)<\/article>/g, (m, body) => {
  const pg = svcPages[i++] || 'services.html';
  return '<a class="svc reveal" href="' + pg + '">' + body + '<span class="svc__more">查看详情 →</span></a>';
});
stats.svc = i;

// 2) 成功案例图 -> 成功案例页对应分类锚点
let ci = 0;
s = s.replace(/<figure class="case reveal">([\s\S]*?)<\/figure>/g, (m, body) => {
  ci++;
  const n = ((ci - 1) % 8) + 1;
  return '<a class="case reveal" href="cases.html#c' + n + '">' + body + '<span class="case__more">同类案例 →</span></a>';
});
stats.case = ci;

// 3) 服务流程六步 -> 服务流程页
let si = 0;
s = s.replace(/<div class="step reveal">([\s\S]*?)\n      <\/div>/g, (m, body) => {
  si++;
  return '<a class="step reveal" href="process.html">' + body + '\n      </a>';
});
stats.step = si;

// 4) 新闻资讯三卡 -> 三篇资讯内页
s = s.replace(/<article class="(nfeat|nrow2) reveal" data-news="(\d)"[^>]*>/g,
  (m, cls, n) => '<a class="' + cls + ' reveal" href="news-' + (Number(n) + 1) + '.html">');
const ns = s.indexOf('<!-- ===== 新闻资讯');
const ne = s.indexOf('<!-- ===== 伙伴') > 0 ? s.indexOf('<!-- ===== 伙伴') : s.indexOf('<!-- ===== 合作');
s = s.slice(0, ns) + s.slice(ns, ne).replace(/<\/article>/g, '</a>') + s.slice(ne);
stats.news = 3;

// 5) 合作伙伴 36 格 -> 合作伙伴页（一格一个链接）
let co = 0;
s = s.replace(/<div class="co"><span>([^<]*)<\/span><\/div>/g, (m, name) => {
  co++;
  return '<a class="co" href="partners.html"><span>' + name + '</span></a>';
});
stats.coop = co;

// 6) 合规：合作伙伴表述去掉“都做过”的既成事实暗示
s = s.replace('成都这些企业和品牌，<span>门头都在我们手上做过</span>',
  '成都本地的<span>常见企业与品牌类型</span>');
s = s.replace('<div class="num">36 家 · 名录</div>', '<div class="num">名录 · 行业类型示例</div>');

// 7) 服务对象六格 + 关于我们入口
s = s.replace(/<div class="plogo"><b>([^<]*)<em>([^<]*)<\/em><\/b><\/div>/g,
  (m, n, en) => '<a class="plogo" href="about.html"><b>' + n + '<em>' + en + '</em></b></a>');

// 8) 区块标题补“进入栏目”链接
s = s.replace(/(<section class="section process" id="process">[\s\S]*?<p>每个环节都有明确交付物，不满意的地方在制作前改到位。<\/p>)/,
  '$1\n      <div class="sec-more"><a href="process.html">查看完整服务流程 →</a></div>');
s = s.replace(/(<section class="section news" id="news">[\s\S]*?<small>行业知识<br>2024\.07 更新<\/small><\/div>)/,
  '$1\n      <a class="news__morelink" href="news.html">全部资讯 →</a>');

fs.writeFileSync(p, s, 'utf8');
console.log(JSON.stringify(stats));
