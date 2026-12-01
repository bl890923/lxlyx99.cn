/* 把老站（cdswgg.cn）真实内容并入各栏目页 */
const fs = require('fs');
const path = require('path');
const P = p => path.join(__dirname, 'pages', p);
const read = p => fs.readFileSync(P(p), 'utf8');
const write = (p, s) => fs.writeFileSync(P(p), s, 'utf8');
const log = [];

/* ---------- 关于我们 ---------- */
let a = read('about.html');
const lead = '<p>我们做的事并不玄：把一块招牌做正，把一排灯调匀，把一本画册印准。听起来都是小事，但小事做不细，客户就要多跑几趟、多等几天。</p>';
if (!a.includes(lead)) throw new Error('about lead anchor missing');
a = a.replace(lead, lead +
`\n      <p>公司的业务从广告工程起步，逐步覆盖亮化工程、彩色印刷、平面设计与网络营销。广告工程侧重视觉呈现的强度与耐久；亮化工程侧重光影与建筑、街区的关系；彩色印刷以色彩稳定、细节还原为验收标准；平面设计与网络营销服务于品牌在纸面与屏幕上的统一表达。</p>
      <p>“创新引领、品质至上”是公司长期沿用的理念。落到项目上就是：方案阶段把材料与工艺说清楚，制作阶段按图施工、分段验收，交付之后按约定回访。团队由设计、制作、安装与客户对接岗位组成，一个项目由固定对接人跟到底。</p>`);

const basic = `<div class="acard">
        <h4>基本信息</h4>`;
if (!a.includes(basic)) throw new Error('about acard missing');
a = a.replace(basic, `<div class="acard">
        <h4>资质与备案</h4>
        <ul>
          <li>增值电信业务经营许可证：川B2-20240767号</li>
          <li>ICP 备案：蜀ICP备16023211号</li>
          <li>作品登记：川作登字-2019-F-00037252</li>
          <li>公安联网备案：川公网安备 51010802000011号</li>
          <li>工商网络经营备案：川工商网备 51010820160425082720号</li>
        </ul>
        <p style="font-size:12px;color:#8a7057;margin:10px 0 0">以上证照与备案信息以主管部门公示为准。</p>
      </div>
      <div class="acard" style="margin-top:16px">
        <h4>基本信息</h4>`);

/* 企业文化：由老站六条价值观补齐 */
const cultureEnd = a.indexOf('id="org"');
if (cultureEnd < 0) throw new Error('org section missing');
const lastTileClose = a.lastIndexOf('</article>', cultureEnd);
const tilesDark = (t, d) => `
      <article class="tile reveal" style="background:rgba(255,255,255,.06);border-color:rgba(232,192,122,.28)">
        <h3 style="color:#f7e6c8">${t}</h3>
        <p style="color:#dcc4a6">${d}</p>
      </article>`;
a = a.slice(0, lastTileClose + '</article>'.length) +
  tilesDark('诚信是立身之本', '对客户、对合作方、对同事，承诺过的事按约定做到；做不到的当场说清楚，不拖。') +
  tilesDark('客户的生意优先', '先弄明白客户靠什么赚钱、客人从哪条路走过，再决定招牌做多大、灯打多亮。') +
  tilesDark('一直学，才不掉队', '材料、光源、工艺每年都在变。团队定期复盘项目，把踩过的坑写成内部规范。') +
  tilesDark('做点力所能及的事', '参与社区与行业内的公益活动，把能出的力出在本地。') +
  a.slice(lastTileClose + '</article>'.length);
write('about.html', a);
log.push('about +老站简介/资质/文化四条');

