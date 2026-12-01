/* 生成二、三级子栏目页（门头/发光字/金属字/形象墙/灯箱/亮化/标识/印刷 + 案例分类 + 资讯分类） */
const fs = require('fs');
const path = require('path');
const P = f => path.join(__dirname, 'pages', f);
const imgmap = JSON.parse(fs.readFileSync(path.join(__dirname, 'imgmap.json'), 'utf8'));
const pick = (key, n, off = 0) => {
  const arr = imgmap[key] || [];
  const out = [];
  for (let i = 0; i < n && arr.length; i++) out.push(arr[(i + off) % arr.length]);
  return out;
};

const GROUPS = {
  sign: {
    parent: 'sign.html', parentName: '门头招牌', key: '/mtzp/',
    steps: ['上门量尺与结构确认', '方案与材料确认', '车间制作与预拼装', '现场安装与通电验收'],
    specTitle: '选型参考',
  },
  letters: {
    parent: 'letters.html', parentName: '发光字', key: '/fgz/',
    steps: ['字体、尺寸与视距确认', '字壳与光源制作', '防水与老化测试', '现场安装与亮度调试'],
    specTitle: '工艺参数',
  },
  metal: {
    parent: 'metal.html', parentName: '金属字与水晶字', key: '/jsz/',
    steps: ['字稿核对与开料', '表面处理（拉丝/镜面/烤漆）', '精工组装与试装', '上墙固定与收边'],
    specTitle: '材质对比',
  },
  wall: {
    parent: 'wall.html', parentName: '形象墙', key: '/xxq/',
    steps: ['墙面基层与电路检查', '材料与灯效确认', '排版放线与安装', '收边、补光与验收'],
    specTitle: '做法要点',
  },
  box: {
    parent: 'lightbox.html', parentName: '灯箱制作', key: '/dxzz/',
    steps: ['尺寸、安装位置与视线确认', '画面输出与透光测试', '箱体组装', '安装固定与亮度调试'],
    specTitle: '结构与画面',
  },
  lighting: {
    parent: 'lighting.html', parentName: '亮化工程', key: '/lhgc/',
    steps: ['现场勘察与照度测算', '灯具与色温选型', '布线、支架与安装', '联动调试与验收'],
    specTitle: '照明参数',
  },
  ss: {
    parent: 'signsystem.html', parentName: '标识标牌', key: '/bsbp/',
    steps: ['点位梳理与信息层级', '样式与材质统一', '制作与打样', '安装与验收'],
    specTitle: '常见规格',
  },
  print: {
    parent: 'print.html', parentName: '彩色印刷', key: '/xchc/',
    steps: ['文件检查与出血处理', '打样确认', '印刷与色彩校验', '后道工艺与交付'],
    specTitle: '印刷参数',
  },
};

