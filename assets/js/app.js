/* ==========================================================================
   天津晓梦科技有限公司 — 官网交互
   ========================================================================== */
(function () {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------------- data */
  const CASES = [
    {
      id: "c1", cat: "ecom", catLabel: "内容电商", client: "字节跳动",
      title: "电商品类相关性判断", num: "50 万", unit: "条",
      desc: "判断搜索词与商品类目的匹配度，覆盖服饰、家居、美妆等核心类目，抽检 20% 仍保持准确率。",
      metrics: [{ v: "50 万", l: "标注数据量（条）" }, { v: "98.5%", l: "抽检准确率" }, { v: "20%", l: "抽检比例" }, { v: "2025.06–2026.04", l: "项目周期" }],
      body: [
        "客户需要在大促周期内持续扩充电商类目体系，并要求标注结果可直接支撑搜索与推荐的类目召回。项目档位 20 万 ~ 100 万，在 TCS 作业平台完成。",
        "我们将类目判定拆分为「搜索词意图 → 商品主类目 → 属性匹配」三层规则，先做规则样例对齐，再分批下发。每批数据独立标注后进行背对背抽检，抽检不合格批次整批返修。"
      ],
      bullets: ["覆盖服饰、家居、美妆等核心类目", "独立标注 + 背对背抽检双层质控", "商品基础信息建设累计交付 3 万+ 条", "CPV 单元格挂载 12,000 条"]
    },
    {
      id: "c2", cat: "ecom", catLabel: "内容电商", client: "小红书 / 字节电商",
      title: "商品类目与属性卖点评估", num: "7,550", unit: "条",
      desc: "商品类目挂载、属性卖点准确率评估与图片信息一致性核对，两期独立标注加交叉复核。",
      metrics: [{ v: "7,550", l: "属性卖点评估（条）" }, { v: "3 万+", l: "商品基础信息（条）" }, { v: "2 期", l: "独立标注 + 交叉复核" }],
      body: [
        "属性卖点评估分两期执行，每期由不同标注同学独立完成，再由质检交叉比对不一致项，拉齐口径后输出最终结论。",
        "对图片与商品信息不匹配的情况单独建立标签体系，便于客户回流到商品治理流程。"
      ],
      bullets: ["类目挂载与图片信息匹配核对", "属性卖点准确率评估", "不一致项拉齐后二次确认", "输出可回流的结构化标签"]
    },
    {
      id: "c3", cat: "edu", catLabel: "教育", client: "作业帮",
      title: "教育垂类切题检测标注", num: "17 万", unit: "框",
      desc: "教育垂类大规模视觉框标注标杆案例：40 人标注团队 + 7 人质检团队，准确率 99.72%。",
      metrics: [{ v: "17 万", l: "标注框（个）" }, { v: "99.72%", l: "验收准确率" }, { v: "40 + 7", l: "标注 / 质检人数" }, { v: "2026.01–2026.03", l: "项目周期" }],
      body: [
        "切题检测要求在题目图像中精确框出题干与解析区域，框的边界直接决定下游模型效果。我们在客户自有平台作业，按题型分组，每组配置固定质检。",
        "项目档位 5 万 ~ 20 万。执行期采用「日抽检 + 周复盘」，偏差样本当天打回，规则疑问当天收敛，最终验收准确率 99.72%。"
      ],
      bullets: ["40 人标注 + 7 人质检的分层配置", "按题型分组，固定质检跟组", "日抽检 + 周复盘机制", "教育垂类大规模视觉框标注标杆"]
    },
    {
      id: "c4", cat: "edu", catLabel: "教育", client: "作业帮",
      title: "学科 AI 答疑评测", num: "7,600", unit: "条",
      desc: "面向 K12 学科答疑场景的模型回答质量评测，覆盖正确性、步骤完整性与表达可读性。",
      metrics: [{ v: "7,600", l: "评测数据（条）" }, { v: "K12", l: "覆盖学段" }, { v: "3 维", l: "评分维度" }],
      body: [
        "评测按「答案正确性 / 解题步骤完整性 / 表达可读性」三维打分，并要求评测人写出判定理由。",
        "学科题目由对应专业背景人员作业，数学、物理、化学分别由不同小组承担，避免跨学科误判。"
      ],
      bullets: ["三维评分 + 理由留痕", "按学科匹配专业背景人员", "不一致结果统一拉齐", "输出可直接用于模型迭代的评测集"]
    },
    {
      id: "c5", cat: "voice", catLabel: "语音方言", client: "希尔贝壳",
      title: "九方言 ASR + AST 数据交付", num: "20h", unit: "/ 语种",
      desc: "重庆话、四川成都话、冀鲁官话、粤语、天津话、河南话、陕西话、闽南话、武汉话，半月内每语种交付 20 小时。",
      metrics: [{ v: "9", l: "覆盖方言" }, { v: "20h", l: "每语种有效时长" }, { v: "15 天", l: "交付周期" }],
      body: [
        "难点在于一个视频里常混有多种方言，需要人工逐段识别并分配对应方言人员。我们配备专人按时间段排班，把不同方言段落路由给对应母语标注员。",
        "ASR 要求人工转写正确率 ≥ 98%（按字符计），标点、无效数据区间需严格标注。"
      ],
      bullets: ["一个视频多方言的人工识别与拆段", "专人专项：按时间差安排对应方言人员", "字符级转写正确率 ≥ 98%", "三期交付，节奏稳定"]
    },
    {
      id: "c6", cat: "voice", catLabel: "语音方言", client: "阿里巴巴",
      title: "四川方言打标与方言评测", num: "8,625", unit: "条",
      desc: "四川方言打标、方言采集校对、方言 TTS 评测，配套多语种音色录制与人声数据。",
      metrics: [{ v: "8,625", l: "四川方言打标（条）" }, { v: "800", l: "方言采集校对 · 8 城" }, { v: "200", l: "TTS 评测 · 南京/北京" }, { v: "50h", l: "音色录制" }],
      body: [
        "方言打标需要同时处理语音转写与方言词汇归一，我们建立了四川方言常用词表作为判定依据，减少不同标注员之间的用字分歧。",
        "音色录制在受控录音环境完成，按语种与性别分层选人，交付前统一做降噪与时轴对齐。"
      ],
      bullets: ["方言词表辅助归一，降低用字分歧", "8 城方言采集校对 800 条", "TTS 评测 200 条", "多语种音色录制 50 小时"]
    },
    {
      id: "c7", cat: "voice", catLabel: "语音方言", client: "夸克 / 阿里巴巴",
      title: "方言字典与方言评测", num: "6,481", unit: "条",
      desc: "方言字典（5 城）、方言评测（6 城）、印尼语双评测与闽南语类目分类等小语种专项。",
      metrics: [{ v: "6,481", l: "方言字典（条）· 5 城" }, { v: "7,000", l: "方言评测（条）· 6 城" }, { v: "500", l: "闽南语类目分类" }, { v: "300,000", l: "英文采集（条）" }],
      body: [
        "方言字典项目需要为同一词条给出方言读音、释义与用例，我们按城市分包，每城由本地母语者主笔、另一人复核。",
        "方言评测使用统一评分规则，评测人需给出扣分理由，便于客户回溯争议样本。"
      ],
      bullets: ["5 城方言字典 + 6 城方言评测", "本地母语者主笔 + 复核", "小语种评测：巴葡 / 墨西哥西语 / 印尼语", "英文采集 30 万条"]
    },
    {
      id: "c8", cat: "llm", catLabel: "大模型", client: "字节跳动",
      title: "模型生成页面效果评测", num: "2,000", unit: "条",
      desc: "对模型生成的页面视觉效果做多维评测，一次验收通过率 100%，10 人标注团队执行。",
      metrics: [{ v: "2,000", l: "评测数据（条）" }, { v: "100%", l: "一次验收通过率" }, { v: "10 人", l: "标注团队" }, { v: "20 万~100 万", l: "项目档位" }],
      body: [
        "评测对象为模型生成的页面效果图，需要从布局合理性、视觉一致性、内容完整度等维度打分并说明理由。",
        "项目启动前先做 200 条样例对齐，统一评分锚点后再批量执行，因此实现了一次验收全部通过。"
      ],
      bullets: ["先做样例对齐再批量执行", "多维评分 + 理由留痕", "一次验收通过率 100%", "可直接用于生成质量回归"]
    },
    {
      id: "c9", cat: "llm", catLabel: "大模型", client: "集识光年",
      title: "代码生成与调试标注", num: "10,000", unit: "题",
      desc: "代码生成、调试与修复类题目标注，准确率 95%，配套多参考图对比与 LLM 评测。",
      metrics: [{ v: "10,000", l: "代码题目（题）" }, { v: "95%", l: "标注准确率" }, { v: "1,226", l: "多参考图对比校正（条）" }],
      body: [
        "代码类标注要求标注人能独立读懂报错信息并判断修复方案是否等价，我们按语言与技术栈分组作业。",
        "每题附执行结果与判定理由，无法确定的样本进入专家复核队列。"
      ],
      bullets: ["按语言与技术栈分组", "附执行结果与判定理由", "专家复核兜底", "95% 标注准确率"]
    },
    {
      id: "c10", cat: "safe", catLabel: "AI 安全", client: "至知",
      title: "AI 越狱测试与安全评测", num: "8,800", unit: "条",
      desc: "对抗性 prompt 构造 8,800 条、系统化安全评测 6,000 条、长上下文评测 4,000 条与社媒案例采集 25,000 条。",
      metrics: [{ v: "8,800", l: "越狱测试集（条）" }, { v: "6,000", l: "安全评测（条）" }, { v: "4,000", l: "长上下文评测（条）" }, { v: "25,000", l: "社媒案例采集（条）" }],
      body: [
        "安全评测的价值在于覆盖度与可复现性。我们先按风险类型分类（越狱、偏见、有害内容、隐私等），再针对每类设计多路径对抗样本。",
        "评测阶段采用多轮对抗测试，记录模型在第几轮失守、以何种方式失守，最终按风险等级输出报告与加固建议。"
      ],
      bullets: ["按风险类型分类设计对抗样本", "多轮对抗，记录失守轮次", "覆盖英语复杂指令集与长上下文边界", "输出风险分级报告与加固建议"]
    },
    {
      id: "c11", cat: "embodied", catLabel: "具身智能", client: "知乎",
      title: "工厂场景具身数据采集", num: "2 万", unit: "小时",
      desc: "在工厂实景中采集工位操作动作与车间场景，整理多模态素材，用于机器人操作策略训练。",
      metrics: [{ v: "2 万 h", l: "工厂场景采集" }, { v: "3 形态", l: "头显 / UMI / 外骨骼" }, { v: "66 条", l: "支持工序" }],
      body: [
        "工厂环境对采集设备的佩戴与走位有严格安全要求，我们与现场安全负责人共同制定作业规范，按工位分批进场。",
        "采集内容包含第一视角录像、腕部视角、手部位姿与语义标注，交付前统一做片段切分与质量核验。"
      ],
      bullets: ["工厂实景作业，符合现场安全规范", "第一视角 + 腕部视角同步", "按工位分批进场采集", "片段切分与质量核验后交付"]
    },
    {
      id: "c12", cat: "embodied", catLabel: "具身智能", client: "整数智能",
      title: "多模态与具身数据集建设", num: "20 万", unit: "小时",
      desc: "承接多模态与具身数据集的整理、标注与质检，按批次交付可训练数据。",
      metrics: [{ v: "20 万 h", l: "数据集建设规模" }, { v: "500 h", l: "CAI-DAAS 动作精标" }, { v: "169", l: "可落地场景资源" }],
      body: [
        "大规模数据集的关键是批次化与一致性。我们将 169 个场景拆分为可独立交付的批次，每批完成标注后抽样复核，再入库。",
        "动作精标在云端作业环境完成，核验动作轨迹与片段质量，背对背抽检后归档。"
      ],
      bullets: ["169 场景拆分为可交付批次", "云端作业环境（阿里云无影云）", "智元 Genie Studio 标注平台", "背对背抽检复核"]
    },
    {
      id: "c13", cat: "3d", catLabel: "3D / 点云", client: "阿里巴巴",
      title: "3D 点云标注与 OCC 占据栅格", num: "99,124", unit: "框",
      desc: "智能驾驶场景的 2D/3D 拉框、多边形分割与 OCC 占据栅格标注，共 7,410 帧。",
      metrics: [{ v: "99,124", l: "标注框（个）" }, { v: "7,410", l: "标注帧" }, { v: "2D + 3D", l: "标注类型" }, { v: "OCC", l: "占据栅格" }],
      body: [
        "点云标注对空间一致性要求高，同一目标在连续帧中的尺寸与朝向必须稳定。我们建立帧间一致性检查，避免跳变。",
        "OCC 占据栅格需要按体素粒度判定占用状态，标注完成后统一做可视化回放复核。"
      ],
      bullets: ["2D/3D 拉框 + 多边形分割", "帧间尺寸与朝向一致性检查", "OCC 占据栅格体素标注", "可视化回放复核"]
    },
    {
      id: "c14", cat: "game", catLabel: "游戏出海", client: "字节跳动",
      title: "原画风格评估与 3D 建模标注", num: "45+", unit: "项目",
      desc: "原画风格评估、角色/场景美术规范标注、3D 模型拉框与多边形分割、游戏地图 POI 校验。",
      metrics: [{ v: "45+", l: "在执 / 已交付项目" }, { v: "20+", l: "语种本地化" }, { v: "TEP", l: "翻译 / 编辑 / 精校" }],
      body: [
        "游戏出海项目需要同时理解美术规范与语言文化。原画评估由具备美术背景的标注人执行，按风格、完成度、规范符合度打分。",
        "3D 建模标注覆盖模型拉框、多边形分割与地图 POI 校验，配套 LQA 语言质量与 VQA 视觉适配测试。"
      ],
      bullets: ["原画风格评估与美术规范标注", "3D 模型拉框 / 多边形分割", "游戏地图 POI 与商城信息校验", "LQA + VQA 双线测试"]
    }
  ];

  /* --------------------------------------------------------------- utils */
  const fmt = (n) => n.toLocaleString("zh-CN");

  function toast(msg) {
    const stack = $("#toastStack");
    if (!stack) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = '<svg><use href="#i-check"/></svg><span></span>';
    $("span", el).textContent = msg;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.transition = "opacity .3s, transform .3s";
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      setTimeout(() => el.remove(), 320);
    }, 2200);
  }

  /* --------------------------------------------------------------- theme */
  const root = document.documentElement;
  const themeBtn = $("#themeBtn");
  function setTheme(mode, persist) {
    root.setAttribute("data-theme", mode);
    if (persist) {
      try { localStorage.setItem("xm-theme", mode); } catch (e) {}
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", mode === "light" ? "#f4f6fa" : "#05070d");
    if (themeBtn) {
      themeBtn.innerHTML = '<svg><use href="#i-' + (mode === "light" ? "moon" : "sun") + '"/></svg>';
      themeBtn.setAttribute("aria-label", mode === "light" ? "切换到深色主题" : "切换到浅色主题");
    }
  }
  let savedTheme = null;
  try { savedTheme = localStorage.getItem("xm-theme"); } catch (e) {}
  setTheme(savedTheme === "light" ? "light" : "dark", false);
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      setTheme(next, true);
      toast(next === "light" ? "已切换到浅色主题" : "已切换到深色主题");
    });
  }

  /* ------------------------------------------------------------- loader */
  const loader = $("#loader");
  window.addEventListener("load", () => {
    setTimeout(() => loader && loader.classList.add("is-done"), 320);
  });
  setTimeout(() => loader && loader.classList.add("is-done"), 2600);

  /* ------------------------------------------------------- nav / scroll */
  const nav = $("#nav");
  const progress = $("#progress");
  const toTop = $("#toTop");
  let ticking = false;

  function onScroll() {
    const y = window.scrollY || window.pageYOffset;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (nav) nav.classList.toggle("is-stuck", y > 18);
    if (progress) progress.style.width = h > 0 ? (y / h) * 100 + "%" : "0%";
    if (toTop) toTop.classList.toggle("is-show", y > 800);
    ticking = false;
  }
  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  if (toTop) toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

  // active nav link
  const navLinks = $$(".nav__link");
  const sections = navLinks.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const id = "#" + en.target.id;
          navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === id));
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ------------------------------------------------------------- drawer */
  const drawer = $("#drawer");
  function drawerOpen(v) {
    if (!drawer) return;
    drawer.classList.toggle("is-open", v);
    document.body.classList.toggle("is-locked", v);
    const b = $("#burger");
    if (b) b.setAttribute("aria-expanded", String(v));
  }
  $("#burger") && $("#burger").addEventListener("click", () => drawerOpen(true));
  $("#drawerClose") && $("#drawerClose").addEventListener("click", () => drawerOpen(false));
  drawer && drawer.addEventListener("click", (e) => { if (e.target === drawer) drawerOpen(false); });
  $$(".drawer__link").forEach((a) => a.addEventListener("click", () => drawerOpen(false)));

  /* ------------------------------------------------------------- reveal */
  const revealEls = $$("[data-reveal]");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-in"));
  } else {
    const ro = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            ro.unobserve(en.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealEls.forEach((el) => ro.observe(el));
  }

  /* ------------------------------------------------------------ counters */
  function animateCount(el) {
    const target = parseFloat(el.dataset.count || "0");
    const suffix = el.dataset.suffix || "";
    const dur = 1400;
    const start = performance.now();
    const isFloat = target % 1 !== 0;
    function frame(now) {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = target * eased;
      el.textContent = (isFloat ? val.toFixed(2) : fmt(Math.round(val))) + suffix;
      if (p < 1) requestAnimationFrame(frame);
      else el.textContent = (isFloat ? target.toFixed(2) : fmt(target)) + suffix;
    }
    requestAnimationFrame(frame);
  }
  const counters = $$("[data-count]");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    counters.forEach((el) => {
      const t = parseFloat(el.dataset.count || "0");
      el.textContent = fmt(t) + (el.dataset.suffix || "");
    });
  } else {
    const co = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) { animateCount(en.target); co.unobserve(en.target); }
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((el) => co.observe(el));
  }

  /* ---------------------------------------------------------- bar fills */
  const barRows = $$(".bar-row");
  function fillBars(scope) {
    $$(".bar-row__fill", scope || document).forEach((b) => {
      const pct = parseFloat(b.dataset.pct || "0");
      b.style.width = Math.max(0, Math.min(100, pct)) + "%";
    });
  }
  if (reduceMotion || !("IntersectionObserver" in window)) {
    fillBars();
  } else {
    const bo = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const row = en.target;
          fillBars(row.closest(".bars") || row.parentElement);
          bo.unobserve(row);
        });
      },
      { threshold: 0, rootMargin: "0px 0px -40px 0px" }
    );
    barRows.forEach((r) => bo.observe(r));
  }

  /* ------------------------------------------------------------- tabs */
  $$(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.dataset.tab;
      $$(".tab").forEach((t) => {
        t.classList.toggle("is-active", t === tab);
        t.setAttribute("aria-selected", String(t === tab));
      });
      $$(".panel").forEach((p) => p.classList.toggle("is-active", p.dataset.panel === key));
      const panel = $('.panel[data-panel="' + key + '"]');
      if (panel) setTimeout(() => fillBars(panel), 60);
    });
  });

  /* ------------------------------------------------------------ accordion */
  $$(".acc__btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".acc__item");
      const open = item.classList.contains("is-open");
      $$(".acc__item").forEach((i) => i.classList.remove("is-open"));
      if (!open) item.classList.add("is-open");
    });
  });

  /* --------------------------------------------------------------- cases */
  const grid = $("#caseGrid");
  const CAT_LABEL = {
    ecom: "内容电商", edu: "教育", voice: "语音方言", llm: "大模型",
    safe: "AI 安全", embodied: "具身智能", "3d": "3D / 点云", game: "游戏出海"
  };
  function renderCases(filter) {
    if (!grid) return;
    const list = !filter || filter === "all" ? CASES : CASES.filter((c) => c.cat === filter);
    grid.innerHTML = list.length
      ? list.map((c) => `
        <button class="case" data-case="${c.id}">
          <div class="case__top">
            <span class="case__client">${c.client}</span>
            <span class="case__cat">${c.catLabel}</span>
          </div>
          <h4>${c.title}</h4>
          <p>${c.desc}</p>
          <div class="case__foot">
            <div class="case__num">${c.num}<small>${c.unit}</small></div>
            <span class="case__arrow"><svg><use href="#i-arrow-ur"/></svg></span>
          </div>
        </button>`).join("")
      : '<div class="case-empty">该分类下暂无公开案例，欢迎直接联系我们索取更多项目资料。</div>';

    $$(".case", grid).forEach((el) => el.addEventListener("click", () => openCase(el.dataset.case)));
    requestAnimationFrame(() => {
      $$(".case", grid).forEach((el, i) => {
        el.style.opacity = "0";
        el.style.transform = "translateY(12px)";
        setTimeout(() => {
          el.style.transition = "opacity .45s cubic-bezier(.22,1,.36,1), transform .45s cubic-bezier(.22,1,.36,1)";
          el.style.opacity = "1";
          el.style.transform = "none";
        }, 30 + i * 35);
      });
    });
  }
  renderCases("all");

  $$(".filter").forEach((f) => {
    f.addEventListener("click", () => {
      $$(".filter").forEach((x) => x.classList.toggle("is-active", x === f));
      renderCases(f.dataset.filter);
    });
  });

  /* --------------------------------------------------------------- modal */
  const modal = $("#modal");
  let lastFocus = null;
  function openCase(id) {
    const c = CASES.find((x) => x.id === id);
    if (!c || !modal) return;
    lastFocus = document.activeElement;
    $("#modalCat").textContent = c.catLabel + " · CASE STUDY";
    $("#modalTitle").textContent = c.title;
    $("#modalClient").textContent = "客户：" + c.client;
    $("#modalMetrics").innerHTML = c.metrics
      .map((m) => `<div class="modal__metric"><b>${m.v}</b><span>${m.l}</span></div>`).join("");
    $("#modalBody").innerHTML =
      c.body.map((p) => `<p>${p}</p>`).join("") +
      `<ul class="modal__list">${c.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>` +
      `<p class="note" style="margin-top:18px">如需该项目的详细交付说明与质量报告，可联系商务获取。</p>`;
    modal.classList.add("is-open");
    document.body.classList.add("is-locked");
    $("#modalClose").focus();
  }
  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    document.body.classList.remove("is-locked");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $("#modalClose") && $("#modalClose").addEventListener("click", closeModal);
  modal && modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

  /* --------------------------------------------------------- palette */
  const PALETTE_ITEMS = [
    { t: "核心能力矩阵", d: "九大数据能力", href: "#capabilities", tag: "页面" },
    { t: "能力数据 · 交付规模", d: "代表性项目量与质量水位", href: "#scale", tag: "页面" },
    { t: "具身智能 · 三形态采集", d: "169 场景 / 66 工序", href: "#embodied", tag: "页面" },
    { t: "语种与方言资源", d: "3,000+ 方言 · 2,000+ 小语种", href: "#language", tag: "页面" },
    { t: "大模型评测与 AI 安全", d: "SFT / RLHF / 越狱测试", href: "#llm", tag: "页面" },
    { t: "行业方案", d: "电商 / 游戏 / 教育 / 医疗 / 金融 / 3D", href: "#industry", tag: "页面" },
    { t: "项目案例库", d: "14 个可披露项目切片", href: "#cases", tag: "页面" },
    { t: "3D 资产制作", d: "拓扑 / UV / 烘焙 / PBR", href: "#assets3d", tag: "页面" },
    { t: "内容生产", d: "课程视频 / 教育动画 / 互动视频", href: "#content", tag: "页面" },
    { t: "交付与质量保障", d: "五步流程 · 质量数据", href: "#quality", tag: "页面" },
    { t: "关于晓梦", d: "公司介绍 · 团队规模", href: "#about", tag: "页面" },
    { t: "常见问题", d: "启动周期 / 质量 / 安全", href: "#faq", tag: "页面" },
    { t: "联系合作", d: "侯梦娅 · 18222667117", href: "#contact", tag: "页面" },
    { t: "语音与方言数据", d: "ASR / AST / TTS", href: "#capabilities", tag: "能力" },
    { t: "图像与视频标注", d: "拉框 / 分割 / Caption", href: "#capabilities", tag: "能力" },
    { t: "大模型评测与 SFT", d: "偏好排序 / FC 评估", href: "#llm", tag: "能力" },
    { t: "AI 安全评测", d: "越狱 / 长上下文", href: "#llm", tag: "能力" },
    { t: "具身智能数据", d: "PICO / UMI / 外骨骼", href: "#embodied", tag: "能力" },
    { t: "3D 与数字资产", d: "点云 / OCC / PBR", href: "#assets3d", tag: "能力" },
    { t: "游戏出海本地化", d: "TEP / LQA / VQA", href: "#industry", tag: "能力" },
    { t: "内容电商数据", d: "类目 / 属性 / 页面评测", href: "#industry", tag: "能力" },
    { t: "专业垂类审校", d: "教育 / 医疗 / 金融 / 法律 / 代码", href: "#industry", tag: "能力" },
    { t: "日语 / 韩语资源", d: "日语 300+ · 韩语 200+", href: "#language", tag: "语种" },
    { t: "东南亚语种", d: "越南语 / 泰语 / 印尼语 / 马来语", href: "#language", tag: "语种" },
    { t: "中东与欧洲语种", d: "阿拉伯语 / 法语 / 德语 / 西语", href: "#language", tag: "语种" },
    { t: "四川话 / 粤语 / 上海话", d: "方言采集与评测", href: "#language", tag: "方言" }
  ].concat(
    CASES.map((c) => ({ t: c.title, d: c.client + " · " + c.num + " " + c.unit, href: "#cases", tag: "案例", caseId: c.id }))
  );

  const palette = $("#palette");
  const paletteInput = $("#paletteInput");
  const paletteList = $("#paletteList");
  let palSel = 0;
  let palFiltered = PALETTE_ITEMS;

  function renderPalette(q) {
    const key = (q || "").trim().toLowerCase();
    palFiltered = !key
      ? PALETTE_ITEMS.slice(0, 14)
      : PALETTE_ITEMS.filter((i) => (i.t + " " + i.d + " " + i.tag).toLowerCase().includes(key)).slice(0, 20);
    if (!palFiltered.length) {
      paletteList.innerHTML = '<div style="padding:24px;text-align:center;color:var(--muted);font-size:13px">没有匹配结果，试试「方言」「评测」「具身」。</div>';
      return;
    }
    palSel = 0;
    paletteList.innerHTML = palFiltered
      .map((i, k) => `<button class="palette__item${k === 0 ? " is-sel" : ""}" data-k="${k}"><span style="margin-left:0;color:var(--accent);font-size:10px;min-width:30px">${i.tag}</span><span style="margin-left:0;flex:1;color:inherit">${i.t}</span><span>${i.d}</span></button>`)
      .join("");
    $$(".palette__item", paletteList).forEach((el) => {
      el.addEventListener("click", () => runPalette(parseInt(el.dataset.k, 10)));
    });
  }
  function runPalette(k) {
    const item = palFiltered[k];
    if (!item) return;
    closePalette();
    if (item.caseId) {
      const el = document.querySelector('.filter[data-filter="all"]');
      if (el) el.click();
      setTimeout(() => openCase(item.caseId), 120);
      const sec = $("#cases");
      if (sec) sec.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    } else {
      const target = $(item.href);
      if (target) target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }
  }
  function openPalette() {
    if (!palette) return;
    palette.classList.add("is-open");
    document.body.classList.add("is-locked");
    renderPalette("");
    setTimeout(() => paletteInput && paletteInput.focus(), 60);
  }
  function closePalette() {
    if (!palette) return;
    palette.classList.remove("is-open");
    document.body.classList.remove("is-locked");
  }
  $("#paletteBtn") && $("#paletteBtn").addEventListener("click", openPalette);
  paletteInput &&
    paletteInput.addEventListener("input", (e) => renderPalette(e.target.value));
  palette &&
    palette.addEventListener("click", (e) => { if (e.target === palette) closePalette(); });

  document.addEventListener("keydown", (e) => {
    const isInput = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);

    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      palette.classList.contains("is-open") ? closePalette() : openPalette();
      return;
    }
    if (e.key === "Escape") {
      closePalette();
      closeModal();
      drawerOpen(false);
      return;
    }
    if (palette && palette.classList.contains("is-open")) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const items = $$(".palette__item", paletteList);
        if (!items.length) return;
        palSel = (palSel + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
        items.forEach((it, k) => it.classList.toggle("is-sel", k === palSel));
        items[palSel].scrollIntoView({ block: "nearest" });
      }
      if (e.key === "Enter") {
        e.preventDefault();
        runPalette(palSel);
      }
      return;
    }
    if (e.key === "/" && !isInput) {
      e.preventDefault();
      openPalette();
    }
  });

  /* --------------------------------------------------------------- copy */
  $$("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        toast("已复制：" + text);
        btn.textContent = "已复制";
        setTimeout(() => (btn.textContent = "复制"), 1600);
      } catch (err) {
        toast("复制失败，请手动选择文本");
      }
    });
  });

  /* --------------------------------------------------------------- form */
  const form = $("#contactForm");
  form &&
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#f-name").value.trim();
      const contact = $("#f-contact").value.trim();
      const company = $("#f-company").value.trim();
      const type = $("#f-type").value;
      const msg = $("#f-msg").value.trim();
      if (!name) { $("#f-name").focus(); toast("请填写您的称呼"); return; }
      if (!contact) { $("#f-contact").focus(); toast("请填写联系方式"); return; }

      const subject = "【官网需求】" + type + " · " + name + (company ? " / " + company : "");
      const body = [
        "姓名：" + name,
        "公司：" + (company || "未填写"),
        "联系方式：" + contact,
        "需求类型：" + type,
        "",
        "需求描述：",
        msg || "（未填写）",
        "",
        "—— 来自天津晓梦科技官网"
      ].join("\n");
      window.location.href =
        "mailto:1132400906@qq.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      toast("已为你打开邮件客户端，确认后发送即可");
    });

  /* --------------------------------------------------------------- year */
  const y = $("#year");
  if (y) y.textContent = String(new Date().getFullYear());

  /* ------------------------------------------------------------- canvas */
  const canvas = $("#heroCanvas");
  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext("2d");
    let W = 0, H = 0, DPR = 1, pts = [], raf = null, running = true;
    let mouse = { x: -999, y: -999 };

    function resize() {
      const r = canvas.getBoundingClientRect();
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      canvas.width = Math.round(W * DPR);
      canvas.height = Math.round(H * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      const count = Math.min(78, Math.max(28, Math.round((W * H) / 17000)));
      pts = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.5 + 0.6
      }));
    }

    const light = () => root.getAttribute("data-theme") === "light";

    function draw() {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      const isLight = light();
      const lineBase = isLight ? "11,22,44" : "120,200,220";
      const dotColor = isLight ? "13,156,141" : "80,235,214";

      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < -40) p.x = W + 40;
        if (p.x > W + 40) p.x = -40;
        if (p.y < -40) p.y = H + 40;
        if (p.y > H + 40) p.y = -40;

        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 16000) {
          const f = (1 - d2 / 16000) * 0.9;
          p.x += dx * 0.006 * f;
          p.y += dy * 0.006 * f;
        }

        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const ddx = p.x - q.x, ddy = p.y - q.y;
          const dist = Math.sqrt(ddx * ddx + ddy * ddy);
          if (dist < 132) {
            ctx.strokeStyle = "rgba(" + lineBase + "," + (0.16 * (1 - dist / 132)).toFixed(3) + ")";
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = "rgba(" + dotColor + ",0.55)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener("resize", () => {
      cancelAnimationFrame(raf);
      resize();
      draw();
    });
    window.addEventListener("mousemove", (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    }, { passive: true });
    window.addEventListener("mouseleave", () => { mouse.x = -999; mouse.y = -999; });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) { running = false; cancelAnimationFrame(raf); }
      else if (!running) { running = true; draw(); }
    });
  }

  /* --------------------------------------------------- card spotlight */
  $$(".card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - r.left + "px");
      card.style.setProperty("--my", e.clientY - r.top + "px");
    });
  });

  /* ----------------------------------------------- language filtering */
  const langSearch = $("#langSearch");
  langSearch &&
    langSearch.addEventListener("input", (e) => {
      const q = e.target.value.trim().toLowerCase();
      $$(".lang-chip").forEach((chip) => {
        const hit = !q || chip.textContent.toLowerCase().includes(q);
        chip.classList.toggle("is-hit", !!q && hit);
        chip.classList.toggle("is-dim", !hit);
      });
      $$(".dialect").forEach((d) => {
        const hit = !q || d.textContent.toLowerCase().includes(q);
        d.style.opacity = hit ? "1" : "0.3";
      });
    });

  /* ------------------------------------------------- smooth in-page nav */
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      drawerOpen(false);
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", id);
    });
  });

  // expose for debugging
  window.__XM = { cases: CASES, toast };
})();
