# 天津晓梦科技有限公司官网

线上地址 <https://lah308308-bit.github.io/xiaomeng-tech/>。网站使用 HTML、CSS 和原生 JavaScript，GitHub Pages 从 main 分支根目录发布。

## 页面和内容

- index.html 为官网首页，包含数据工作台、精选案例、项目档案、公司介绍和商务需求整理工具。
- guide.html 为服务手册，收录能力范围、质检口径、具身采集、语种资源、公司与合作问题。
- assets/js/data.js 保留项目档案。案例的数量和筛选选项由记录生成。
- assets/js/lab.js、assets/css/lab.css 实现三个可操作的教学样例。样例与客户数据独立。
- assets/js/cases.js、assets/css/cases.css 实现项目筛选、搜索、精选项目和验收详情。
- assets/js/app.js、assets/css/main.css 控制首页布局、导航、图层开关和需求整理工具。
- assets/img/ 内的 WebP 图像是概念或项目场景示意。联系表单在浏览器内生成邮件草稿，发送由访客自己的邮件应用完成。

## 本地预览

在仓库根目录运行 `python -m http.server 8000`，访问 <http://localhost:8000/>。发布时提交网站源文件到 main 分支，部署进度可在仓库的 Actions 中查看。