const ITEMS = [
  // 门头招牌
  { g: 'sign', slug: 'sign-alu', name: '铝塑板门头', lead: '铝塑板是成都街边店最常见的门头底板，平整、轻、造价可控，配合立体字与灯带即可出效果。',
    points: ['板材厚度常见 4mm，室外建议选铝皮偏厚的型号，避免鼓包与凹陷', '拼缝按开间尺寸排版，缝线尽量藏在字后或转角', '背衬方管龙骨，间距按板宽控制，减少后期波浪形变'],
    specs: [['常用厚度', '4mm 铝塑板'], ['龙骨', '镀锌方管 / 铝型材'], ['表面', '氟碳漆或原板色'], ['参考工期', '5–10 个工作日']],
    faqs: [['铝塑板能用几年？', '正常环境下板体可用 5 年以上，褪色与形变主要取决于铝皮厚度与背衬龙骨密度。'], ['会不会下大雨渗水？', '关键在拼缝与出线孔的密封处理，安装时打胶到位、预留排水坡，比换更贵的板更有效。'], ['可以只换面板吗？', '龙骨没锈、基层平整时可以只换板；若龙骨松动或已锈蚀，建议连骨架一起处理。']] },

  { g: 'sign', slug: 'sign-aluminum', name: '铝板门头', lead: '铝板比铝塑板更挺括，适合大面积、需要折边造型的门头，商场与写字楼立面常用。',
    points: ['厚度常见 1.5–3.0mm，折边高度按设计确定，转角更利落', '表面可做氟碳喷涂、木纹转印或拉丝处理', '大板需按分格设计，避免整板受热变形'],
    specs: [['常用厚度', '1.5 / 2.0 / 2.5 / 3.0mm'], ['表面工艺', '氟碳喷涂、转印、拉丝'], ['结构', '折边 + 方管骨架'], ['参考工期', '7–15 个工作日']],
    faqs: [['铝板门头贵在哪？', '材料单价、折边加工与喷涂工序都比铝塑板高，但平整度与耐久更好，大面积时观感差距明显。'], ['能否做弧形？', '可以，弧形需按半径开料与滚弧，周期比平板长，报价按展开面积算。'], ['喷涂色差怎么控？', '同一批次喷涂，并提供色板确认；补板时按原色号打样，避免新旧混用。']] },

  { g: 'sign', slug: 'sign-lightband', name: '灯箱门头与灯带', lead: '把灯箱、灯带与门头结合，白天看形、夜里看光，是餐饮与便利店最常用的一组做法。',
    points: ['灯带藏在字后或檐口，形成洗墙光，避免直射刺眼', '灯箱画面用透光膜或灯布，按亮灯状态校色', '电源集中在检修口附近，方便后期更换'],
    specs: [['光源', 'LED 灯带 / 模组'], ['色温', '3000K 暖光 / 4000K 中性'], ['防水', '户外 IP65 及以上'], ['参考工期', '6–12 个工作日']],
    faqs: [['灯带为何会一段亮一段暗？', '多为电压降或接头氧化，长距离应分段供电，接头做防水处理。'], ['灯箱画面发灰怎么办？', '喷绘在背光下会变亮变淡，需按亮灯状态打样，或改用透光膜。'], ['夜里太亮会被投诉吗？', '有可能。临街与住宅一侧建议加调光或定时，亮度按周边环境定。']] },

  { g: 'sign', slug: 'sign-renew', name: '旧门头翻新', lead: '老店换新，先判断哪些能留、哪些必须换，钱花在结构上比花在表面更值。',
    points: ['先查龙骨锈蚀、底板平整度与电路负载', '能留的骨架除锈加固，不能留的一次换掉', '翻新可与营业时间错开，减少停业损失'],
    specs: [['检查项', '龙骨 / 底板 / 电路 / 防水'], ['常见做法', '换面板 + 换字 + 补光'], ['施工时段', '闭店后或低峰时段'], ['参考工期', '3–8 个工作日']],
    faqs: [['只换字行不行？', '底板平整、龙骨牢固、电路可用时可以；否则新字上旧底，问题会很快回来。'], ['翻新要不要重新报批？', '尺寸、位置、亮灯方式有变化时通常需要重新确认，具体按属地管理要求。'], ['能不能边营业边施工？', '小面积可以，涉及吊装与动电建议闭店时段，安全与体验都更好。']] },

  // 发光字
  { g: 'letters', slug: 'letters-resin', name: '树脂发光字', lead: '树脂字面饱满、光均匀，是做门头主字最稳的一类，适合中近距离观看。',
    points: ['树脂浇注面平整，透光均匀，无灯珠颗粒感', '字壳多为不锈钢或铝边，兼顾耐久', '笔画过细时树脂面易流挂，需按最小笔画控制'],
    specs: [['字壳', '不锈钢 / 铝边'], ['面板', '环氧树脂浇注'], ['最小笔画', '约 25mm 以上'], ['参考工期', '5–9 个工作日']],
    faqs: [['树脂字会不会发黄？', '与树脂配方和紫外线有关，户外建议选抗黄变配方，并避免长期满负荷运行。'], ['坏了能补吗？', '单字可拆下返厂重浇，不必整块更换；前提是字壳与接线可分离。'], ['和吸塑字怎么选？', '树脂更平整细腻，吸塑更饱满、成本略低，看视距与预算。']] },

  { g: 'letters', slug: 'letters-edge', name: '无边发光字', lead: '正面无边框，字面整块透光，笔画干净，适合现代简约的店面与商场专柜。',
    points: ['面板与字壳齐平，正面看不到金属边', '对开料与拼装精度要求高，接缝要打磨', '适合笔画中等以上的字体，过细会显单薄'],
    specs: [['面板', '亚克力整板'], ['字壳', '铝型材 / 不锈钢'], ['透光', '均匀漫射'], ['参考工期', '6–10 个工作日']],
    faqs: [['无边字为什么贵一些？', '面板整块开料、边缘打磨与拼装精度都更费工，废料率也高。'], ['适合户外吗？', '可以，但需做好防水与抗紫外，长期户外建议加厚面板。'], ['亮度和树脂字比？', '接近，无边字光线更通透，树脂字更柔和。']] },

  { g: 'letters', slug: 'letters-mini', name: '迷你发光字', lead: '字壳精细、笔画纤细，室内标识、商场专柜与前台背景最常用的一类。',
    points: ['字壳厚度小，适合近距离观看与精细排版', '常用亚克力面板 + 铝边或注塑壳', '室内使用为主，户外需评估防水'],
    specs: [['最小字高', '约 40mm 起'], ['面板', '亚克力'], ['安装', '贴墙 / 背胶 / 螺杆'], ['参考工期', '4–8 个工作日']],
    faqs: [['迷你字能做大吗？', '可以做，但字越大越接近普通发光字，成本优势会消失。'], ['会不会容易掉？', '取决于基层与固定方式，轻质字可用结构胶配合定位点，重字需打孔固定。'], ['适合户外门头吗？', '不建议大面积户外使用，防水与结构强度都偏弱。']] },

  { g: 'letters', slug: 'letters-back', name: '背光字（背打光）', lead: '光打在背景墙上形成光晕，字形是暗的、光在字后，观感克制，适合形象墙与高级店招。',
    points: ['字壳离墙 20–60mm，形成洗墙光晕', '适合深色或纹理墙面，光影层次更明显', '亮度不宜过高，避免墙面过曝'],
    specs: [['离墙距离', '20–60mm'], ['光源', 'LED 模组 / 灯带'], ['适用墙面', '木饰面、石材、涂料'], ['参考工期', '5–9 个工作日']],
    faqs: [['为什么字看着不亮？', '背光字本身不发光，靠墙面反射，属正常效果；如需字面亮需改做正面发光。'], ['墙面要什么条件？', '墙面平整、颜色不宜过深或过亮，否则光晕不明显。'], ['能做成彩色光吗？', '可以，但彩色光对墙面颜色敏感，建议现场试灯再定。']] },

  { g: 'letters', slug: 'letters-exposed', name: '外露发光字', lead: '灯珠直接外露，远距离辨识度最高，楼顶大字与厂区招牌常用。',
    points: ['单颗灯珠独立防水，坏一颗不影响整体', '适合大字与高层安装，光强足够', '近距离看有颗粒感，不适合小字'],
    specs: [['灯珠', 'Φ9 / Φ12 外露模组'], ['字壳', '不锈钢 / 铝板'], ['适用', '楼顶、厂区、远景'], ['参考工期', '6–12 个工作日']],
    faqs: [['外露字刺眼吗？', '亮度高，近距离会刺眼，适合远视距场景；临街小门头不建议。'], ['灯珠坏了怎么修？', '单颗可更换，维护成本低，是它最大的优点。'], ['台风天安全吗？', '大字需按抗风核算骨架与固定，安装前确认结构方案。']] },

  // 金属字
  { g: 'metal', slug: 'metal-stainless', name: '不锈钢字', lead: '拉丝、镜面、烤漆三种表面，质感硬朗，是机构名称与门头题字最常用的金属字。',
    points: ['拉丝哑光耐看，镜面亮但有反光与指纹问题', '烤漆可做任意色，需注意户外抗紫外', '厚板字重量大，上墙必须核算固定方式'],
    specs: [['板厚', '1.0 / 1.2 / 1.5mm'], ['表面', '拉丝 / 镜面 / 烤漆'], ['安装', '打孔 / 背胶 / 螺杆'], ['参考工期', '4–8 个工作日']],
    faqs: [['镜面会不会花？', '会。指纹、清洁剂与雨水都可能留痕，户外与高频接触位置建议拉丝。'], ['烤漆掉漆怎么办？', '多为前处理不到位，返厂重喷即可；现场补漆色差明显。'], ['字能做多厚？', '常规 20–60mm，更厚需按结构定制，重量与固定方式同步调整。']] },

  { g: 'metal', slug: 'metal-titanium', name: '钛金字与铜字', lead: '金属光泽强、色泽温润，多用于牌匾、机构名称与需要“分量感”的门头。',
    points: ['钛金偏金黄，铜字偏暖红，久用会自然氧化', '常配合木作或石材底板使用', '表面可做拉丝、砂面或镜面处理'],
    specs: [['常用厚度', '0.8–1.5mm 面板 + 字边'], ['表面', '钛金 / 铜色 / 古铜做旧'], ['底板', '木作、石材、铝板'], ['参考工期', '5–10 个工作日']],
    faqs: [['钛金是真钛吗？', '市面上多为镀钛处理的不锈钢，叫法沿用行业习惯，选购时确认基材。'], ['铜字会变黑吗？', '会自然氧化，可做抗氧化处理，或保留做旧质感。'], ['户外耐用吗？', '金属本体耐久，主要看固定与底板，底板受潮易导致锈蚀。']] },

  { g: 'metal', slug: 'metal-crystal', name: '亚克力水晶字', lead: '透光、颜色饱满、加工方便，室内形象墙与小尺寸字的最佳性价比选择。',
    points: ['厚度常见 5+3、8+3、10+3 组合，越厚立体感越强', '颜色可按色卡定制，透明与实色效果差别大', '室内使用为主，户外需评估抗紫外与黄变'],
    specs: [['厚度组合', '5+3 / 8+3 / 10+3mm'], ['颜色', '透明、实色、镜面'], ['安装', '结构胶 / 定位钉'], ['参考工期', '3–6 个工作日']],
    faqs: [['水晶字会黄吗？', '普通板材户外 1–2 年可能泛黄，室内问题不大；户外建议选抗紫外板。'], ['能做多小？', '字高 30mm 以下笔画易断，建议按最小笔画控制。'], ['和金属字怎么选？', '预算有限、室内为主选水晶字；户外与耐久优先选金属字。']] },

  // 形象墙
  { g: 'wall', slug: 'wall-reception', name: '前台背景墙', lead: '进门第一眼看到的那面墙，决定客户对公司的第一判断，做法比造型更重要。',
    points: ['先定基层（石膏板、木饰面、石材）再定字与光', '字的厚度、字距与墙面比例要按视距调', '重字上墙必须提前加固，避免后期脱落'],
    specs: [['基层', '石膏板 / 木饰面 / 石材'], ['常见组合', '金属字 + 背光 / 水晶字 + 射灯'], ['灯光', '洗墙灯 / 射灯 / 灯带'], ['参考工期', '5–12 个工作日']],
    faqs: [['背景墙要不要做灯？', '建议做。无灯时字与墙的层次会糊在一起，白天也显平。'], ['石膏板能挂重字吗？', '需要龙骨加固或穿透到结构层，不能只靠膨胀螺丝吃石膏板。'], ['颜色怎么定？', '按公司 VI 与前台采光定，深色墙配浅字、浅色墙配深字更稳。']] },

  { g: 'wall', slug: 'wall-culture', name: '企业文化墙', lead: '把制度、价值观与发展历程放上墙，关键是信息层级清楚，而不是字越多越好。',
    points: ['先做信息梳理，分主标题、分区与说明三层', '图文比例控制在可读范围，避免整墙文字', '办公区用哑光材质，减少反光干扰'],
    specs: [['材料', '亚克力、PVC、铝板、雪弗板'], ['工艺', 'UV 打印 / 雕刻 / 丝印'], ['排版', '网格化分区'], ['参考工期', '4–10 个工作日']],
    faqs: [['内容太多放不下怎么办？', '拆成主墙 + 分区墙，或把细节做成可更换的模块，别硬塞。'], ['以后要改内容怎么办？', '做成模块化可替换面板，比整墙重做省很多。'], ['公司没有 VI 能做吗？', '可以，先定主色与字体，再统一排版，避免每块风格不一。']] },

  // 灯箱
  { g: 'box', slug: 'box-ultrathin', name: '超薄灯箱', lead: '厚度小、贴墙安装，适合门楣、走廊与电梯厅，画面亮且不占空间。',
    points: ['导光板 + 铝框结构，厚度可做到 20–30mm', '画面用 UV 软膜或灯片，按亮灯校色', '散热与电源位置要预留，避免长期高温'],
    specs: [['厚度', '20–30mm'], ['画面', 'UV 软膜 / 灯片'], ['光源', 'LED 侧发光'], ['参考工期', '3–7 个工作日']],
    faqs: [['超薄灯箱亮度够吗？', '中近距离足够，大面积或远视距建议改拉布或吸塑。'], ['画面能换吗？', '可以，换软膜或灯片即可，框体可重复使用。'], ['为什么会有暗角？', '导光板与灯条排布不均，选品与画面打样时就要确认。']] },

  { g: 'box', slug: 'box-fabric', name: '拉布灯箱', lead: '大面积灯箱的常见选择，布面平整、拼缝少，适合整面门头与商场围挡。',
    points: ['布面绷紧后平整无褶皱，远看整体感强', '按尺寸分幅，拼缝尽量落在画面空处', '户外需防风与排水，框架要固定牢'],
    specs: [['画面', '灯箱布 / 刀刮布'], ['框架', '铝型材'], ['适用', '大面积门头、围挡'], ['参考工期', '4–10 个工作日']],
    faqs: [['布面会松吗？', '会，尤其大风天气。按规范绷布、加中撑可明显改善。'], ['下雨会不会渗？', '布面本身防水，渗水多来自框体接缝与底部积水。'], ['能双面用吗？', '可以，双面灯箱需按双向观看设计画面。']] },

  { g: 'box', slug: 'box-pillar', name: '立式导视牌', lead: '落地式指示牌，用于园区、商场、停车场与人流分叉口，解决“往哪走”。',
    points: ['高度与视线匹配，主要信息放在站立视平线', '底座配重与抗风要先算，户外尤其重要', '信息分区：方向、区域、细则三层'],
    specs: [['高度', '1.6–2.4m'], ['材质', '铝板 / 不锈钢 / 亚克力'], ['结构', '内置配重或地脚固定'], ['参考工期', '5–10 个工作日']],
    faqs: [['会不会被风吹倒？', '按迎风面积与底座配重核算，空旷位置建议地脚固定。'], ['夜间要亮吗？', '园区与停车场建议做内打光或加外部照明。'], ['信息能换吗？', '做成可替换面板，后期调整不用整牌重做。']] },

  { g: 'box', slug: 'box-blister', name: '吸塑灯箱', lead: '面板吸塑成型，立体饱满，是便利店、药店与连锁门店的经典门头形式。',
    points: ['吸塑面板厚实，正面有弧度，辨识度高', '模具费用按下单数量摊薄，批量更划算', '内打光均匀，注意灯管与面板距离'],
    specs: [['面板', '亚克力吸塑'], ['适用', '连锁门头、店招'], ['光源', 'LED 模组'], ['参考工期', '7–15 个工作日']],
    faqs: [['单个能做吗？', '可以，但模具成本摊不开，单价会明显偏高。'], ['吸塑面会褪色吗？', '户外长期使用建议选抗紫外板材，并控制亮度。'], ['.和超薄灯箱比？', '吸塑更立体、更耐候，超薄更薄更便宜。']] },

  // 亮化
  { g: 'lighting', slug: 'light-facade', name: '楼体亮化', lead: '用光勾勒建筑轮廓与立面层次，不做“全楼打亮”，而是有明有暗。',
    points: ['先做照度与视角分析，确定主视面', '洗墙、轮廓、点光按层次分配，避免平均用力', '控制眩光与溢散光，减少对周边影响'],
    specs: [['灯具', '洗墙灯 / 线条灯 / 投光灯'], ['色温', '2700–4000K'], ['控制', '分组 / 定时 / DMX'], ['参考工期', '按面积与审批']],
    faqs: [['整栋都亮才好看吗？', '不是。层次比亮度重要，全亮容易糊成一片并引起投诉。'], ['需要报批吗？', '多数城市对建筑立面照明有管理要求，尤其临街与住宅周边。'], ['后期维护贵吗？', '主要在灯具更换与清洗，分组控制能降低运行成本。']] },

  { g: 'lighting', slug: 'light-landscape', name: '景观与街区照明', lead: '树、步道、水景与街区的夜间氛围，靠低位光与间接光营造，而不是靠数量堆。',
    points: ['低位照明优先，减少直射人眼', '色温统一，避免冷暖和混搭', '灯具隐蔽安装，白天不破坏景观'],
    specs: [['灯具', '地埋灯 / 庭院灯 / 线条灯'], ['色温', '2700–3000K 为主'], ['防护', 'IP65 以上'], ['参考工期', '按现场条件']],
    faqs: [['会不会影响植物？', '长时间强光照射会影响生长，建议控制时长与照射角度。'], ['地埋灯进水怎么办？', '选防护等级足够的灯具，并做好排水与密封。'], ['能否只在节假日开？', '可以，分组与定时控制是最实用的做法。']] },

  { g: 'lighting', slug: 'light-shopfront', name: '店招与门头联动亮化', lead: '门头、橱窗与檐口统一控光，让店面在夜里形成一整块可识别的主体。',
    points: ['门头字亮度高于檐口灯带，形成主次', '橱窗光与店内色温协调，避免里外两张皮', '统一开关与定时，减少人工操作'],
    specs: [['控制', '分区开关 / 定时'], ['色温', '门头 3000–4000K'], ['要点', '主次分明、无眩光'], ['参考工期', '3–8 个工作日']],
    faqs: [['为什么门头夜里发灰？', '多为光源衰减或色温不统一，换灯前先测亮度。'], ['能接入智能控制吗？', '可以，按分区做定时与调光，成本增加有限。'], ['电费会很高吗？', 'LED 功耗低，主要成本在初期布线与控制。']] },

  // 标识标牌
  { g: 'ss', slug: 'ss-guide', name: '导向标识', lead: '解决“往哪走”的标识，成组出现、指向连续，单块做得再漂亮也不解决问题。',
    points: ['按人流路线布点，岔路口必有下一块', '箭头方向与安装位置必须一致，不能只改画面', '信息层级：先方向、后区域、再细则'],
    specs: [['材质', '铝板 / 亚克力 / 不锈钢'], ['安装', '吊挂 / 贴墙 / 立牌'], ['夜间', '内置光或外部照明'], ['参考工期', '5–12 个工作日']],
    faqs: [['为什么装了还被问路？', '多半是布点断档或指向冲突，同处两个箭头等于没有箭头。'], ['旧标识能沿用吗？', '样式统一比新旧更重要，混用会显得杂乱。'], ['需要做盲文吗？', '公共建筑按无障碍规范执行，普通商业空间按需设置。']] },

  { g: 'ss', slug: 'ss-floor', name: '楼层牌与门牌', lead: '写字楼与园区最基础的一套标识，统一高度、统一字体比单块精致更重要。',
    points: ['全楼统一安装高度与字体规格', '房号牌与楼层牌同一视觉体系', '电梯厅与楼梯间保持一致的指向'],
    specs: [['材质', '亚克力 / 铝板'], ['安装高度', '统一视平线'], ['工艺', '丝印 / UV / 雕刻'], ['参考工期', '4–8 个工作日']],
    faqs: [['可以先做一层试用吗？', '建议先做样板层，确认高度、字号与颜色后再批量。'], ['旧房号要改怎么办？', '做可替换面板，比整块更换省时省钱。'], ['夜间需要发光吗？', '疏散与地下区域建议发光，普通楼层可只用反光或照明。']] },

  { g: 'ss', slug: 'ss-plaque', name: '牌匾制作', lead: '木作、石材与金属结合的牌匾，多用于机构、门店与场所入口，讲究比例与工艺。',
    points: ['底板与字的比例按门洞尺寸定，不宜过满', '木作需做防潮与防腐处理', '金属字与底板固定方式要匹配材质'],
    specs: [['底板', '实木 / 石材 / 铝板'], ['字体', '金属字 / 木刻字'], ['表面', '油漆 / 木蜡油 / 做旧'], ['参考工期', '7–15 个工作日']],
    faqs: [['户外木匾会裂吗？', '会，需做含水率控制与防水处理，避免长期暴晒雨淋。'], ['字能做成金色吗？', '可以，钛金、镀金或仿金做旧都可选，按预算与观感定。'], ['尺寸有讲究吗？', '按建筑比例与观看距离定，过大压迫、过小没气势。']] },

  // 印刷
  { g: 'print', slug: 'print-book', name: '画册与宣传册', lead: '企业画册的核心不是排版花哨，而是信息顺序与图片质量。',
    points: ['先定开本与页数，再定纸张与工艺', '图片按 300dpi、CMYK 准备，避免屏幕截图', '出血 3mm、文字离裁切线 5mm 以上'],
    specs: [['常用开本', 'A4 / A5 / 方形'], ['纸张', '铜版 / 哑粉 / 艺术纸'], ['工艺', '覆膜 / 烫金 / UV'], ['参考工期', '5–12 个工作日']],
    faqs: [['为什么印出来偏暗？', '屏幕是发光色，印刷是反射色，需按 CMYK 打样校色。'], ['少量能印吗？', '可以，数量越少单价越高，数码印刷适合小批量。'], ['文件要转曲吗？', '建议转曲或嵌入字体，避免字体缺失导致版式错乱。']] },

  { g: 'print', slug: 'print-card', name: '名片印刷', lead: '名片是接触频率最高的印刷品，纸张手感与工艺选择比图案更影响印象。',
    points: ['常用 300g 以上纸张，双面覆膜更耐折', '深色底大面积印刷易掉墨，需覆膜保护', '工艺（烫金、击凸、UV）按预算挑一两项即可'],
    specs: [['尺寸', '90×54mm'], ['纸张', '白卡 / 棉纸 / 特种纸'], ['工艺', '覆膜 / 烫金 / 击凸'], ['参考工期', '2–5 个工作日']],
    faqs: [['为什么颜色和屏幕差很多？', '屏幕 RGB 与印刷 CMYK 色域不同，深色与荧光色差异最明显。'], ['能印渐变吗？', '可以，但小面积渐变易出现条纹，建议改平网或专色。'], ['加急能做吗？', '可以，需确认工艺，烫金击凸类加急空间较小。']] },

  { g: 'print', slug: 'print-flyer', name: '宣传单与海报', lead: '单页物料讲究一眼看清重点，字少图大，比信息堆满更有效。',
    points: ['主标题控制在 12 字以内，远看能读', '重要信息放上半版，避免被折叠遮挡', '大批量派发建议用 128g 以上铜版纸'],
    specs: [['常用尺寸', 'A4 / A5 / 三折页'], ['纸张', '128g / 157g 铜版'], ['工艺', '覆膜 / 折页'], ['参考工期', '2–5 个工作日']],
    faqs: [['三折页怎么排？', '按折线分三栏，注意内外页顺序，避免打开后顺序错乱。'], ['户外张贴用什么纸？', '建议覆膜或选用耐候材料，普通铜版纸遇水易坏。'], ['能做成异形吗？', '可以，需加刀模费，数量少时不划算。']] },

  { g: 'print', slug: 'print-sticker', name: '不干胶标签', lead: '标签看着小，材质与胶水选错就会出现翘边、掉色、撕不干净。',
    points: ['按贴附表面选胶：纸箱、塑料、玻璃各不相同', '小字与条码需保证印刷精度与对比度', '户外或冷藏环境选耐候材质'],
    specs: [['材质', '铜版纸 / PET / PVC'], ['胶型', '永久 / 可移 / 冷冻'], ['工艺', '模切 / 烫金 / 覆膜'], ['参考工期', '3–6 个工作日']],
    faqs: [['为什么贴上去翘边？', '多为胶型与表面不匹配，或贴附时未清洁除尘。'], ['能一张张手撕吗？', '可以，做模切加半断，或改可移胶。'], ['条码扫不出来？', '检查印刷精度与对比度，条码尺寸不能随意缩放。']] },

  { g: 'print', slug: 'print-bag', name: '手提袋与包装', lead: '手提袋是移动的广告位，克重、绳材与结构决定它能不能被重复使用。',
    points: ['按承重选纸：250–350g 为主，重物需加内衬', '绳材（纸绳、棉绳、PP 绳）影响手感与成本', '覆膜提升耐折与防水，但不利于回收'],
    specs: [['纸张', '250g / 300g / 350g'], ['绳', '纸绳 / 棉绳 / PP'], ['工艺', '覆膜 / 烫金 / UV'], ['参考工期', '5–10 个工作日']],
    faqs: [['为什么袋子容易破？', '多为克重不足或底部粘合不到位，承重与结构要匹配。'], ['能印大面积深色吗？', '可以，建议覆膜，避免折边掉墨。'], ['有最小起订量吗？', '纸袋通常有起订量，数量越少单价越高。']] },

  { g: 'print', slug: 'print-form', name: '票据联单与信封', lead: '联单、收据与信封属于功能性印刷品，编号、复写与尺寸合规比设计更重要。',
    points: ['联单按用途定联数，复写纸或自显纸选择不同', '需要编号的提前说明，避免后期手工补号', '信封按邮政标准尺寸制作，避免加收或退件'],
    specs: [['联单', '2–5 联，可无碳复写'], ['信封', '按国家标准尺寸'], ['工艺', '打孔 / 编号 / 胶封'], ['参考工期', '4–8 个工作日']],
    faqs: [['联单能自定义编号吗？', '可以，需在印刷前确定起始号与位数。'], ['信封尺寸能随便定吗？', '不能，超规格可能影响邮寄与分拣。'], ['无碳复写会褪色吗？', '保存环境潮湿高温会加速褪色，建议避光干燥存放。']] },
];

