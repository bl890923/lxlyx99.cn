/* 重新生成三个资讯分类页（修正公司动态列表数据结构） */
const fs = require('fs');
const path = require('path');
const P = f => path.join(__dirname, 'pages', f);

const phero = (bg, crumbs, h1, sub, meta) => `
<section class="phero">
  <div class="phero__bg" style="background-image:url('${bg}')"></div>
  <div class="phero__scrim"></div>
  <div class="wrap">
    <div class="crumbs">${crumbs}</div>
    <h1>${h1}</h1>
    <p>${sub}</p>
    <div class="phero__meta">${meta}</div>
  </div>
</section>`;

const shell = (opt) => `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${opt.title}</title>
<meta name="description" content="${opt.desc}">
<meta name="keywords" content="${opt.kw}">
<link rel="stylesheet" href="css/style.css">
</head>
<body data-page="news">
<!--#HEAD-->
<main>
${opt.body}
</main>
<!--#FOOT-->
<script src="js/main.js"></script>
</body>
</html>
`;

const CATS = [
  {
    slug: 'news-insight', title: '行业观察', intro: '从材料、工艺到验收，把行业里容易踩坑的地方写清楚。',
    items: [
      ['news-1.html', '门头招牌怎么做才不返工：尺寸、材质与灯光的三个前提', '2026 / 11 / 26', '量尺不准、材质选错、灯光过亮，是返工率最高的三件事。'],
      ['news-4.html', '广告字怎么分类，不同环境该怎么选', '2026 / 11 / 24', '立体字与发光字各自的家底，以及户外、商场、前台三种场景的选型顺序。'],
      ['news-5.html', '写字楼的标识系统怎么配：五类标识与设置位置', '2026 / 11 / 22', '楼层索引、楼层牌、区域房号、功能与安全标识的布点原则。'],
      ['news-6.html', '招牌的色彩，为什么比图形更先被看见', '2026 / 11 / 18', '先看周边再定主色，明度差决定能不能远读，夜间的颜色与白天不是一回事。'],
    ],
  },
  {
    slug: 'news-tips', title: '经验分享', intro: '做过的项目里总结出来的判断方法，能少走一趟就少走一趟。',
    items: [
      ['news-2.html', '发光字用两年就不亮了？先看这三个地方', '2026 / 11 / 20', '电源、防水、散热，多数“不亮”不是灯珠坏了，而是这三处没处理好。'],
      ['news-3.html', '印刷文件总是出错？印前检查清单', '2026 / 11 / 15', '出血、转曲、CMYK、分辨率、刀模与工艺标注，交稿前逐项过一遍。'],
      ['news-1.html', '门头招牌防返工：安装前要确认的两件事', '2026 / 11 / 26', '物业与属地管理要求、高空与临街作业条件，确认越早工期越稳。'],
    ],
  },
  {
    slug: 'news-company', title: '公司动态', intro: '门店、服务与业务调整的公告，都在这里。',
    items: [
      ['#a1', '门店地址迁至成华区双桥路171号附7号商铺', '2026 / 11 / 10', '新址可现场看样、量尺与咨询，营业时间 09:00–20:00。'],
      ['#a2', '售后服务专线：135-5025-3625', '2026 / 11 / 08', '已有项目的维修、更换与维护咨询，统一由售后专线受理。'],
      ['#a3', '新增 400 电话办理业务', '2026 / 11 / 05', '对外统一号码、来电分流与通话记录，按接听规模配置。'],
    ],
  },
];

const companyDetail = `
<section class="psec psec--cream2">
  <div class="wrap">
    <div class="sec-title reveal"><span class="kicker">公告</span><h2>门店与服务<span>调整说明</span></h2></div>
    <div class="prose reveal">
      <h3 id="a1">一、门店地址迁至成华区双桥路171号附7号商铺</h3>
      <p class="meta">2026 / 11 / 10 · 公司动态 · 来源：舜王广告</p>
      <p>营业与展示地址调整至成都市成华区双桥路171号附7号商铺，可现场看样、量尺与咨询。营业时间为周一至周日 09:00–20:00，到店前建议先电话确认，避免外出施工时无人接待。</p>
      <p>公交与地铁可达，门口可临时停车；材料样块、字壳样件与印刷样册均在店内，可现场对比。</p>
      <h3 id="a2">二、售后服务专线：135-5025-3625</h3>
      <p class="meta">2026 / 11 / 08 · 公司动态 · 来源：舜王广告</p>
      <p>已有项目的维修、更换与维护咨询，统一由售后专线受理。报修时请说明项目位置、故障现象与安装时间，便于先判断是否需要上门。</p>
      <p>涉及用电与高空位置的检查，请勿自行拆装；先断电、再报修，避免二次损伤。详见 <a href="after-sales.html">售后服务与质保</a>。</p>
      <h3 id="a3">三、新增 400 电话办理业务</h3>
      <p class="meta">2026 / 11 / 05 · 公司动态 · 来源：舜王广告</p>
      <p>面向需要统一对外号码的客户，提供 400 号码办理、来电分流与通话记录配置。号码资源由运营服务商提供，不承诺特定号段，资费按所选配置与通话量计算。</p>
      <p>办理流程与配置对照见 <a href="tel400.html">400 电话办理</a>。</p>
    </div>
  </div>
</section>`;

for (const c of CATS) {
  const cards = c.items.map(([href, t, d, s]) => `
      <article class="acard" style="padding:24px">
        <p class="meta">${d} · ${c.title}</p>
        <h3 style="margin:0 0 10px"><a href="${href}" style="color:#2b1d16;text-decoration:none">${t}</a></h3>
        <p style="color:#6d5a48;margin:0 0 12px">${s}</p>
        <a class="btn btn--line" href="${href}">阅读全文 →</a>
      </article>`).join('\n');
  const body = `
${phero('https://img.shunking.cn/cdswgg/static/upload/image/20240712/1720717886136850.jpg',
    `<a href="index.html">首页</a><i>／</i><a href="news.html">新闻资讯</a><i>／</i><span>${c.title}</span>`,
    `<span>${c.title}</span>`, c.intro,
    `<span><a href="news.html">全部资讯</a></span><span><a href="news-insight.html">行业观察</a></span><span><a href="news-tips.html">经验分享</a></span><span><a href="news-company.html">公司动态</a></span>`)}
<section class="psec">
  <div class="wrap">
    <div class="sec-title reveal"><span class="kicker">${c.title}</span><h2>${c.title}<span>文章列表</span></h2></div>
    <div class="news-list">${cards}</div>
  </div>
</section>
${c.slug === 'news-company' ? companyDetail : ''}
<section class="ctaband">
  <div class="wrap">
    <h3>有项目想<span>先问问</span>？</h3>
    <p>电话里把位置、尺寸与风格说清楚，我们先给判断与预算区间。</p>
    <div class="ctaband__btns"><a class="btn btn--gold" href="tel:4009990004">400-999-0004</a><a class="btn btn--line" href="contact.html">留言 / 到店</a></div>
  </div>
</section>`;
  fs.writeFileSync(P(c.slug + '.html'), shell({
    title: `${c.title} - 舜王广告 - 成都舜王科技有限公司综合业务部`,
    desc: c.intro,
    kw: [c.title, '新闻资讯', '成都广告', '舜王广告'].join(','),
    body,
  }), 'utf8');
}
console.log('news cats rebuilt');