/* ---------- 售后服务：补老站服务内容 ---------- */
let s = read('after-sales.html');
const mt = '<h3>日常维护建议</h3>';
if (!s.includes(mt)) throw new Error('after-sales anchor missing');
s = s.replace(mt, `<h3>服务内容</h3>
      <ul>
        <li><b>产品咨询</b>：材料、工艺、使用方法与日常保养的解答。</li>
        <li><b>故障处理</b>：接到反馈后先判断现象，再安排上门或返厂处理。</li>
        <li><b>配件更换</b>：光源、电源、面板等常用配件按型号更换，旧件可留存核对。</li>
        <li><b>上门维护</b>：按项目位置与工作量排期，临街、高空作业另按安全条件安排。</li>
        <li><b>操作指导</b>：向使用方交付开关、定时、调光的正确用法，减少误操作损耗。</li>
        <li><b>投诉受理</b>：对处理结果有异议，由负责人复核并给出书面答复。</li>
      </ul>
      ${mt}`);
write('after-sales.html', s);
log.push('after-sales +服务内容六项');

/* ---------- 联系我们：备案与资质写全 ---------- */
let c = read('contact.html');
const icp = `<p style="color:#6d5a48;font-size:13px;margin:0">蜀ICP备16023211号（原站备案信息，如有变更以最新备案为准）</p>`;
if (!c.includes(icp)) throw new Error('contact icp missing');
c = c.replace(icp, `<p style="color:#6d5a48;font-size:13px;margin:0;line-height:1.9">
          蜀ICP备16023211号<br>
          增值电信业务经营许可证：川B2-20240767号<br>
          川作登字-2019-F-00037252<br>
          川公网安备 51010802000011号
        </p>`);
write('contact.html', c);
log.push('contact +资质备案');

/* ---------- 新闻：新增两篇（老站行业内容整理） ---------- */
const shell = (opt) => `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${opt.title} | 舜王广告</title>
<meta name="description" content="${opt.desc}">
<link rel="stylesheet" href="css/style.css">
</head>
<body data-page="news">
<!--#HEAD-->
<main>

<section class="phero">
  <div class="phero__bg" style="background-image:url('${opt.bg}')"></div>
  <div class="phero__scrim"></div>
  <div class="wrap">
    <div class="crumbs"><a href="index.html">首页</a><i>／</i><a href="news.html">新闻资讯</a><i>／</i><span>${opt.short}</span></div>
    <h1>${opt.h1}</h1>
    <p>${opt.date} · 行业观察 · 阅读约 5 分钟</p>
  </div>
</section>

<section class="psec">
  <div class="wrap cols">
    <div class="prose reveal">
${opt.body}
      <p style="margin-top:24px"><a class="btn btn--red" href="${opt.cta}">${opt.ctaText}</a> <a class="btn btn--line" href="news.html" style="margin-left:10px">返回资讯列表</a></p>
    </div>
    <div class="aside reveal">
      <div class="acard">
        <h4>相关业务</h4>
        <ul>
${opt.related}
        </ul>
      </div>
      <div class="acard">
        <h4>更多文章</h4>
        <ul>
${opt.more}
        </ul>
      </div>
    </div>
  </div>
</section>

</main>
<!--#FOOT-->
<script src="js/main.js"></script>
</body>
</html>
`;

