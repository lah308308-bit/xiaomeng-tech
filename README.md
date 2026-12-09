# 天津晓梦科技有限公司 · 官方网站

单页企业官网，纯静态（HTML + CSS + 原生 JS），无框架、无构建、无外部依赖。

**线上地址**：https://lah308308-bit.github.io/xiaomeng-tech/

## 定位

面向大模型、多模态与具身智能的 AI 数据服务商。页面按"供应商资料与项目档案"的逻辑组织：
能力 → 交付标准 → 具身智能 → 语种覆盖 → 83 条项目记录 → 交付基地 → 公司资质。

所有数字来自《供应商资料收集清单与填报模板》中的项目案例表与人力规模表，未编造。

## 设计

暖纸色（`#f4f2ec`）+ 近黑墨色 + 橘红（`#bf4327`），超大字号标题、发丝分隔线、编号索引。
配图为两张**程序化生成的技术图纸**（数据管线 / 手部关键点），不使用图库照片，深浅色主题下自动适配。

## 结构

```
index.html            页面结构与文案
404.html              自定义 404
assets/css/main.css   设计系统与全部样式
assets/js/data.js     83 条项目记录（由填报表导出，勿手改字段名）
assets/js/app.js      交互、能力数据、两张技术图纸的生成函数
assets/img/og-cover.jpg  分享封面
robots.txt / sitemap.xml
```

## 页面章节

1. 首屏 — 定位、四个关键指标、Fig.01 数据交付管线
2. 核心数据 — 83 项目 / 64.3 万条 / 17 万框 / 60 种语言
3. 能力矩阵 — 九类能力，每类对应真实项目数与产能
4. 交付标准 — 五步流程 + 六项质检指标 + 变更/预警/响应/分包说明
5. 具身智能 — Fig.02 手部关键点 + 169 场景点阵 + 三形态规格
6. 语种覆盖 — 25 种方言 / 35 种语言，可搜索
7. 项目记录 — 83 条可筛选表格，点击查看验收口径与作业平台
8. 交付基地 — 天津 300 / 青岛 120 / 银川 100
9. 公司资质 — 成立、注册资本、纳税等级、信息安全
10. 常见问题 / 联系合作

## 本地预览

```bash
python -m http.server 8765
# http://127.0.0.1:8765/
```

## 如何修改

- **文案**：`index.html`，每个 section 顶部有注释。
- **项目记录**：改 `assets/js/data.js` 的 `XM_CASES` 数组（字段：client / title / target / modal /
  volume / unit / value / metric / denom / rate / n / timing / rework / firstPass / platform / period）。
  表格筛选计数在 `index.html` 的 `.filter` 按钮里手动同步。
- **能力行**：`assets/js/app.js` 顶部 `CAPS`。
- **主色**：`main.css` 的 `--red`；纸/墨色改 `--paper` / `--ink`。
- **技术图纸**：`app.js` 里的 `platePipeline()` 与 `plateHand()`，纯 SVG 生成，可改参数。

## 部署

推送到 `main` 分支，GitHub Pages 自动构建（约 1 分钟）。