/* ---------- 案例分类页 ---------- */
const CASES = [
  ['case-sign', '门头招牌案例', '/mtzp/', 'sign.html', '门头招牌', '门头招牌的做法差别，一眼能看出来：底板材质、字的厚度、灯带的藏法。'],
  ['case-letters', '发光字案例', '/fgz/', 'letters.html', '发光字', '发光字看三件事：白天字形是否干净、夜里光是否均匀、边角收口是否利落。'],
  ['case-wall', '形象墙案例', '/xxq/', 'wall.html', '形象墙', '形象墙的差别在比例：字与墙的距离、灯与字的层次、收边的干净程度。'],
  ['case-lightbox', '灯箱导视案例', '/dxzz/', 'lightbox.html', '灯箱导视', '灯箱与导视看亮度是否均匀、画面是否发灰、信息层级是否清楚。'],
  ['case-lighting', '楼体亮化案例', '/lhgc/', 'lighting.html', '亮化工程', '亮化看层次：主视面亮、轮廓勾、暗部留，不是整栋打亮。'],
  ['case-print', '印刷物料案例', '/xchc/', 'print.html', '彩色印刷', '印刷看色准与工艺：覆膜、烫金、击凸，细节决定质感。'],
  ['case-plaque', '牌匾标识案例', '/pbzz/', 'signsystem.html', '标识标牌', '牌匾与标识看比例与材质搭配，木作、石材与金属各有各的用法。'],
  ['case-mix', '综合案例', '/', 'services.html', '综合项目', '整体项目看协同：门头、灯箱、形象墙与印刷物料风格是否统一。'],
];

