# 官网维护说明

仓库对应天津晓梦科技有限公司官网。首页为 index.html，服务与交付指南为 guide.html。两个页面共享 assets/img/brand.svg，均可通过 GitHub Pages 项目子路径访问。

## 修改入口

| 内容 | 文件 |
| --- | --- |
| 首屏文案、公司介绍及商务联系人 | index.html |
| 首屏标注图层与需求整理窗口 | assets/js/app.js |
| 首页色彩、字号和响应式布局 | assets/css/main.css |
| 互动教学样例 | assets/js/lab.js、assets/css/lab.css |
| 项目原始记录 | assets/js/data.js |
| 精选案例、搜索和详情 | assets/js/cases.js、assets/css/cases.css |
| 服务能力、语种资源、质检与合作问答 | guide.html |
| 概念图与案例场景图 | assets/img/ |

更新项目时保留既有 id，精选卡片用它关联实际项目。首页摘要和手册内的汇总数字在项目口径变化后同步复核。更新案例图片时保留场景示意说明。

## 发布

本地预览方式见 README.md。发布源是 main 分支根目录。推送提交后，在 Actions 的 Pages 部署记录中核对提交 SHA。上线后可直接打开首页、guide.html#language 和一个案例详情，检查样式、搜索和图片加载。