write('news-4.html', shell({
  title: '广告字怎么分类，不同环境该怎么选',
  desc: '立体字与发光字的分类、常见材料与适用环境，以及户外、室内、临街三种场景的选型思路。',
  short: '广告字分类与选型',
  h1: '广告字怎么分类，<span>不同环境怎么选</span>',
  date: '2026 / 11 / 24',
  bg: 'https://img.shunking.cn/cdswgg/static/upload/image/20240708/1720454172148828.jpg',
  cta: 'letters.html', ctaText: '发光字制作详情',
  related: `          <li><a href="letters.html">发光字制作 <em>→</em></a></li>
          <li><a href="metal.html">金属字与水晶字 <em>→</em></a></li>
          <li><a href="sign.html">门头招牌 <em>→</em></a></li>`,
  more: `          <li><a href="news-5.html">写字楼的标识系统怎么配 <em>→</em></a></li>
          <li><a href="news-1.html">门头招牌防返工的三个前提 <em>→</em></a></li>`,
  body: `      <p class="lead">客户常问“我这个门头用什么字”，其实先要分清两类：不发光的是立体字，发光的是发光字。两类里面再按材料细分，选型就有了顺序。</p>

      <h3>一、立体字：靠形与材质说话</h3>
      <p>立体字不带光源，白天靠造型、厚度与表面处理立住。常见做法：</p>
      <ul>
        <li><b>亚克力字（水晶字）</b>：透光、颜色饱满、加工方便，室内形象墙与小尺寸字最常用。</li>
        <li><b>PVC 字</b>：成本低、易加工，适合预算有限或临时展陈。</li>
        <li><b>不锈钢字</b>：拉丝、镜面、烤漆三种表面，质感硬朗，户外耐久性较好。</li>
        <li><b>钛金字、铜字</b>：金属光泽强，多用于牌匾、门头题字与机构名称。</li>
        <li><b>铁皮字、铝板字</b>：适合大字与大面积背景，重量与平整度要按骨架核算。</li>
      </ul>

      <h3>二、发光字：靠光与结构说话</h3>
      <ul>
        <li><b>吸塑发光字</b>：面板吸塑成型，整体饱满，常见于店招。</li>
        <li><b>平面发光字</b>：面板平整，笔画细的字更清爽。</li>
        <li><b>不锈钢发光字</b>：金属边+透光面，耐久与质感兼顾。</li>
        <li><b>外露发光字</b>：灯珠外露，远距离辨识度高，适合楼顶大字。</li>
        <li><b>背打光字（背发光）</b>：光打在背景上形成光晕，适合形象墙与高级店招。</li>
        <li><b>迷你字</b>：字壳精细，笔画小的室内标识与商场专柜常用。</li>
      </ul>

      <h3>三、按环境选，比按价格选靠谱</h3>
      <p><b>户外临街</b>：优先考虑耐候与抗风，字壳防水、漆面抗紫外，大字要核算骨架；夜间需要辨识的再做发光。</p>
      <p><b>商场与室内</b>：观感与精细度优先，迷你字、水晶字、背打光更协调，同时注意消防与用电规范。</p>
      <p><b>写字楼前台</b>：与装修风格统一比“亮”更重要，金属字配背光、或整面发光背板都可行，厚度与字距要按墙面尺寸定。</p>

      <blockquote>一个实用判断：白天看形，夜里看光。白天不好看的字，夜里再亮也救不回来；夜里刺眼的字，白天再精致也会被投诉。</blockquote>

      <p>具体到项目，还要看基层能不能承重、出线位置在哪、检修口怎么留。这些确认完，再谈报价才有意义。</p>`,
}));

