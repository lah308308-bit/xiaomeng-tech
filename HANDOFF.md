# 接手说明（给 Codex / 自己改）

官网：<https://lah308308-bit.github.io/xiaomeng-tech/>
仓库：<https://github.com/lah308308-bit/xiaomeng-tech>
本地目录：就是本文件夹（`site/`，约 250 KB，10 个文件）

**纯静态：没有框架、没有构建、没有依赖。** 双击 `index.html` 就能看，改完推上去就生效。

---

## 一、先跑起来

```powershell
cd 到本目录
python -m http.server 8080      # 或 npx serve .
# 浏览器打开 http://127.0.0.1:8080
```

直接双击 `index.html` 也能看，但用 http 更接近线上。

## 二、改完怎么发布

**方式 A（推荐，已验证可用）**

```powershell
powershell -ExecutionPolicy Bypass -File .\deploy.ps1 -Message "把首屏标题改成 XXX"
```

它用已登录的 `gh` 账号通过 GitHub API 提交，不依赖 git 凭证，约 1 分钟后线上生效。

**方式 B（网页上传）**：打开仓库 → Add file → Upload files → 拖整个文件夹 → Commit。适合不改代码、只换图。

**方式 C（git push）**：本机 git 的 schannel 缺凭证，`git push` 会报
`schannel: AcquireCredentialsHandle failed: SEC_E_NO_CREDENTIALS`。
换 VSCode / GitHub Desktop / WSL 里的 git 可以正常推。

---

## 三、文件地图

| 文件 | 行数 | 管什么 |
| --- | --- | --- |
| `index.html` | 696 | 全部文案与结构。每节前有 `<!-- ============ HERO ============ -->` 标记，依次是 NAV / MENU / HERO / CLIENTS / CAPABILITY / NUMBERS / QUALITY / EMBODIED / LANGUAGE / CASES / BASES / ABOUT / FAQ / CONTACT / FOOTER / DRAWER |
| `assets/css/main.css` | 3223 | 设计系统 + 全部样式。最上面 `:root` 是颜色、字号、间距变量 |
| `assets/js/app.js` | 613 | 交互 + 能力卡数据 `CAPS` + 9 种能力插图 + 两张技术图纸的生成函数 |
| `assets/js/data.js` | 1 行数组 | 83 条项目记录，表格和抽屉全由它渲染。**只改这里的数据，别动字段名** |
| `assets/img/og-cover.jpg` | — | 分享到微信/钉钉时的封面图（1200×630） |
| `404.html` `robots.txt` `sitemap.xml` `.nojekyll` | — | 别删 `.nojekyll`，删了 GitHub Pages 会忽略 `assets/` 下的下划线开头的文件 |

---

## 四、常见改动

### 1. 改首屏标题
`index.html` 搜 `HERO`，找到：
```html
<h1>数据交付，<br>按工程验收<span class="dot"></span></h1>
```
`<br>` 控制断行，`.dot` 是句末那个红点。标题字号在 `main.css` 搜 `.hero h1`。

### 2. 改能力卡（名称 / 说明 / 数字 / 图形）
`assets/js/app.js` 顶部：
```js
const ART = { net: 252, bars: 212, wave: 166, frames: 284, hand: 16, shelf: 38, stack: 202, shield: 340, globe: 96 };
const CAPS = [
  { art: "net", short: "大模型", icon: "i-brain", name: "大模型评测与数据构建",
    desc: "指令微调 SFT、RLHF…", mv: "19", mu: "项", mt: "近 24 个月项目" },
  …
```
- `art` 决定插图（9 种：net / bars / wave / frames / hand / shelf / stack / shield / globe）
- `ART` 里的数字是色相 0–360，改颜色就改这里
- `mv` 是大号数字，`mu` 是单位，`mt` 是右下角小字
- 想加第 10 类能力，往 `CAPS` 里加一条即可，网格自动排

### 3. 改项目记录
`assets/js/data.js`，每条长这样：
```js
{"id":41,"client":"知乎","cat":"vert","catLabel":"垂类","l1":"科学 - 垂类 / 专业",
 "title":"CAD数据标注","target":"标注","modal":"CAD图","volume":"250","unit":"条",
 "period":"2026-07—在执","ongoing":true,"platform":"AutoCAD",
 "metric":"准确率","value":"100%","denom":"250/250","rate":"1","n":"250",
 "timing":"返修后","rework":"1","firstPass":"否","ann":"9","qc":"2","pm":"1",
 "amount":"5万 ~ 20万","note":""}
```
`cat` 只能是 `llm / lang / audio / vis / embody / vert`（对应表格上方的筛选按钮）。
**注意**：筛选按钮上的数字（全部 83 / 大模型 19 …）写在 `index.html` 的筛选条里，加删记录后要手动同步。

### 4. 改配色
`main.css` 顶部 `:root`：
```css
--paper: #ffffff;   /* 背景 */
--ink:   #0b0c0f;   /* 文字 */
--red:   #d4361b;   /* 强调色 */
--line:  rgba(11,12,15,.11);  /* 分隔线 */
```
深色主题在同文件的 `html[data-theme="dark"]` 里，改完两套都要看一眼。

### 5. 换分享封面
用 1200×630 的图覆盖 `assets/img/og-cover.jpg` 即可。

### 6. 加一节新内容
照抄 `index.html` 里任意一个 `<section class="section" id="xxx">`，记得：
- 在 `NAV` 和 `MENU` 里加对应链接
- 需要滚动动画就加 `data-rv`（淡入上移）

---

## 五、硬约束（改的时候别破坏）

1. **不要引入框架或 CDN**（React、Tailwind、jQuery 都不要），现在整站 0 依赖、250 KB，这是它的优势。
2. **不要用图片文件做能力插图**，那 9 张是 SVG 现画的，任意分辨率都清晰；换图反而会糊。
3. 文件编码 **UTF-8**；`index.html` / `main.css` 是 **CRLF** 换行，用编辑器批量转换没关系。
4. `.ps1` 必须存成 **UTF-8 with BOM**，否则 PowerShell 5.1 会把中文读乱。
5. 中文标题长句要手动 `<br>`，别依赖 `text-wrap: balance`（会把词切断）。

---

## 六、给 Codex 的开场白（直接复制）

> 这是天津晓梦科技的静态官网，目录下 `HANDOFF.md` 写了结构和约束，先读它。
> 纯 HTML/CSS/原生 JS，无框架无构建。改完用 `deploy.ps1` 发布。
> 这次要改的是：____（写清楚改哪一节、改成什么）。
> 改之前先跑 `python -m http.server 8080` 看现状，改完截图确认再发布。

## 七、已知坑

- `deploy.ps1` 用的是 GitHub API（blob → tree → commit → ref），不是你本地的 git 历史；所以本地 commit 和线上 commit 不会互相对齐，以线上为准。
- 项目记录里 `volume` 可能是 `"99124/7418"` 这种复合值（框/帧），渲染函数 `vol()` 会拆开格式化，改数据时保持这个格式。
- 表格默认只显示 14 行，点「展开更多」加载全部 83 行。
