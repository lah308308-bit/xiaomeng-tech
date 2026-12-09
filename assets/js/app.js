/* ==========================================================================
   天津晓梦科技有限公司 — 官网 2026
   ========================================================================== */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const num = (n) => n.toLocaleString("zh-CN");
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ---------------------------------------------------------- capability */
  const CAPS = [
    {
      icon: "i-mic", name: "语音与方言", img: "audio-wave.jpg",
      desc: "ASR 转写、AST 翻译、TTS 采集、音色录制、音频切分降噪",
      mv: "98", mu: "%", mt: "长沙方言字符级准确率"
    },
    {
      icon: "i-image", name: "图像与视频", img: "art-3.jpg",
      desc: "2D 拉框、多边形分割、关键点、视频切片打轴、OCR 与 Caption",
      mv: "17", mu: "万", mt: "教育切题检测标注框"
    },
    {
      icon: "i-brain", name: "大模型评测", img: "edu-english.jpg",
      desc: "SFT 数据、RLHF 偏好排序、背对背评分、FC 评估、长文本理解",
      mv: "33,000", mu: "+", mt: "多语种人工测评"
    },
    {
      icon: "i-shield", name: "AI 安全", img: "edu-fire.jpg",
      desc: "对抗 prompt 构造、越狱路径覆盖、安全红线与长上下文边界测试",
      mv: "8,800", mu: "", mt: "对抗性越狱测试集"
    },
    {
      icon: "i-bot", name: "具身智能", img: "building.jpg",
      desc: "头显 / 夹爪 / 外骨骼三形态采集，动作精标与轨迹核验",
      mv: "169", mu: "", mt: "可落地采集场景"
    },
    {
      icon: "i-cube", name: "3D 与数字资产", img: "model3d-view.jpg",
      desc: "3D 点云与 OCC 占据栅格、手部关键点、建模拓扑 UV 与 PBR 材质",
      mv: "99,124", mu: "", mt: "3D 点云标注框"
    },
    {
      icon: "i-globe", name: "游戏出海", img: "art-1.jpg",
      desc: "TEP 本地化、LQA / VQA 测试、原画风格评估、角色配音与语言资产",
      mv: "20", mu: "+", mt: "语种长线版本运营"
    },
    {
      icon: "i-cart", name: "内容电商", img: "art-2.jpg",
      desc: "商品类目相关性、属性卖点评估、CPV 挂载、页面效果评测",
      mv: "50", mu: "万", mt: "条类目判断 · 98.5%"
    },
    {
      icon: "i-book", name: "专业垂类", img: "edu-poetry.jpg",
      desc: "临床医学、数理推演、代码 / 金融 / 法律题目与解题过程纠错",
      mv: "95", mu: "%", mt: "代码标注 10,000 题"
    }
  ];

  /* --------------------------------------------------------------- cases */
  const CASES = [
    {
      id: "c1", cat: "ecom", catLabel: "内容电商", client: "字节跳动",
      title: "电商品类相关性判断", mv: "50", mu: "万条",
      short: "搜索词与商品类目匹配度，覆盖服饰、家居、美妆，抽检 20% 仍达 98.5%。",
      metrics: [{ v: "50 万", l: "标注数据（条）" }, { v: "98.5%", l: "抽检准确率" }, { v: "20%", l: "抽检比例" }, { v: "2025.06–2026.04", l: "项目周期" }],
      body: [
        "客户需要在大促周期内持续扩充电商类目体系，并要求标注结果可直接支撑搜索与推荐的类目召回。项目档位 20 万 ~ 100 万，在 TCS 作业平台完成。",
        "我们把类目判定拆成「搜索词意图 → 商品主类目 → 属性匹配」三层规则，先做规则样例对齐，再分批下发。每批独立标注后背对背抽检，不合格批次整批返修。"
      ],
      bullets: ["覆盖服饰、家居、美妆等核心类目", "独立标注 + 背对背抽检双层质控", "商品基础信息建设累计 3 万+ 条", "CPV 单元格挂载 12,000 条"]
    },
    {
      id: "c2", cat: "edu", catLabel: "教育", client: "作业帮", img: "edu-english.jpg",
      title: "教育垂类切题检测", mv: "17", mu: "万框",
      short: "40 人标注团队 + 7 人质检团队，验收准确率 99.72%，教育视觉框标注标杆。",
      metrics: [{ v: "17 万", l: "标注框（个）" }, { v: "99.72%", l: "验收准确率" }, { v: "40 + 7", l: "标注 / 质检" }, { v: "2026.01–2026.03", l: "项目周期" }],
      body: [
        "切题检测要求精确框出题干与解析区域，框的边界直接决定下游模型效果。我们在客户自有平台作业，按题型分组，每组配置固定质检。",
        "执行期采用「日抽检 + 周复盘」，偏差样本当天打回，规则疑问当天收敛，最终验收准确率 99.72%。"
      ],
      bullets: ["40 人标注 + 7 人质检分层配置", "按题型分组，固定质检跟组", "日抽检 + 周复盘机制", "项目档位 5 万 ~ 20 万"]
    },
    {
      id: "c3", cat: "3d", catLabel: "3D / 点云", client: "阿里巴巴",
      title: "3D 点云标注与 OCC", mv: "99,124", mu: "框",
      short: "智能驾驶场景的 2D/3D 拉框、多边形分割与占据栅格标注，共 7,410 帧。",
      metrics: [{ v: "99,124", l: "标注框（个）" }, { v: "7,410", l: "标注帧" }, { v: "2D + 3D", l: "标注类型" }, { v: "OCC", l: "占据栅格" }],
      body: [
        "点云标注对空间一致性要求高，同一目标在连续帧中的尺寸与朝向必须稳定。我们建立帧间一致性检查，避免跳变。",
        "OCC 占据栅格需要按体素粒度判定占用状态，标注完成后统一做可视化回放复核。"
      ],
      bullets: ["2D/3D 拉框 + 多边形分割", "帧间尺寸与朝向一致性检查", "OCC 占据栅格体素标注", "可视化回放复核"]
    },
    {
      id: "c4", cat: "embodied", catLabel: "具身智能", client: "知乎",
      title: "工厂场景具身采集", mv: "2", mu: "万小时",
      short: "工厂实景采集工位操作动作与车间场景，整理多模态素材用于策略训练。",
      metrics: [{ v: "2 万 h", l: "工厂场景采集" }, { v: "3 形态", l: "头显 / UMI / 外骨骼" }, { v: "66 条", l: "支持工序" }],
      body: [
        "工厂环境对设备佩戴与走位有严格安全要求，我们与现场负责人共同制定作业规范，按工位分批进场。",
        "采集内容包含第一视角录像、腕部视角、手部位姿与语义标注，交付前统一做片段切分与质量核验。"
      ],
      bullets: ["工厂实景作业，符合现场安全规范", "第一视角 + 腕部视角同步", "按工位分批进场采集", "片段切分与质量核验后交付"]
    },
    {
      id: "c5", cat: "voice", catLabel: "语音方言", client: "希尔贝壳", img: "audio-wave.jpg",
      title: "九方言 ASR + AST", mv: "20", mu: "h / 语种",
      short: "重庆、成都、冀鲁官话、粤语、天津、河南、陕西、闽南、武汉，半月各交付 20 小时。",
      metrics: [{ v: "9", l: "覆盖方言" }, { v: "20h", l: "每语种有效时长" }, { v: "15 天", l: "交付周期" }],
      body: [
        "难点在于一个视频里常混有多种方言，需要人工逐段识别并分配对应方言人员。我们配备专人按时间段排班，把不同方言段落路由给对应母语标注员。",
        "ASR 要求人工转写正确率 ≥ 98%（按字符计），标点与无效数据区间需严格标注。"
      ],
      bullets: ["一个视频多方言的人工识别与拆段", "专人专项按时间差排班", "字符级转写正确率 ≥ 98%", "三期交付，节奏稳定"]
    },
    {
      id: "c6", cat: "game", catLabel: "游戏出海", client: "字节跳动", img: "art-1.jpg",
      title: "原画评估与 3D 建模标注", mv: "45", mu: "+ 项目",
      short: "原画风格评估、角色场景美术规范标注、3D 模型拉框与地图 POI 校验。",
      metrics: [{ v: "45+", l: "在执 / 已交付项目" }, { v: "20+", l: "语种本地化" }, { v: "TEP", l: "翻译 / 编辑 / 精校" }],
      body: [
        "游戏出海项目需要同时理解美术规范与语言文化。原画评估由具备美术背景的标注人执行，按风格、完成度、规范符合度打分。",
        "3D 建模标注覆盖模型拉框、多边形分割与地图 POI 校验，配套 LQA 语言质量与 VQA 视觉适配测试。"
      ],
      bullets: ["原画风格评估与美术规范标注", "3D 模型拉框 / 多边形分割", "游戏地图 POI 与商城信息校验", "LQA + VQA 双线测试"]
    },
    {
      id: "c7", cat: "ecom", catLabel: "内容电商", client: "小红书 / 字节电商",
      title: "商品类目与卖点评估", mv: "7,550", mu: "条",
      short: "属性卖点准确率评估与图片信息一致性核对，两期独立标注加交叉复核。",
      metrics: [{ v: "7,550", l: "属性卖点评估（条）" }, { v: "3 万+", l: "商品基础信息（条）" }, { v: "2 期", l: "独立标注 + 复核" }],
      body: ["属性卖点评估分两期执行，每期由不同标注同学独立完成，再由质检交叉比对不一致项，拉齐口径后输出最终结论。", "对图片与商品信息不匹配的情况单独建立标签体系，便于客户回流到商品治理流程。"],
      bullets: ["类目挂载与图片信息匹配核对", "属性卖点准确率评估", "不一致项拉齐后二次确认", "输出可回流的结构化标签"]
    },
    {
      id: "c8", cat: "edu", catLabel: "教育", client: "作业帮",
      title: "学科 AI 答疑评测", mv: "7,600", mu: "条",
      short: "K12 学科答疑场景的模型回答质量评测，三维打分并留理由。",
      metrics: [{ v: "7,600", l: "评测数据（条）" }, { v: "K12", l: "覆盖学段" }, { v: "3 维", l: "评分维度" }],
      body: ["评测按「答案正确性 / 解题步骤完整性 / 表达可读性」三维打分，并要求评测人写出判定理由。", "学科题目由对应专业背景人员作业，数学、物理、化学分别由不同小组承担，避免跨学科误判。"],
      bullets: ["三维评分 + 理由留痕", "按学科匹配专业背景人员", "不一致结果统一拉齐", "可直接用于模型迭代"]
    },
    {
      id: "c9", cat: "voice", catLabel: "语音方言", client: "阿里巴巴",
      title: "四川方言打标与评测", mv: "8,625", mu: "条",
      short: "方言打标、8 城采集校对、TTS 评测，配套多语种音色录制 50 小时。",
      metrics: [{ v: "8,625", l: "四川方言打标（条）" }, { v: "800", l: "采集校对 · 8 城" }, { v: "200", l: "TTS 评测（条）" }, { v: "50h", l: "音色录制" }],
      body: ["方言打标需要同时处理语音转写与方言词汇归一，我们建立四川方言常用词表作为判定依据，减少标注员之间的用字分歧。", "音色录制在受控录音环境完成，按语种与性别分层选人，交付前统一降噪与时轴对齐。"],
      bullets: ["方言词表辅助归一", "8 城方言采集校对 800 条", "TTS 评测 200 条", "多语种音色录制 50 小时"]
    },
    {
      id: "c10", cat: "voice", catLabel: "语音方言", client: "夸克 / 阿里巴巴",
      title: "方言字典与方言评测", mv: "6,481", mu: "条",
      short: "5 城方言字典、6 城方言评测，以及印尼语双评测等小语种专项。",
      metrics: [{ v: "6,481", l: "方言字典（条）" }, { v: "7,000", l: "方言评测（条）" }, { v: "300,000", l: "英文采集（条）" }],
      body: ["方言字典需要为同一词条给出方言读音、释义与用例，我们按城市分包，每城由本地母语者主笔、另一人复核。", "方言评测使用统一评分规则，评测人需给出扣分理由，便于客户回溯争议样本。"],
      bullets: ["5 城方言字典 + 6 城方言评测", "本地母语者主笔 + 复核", "小语种评测：巴葡 / 墨西哥西语 / 印尼语", "英文采集 30 万条"]
    },
    {
      id: "c11", cat: "llm", catLabel: "大模型", client: "字节跳动",
      title: "模型生成页面效果评测", mv: "2,000", mu: "条",
      short: "对生成页面视觉效果做多维评测，一次验收通过率 100%。",
      metrics: [{ v: "2,000", l: "评测数据（条）" }, { v: "100%", l: "一次验收通过率" }, { v: "10 人", l: "标注团队" }, { v: "20–100 万", l: "项目档位" }],
      body: ["评测对象为模型生成的页面效果图，需要从布局合理性、视觉一致性、内容完整度等维度打分并说明理由。", "项目启动前先做 200 条样例对齐，统一评分锚点后再批量执行，因此实现了一次验收全部通过。"],
      bullets: ["先做样例对齐再批量执行", "多维评分 + 理由留痕", "一次验收通过率 100%", "可直接用于生成质量回归"]
    },
    {
      id: "c12", cat: "llm", catLabel: "大模型", client: "集识光年",
      title: "代码生成与调试标注", mv: "10,000", mu: "题",
      short: "代码生成、调试与修复类题目标注，准确率 95%。",
      metrics: [{ v: "10,000", l: "代码题目（题）" }, { v: "95%", l: "标注准确率" }, { v: "1,226", l: "多参考图对比（条）" }],
      body: ["代码类标注要求标注人能独立读懂报错信息并判断修复方案是否等价，我们按语言与技术栈分组作业。", "每题附执行结果与判定理由，无法确定的样本进入专家复核队列。"],
      bullets: ["按语言与技术栈分组", "附执行结果与判定理由", "专家复核兜底", "95% 标注准确率"]
    },
    {
      id: "c13", cat: "safe", catLabel: "AI 安全", client: "至知",
      title: "越狱测试与安全评测", mv: "8,800", mu: "条",
      short: "对抗 prompt 8,800 条、安全评测 6,000 条、长上下文 4,000 条。",
      metrics: [{ v: "8,800", l: "越狱测试集（条）" }, { v: "6,000", l: "安全评测（条）" }, { v: "4,000", l: "长上下文（条）" }, { v: "25,000", l: "社媒案例采集" }],
      body: ["安全评测的价值在于覆盖度与可复现性。我们先按风险类型分类（越狱、偏见、有害内容、隐私等），再针对每类设计多路径对抗样本。", "评测阶段采用多轮对抗测试，记录模型在第几轮失守、以何种方式失守，最终按风险等级输出报告与加固建议。"],
      bullets: ["按风险类型分类设计对抗样本", "多轮对抗，记录失守轮次", "覆盖英语复杂指令集与长上下文边界", "输出风险分级报告与加固建议"]
    },
    {
      id: "c14", cat: "embodied", catLabel: "具身智能", client: "整数智能",
      title: "多模态与具身数据集", mv: "20", mu: "万小时",
      short: "承接多模态与具身数据集的整理、标注与质检，按批次交付可训练数据。",
      metrics: [{ v: "20 万 h", l: "数据集建设规模" }, { v: "500 h", l: "CAI-DAAS 精标" }, { v: "169", l: "可落地场景" }],
      body: ["大规模数据集的关键是批次化与一致性。我们把 169 个场景拆分为可独立交付的批次，每批完成标注后抽样复核再入库。", "动作精标在云端作业环境完成，核验动作轨迹与片段质量，背对背抽检后归档。"],
      bullets: ["169 场景拆分为可交付批次", "阿里云无影云作业环境", "智元 Genie Studio 标注平台", "背对背抽检复核"]
    }
  ];

  /* ------------------------------------------------------------ showcase */
  const SHOW = [
    { img: "art-1.jpg", cap: "游戏出海 · TEP / LQA", ep: "数据服务 / 游戏本地化 · EP.01", title: "让游戏，说 20 种语言", desc: "TEP 翻译 / 编辑 / 精校、LQA 语言质量与 VQA 视觉适配、原画风格评估与角色配音，支撑 20+ 语种长线版本运营。" },
    { img: "edu-poetry.jpg", cap: "内容生产 · 教育动画", ep: "内容生产 / 教育 · EP.02", title: "把知识点，做成动画", desc: "课程讲解、教育动画与科普视频批量生产，单月万级题库解析交付，结合视频素材与 AI 结构化图文。" },
    { img: "audio-wave.jpg", cap: "语音 · 方言 · 字符级 98%", ep: "数据服务 / 语音方言 · EP.03", title: "方言转写，字符级 98%", desc: "长沙方言 ASR 交付 100 小时，字符级转写准确率 98%。方言与小语种采集评测，覆盖 3,000+ 方言人力、2,000+ 小语种人力。" },
    { img: "model3d-view.jpg", cap: "3D 资产 · 拓扑与材质", ep: "资产制作 / 3D · EP.04", title: "可检查、可修改的资产", desc: "模型瑕疵修复、低模拓扑、UV 展开、贴图烘焙与 PBR 材质，按资产复杂度分批，关键节点复核并记录版本。" },
    { img: "building.jpg", cap: "团队 · 5 大交付基地", ep: "公司 / 团队 · EP.05", title: "51 人全职，5000+ 兼职", desc: "全职团队负责规则、统筹与质检，5,000+ 兼职资源池负责规模化执行，5 大交付基地支撑高并发长线项目。" }
  ];

    /* --------------------------------------------------------------- fly */
  const FLY = [
    { img: "art-1.jpg", x: -1.05, y: -0.62, r: -7, w: true },
    { img: "edu-poetry.jpg", x: 0.62, y: -0.92, r: 6, w: false },
    { img: "art-3.jpg", x: 1.22, y: -0.18, r: -4, w: false },
    { img: "audio-wave.jpg", x: 0.82, y: 0.62, r: 8, w: true },
    { img: "edu-fire.jpg", x: -0.28, y: 0.94, r: -6, w: false },
    { img: "art-2.jpg", x: -1.18, y: 0.5, r: 5, w: false },
    { img: "edu-english.jpg", x: -0.72, y: 0.1, r: -10, w: true },
    { img: "building.jpg", x: 1.32, y: 0.92, r: -3, w: true }
  ];

  /* --------------------------------------------------------------- toast */
  function toast(msg) {
    const box = $("#toasts");
    if (!box) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = '<svg><use href="#i-check"/></svg><span></span>';
    el.querySelector("span").textContent = msg;
    box.appendChild(el);
    setTimeout(() => {
      el.style.transition = "opacity .3s, transform .3s";
      el.style.opacity = "0";
      el.style.transform = "translateY(6px)";
      setTimeout(() => el.remove(), 320);
    }, 2100);
  }

  /* --------------------------------------------------------------- theme */
  const root = document.documentElement;
  const themeBtn = $("#themeBtn");
  function setTheme(t, save) {
    root.setAttribute("data-theme", t);
    if (save) {
      try { localStorage.setItem("xm-theme", t); } catch (e) {}
    }
    document.querySelector('meta[name="theme-color"]').setAttribute("content", t === "dark" ? "#121110" : "#f4f2ec");
    if (themeBtn) {
      themeBtn.innerHTML = '<svg><use href="#i-' + (t === "dark" ? "sun" : "moon") + '"/></svg>';
      themeBtn.setAttribute("aria-label", t === "dark" ? "切换到浅色" : "切换到深色");
    }
  }
  let saved = null;
  try { saved = localStorage.getItem("xm-theme"); } catch (e) {}
  setTheme(saved === "dark" ? "dark" : "light");
  themeBtn && themeBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    setTheme(next, true);
    toast(next === "dark" ? "已切换到深色" : "已切换到浅色");
  });

  /* ---------------------------------------------------------------- menu */
  const menu = $("#menu");
  function toggleMenu(open) {
    if (!menu) return;
    menu.classList.toggle("is-open", open);
    document.body.classList.toggle("is-lock", open);
    const b = $("#menuBtn");
    if (b) b.setAttribute("aria-expanded", String(open));
  }
  $("#menuBtn") && $("#menuBtn").addEventListener("click", () => toggleMenu(true));
  $("#menuClose") && $("#menuClose").addEventListener("click", () => toggleMenu(false));
  $$(".menu__i").forEach((a) => a.addEventListener("click", () => toggleMenu(false)));

  /* -------------------------------------------------------------- reveal */
  const rvs = $$("[data-rv]");
  if (rm || !("IntersectionObserver" in window)) {
    rvs.forEach((el) => el.classList.add("in"));
  } else {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      }),
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
    );
    rvs.forEach((el) => io.observe(el));
  }

  /* ------------------------------------------------------------ counters */
  function count(el) {
    const target = parseFloat(el.dataset.count || "0");
    const suf = el.dataset.suffix || "";
    const dur = 1500;
    const t0 = performance.now();
    const isF = target % 1 !== 0;
    function f(now) {
      const p = Math.min((now - t0) / dur, 1);
      const e = 1 - Math.pow(1 - p, 3);
      const v = target * e;
      const txt = isF ? v.toFixed(2) : num(Math.round(v));
      el.innerHTML = txt + (suf ? "<i>" + suf + "</i>" : "");
      if (p < 1) requestAnimationFrame(f);
      else el.innerHTML = (isF ? target.toFixed(2) : num(target)) + (suf ? "<i>" + suf + "</i>" : "");
    }
    requestAnimationFrame(f);
  }
  const cts = $$("[data-count]");
  if (rm || !("IntersectionObserver" in window)) {
    cts.forEach((el) => {
      el.innerHTML = num(parseFloat(el.dataset.count)) + (el.dataset.suffix ? "<i>" + el.dataset.suffix + "</i>" : "");
    });
  } else {
    const co = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { count(e.target); co.unobserve(e.target); } }),
      { threshold: 0.4 }
    );
    cts.forEach((el) => co.observe(el));
  }

  /* -------------------------------------------------------- capabilities */
  const idx = $("#idx");
  if (idx) {
    idx.innerHTML = CAPS.map((c, i) => `
      <button class="idx__row" data-img="${c.img}" data-name="${c.name}">
        <span class="idx__no">${String(i + 1).padStart(2, "0")}</span>
        <span class="idx__name"><svg><use href="#${c.icon}"/></svg>${c.name}</span>
        <span class="idx__desc">${c.desc}</span>
        <span class="idx__metric"><b>${c.mv}</b>${c.mu}<br><span style="font-size:10.5px;color:var(--muted)">${c.mt}</span></span>
        <span class="idx__arrow"><svg><use href="#i-arrow-ur"/></svg></span>
      </button>`).join("");

    const peek = $("#peek");
    const pimg = peek && peek.querySelector("img");
    const fine = window.matchMedia("(hover:hover) and (min-width:980px)").matches;
    if (fine && peek) {
      $$(".idx__row", idx).forEach((row) => {
        row.addEventListener("mouseenter", () => {
          pimg.src = "assets/img/" + row.dataset.img;
          peek.classList.add("is-on");
        });
        row.addEventListener("mousemove", (e) => {
          peek.style.left = e.clientX + "px";
          peek.style.top = e.clientY + "px";
        });
        row.addEventListener("mouseleave", () => peek.classList.remove("is-on"));
        row.addEventListener("click", () => {
          const c = CASES.find((x) => x.catLabel === row.dataset.name || x.title.includes(row.dataset.name));
          openCase(c ? c.id : CASES[0].id);
        });
      });
    }
  }

  /* ----------------------------------------------------------- showcase */
  const showItems = $$(".showcase__item");
  const showImgs = $$("#showStage img");
  let showI = 0, showTimer = null;
  function setShow(i) {
    showI = (i + SHOW.length) % SHOW.length;
    const d = SHOW[showI];
    showImgs.forEach((im) => im.classList.toggle("is-on", +im.dataset.i === showI));
    showItems.forEach((b) => b.classList.toggle("is-on", +b.dataset.i === showI));
    $("#showCount").textContent = String(showI + 1).padStart(2, "0") + " / 05";
    $("#showEp").textContent = d.ep;
    $("#showTitle").textContent = d.title;
    $("#showDesc").textContent = d.desc;
    $("#showCap").textContent = d.cap;
  }
  showItems.forEach((b) => b.addEventListener("click", () => {
    setShow(+b.dataset.i);
    restartShow();
  }));
  function restartShow() {
    clearInterval(showTimer);
    if (!rm) showTimer = setInterval(() => setShow(showI + 1), 7000);
  }
  restartShow();
  const stage = $("#showStage");
  stage && stage.addEventListener("mouseenter", () => clearInterval(showTimer));
  stage && stage.addEventListener("mouseleave", restartShow);

  /* --------------------------------------------------------- scene grid */
  const sceneGrid = $("#sceneGrid");
  if (sceneGrid) {
    const groups = [["a", 59], ["b", 50], ["c", 36], ["d", 18], ["e", 6]];
    const frag = document.createDocumentFragment();
    let k = 0;
    groups.forEach(([g, n]) => {
      for (let i = 0; i < n; i++) {
        const d = document.createElement("span");
        d.className = "scene__dot";
        d.dataset.g = g;
        d.style.transitionDelay = Math.min(k * 5, 900) + "ms";
        frag.appendChild(d);
        k++;
      }
    });
    sceneGrid.appendChild(frag);
  }

  /* --------------------------------------------------------------- tabs */
  $$(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const k = tab.dataset.tab;
      $$(".tab").forEach((t) => {
        t.classList.toggle("is-on", t === tab);
        t.setAttribute("aria-selected", String(t === tab));
      });
      $$(".panel").forEach((p) => p.classList.toggle("is-on", p.dataset.panel === k));
    });
  });

  /* ----------------------------------------------------- language search */
  const ls = $("#langSearch");
  ls && ls.addEventListener("input", (e) => {
    const q = e.target.value.trim().toLowerCase();
    $$(".lang-word").forEach((w) => {
      const hit = !q || w.textContent.toLowerCase().includes(q);
      w.classList.toggle("is-hit", !!q && hit);
      w.classList.toggle("is-dim", !hit);
    });
    $$(".dialect").forEach((d) => {
      const hit = !q || d.textContent.toLowerCase().includes(q);
      d.style.opacity = hit ? "1" : "0.28";
    });
  });

  /* --------------------------------------------------------------- works */
  const works = $("#works");
  if (works) {
    const shown = CASES.filter((c) => c.img);
    works.innerHTML = shown.map((c) => `
      <button class="work" data-id="${c.id}">
        <div class="work__media">
          <img src="assets/img/${c.img}" alt="${c.title}" loading="lazy">
          <span class="work__badge">VIEW CASE</span>
        </div>
        <div class="work__cap">
          <div>
            <span class="work__no">${c.client} · ${c.catLabel}</span>
            <h3>${c.title}</h3>
            <p>${c.short}</p>
          </div>
          <div class="work__num"><b>${c.mv}</b><span>${c.mu}</span></div>
        </div>
      </button>`).join("") + `
      <button class="work work--more" id="moreTile">
        <div class="work__more">
          <span class="micro">All projects</span>
          <b>14</b>
          <span class="work__moretxt">个已披露项目<br>全部可查</span>
          <span class="work__morearrow"><svg><use href="#i-arrow-d"/></svg></span>
        </div>
      </button>`;

    $$(".work[data-id]", works).forEach((w) => w.addEventListener("click", () => openCase(w.dataset.id)));
    const mt = $("#moreTile");
    mt && mt.addEventListener("click", () => {
      const f = $("#filters");
      f && f.scrollIntoView({ behavior: rm ? "auto" : "smooth", block: "start" });
    });

    // cursor tag
    const tag = $("#cursorTag");
    if (tag && window.matchMedia("(hover:hover) and (min-width:980px)").matches) {
      $$(".work", works).forEach((w) => {
        w.addEventListener("mouseenter", () => tag.classList.add("is-on"));
        w.addEventListener("mousemove", (e) => {
          tag.style.left = e.clientX + "px";
          tag.style.top = e.clientY + "px";
        });
        w.addEventListener("mouseleave", () => tag.classList.remove("is-on"));
      });
    }
  }

  /* ---------------------------------------------------------- case rows */
  const rowsBox = $("#caseRows");
  let curFilter = "all";
  function renderRows() {
    if (!rowsBox) return;
    const list = curFilter === "all" ? CASES : CASES.filter((c) => c.cat === curFilter);
    rowsBox.innerHTML = list.length
      ? list.map((c, i) => `
        <button class="row" data-id="${c.id}">
          <span class="row__l">
            <span class="row__no">${String(i + 1).padStart(2, "0")}</span>
            <span class="row__t">${c.client} · ${c.title}</span>
          </span>
          <span class="row__r">${c.mv} ${c.mu} <svg><use href="#i-arrow"/></svg></span>
        </button>`).join("")
      : '<div style="padding:40px 0;color:var(--muted);font-size:13px">暂无该分类案例。</div>';
    $$(".row", rowsBox).forEach((r) => r.addEventListener("click", () => openCase(r.dataset.id)));
  }
  renderRows();
  $$(".filter").forEach((f) => f.addEventListener("click", () => {
    $$(".filter").forEach((x) => x.classList.toggle("is-on", x === f));
    curFilter = f.dataset.f;
    renderRows();
  }));

  /* -------------------------------------------------------------- drawer */
  const drawer = $("#drawer");
  let lastFocus = null;
  function openCase(id) {
    const c = CASES.find((x) => x.id === id);
    if (!c || !drawer) return;
    lastFocus = document.activeElement;
    $("#dCat").textContent = c.catLabel + " · CASE";
    $("#dTitle").textContent = c.title;
    $("#dClient").textContent = "客户：" + c.client;
    const imgWrap = $("#dImg");
    if (c.img) {
      imgWrap.hidden = false;
      imgWrap.querySelector("img").src = "assets/img/" + c.img;
      imgWrap.querySelector("img").alt = c.title;
    } else {
      imgWrap.hidden = true;
    }
    $("#dMetrics").innerHTML = c.metrics.map((m) => `<div class="drawer__m"><b>${m.v}</b><span>${m.l}</span></div>`).join("");
    $("#dBody").innerHTML =
      c.body.map((p) => `<p>${p}</p>`).join("") +
      `<ul>${c.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>` +
      `<p style="font-size:12px;color:var(--muted);margin-top:18px">如需该项目的详细交付说明与质量报告，可联系商务获取。</p>`;
    drawer.classList.add("is-open");
    document.body.classList.add("is-lock");
    $("#drawerX").focus();
  }
  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove("is-open");
    document.body.classList.remove("is-lock");
    lastFocus && lastFocus.focus && lastFocus.focus();
  }
  $("#drawerX") && $("#drawerX").addEventListener("click", closeDrawer);
  drawer && drawer.addEventListener("click", (e) => { if (e.target === drawer) closeDrawer(); });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeDrawer(); toggleMenu(false); }
  });

  /* ---------------------------------------------------------------- fly */
  const flyBox = $("#flyCards");
  const flySec = $("#field");
  if (flyBox && flySec) {
    const cards = FLY.map((f) => {
      const d = document.createElement("div");
      d.className = "fly__card" + (f.w ? " fly__card--w" : "");
      d.innerHTML = '<img src="assets/img/' + f.img + '" alt="" loading="lazy">';
      flyBox.appendChild(d);
      return { el: d, f };
    });
    let flyTick = false;
    function paintFly() {
      const r = flySec.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = clamp((vh - r.top) / (vh + r.height), 0, 1);
      const focus = 1 - Math.abs(p - 0.5) * 2;
      const base = Math.min(r.width, r.height) * 0.5;
      const dist = base * (1.32 - focus * 0.52);
      const scale = 0.86 + focus * 0.2;
      cards.forEach(({ el, f }) => {
        el.style.transform =
          "translate(-50%,-50%) translate(" + f.x * dist + "px," + f.y * dist + "px) rotate(" +
          (f.r + focus * 2.4) + "deg) scale(" + scale + ")";
        el.style.opacity = String(0.42 + focus * 0.58);
      });
      flyTick = false;
    }
    function onFly() {
      if (!flyTick) { flyTick = true; requestAnimationFrame(paintFly); }
    }
    if (!rm) {
      window.addEventListener("scroll", onFly, { passive: true });
      window.addEventListener("resize", onFly);
      paintFly();
    } else {
      paintFly();
    }
  }

  /* ------------------------------------------------------------- scroll */
  const prog = $("#prog");
  const nav = $("#nav");
  const toTop = $("#toTop");
  let ticking = false;
  function onScroll() {
    const y = window.scrollY;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (prog) prog.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    if (nav) nav.classList.toggle("is-stuck", y > 24);
    if (toTop) toTop.classList.toggle("is-on", y > 700);
    ticking = false;
  }
  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();
  toTop && toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: rm ? "auto" : "smooth" }));

  /* nav active */
  const links = $$(".nav__link");
  const secs = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window && secs.length) {
    const spy = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        const id = "#" + e.target.id;
        links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === id));
      });
    }, { rootMargin: "-42% 0px -52% 0px" });
    secs.forEach((s) => spy.observe(s));
  }

  /* ------------------------------------------------------------- anchors */
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      const t = document.querySelector(id);
      if (!t) return;
      e.preventDefault();
      toggleMenu(false);
      t.scrollIntoView({ behavior: rm ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", id);
    });
  });

  /* ---------------------------------------------------------------- copy */
  $$("[data-copy]").forEach((b) => b.addEventListener("click", async () => {
    const txt = b.dataset.copy;
    try {
      await navigator.clipboard.writeText(txt);
      toast("已复制：" + txt);
    } catch (e) {
      toast("复制失败，请手动选择");
    }
  }));

  /* ---------------------------------------------------------------- faq */
  $$(".faq__q").forEach((q) => q.addEventListener("click", () => {
    const item = q.closest(".faq__item");
    const on = item.classList.contains("is-on");
    $$(".faq__item").forEach((i) => i.classList.remove("is-on"));
    if (!on) item.classList.add("is-on");
  }));

  /* --------------------------------------------------------------- year */
  const yr = $("#yr");
  if (yr) yr.textContent = String(new Date().getFullYear());

  window.__XM = { cases: CASES, openCase };
})();
