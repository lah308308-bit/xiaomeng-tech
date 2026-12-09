# 天津晓梦科技有限公司 · 官方网站

单页企业官网，纯静态（HTML + CSS + 原生 JS），无任何外部依赖与构建步骤。

**线上地址**：https://lah308308-bit.github.io/xiaomeng-tech/

## 结构

```
index.html            页面结构与全部文案
404.html              自定义 404 页
assets/css/main.css   设计系统与全部样式（深/浅双主题）
assets/js/app.js      交互逻辑 + 案例数据（CASES 数组）
assets/img/           图片与客户 Logo
robots.txt / sitemap.xml
```

## 本地预览

```bash
python -m http.server 8765
# 打开 http://127.0.0.1:8765/
```

## 如何修改

- **文案**：直接改 `index.html`，每个 `<section>` 顶部有注释标明板块。
- **案例**：改 `assets/js/app.js` 顶部的 `CASES` 数组，新增一项即自动出现在筛选与搜索中。
- **主题色**：改 `main.css` 顶部 `:root` 里的 `--accent` / `--accent-2`。
- **图片**：放入 `assets/img/`，保持文件名或同步修改引用。

## 功能

深/浅主题切换（记忆用户选择）、Ctrl+K 站内搜索、案例筛选与详情弹窗、语种检索、
滚动进度与导航高亮、数字滚动、图表动画、移动端抽屉导航、打印样式、无障碍标签。

## 部署

推送到 `main` 分支，GitHub Pages 会自动构建（约 1 分钟）。
