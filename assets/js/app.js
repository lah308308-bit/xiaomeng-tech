/* ==========================================================================
   天津晓梦科技有限公司 — 官网
   ========================================================================== */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const num = (n) => n.toLocaleString("zh-CN");
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  const CASES = (window.XM_CASES || []).map((c, i) => ({ ...c, idx: i + 1 }));

  /* ---------------------------------------------------------- capability */
  const ART = { net: 252, bars: 212, wave: 166, frames: 284, hand: 16, shelf: 38, stack: 202, shield: 340, globe: 96 };

  /* ------------------------------------------------- procedural art tiles */
  const lcg = (seed) => { let s = seed; return () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648; };

  const MOTIF = {
    net(a, a2) {
      const pts = [[58,52],[112,88],[172,46],[214,100],[268,60],[142,132],[236,144],[92,124],[288,122],[196,32]];
      let s = "";
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const [x1, y1] = pts[i], [x2, y2] = pts[j];
        if (Math.hypot(x1 - x2, y1 - y2) < 82)
          s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${a}" stroke-opacity=".16"/>`;
      }
      pts.forEach(([x, y], i) => {
        s += `<circle cx="${x}" cy="${y}" r="${i % 3 === 0 ? 4.4 : 2.4}" fill="${i % 3 === 0 ? a2 : a}" fill-opacity="${i % 3 === 0 ? .9 : .5}"/>`;
      });
      return s;
    },
    bars(a, a2) {
      const r = lcg(11); let s = "";
      const n = 15, w = 9, gap = (320 - n * w) / (n + 1);
      for (let i = 0; i < n; i++) {
        const h = 26 + r() * 112, x = gap + i * (w + gap), y = 166 - h;
        s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w}" height="${h.toFixed(1)}" rx="3" fill="${i % 4 === 1 ? a2 : a}" fill-opacity="${i % 4 === 1 ? .85 : .26}"/>`;
      }
      return s;
    },
    wave(a, a2) {
      let d = "";
      for (let x = 0; x <= 320; x += 3) {
        const y = 92 + Math.sin(x / 24) * 24 * Math.exp(-Math.pow((x - 150) / 260, 2)) + Math.sin(x / 8) * 3.5;
        d += (x ? "L" : "M") + x + " " + y.toFixed(1);
      }
      let d2 = "";
      for (let x = 0; x <= 320; x += 3) {
        const y = 92 + Math.sin(x / 37 + 1.1) * 16 * Math.exp(-Math.pow((x - 210) / 300, 2));
        d2 += (x ? "L" : "M") + x + " " + y.toFixed(1);
      }
      return `<path d="${d}L320 180L0 180Z" fill="${a}" fill-opacity=".07"/>` +
        `<path d="${d2}" fill="none" stroke="${a2}" stroke-opacity=".55" stroke-width="1.4"/>` +
        `<path d="${d}" fill="none" stroke="${a}" stroke-width="2.1" stroke-linecap="round"/>`;
    },
    frames(a, a2) {
      const box = (x, y, w, h, acc) =>
        `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="none" stroke="${acc ? a2 : a}" stroke-opacity="${acc ? .9 : .55}" stroke-width="1.6"/>` +
        [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].map(([cx, cy]) =>
          `<circle cx="${cx}" cy="${cy}" r="2.6" fill="${acc ? a2 : a}" fill-opacity=".8"/>`).join("");
      return box(38, 34, 96, 66, false) + box(168, 24, 118, 84, true) +
        `<line x1="134" y1="100" x2="168" y2="86" stroke="${a}" stroke-opacity=".3" stroke-dasharray="3 3"/>` +
        box(74, 116, 74, 46, false) +
        `<path d="M120 60h74M120 78h52" stroke="${a}" stroke-opacity=".22"/>`;
    },
    hand(a, a2) {
      const ox = 160, oy = 150;
      const tips = [[-62, -104], [-24, -128], [8, -134], [42, -120], [74, -92]];
      let s = `<line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy + 24}" stroke="${a}" stroke-opacity=".4" stroke-width="1.6"/>`;
      tips.forEach((t) => {
        const pts = [[0, 0], [t[0] * .34, t[1] * .42], [t[0] * .68, t[1] * .74], [t[0], t[1]]]
          .map(p => [ox + p[0], oy + p[1]]);
        s += `<polyline points="${pts.map(p => p.join(",")).join(" ")}" fill="none" stroke="${a}" stroke-opacity=".8" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>`;
        pts.forEach((p, j) => {
          if (!j) return;
          s += `<circle cx="${p[0]}" cy="${p[1]}" r="${j === 3 ? 3.2 : 2.1}" fill="${j === 3 ? a2 : "#fff"}" stroke="${a}" stroke-opacity=".8" stroke-width="1.1"/>`;
        });
      });
      s += `<circle cx="${ox}" cy="${oy}" r="2.8" fill="${a}"/>`;
      s += `<circle cx="${ox}" cy="${oy}" r="7" fill="none" stroke="${a}" stroke-opacity=".35" stroke-dasharray="2 3"/>`;
      return s;
    },
    shelf(a, a2) {
      let s = "";
      [42, 86, 130].forEach((y, r) => {
        for (let i = 0; i < 5; i++) {
          const x = 30 + i * 55, op = (r + i) % 3 === 0 ? .8 : .22;
          s += `<rect x="${x}" y="${y}" width="40" height="30" rx="4" fill="${(r + i) % 3 === 0 ? a2 : a}" fill-opacity="${op}"/>`;
        }
        s += `<line x1="24" y1="${y + 38}" x2="296" y2="${y + 38}" stroke="${a}" stroke-opacity=".22"/>`;
      });
      return s;
    },
    stack(a, a2) {
      let s = "";
      [[46, 40], [58, 54], [70, 68]].forEach(([x, y], i) => {
        s += `<rect x="${x}" y="${y}" width="130" height="96" rx="4" fill="#fff" stroke="${a}" stroke-opacity=".55"/>`;
        for (let k = 0; k < 4; k++)
          s += `<line x1="${x + 14}" y1="${y + 22 + k * 16}" x2="${x + 14 + (k === 0 ? 82 : 60 + (k % 2) * 26)}" y2="${y + 22 + k * 16}" stroke="${a}" stroke-opacity="${k === 0 ? .55 : .22}" stroke-width="3.2" stroke-linecap="round"/>`;
      });
      s += `<circle cx="238" cy="76" r="26" fill="${a2}" fill-opacity=".16"/><circle cx="238" cy="76" r="12" fill="${a2}" fill-opacity=".6"/>`;
      return s;
    },
    shield(a, a2) {
      const p = "M160 26L214 48V96C214 130 190 152 160 162C130 152 106 130 106 96V48Z";
      return `<path d="${p}" fill="${a}" fill-opacity=".08" stroke="${a}" stroke-opacity=".5" stroke-width="1.4"/>` +
        `<path d="M160 50L192 63V97C192 118 177 132 160 139C143 132 128 118 128 97V63Z" fill="none" stroke="${a2}" stroke-opacity=".8" stroke-width="1.4"/>` +
        [0, 1, 2].map(i => `<circle cx="${160 + i * 26 - 26}" cy="${160 + i * 6}" r="2" fill="${a}" fill-opacity=".5"/>`).join("") +
        `<path d="M150 96l8 9 16-19" fill="none" stroke="${a2}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
    },
    globe(a, a2) {
      return `<circle cx="160" cy="90" r="62" fill="${a}" fill-opacity=".07" stroke="${a}" stroke-opacity=".55"/>` +
        `<ellipse cx="160" cy="90" rx="24" ry="62" fill="none" stroke="${a}" stroke-opacity=".4"/>` +
        `<ellipse cx="160" cy="90" rx="46" ry="62" fill="none" stroke="${a}" stroke-opacity=".3"/>` +
        `<line x1="98" y1="90" x2="222" y2="90" stroke="${a}" stroke-opacity=".4"/>` +
        `<path d="M104 62Q160 92 216 62M104 118Q160 88 216 118" fill="none" stroke="${a}" stroke-opacity=".35" stroke-dasharray="4 4"/>` +
        `<circle cx="196" cy="56" r="3.4" fill="${a2}"/><circle cx="128" cy="112" r="3.4" fill="${a2}"/>` +
        `<path d="M196 56Q232 74 128 112" fill="none" stroke="${a2}" stroke-opacity=".7" stroke-width="1.2" stroke-dasharray="3 3"/>`;
    }
  };

  function art(kind, hue, id) {
    const a = `hsl(${hue} 66% 44%)`, a2 = `hsl(${hue} 78% 58%)`;
    return `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs>
<linearGradient id="bg${id}" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="hsl(${hue} 78% 97%)"/><stop offset="1" stop-color="#ffffff"/>
</linearGradient>
<pattern id="pt${id}" width="20" height="20" patternUnits="userSpaceOnUse">
<path d="M20 0H0V20" fill="none" stroke="hsl(${hue} 26% 82%)" stroke-opacity=".6"/>
</pattern>
</defs>
<rect width="320" height="180" fill="url(#bg${id})"/>
<rect width="320" height="180" fill="url(#pt${id})" opacity=".5"/>
<circle cx="262" cy="30" r="86" fill="${a2}" opacity=".06"/>
${MOTIF[kind](a, a2)}
</svg>`;
  }

  const CAPS = [
    { art: "net", short: "大模型", icon: "i-brain", name: "大模型评测与数据构建", desc: "指令微调 SFT、RLHF、偏好排序、对话质量、事实核查、长上下文", mv: "19", mu: "项", mt: "近 24 个月项目" },
    { art: "bars", short: "语言", icon: "i-book", name: "语言与方言", desc: "方言字典、方言评测、AST 训练集、小语种评测与双语对照", mv: "23", mu: "项", mt: "25 种方言 · 35 种语言" },
    { art: "wave", short: "音频", icon: "i-mic", name: "音频与语音", desc: "ASR 转写、语音翻译、事件检测、TTS 停顿点判停、音色录音", mv: "11", mu: "项", mt: "含 50 小时音色录制" },
    { art: "frames", short: "视觉", icon: "i-image", name: "视觉与视频", desc: "文生图、视觉问答、多参考图对比、视频筛选、Caption 描述", mv: "11", mu: "项", mt: "含 5,000 条视频筛选" },
    { art: "hand", short: "具身", icon: "i-bot", name: "具身智能与 3D", desc: "第一视角采集、手部关键点、3D 点云与 OCC 占据栅格", mv: "99,124", mu: "框", mt: "3D 点云标注" },
    { art: "shelf", short: "电商", icon: "i-cart", name: "内容电商", desc: "类目相关性判断、属性卖点评估、CPV 挂载、商品基础信息建设", mv: "50", mu: "万条", mt: "98.5% 抽检准确率" },
    { art: "stack", short: "垂类", icon: "i-cube", name: "专业垂类", desc: "医疗影像、法律问答、CAD 图纸、金融研报、器乐识别、数理 SFT", mv: "17", mu: "项", mt: "跨学科专家复核" },
    { art: "shield", short: "安全", icon: "i-shield", name: "安全与对齐", desc: "越狱测试集构建、安全评测、长上下文边界、社媒案例采集", mv: "5", mu: "项", mt: "至知 · 安全评测" },
    { art: "globe", short: "本地化", icon: "i-globe", name: "本地化与内容生产", desc: "视频翻译、CG 字幕、方言配音、课程与教育动画批量生产", mv: "5", mu: "个", mt: "成片交付" }
  ];

  /* ------------------------------------------------------------ counters */
  const cts = $$("[data-count]");
  function count(el) {
    const target = parseFloat(el.dataset.count || "0");
    const dec = parseInt(el.dataset.dec || "0", 10);
    const suf = el.dataset.suffix || "";
    const dur = 1400;
    const t0 = performance.now();
    const fmtv = (v) => (dec ? v.toFixed(dec) : num(Math.round(v)));
    function f(now) {
      const p = Math.min((now - t0) / dur, 1);
      const e = 1 - Math.pow(1 - p, 3);
      el.innerHTML = fmtv(target * e) + (suf ? "<i>" + suf + "</i>" : "");
      if (p < 1) requestAnimationFrame(f);
      else el.innerHTML = fmtv(target) + (suf ? "<i>" + suf + "</i>" : "");
    }
    requestAnimationFrame(f);
  }
  if (rm || !("IntersectionObserver" in window)) {
    cts.forEach((el) => {
      const d = parseInt(el.dataset.dec || "0", 10);
      el.innerHTML = (d ? parseFloat(el.dataset.count).toFixed(d) : num(parseFloat(el.dataset.count))) +
        (el.dataset.suffix ? "<i>" + el.dataset.suffix + "</i>" : "");
    });
  } else {
    const co = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { count(e.target); co.unobserve(e.target); } }),
      { threshold: 0.4 }
    );
    cts.forEach((el) => co.observe(el));
  }

  /* ------------------------------------------------------------ pipeline */
  function platePipeline() {
    const W = 1200, H = 260, baseY = 168;
    const stages = ["采集", "清洗", "标注", "质检", "评测", "交付"];
    const en = ["COLLECT", "CLEAN", "LABEL", "REVIEW", "EVALUATE", "DELIVER"];
    const x0 = 96, x1 = W - 96;
    const step = (x1 - x0) / (stages.length - 1);
    const p = [];
    // fine grid
    for (let x = 0; x <= W; x += 24) {
      p.push(`<line x1="${x}" y1="18" x2="${x}" y2="${H - 26}" stroke="currentColor" stroke-opacity="${x % 120 === 0 ? 0.11 : 0.04}" stroke-width="1"/>`);
    }
    for (let y = 24; y < H - 26; y += 24) {
      p.push(`<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="currentColor" stroke-opacity="${y % 96 === 24 ? 0.07 : 0.03}" stroke-width="1"/>`);
    }
    // spine
    p.push(`<line x1="${x0 - 26}" y1="${baseY}" x2="${x1 + 26}" y2="${baseY}" stroke="currentColor" stroke-opacity="0.35" stroke-width="1"/>`);
    // progress accent
    p.push(`<line x1="${x0 - 26}" y1="${baseY}" x2="${x0 + step * 3}" y2="${baseY}" stroke="var(--red)" stroke-width="1.6"/>`);

    stages.forEach((s, i) => {
      const x = x0 + step * i;
      const gy = baseY - 54;
      p.push(`<line x1="${x}" y1="${baseY - 30}" x2="${x}" y2="${baseY + 12}" stroke="currentColor" stroke-opacity="0.3" stroke-width="1"/>`);
      p.push(`<circle cx="${x}" cy="${baseY}" r="3.4" fill="var(--paper)" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.2"/>`);
      if (i < 4) p.push(`<circle cx="${x}" cy="${baseY}" r="1.6" fill="var(--red)"/>`);
      const g = i === 3 ? "var(--red)" : "currentColor";
      const o = i === 3 ? 1 : 0.55;
      // glyphs
      if (i === 0) {
        for (let k = 1; k <= 3; k++) p.push(`<path d="M${x - k * 5} ${gy + 26 - k * 7} a${k * 5} ${k * 5} 0 0 1 ${k * 10} 0" fill="none" stroke="${g}" stroke-opacity="${o}" stroke-width="1.1"/>`);
        p.push(`<circle cx="${x}" cy="${gy + 26}" r="1.8" fill="${g}" fill-opacity="${o}"/>`);
      } else if (i === 1) {
        p.push(`<path d="M${x - 11} ${gy + 5} h22 l-8 12 v10 l-6 4 v-14 z" fill="none" stroke="${g}" stroke-opacity="${o}" stroke-width="1.1" stroke-linejoin="round"/>`);
      } else if (i === 2) {
        p.push(`<rect x="${x - 13}" y="${gy + 4}" width="26" height="24" fill="none" stroke="${g}" stroke-opacity="${o}" stroke-width="1.1"/>`);
        p.push(`<path d="M${x - 5} ${gy + 16} h12 M${x - 5} ${gy + 21} h8" stroke="${g}" stroke-opacity="${o}" stroke-width="1.1"/>`);
      } else if (i === 3) {
        p.push(`<path d="M${x - 6} ${gy + 16} l4 5 9 -11" fill="none" stroke="${g}" stroke-opacity="${o}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`);
      } else if (i === 4) {
        [8, 14, 20].forEach((h, k) => p.push(`<line x1="${x - 10 + k * 8}" y1="${gy + 28}" x2="${x - 10 + k * 8}" y2="${gy + 28 - h}" stroke="${g}" stroke-opacity="${o}" stroke-width="2"/>`));
      } else {
        p.push(`<path d="M${x - 12} ${gy + 16} h18 m-6 -6 6 6 -6 6" fill="none" stroke="${g}" stroke-opacity="${o}" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>`);
      }
      p.push(`<text x="${x}" y="${baseY + 40}" text-anchor="middle" font-family="var(--font)" font-size="13" fill="currentColor" fill-opacity="0.8">${s}</text>`);
      p.push(`<text x="${x}" y="${baseY + 58}" text-anchor="middle" font-family="var(--mono)" font-size="8.5" letter-spacing="1.4" fill="currentColor" fill-opacity="0.35">${en[i]}</text>`);
    });
    // annotations
    p.push(`<text x="${x0 - 26}" y="${H - 14}" font-family="var(--mono)" font-size="9" letter-spacing="1.2" fill="currentColor" fill-opacity="0.35">PIPELINE / XIAOMENG DATA DELIVERY</text>`);
    p.push(`<text x="${x1 + 26}" y="${H - 14}" text-anchor="end" font-family="var(--mono)" font-size="9" letter-spacing="1.2" fill="currentColor" fill-opacity="0.35">6 STAGES · 4 QC LAYERS</text>`);
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="数据交付管线示意图">${p.join("")}</svg>`;
  }

  /* hand keypoints over a perspective floor */
  function plateHand() {
    const W = 1200, H = 420;
    const p = [];
    const vy = 306, fy = H;
    for (let i = 0; i < 8; i++) {
      const t = i / 7;
      const y = vy + (fy - vy) * Math.pow(t, 1.6);
      p.push(`<line x1="0" y1="${y.toFixed(1)}" x2="${W}" y2="${y.toFixed(1)}" stroke="currentColor" stroke-opacity="${(0.04 + t * 0.09).toFixed(2)}" stroke-width="1"/>`);
    }
    for (let i = -8; i <= 8; i++) {
      p.push(`<line x1="${430 + i * 22}" y1="${vy}" x2="${430 + i * 150}" y2="${fy}" stroke="currentColor" stroke-opacity="0.05" stroke-width="1"/>`);
    }

    const P = [
      [0.500, 0.880],
      [0.398, 0.772], [0.318, 0.688], [0.262, 0.606], [0.232, 0.532],
      [0.428, 0.628], [0.408, 0.496], [0.398, 0.412], [0.392, 0.338],
      [0.502, 0.596], [0.502, 0.452], [0.502, 0.362], [0.502, 0.286],
      [0.572, 0.612], [0.596, 0.474], [0.608, 0.392], [0.614, 0.318],
      [0.644, 0.664], [0.682, 0.560], [0.700, 0.492], [0.714, 0.428]
    ];
    const S = 380, ox = 318, oy = 8;
    const pt = (i) => [ox + P[i][0] * S, oy + P[i][1] * S];
    const BONES = [
      [0, 1], [1, 2], [2, 3], [3, 4],
      [0, 5], [5, 6], [6, 7], [7, 8],
      [0, 9], [9, 10], [10, 11], [11, 12],
      [0, 13], [13, 14], [14, 15], [15, 16],
      [0, 17], [17, 18], [18, 19], [19, 20],
      [5, 9], [9, 13], [13, 17]
    ];
    BONES.forEach(([a, b], k) => {
      const A = pt(a), B = pt(b);
      const red = k === 21;
      p.push(`<line x1="${A[0].toFixed(1)}" y1="${A[1].toFixed(1)}" x2="${B[0].toFixed(1)}" y2="${B[1].toFixed(1)}" stroke="${red ? "var(--red)" : "currentColor"}" stroke-opacity="${red ? 0.75 : 0.45}" stroke-width="${red ? 1.4 : 1.2}" stroke-linecap="round"/>`);
    });
    P.forEach((_, i) => {
      const A = pt(i);
      const red = i === 4 || i === 8;
      p.push(`<circle cx="${A[0].toFixed(1)}" cy="${A[1].toFixed(1)}" r="${red ? 3.8 : 2.4}" fill="${red ? "var(--red)" : "var(--paper)"}" stroke="${red ? "var(--red)" : "currentColor"}" stroke-opacity="${red ? 1 : 0.6}" stroke-width="1.2"/>`);
    });

    const lab = (i, dx, dy, t, en) => {
      const A = pt(i);
      const ax = A[0] + dx, ay = A[1] + dy;
      p.push(`<line x1="${A[0].toFixed(1)}" y1="${A[1].toFixed(1)}" x2="${ax.toFixed(1)}" y2="${ay.toFixed(1)}" stroke="currentColor" stroke-opacity="0.28" stroke-width="0.9"/>`);
      p.push(`<circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="1.6" fill="currentColor" fill-opacity="0.4"/>`);
      p.push(`<text x="${(ax + (dx > 0 ? 8 : -8)).toFixed(1)}" y="${(ay + 4).toFixed(1)}" text-anchor="${dx > 0 ? "start" : "end"}" font-family="var(--font)" font-size="12" fill="currentColor" fill-opacity="0.75">${t}</text>`);
      p.push(`<text x="${(ax + (dx > 0 ? 8 : -8)).toFixed(1)}" y="${(ay + 19).toFixed(1)}" text-anchor="${dx > 0 ? "start" : "end"}" font-family="var(--mono)" font-size="8" letter-spacing="1.3" fill="currentColor" fill-opacity="0.3">${en}</text>`);
    };
    lab(4, -66, -18, "拇指 · 4 点", "THUMB");
    lab(8, 74, -46, "食指 · 4 点", "INDEX");
    lab(0, -74, 22, "腕部基准点", "WRIST");

    const bx = 760;
    const rows = [
      ["关键点数", "21 / hand"],
      ["腕部至中指", "≈ 0.88 手长"],
      ["采集形态", "EGO · UMI · EXO"],
      ["输出", "位姿 · 深度 · 语义"],
      ["已标注", "2,675 帧"]
    ];
    p.push(`<line x1="${bx - 26}" y1="96" x2="${bx - 26}" y2="${96 + rows.length * 40}" stroke="currentColor" stroke-opacity="0.14" stroke-width="1"/>`);
    rows.forEach((r, i) => {
      const y = 112 + i * 40;
      p.push(`<text x="${bx}" y="${y}" font-family="var(--mono)" font-size="9" letter-spacing="1.3" fill="currentColor" fill-opacity="0.35">${r[0]}</text>`);
      p.push(`<text x="${bx}" y="${y + 17}" font-family="var(--font)" font-size="13" fill="currentColor" fill-opacity="0.8">${r[1]}</text>`);
      p.push(`<line x1="${bx}" y1="${y + 27}" x2="${W - 44}" y2="${y + 27}" stroke="currentColor" stroke-opacity="0.08" stroke-width="1"/>`);
    });

    p.push(`<text x="32" y="${H - 16}" font-family="var(--mono)" font-size="9" letter-spacing="1.2" fill="currentColor" fill-opacity="0.32">HAND LANDMARK ANNOTATION</text>`);
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="手部关键点标注示意图">${p.join("")}</svg>`;
  }

  $$("[data-plate]").forEach((el) => {
    if (el.dataset.plate === "pipeline") el.insertAdjacentHTML("afterbegin", platePipeline());
    if (el.dataset.plate === "hand") el.insertAdjacentHTML("afterbegin", plateHand());
  });

  /* --------------------------------------------------------- scene dots */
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

  /* ----------------------------------------------------------- capability */
  const capGrid = $("#capGrid");
  if (capGrid) {
    capGrid.innerHTML = CAPS.map((c, i) => `
      <article class="cap-card" data-rv data-d="${i % 3}">
        <div class="cap-card__art">${art(c.art, ART[c.art], "c" + i)}<span class="cap-card__no">${String(i + 1).padStart(2, "0")}</span></div>
        <div class="cap-card__body">
          <h3>${c.name}</h3>
          <p>${c.desc}</p>
          <div class="cap-card__meta"><b>${c.mv}</b>${c.mu}<em>${c.mt}</em></div>
        </div>
      </article>`).join("");
  }

  const capStrip = $("#capStrip");
  if (capStrip) {
    capStrip.innerHTML = CAPS.map((c, i) =>
      `<a class="strip-tile" href="#capability" title="${c.name}">${art(c.art, ART[c.art], "s" + i)}<span>${c.short}</span></a>`).join("");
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
  });

  /* -------------------------------------------------------------- cases */
  const PAGE = 14;
  let shown = PAGE, filter = "all";

  function fmtNum(raw) {
    const v = parseFloat(String(raw).replace(/[^\d.]/g, ""));
    if (!isFinite(v)) return String(raw).trim();
    if (v >= 10000) {
      const w = v / 10000;
      return (w >= 100 ? Math.round(w) : w.toFixed(1).replace(/\.0$/, "")) + " 万";
    }
    return num(v);
  }
  const vol = (c) => {
    const s = String(c.volume);
    if (s.indexOf("/") > -1) {
      return s.split("/").map(fmtNum).join(" / ") + " " + c.unit;
    }
    return fmtNum(s) + " " + c.unit;
  };

  function renderCases() {
    const box = $("#caseRows");
    if (!box) return;
    const list = filter === "all" ? CASES : CASES.filter((c) => c.cat === filter);
    const slice = list.slice(0, shown);
    box.innerHTML = slice.map((c) => `
      <tr data-id="${c.id}">
        <td class="c-id">${String(c.id).padStart(2, "0")}</td>
        <td class="c-client">${c.client}</td>
        <td class="c-title">${c.title}${c.ongoing ? '<span class="badge-on">在执</span>' : ""}</td>
        <td>${c.target}</td>
        <td>${c.modal}</td>
        <td class="c-num ta-r">${vol(c)}</td>
        <td class="c-num ta-r">${c.value}</td>
        <td style="color:var(--muted);font-size:11.5px">${c.period}</td>
      </tr>`).join("");
    $$("#caseRows tr").forEach((tr) => tr.addEventListener("click", () => openCase(+tr.dataset.id)));
    $("#caseCount").textContent = `显示 ${slice.length} / ${list.length} 项`;
    const btn = $("#moreBtn");
    btn.style.display = slice.length < list.length ? "" : "none";
  }

  $$(".filter").forEach((f) => f.addEventListener("click", () => {
    $$(".filter").forEach((x) => x.classList.toggle("is-on", x === f));
    filter = f.dataset.f;
    shown = PAGE;
    renderCases();
  }));
  $("#moreBtn") && $("#moreBtn").addEventListener("click", () => {
    shown += 24;
    renderCases();
  });
  renderCases();

  /* ------------------------------------------------------------- drawer */
  const drawer = $("#drawer");
  let lastFocus = null;
  function row(k, v) {
    return `<div class="drawer__row"><span>${k}</span><b>${v || "—"}</b></div>`;
  }
  function openCase(id) {
    const c = CASES.find((x) => x.id === id);
    if (!c || !drawer) return;
    lastFocus = document.activeElement;
    $("#dCat").textContent = c.catLabel + " · PROJECT #" + String(c.id).padStart(3, "0");
    $("#dTitle").textContent = c.title;
    $("#dClient").textContent = c.client + " · " + c.period + (c.ongoing ? " · 履约中" : "");
    $("#dMetrics").innerHTML = `
      <div class="drawer__m"><b>${c.value}</b><span>${c.metric}</span></div>
      <div class="drawer__m"><b>${vol(c)}</b><span>交付数据量</span></div>
      <div class="drawer__m"><b>${c.rework || "0"}</b><span>返工轮次</span></div>
      <div class="drawer__m"><b>${c.firstPass === "是" ? "通过" : "返修后通过"}</b><span>一次验收</span></div>`;
    $("#dBody").innerHTML = `
      <div class="drawer__rows">
        ${row("标的类型", c.target)}
        ${row("数据模态", c.modal)}
        ${row("指标分母口径", c.denom)}
        ${row("抽检比例", c.rate === "1" ? "100%" : c.rate ? Math.round(parseFloat(c.rate) * 100) + "%" : "—")}
        ${row("抽样样本量", c.n)}
        ${row("测量时点", c.timing)}
        ${row("作业平台", c.platform)}
        ${row("人员配置", `标注 ${c.ann || 0} · 质检 ${c.qc || 0} · PM ${c.pm || 0}`)}
        ${row("项目金额档", c.amount)}
        ${row("备注", c.note)}
      </div>
      <p class="note" style="margin-top:20px">验收口径按委托方技术协议约定执行；如需该项目的完整交付说明与质量记录，可联系商务获取。</p>`;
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
    if (save) { try { localStorage.setItem("xm-theme", t); } catch (e) {} }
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
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeDrawer(); toggleMenu(false); }
  });

  /* -------------------------------------------------------------- reveal */
  const rvs = $$("[data-rv]");
  if (rm || !("IntersectionObserver" in window)) {
    rvs.forEach((el) => el.classList.add("in"));
  } else {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
    );
    rvs.forEach((el) => io.observe(el));
  }

  /* -------------------------------------------------------------- scroll */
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

  const yr = $("#yr");
  if (yr) yr.textContent = String(new Date().getFullYear());
})();