/* ---------- 资讯分类页 ---------- */
const NEWS_CATS = [
  ['news-insight', '行业观察', '从材料、工艺到验收，把行业里容易踩坑的地方写清楚。',
    ['news-1.html', '门头招牌怎么做才不返工：尺寸、材质与灯光的三个前提', '2026 / 11 / 26', '量尺不准、材质选错、灯光过亮，是返工率最高的三件事。'],
    ['news-4.html', '广告字怎么分类，不同环境该怎么选', '2026 / 11 / 24', '立体字与发光字各自的家底，以及三种场景的选型顺序。'],
    ['news-5.html', '写字楼的标识系统怎么配：五类标识与设置位置', '2026 / 11 / 22', '楼层索引、楼层牌、区域房号、功能与安全标识的布点原则。'],
    ['news-6.html', '招牌的色彩，为什么比图形更先被看见', '2026 / 11 / 18', '先看周边再定主色，明度差决定能不能远读。']],
  ['news-tips', '经验分享', '做过的项目里总结出来的判断方法，能少走一趟就少走一趟。',
    ['news-2.html', '发光字用两年就不亮了？先看这三个地方', '2026 / 11 / 20', '电源、防水、散热，多数“不亮”不是灯珠坏了。'],
    ['news-3.html', '印刷文件总是出错？印前检查清单', '2026 / 11 / 15', '出血、转曲、CMYK、分辨率，交稿前逐项过一遍。'],
    ['news-1.html', '门头招牌防返工：尺寸、材质与灯光', '2026 / 11 / 26', '安装前要确认的两件事，确认越早工期越稳。']],
  ['news-company', '公司动态', '门店、服务与业务调整的公告，都在这里。',
    ['#a1', '门店地址迁至成华区双桥路171号附7号商铺', '2026 / 11 / 10', '新址可现场看样、量尺与咨询，营业时间 09:00–20:00。'],
    ['#a2', '售后服务专线调整：135-5025-3625', '2026 / 11 / 08', '已有项目的维修、更换与维护咨询，统一由售后专线受理。'],
    ['#a3', '新增 400 电话办理业务', '2026 / 11 / 05', '对外统一号码、来电分流与通话记录，按接听规模配置。']],
];

