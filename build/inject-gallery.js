const fs=require('fs'),path=require('path');
const imgs=require('./imgmap.json');
const pagesDir=path.join(__dirname,'pages');
const cfg=[
 {f:'sign.html', lists:[['/mtzp/',9]], title:'门头招牌 · 原站案例', desc:'以下画面引用自原站案例库，用于展示门头结构、用材与夜间观感。'},
 {f:'letters.html', lists:[['/fgz/',9]], title:'发光字 · 原站案例', desc:'树脂、无边、迷你与背光字的实际观感，白天与夜间各有差别。'},
 {f:'metal.html', lists:[['/jsz/',5],['/sjz/',4]], title:'金属字与水晶字 · 原站案例', desc:'拉丝、镜面与亚克力水晶字的质感差异，建议结合现场光线判断。'},
 {f:'wall.html', lists:[['/xxq/',9]], title:'形象墙 · 原站案例', desc:'前台背景墙与企业文化墙的排版、材质与灯光处理。'},
 {f:'lightbox.html', lists:[['/dxzz/',9]], title:'灯箱导视 · 原站案例', desc:'超薄、拉布与立式导视的成品观感与画面处理。'},
 {f:'lighting.html', lists:[['/lhgc/',5],['/jzlh/',4]], title:'楼体亮化 · 原站案例', desc:'洗墙、投光与轮廓勾勒在不同建筑上的表现。'},
 {f:'signsystem.html', lists:[['/bsbp/',5],['/pbzz/',4]], title:'标识标牌与牌匾 · 原站案例', desc:'导视牌、楼层牌与木作金属牌匾的比例与安装位置。'},
 {f:'print.html', lists:[['/xchc/',3],['/xcd/',2],['/bgjys/',2],['/stdzz/',1],['/ftzz/',1],['/zbzz/',1],['/jmmp/',2],['/hyk/',1]], title:'印刷物料 · 原站案例', desc:'画册、单页、不干胶、手提袋、封套、纸杯、名片与会员卡的印后效果。'},
 {f:'video.html', lists:[['/yscm/',3]], title:'影视传媒 · 原站案例', desc:'宣传片与活动记录的镜头与画面参考。'},
 {f:'design.html', lists:[['/yssj/',9]], title:'平面设计 · 原站案例', desc:'VI、包装与物料设计的成品效果。'},
];
for(const c of cfg){
  const p=path.join(pagesDir,c.f);
  let s=fs.readFileSync(p,'utf8');
  let figs='', n=0;
  for(const [k,cnt] of c.lists){
    const list=(imgs[k]||[]).slice(0,cnt);
    for(const u of list){ n++; figs+=`      <figure><img src="${u}" alt="${c.title}" loading="lazy"><figcaption>案例 ${String(n).padStart(2,'0')}<SPAN>原站图</SPAN></figcaption></figure>\n`; }
  }
  const sec=`
<section class="psec psec--cream2">
  <div class="wrap">
    <div class="sec-title reveal"><span class="kicker">Case Gallery</span><h2>${c.title}</h2><p>${c.desc}</p></div>
    <div class="gal reveal">
${figs}    </div>
    <p style="margin-top:18px;color:#8a7358;font-size:13px;line-height:1.9">图片来源：本站原案例库（img.shunking.cn）。画面中的品牌名称与标识归其权利人所有，仅作工艺示例，不代表合作关系；如需将某项目标注为合作案例，须取得客户书面同意。</p>
  </div>
</section>

`;
  const marker='<section class="ctaband">';
  const at=s.lastIndexOf(marker);
  if(at<0){console.log('NO MARKER',c.f);continue;}
  s=s.slice(0,at)+sec+s.slice(at);
  fs.writeFileSync(p,s,'utf8');
  console.log(c.f,'gallery imgs',n);
}