write('news-5.html', shell({
  title: '写字楼的标识系统怎么配：五类标识与设置位置',
  desc: '写字楼标识系统的分类与布点：楼层索引、楼层标识、区域标识、功能标识与安全标识，以及设置时的三个原则。',
  short: '写字楼标识系统',
  h1: '写字楼的标识系统，<span>怎么配才不添乱</span>',
  date: '2026 / 11 / 22',
  bg: 'https://img.shunking.cn/cdswgg/static/upload/image/20240712/1720720666199919.jpg',
  cta: 'signsystem.html', ctaText: '标识标牌详情',
  related: `          <li><a href="signsystem.html">标识标牌与牌匾 <em>→</em></a></li>
          <li><a href="lightbox.html">灯箱制作 <em>→</em></a></li>
          <li><a href="wall.html">形象墙制作 <em>→</em></a></li>`,
  more: `          <li><a href="news-4.html">广告字怎么分类 <em>→</em></a></li>
          <li><a href="news-3.html">印刷文件总是出错 <em>→</em></a></li>`,
  body: `      <p class="lead">一个完整的标识系统，通常按功能分成几类。写字楼里最常配的是下面五种，位置布对了，问询量会明显下降。</p>

      <h3>一、楼层索引</h3>
      <p>一般设在首层电梯厅或大堂入口，把各楼层的主要单位列清楚。信息按楼层排序，字号按重要程度分级，避免一屏塞满。</p>

      <h3>二、楼层标识</h3>
      <p>B1F、1F、10F 这类楼层号，常布设在楼层电梯厅、楼梯间与走道内。位置要统一，让人出电梯第一眼就能确认自己在哪一层。</p>

      <h3>三、区域与房号标识</h3>
      <p>某室、某座、某区、某号一类标识，固定在门侧统一高度。房号牌的高度与字体全楼统一，比单层做得多漂亮更重要。</p>

      <h3>四、功能标识</h3>
      <p>洗手间、茶水间、会议室、前台、货梯、停车场指向。这类标识解决“找得到”，指向要连续：走到岔路口就该有下一块。</p>

      <h3>五、安全与警示标识</h3>
      <p>消防疏散图、疏散指示、禁止吸烟、注意台阶、配电房警示等。涉及消防的标识，样式与位置按当地消防要求执行，不能只按美观来定。</p>

      <h3>设置时的三个原则</h3>
      <ul>
        <li><b>视线高度</b>：站立视平线附近最易读，悬挂类要避开消防喷淋与灯具。</li>
        <li><b>信息层级</b>：先方向、后区域、再细则；同级信息用同一套字号与颜色。</li>
        <li><b>夜间可识别</b>：地下车库、夜间通道的标识需要内置光源或外部照明。</li>
      </ul>

      <blockquote>标识不是越多越好。指向冲突、信息重复，反而会增加问询——同一处出现两个箭头，等于没有箭头。</blockquote>

      <p>落地时还要算一笔账：材质（亚克力、铝板、不锈钢）、工艺（丝印、UV、雕刻）、安装方式（贴墙、吊挂、立牌），三者决定了造价与后期维护成本。方案阶段把这些定下来，施工才不会反复改。</p>`,
}));

/* 资讯列表补两篇 */
let n = read('news.html');
const cardTpl = (date, tag, href, title, desc) => `
        <article class="acard" style="padding:26px;margin-top:18px">
          <p style="color:#b8925a;font-size:12px;letter-spacing:.2em;margin:0 0 8px">${date} · ${tag}</p>
          <h3 style="margin:0 0 10px"><a href="${href}" style="color:#2b1d16;text-decoration:none">${title}</a></h3>
          <p style="color:#6d5a48;margin:0 0 12px">${desc}</p>
          <a class="btn btn--line" href="${href}">阅读全文 →</a>
        </article>`;
if (!n.includes('news-3.html')) throw new Error('news list anchor missing');
n = n.replace(/(\s*<article class="acard"[\s\S]*?news-3\.html[\s\S]*?<\/article>)/, '$1' +
  cardTpl('2026 / 11 / 24', '材料工艺', 'news-4.html', '广告字怎么分类，不同环境该怎么选', '立体字与发光字各自的家底，以及户外、商场、前台三种场景的选型顺序。') +
  cardTpl('2026 / 11 / 22', '导视知识', 'news-5.html', '写字楼的标识系统怎么配：五类标识与设置位置', '楼层索引、楼层牌、区域房号、功能与安全标识，布点与三条设置原则。'));
write('news.html', n);
log.push('news +2篇（news-4/news-5）');

/* 三篇旧文的“更多文章”互相补链 */
['news-1.html', 'news-2.html', 'news-3.html'].forEach(f => {
  let x = read(f);
  const anchor = '<li><a href="news-';
  const i = x.indexOf('<h4>更多文章</h4>');
  if (i < 0) return;
  const close = x.indexOf('</ul>', i);
  const add = `          <li><a href="news-4.html">广告字怎么分类 <em>→</em></a></li>
          <li><a href="news-5.html">写字楼标识系统怎么配 <em>→</em></a></li>
`;
  x = x.slice(0, close) + add + x.slice(close);
  write(f, x);
});
log.push('三篇旧文互链新文');

console.log(log.join('\n'));