const phero = (bg, crumbs, h1, sub, meta) => `
<section class="phero phero--leaf">
  <div class="phero__bg" style="background-image:url('${bg}')"></div>
  <div class="phero__scrim"></div>
  <div class="wrap">
    <div class="crumbs">${crumbs}</div>
    <h1>${h1}</h1>
    <p class="phero__sub">${sub}</p>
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
<body data-page="${opt.parentKey}">
<!--#HEAD-->
<main>
${opt.body}
</main>
<!--#FOOT-->
<script src="js/main.js"></script>
</body>
</html>
`;

const leafBody = (it) => {
  const g = GROUPS[it.g];
  const key = g.parent.replace('.html', '');
  const name = g.parentName;
  const bg = pick(g.key, 1, 0)[0] || 'assets/cn-hero.jpg';
  const thumbs = pick(g.key, 4, ITEMS.filter(x => x.g === it.g).indexOf(it) + 1);
  const sibs = ITEMS.filter(x => x.g === it.g && x.slug !== it.slug);
  const steps = g.steps;
  const caseMap = { sign: 'case-sign.html', letters: 'case-letters.html', wall: 'case-wall.html', box: 'case-lightbox.html', lighting: 'case-lighting.html', ss: 'case-plaque.html', print: 'case-print.html', metal: 'case-letters.html' };
  return `
${phero(bg,
  `<a href="index.html">首页</a><i>／</i><a href="services.html">业务板块</a><i>／</i><a href="${g.parent}">${name}</a><i>／</i><span>${it.name}</span>`,
  `${it.name.replace(/(字|门头|墙|灯箱|标识|印刷|牌匾|导视)/, '<span>$1</span>')}`,
  it.lead,
  `<span>${name}</span><span><a href="${caseMap[it.g] || 'cases.html'}">看同类案例</a></span><span><a href="contact.html">预约量尺</a></span>`)}

<section class="psec">
  <div class="wrap cols">
    <div class="prose reveal">
      <span class="kicker">做法与要点</span>
      <h2>${it.name}<span>怎么做好</span></h2>
      <p class="lead">${it.lead}</p>
      <ul class="hl-list">
${it.points.map(p => `        <li>${p}</li>`).join('\n')}
      </ul>
      <table class="spec">
        <caption>${g.specTitle}</caption>
${it.specs.map(([k, v]) => `        <tr><td>${k}</td><td>${v}</td></tr>`).join('\n')}
      </table>
      <p class="note">以上为常见做法与参考区间，实际以现场条件、材料供应与合同约定为准；涉及用电、高空与报批的环节按相关规定执行。</p>
    </div>
    <div class="aside reveal">
      <div class="acard">
        <h4>所属栏目</h4>
        <ul>
          <li><a href="${g.parent}">${name}总览 <em>→</em></a></li>
          <li><a href="${caseMap[it.g] || 'cases.html'}">同类案例 <em>→</em></a></li>
          <li><a href="process.html">服务流程 <em>→</em></a></li>
          <li><a href="after-sales.html">售后与质保 <em>→</em></a></li>
        </ul>
      </div>
      <div class="acard">
        <h4>工艺示意</h4>
        <div class="gal" style="grid-template-columns:1fr">
${thumbs.slice(0, 2).map((u, i) => `          <figure><img src="${u}" alt="${it.name}案例示意" loading="lazy"><figcaption>案例 0${i + 1}<SPAN>示意</SPAN></figcaption></figure>`).join('\n')}
        </div>
      </div>
    </div>
  </div>
</section>

<section class="psec psec--cream2">
  <div class="wrap">
    <div class="sec-title reveal"><span class="kicker">Process</span><h2>${it.name}<span>的四个环节</span></h2></div>
    <div class="steps">
${steps.map((s, i) => `      <div class="step reveal"><div class="step__no">${'壹贰叁肆'[i]}</div><h3>${s}</h3><div class="en">Step ${i + 1}</div><p>${it.name}项目按此环节推进，每步有对应交付物，确认后再进入下一步。</p></div>`).join('\n')}
    </div>
  </div>
</section>

<section class="psec">
  <div class="wrap cols">
    <div class="reveal">
      <div class="sec-title"><span class="kicker">FAQ</span><h2>关于${it.name}<span>常被问到</span></h2></div>
      <div class="faq">
${it.faqs.map(([q, a], i) => `        <details${i === 0 ? ' open' : ''}><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
      </div>
    </div>
    <div class="aside reveal">
      <div class="acard">
        <h4>案例参考</h4>
        <div class="gal">
${thumbs.map((u, i) => `          <figure><img src="${u}" alt="${it.name}案例 ${i + 1}" loading="lazy"><figcaption>案例 0${i + 1}<SPAN>示意</SPAN></figcaption></figure>`).join('\n')}
        </div>
        <p class="note" style="margin-top:10px">图片来源：本站原案例库，品牌名称与标识归权利人所有，仅作工艺示例。</p>
      </div>
    </div>
  </div>
</section>

<section class="psec psec--cream2">
  <div class="wrap">
    <div class="sec-title reveal"><span class="kicker">Related</span><h2>同类<span>细分项目</span></h2></div>
    <div class="tiles">
${sibs.map(x => `      <article class="tile reveal"><h3><a href="${x.slug}.html">${x.name}</a></h3><p>${x.lead.slice(0, 44)}…</p><a class="svc-more" href="${x.slug}.html">查看详情 →</a></article>`).join('\n')}
    </div>
  </div>
</section>

<section class="ctaband">
  <div class="wrap">
    <h3>要按<span>${it.name}</span>做一版方案？</h3>
    <p>把位置、尺寸与想要的效果说清楚，先给方案与预算区间，再约上门量尺。</p>
    <div class="ctaband__btns"><a class="btn btn--gold" href="tel:4009990004">400-999-0004</a><a class="btn btn--line" href="contact.html">留言 / 到店</a></div>
  </div>
</section>`;
};

/* 生成业务子页 */
let n = 0;
for (const it of ITEMS) {
  const g = GROUPS[it.g];
  const body = leafBody(it);
  const text = shell({
    title: `${it.name} - 舜王广告 - 成都舜王科技有限公司综合业务部`,
    desc: `${it.lead.slice(0, 90)}`.replace(/"/g, ''),
    kw: [it.name, g.parentName, '成都' + it.name, '成都' + g.parentName].join(','),
    parentKey: g.parent.replace('.html', ''),
    body,
  });
  fs.writeFileSync(P(it.slug + '.html'), text, 'utf8');
  n++;
}

/* 生成案例分类页 */
for (const [slug, title, key, parent, pname, intro] of CASES) {
  const imgs = pick(key, 6, 0);
  const others = CASES.filter(c => c[0] !== slug).slice(0, 5);
  const body = `
${phero(imgs[0] || 'assets/cn-hero.jpg',
  `<a href="index.html">首页</a><i>／</i><a href="cases.html">成功案例</a><i>／</i><span>${title}</span>`,
  `${title.replace('案例', '<span>案例</span>')}`,
  intro,
  `<span><a href="${parent}">${pname}服务</a></span><span><a href="cases.html">全部案例</a></span><span><a href="contact.html">预约量尺</a></span>`)}

<section class="psec">
  <div class="wrap">
    <div class="sec-title reveal"><span class="kicker">Case Gallery</span><h2>${title}<span>一组实拍</span></h2><p class="sec-title__sub">共 ${imgs.length} 张，点击可看大图；图片来自本站原案例库。</p></div>
    <div class="gal gal--case">
${imgs.map((u, i) => `      <figure><img src="${u}" alt="${title} ${i + 1}" loading="lazy"><figcaption>案例 0${i + 1}<SPAN>${pname}</SPAN></figcaption></figure>`).join('\n')}
    </div>
  </div>
</section>

<section class="psec psec--cream2">
  <div class="wrap">
    <div class="sec-title reveal"><span class="kicker">More</span><h2>其他<span>案例分类</span></h2></div>
    <div class="tiles">
${others.map(o => `      <article class="tile reveal"><h3><a href="${o[0]}.html">${o[1]}</a></h3><p>${o[5].slice(0, 40)}…</p><a class="svc-more" href="${o[0]}.html">看图 →</a></article>`).join('\n')}
    </div>
  </div>
</section>

<section class="ctaband">
  <div class="wrap">
    <h3>想做<span>${pname}</span>的同款效果？</h3>
    <p>发一张现场照片和大致尺寸，我们先判断可行性，再约上门。</p>
    <div class="ctaband__btns"><a class="btn btn--gold" href="tel:4009990004">400-999-0004</a><a class="btn btn--line" href="${parent}">看${pname}做法</a></div>
  </div>
</section>`;
  fs.writeFileSync(P(slug + '.html'), shell({
    title: `${title} - 舜王广告 - 成都舜王科技有限公司综合业务部`,
    desc: `${intro}`,
    kw: [title, pname, '成都' + pname + '案例', '成都广告案例'].join(','),
    parentKey: 'cases',
    body,
  }), 'utf8');
  n++;
}

/* 生成资讯分类页 */
for (const [slug, title, intro, list] of NEWS_CATS) {
  const items = list.map(([href, t, d, s]) => `
      <article class="acard" style="padding:24px">
        <p class="meta">${d} · ${title}</p>
        <h3 style="margin:0 0 10px"><a href="${href}" style="color:#2b1d16;text-decoration:none">${t}</a></h3>
        <p style="color:#6d5a48;margin:0 0 12px">${s}</p>
        <a class="btn btn--line" href="${href}">阅读全文 →</a>
      </article>`).join('\n');
  const body = `
${phero('assets/cn-print.jpg',
  `<a href="index.html">首页</a><i>／</i><a href="news.html">新闻资讯</a><i>／</i><span>${title}</span>`,
  `<span>${title}</span>`,
  intro,
  `<span><a href="news.html">全部资讯</a></span><span><a href="news-insight.html">行业观察</a></span><span><a href="news-tips.html">经验分享</a></span>`)}
<section class="psec">
  <div class="wrap">
    <div class="sec-title reveal"><span class="kicker">${title}</span><h2>${title}<span>文章列表</span></h2></div>
    <div class="news-list">${items}</div>
  </div>
</section>
${slug === 'news-company' ? `<section class="psec psec--cream2" id="a1">
  <div class="wrap">
    <div class="sec-title reveal"><span class="kicker">公告</span><h2>门店与服务<span>调整说明</span></h2></div>
    <div class="prose reveal">
      <h3 id="a1">一、门店地址迁至成华区双桥路171号附7号商铺</h3>
      <p class="meta">2026 / 11 / 10 · 公司动态</p>
      <p>营业与展示地址调整至成都市成华区双桥路171号附7号商铺，可现场看样、量尺与咨询。营业时间为周一至周日 09:00–20:00，到店前建议先电话确认，避免外出施工时无人接待。</p>
      <h3 id="a2">二、售后服务专线：135-5025-3625</h3>
      <p class="meta">2026 / 11 / 08 · 公司动态</p>
      <p>已有项目的维修、更换与维护咨询，统一由售后专线受理；报修时请说明项目位置、故障现象与安装时间，便于判断是否需要上门。</p>
      <h3 id="a3">三、新增 400 电话办理业务</h3>
      <p class="meta">2026 / 11 / 05 · 公司动态</p>
      <p>面向需要统一对外号码的客户，提供 400 号码办理、来电分流与通话记录配置，具体号段与资费以运营服务商提供为准，详见 <a href="tel400.html">400 电话办理</a>。</p>
    </div>
  </div>
</section>` : ''}
<section class="ctaband">
  <div class="wrap">
    <h3>有项目想<span>先问问</span>？</h3>
    <p>电话里把位置、尺寸与风格说清楚，我们先给判断与预算区间。</p>
    <div class="ctaband__btns"><a class="btn btn--gold" href="tel:4009990004">400-999-0004</a><a class="btn btn--line" href="contact.html">留言 / 到店</a></div>
  </div>
</section>`;
  fs.writeFileSync(P(slug + '.html'), shell({
    title: `${title} - 舜王广告 - 成都舜王科技有限公司综合业务部`,
    desc: intro,
    kw: [title, '新闻资讯', '成都广告', '舜王广告'].join(','),
    parentKey: 'news',
    body,
  }), 'utf8');
  n++;
}

console.log('generated', n, 'pages');
