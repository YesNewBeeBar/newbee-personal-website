# NewBee 的个人主页

一个**深色极简风**的单页个人主页:首页名片与数据概览、关于我(正文 + 技能 + 经历时间线)、项目卡片、友情链接、留言板、联系方式。

- **所有个人信息都是 Markdown 文件**:名字、介绍、数据、技能、经历、项目、友链都在 `src/content/` 里,不用改代码。
- **图片支持两种来源**:仓库内本地图片(`public/` 文件夹)或网络图片链接(`https://...`),加载失败会自动退回默认占位图(字母头像 / 图标封面 / 首字头像)。
- **推送到 GitHub 就自动上线**:仓库已配好 GitHub Actions,每次推送 1~2 分钟自动部署到 GitHub Pages。
- **设计系统**:12 列栅格 + 8px 间距刻度;中性灰阶 + 1 个强调色(默认黑白灰,可切换青绿 / 蓝紫 / 暖橙);用留白和卡片底色区分层级,不用装饰性描边、渐变和发光;图标全部是单色线性图标;英文与正文用无衬线字体 Inter,数字、日期、代码用等宽字体 JetBrains Mono(等宽数字对齐)。
- **轻量**:构建后是纯静态 HTML/CSS/JS,没有前端框架运行时;图标、字体都打包进站点,不依赖外部 CDN(留言板 Giscus 除外,且滚动到附近才加载)。

用到的开源库:[Astro](https://astro.build)、[Iconify](https://iconify.design)(Lucide 线性图标 + Simple Icons 品牌图标)、[Fontsource](https://fontsource.org)(Inter、JetBrains Mono)、[Giscus](https://giscus.app)(留言板)。

- **线上地址**:<https://yesnewbeebar.github.io/newbee-personal-website/>
- **GitHub 仓库**:<https://github.com/YesNewBeeBar/newbee-personal-website>

> 当前 `src/content/` 里的资料与数据根据公开信息整理(苦力怕论坛主帖、CTN STUDIO Wiki 成员页、GitHub 仓库等,统计截至 2026-12-17):主帖浏览 1,082,621、回帖 20,908、论坛附件下载 25,905 + 37,154 + 391、Bee 的夜视 10,156 浏览 / 6,545 下载、各仓库 README 等。数据会随项目更新而变化,之后直接改对应 `.md` 即可。

---

## 一、你平时只会改这几个地方

| 想改什么 | 改哪个文件 |
| --- | --- |
| 名字、Logo 字、标签、首页名片、数据概览、按钮、社交链接、联系邮箱、头像 | `src/content/profile.md` |
| 关于我正文、技能分组、经历时间线 | `src/content/about.md` |
| 项目 / 作品(含每个项目的关键数据、封面、图标) | `src/content/projects/` 文件夹,一个项目一个 `.md` |
| 友情链接 | `src/content/friends/` 文件夹,一个朋友一个 `.md` |
| 默认强调色、可选预设、留言板 Giscus、访问统计 | `src/data/site.config.ts` |
| 头像、项目封面图、favicon | `public/` 文件夹 |
| 上线网址 | `astro.config.mjs`(已按当前仓库配置好:`site` = `https://yesnewbeebar.github.io`,`base` = `/newbee-personal-website`) |
| 自动部署脚本 | `.github/workflows/deploy.yml`(不用动) |

> 其余文件是网站的外观与交互代码,不需要改。

### 编辑 Markdown 的三条规矩(很重要)

1. **每个值都用英文单引号 `'...'` 包住**。字段名(冒号前面的英文)、逗号、括号 `{ } [ ]`、短横线 `-` 和缩进不要删。
2. 文字里想用引号,请用中文引号 `「」` 或 `“”`,**不要出现英文单引号 `'`**;文字里出现 `:`、`#`、`&` 都没关系,因为整段已经被单引号包住了。
3. 列表不想显示可以写空列表,例如 `stats: []`、`timeline: []`、`skills: []`、`socials: []`、`metrics: []`;`#` 开头的是注释,不会被显示。文件正文(第二个 `---` 之后)是普通 Markdown,可以写段落、**加粗**、[链接](https://example.com)和列表。

改错了也不用慌:GitHub 自动构建失败时线上页面**不会变**,Actions 页面会出现红色 ❌,点进去能看到是哪个文件哪一行有问题,改回来再提交即可。

---

## 二、图片:本地图片或网络图片链接

所有图片字段(头像 `avatar`、项目封面 `cover`、友链头像 `avatar`)都支持两种写法:

| 方式 | 怎么写 | 说明 |
| --- | --- | --- |
| 仓库内本地图片 | `'/avatar.jpg'`、`'/images/projects/stone-adventure.jpg'` | 把图片放进 `public/` 文件夹,路径以 `/` 开头;构建时会自动补上 `/newbee-personal-website` 前缀 |
| 网络图片链接 | `'https://avatars.githubusercontent.com/u/140802722?v=4'` | 直接写完整 `https://...` 链接,原样输出,不会加前缀 |

- **加载失败自动兜底**:头像加载失败会显示字母头像(取 `logo` 的第一个字);项目封面加载失败会显示"线性图标 + 路径"的默认封面;友链头像加载失败会显示站点名首字。网络图片不会拖垮页面布局。
- **当前用到的图片**:
  - `public/avatar.jpg` —— 头像(本地,来自 GitHub 账号头像)
  - `public/images/projects/stone-adventure.jpg` —— 《石头工艺 & 磐石之旅》封面(本地,16:9,1280×720)
  - `public/images/projects/stonecraft-je.jpg` —— 《石头工艺 Java 版》封面(本地,16:9,1280×720)
  - `src/content/friends/ctn-studio.md` 的 `avatar` —— 星屹工作室 Logo(网络图片链接,演示网络图用法)
- **建议规格**:头像正方形 ≥ 400×400;项目封面 16:9(1280×720 足够);友链头像正方形 ≥ 96×96。项目不想用图片封面时,把 `cover` 留空 `''`,用 `icon` 指定一个线性图标(如 `moon`、`package`、`mic`、`book-open`)即可。
- **换头像**:把图片放进 `public/`(例如 `public/avatar.png`),把 `profile.md` 里的 `avatar` 改成 `'/avatar.png'`;或者直接粘贴一个网络图片链接。

---

## 三、用 Markdown 写你的信息

### 1. `src/content/profile.md`:站点信息与首页名片

它决定浏览器标题、导航栏品牌,以及首页从上到下的全部内容:

| 字段 | 说明 |
| --- | --- |
| `name` | 你的名字(导航栏、首页大标题、页脚) |
| `logo` | 导航栏左上角方形标记里的字,建议 1 个字或 1 个字母(当前为 `蜂`) |
| `tagline` | 一句话标签(名字下方、浏览器标题也用它) |
| `description` | 给搜索引擎和分享卡片看的简介 |
| `since` | 建站年份(数字,不加引号),用于页脚版权 |
| `avatar` | 头像:本地路径 `'/avatar.jpg'` 或网络图片链接;留空 `''` 显示字母头像 |
| `greeting` | 名字上方的小字,例如 `'你好,我是'` |
| `status` | 状态文字(前面带一个强调色小圆点);留空 `''` 不显示。当前是 `《磐石之旅》1.3.2 已发布` |
| `intro` | 首页自我介绍 |
| `highlights` | 名字下方的图标 + 文字列表,每项有 `icon` 和 `text` |
| `stats` | 首页底部的数据概览,每项有 `value`(数字字符串)、`suffix`(单位)、`label`(说明);不需要就写 `stats: []` |
| `ctas` | 首页按钮,第一个是主按钮,每项有 `label` 和 `href`;`href` 以 `#` 开头表示跳到本页板块(记得加引号,如 `'#projects'`) |
| `socials` | 社交链接,每项有 `label`、`icon`、`href`;首页、联系我、页脚都会显示 |
| `contact` | 联系我板块:大标题 `title`、说明 `description`、邮箱 `email`(留空 `''` 则隐藏邮件按钮) |

**图标名**:统一用单色线性图标(Lucide),直接写名字即可,例如:
`map-pin`、`briefcase`、`clock`、`globe`、`code`、`terminal`、`layers`、`mail`、`link`、`send`、`rss`、`github`、`arrow-right`、`gamepad-2`、`users`、`message-square`、`heart`、`moon`、`mic`、`book-open`、`package`、`pickaxe`、`gem`。
需要国内平台品牌图标时写 `simple-icons:bilibili`、`simple-icons:zhihu`、`simple-icons:wechat`、`simple-icons:juejin`、`simple-icons:qq`。写错或漏写会自动显示一个通用链接图标,不会报错。

> 当前 `contact.email` 用的是 CTN STUDIO 组织 GitHub 主页公开的邮箱 `ctn_captain@163.com`;如果你想用自己的邮箱,改 `contact.email` 以及 `socials` 里的邮箱链接即可;不想公开邮箱就把 `contact.email` 写成 `''`。

### 2. `src/content/about.md`:关于我

- **文件头部(两个 `---` 之间)**:
  - `subtitle`:标题下方的一句概述。
  - `skills`:技能分组列表,`group` 是分组名,`items` 是 `['A', 'B']` 形式的列表。页面会显示成 `附加包  基岩版行为包 / 资源包 / 脚本 API / ...` 这样的干净文字行(没有标签盒子)。
  - `timeline`:经历时间线(从新到旧),每项有 `period`(时间段,等宽数字字体)、`title`、`role`、`description`。建议每条描述带一个可量化结果。
- **文件正文(第二个 `---` 之后)**:直接写 Markdown 段落,支持 `**加粗**`、`[链接](https://example.com)`、`- 列表`、`1. 有序列表`、行内 `code`。第一段会稍大一号显示。

### 3. `src/content/projects/`:项目(当前 6 个)

一个项目 = 一个 `.md` 文件,文件名会显示在无封面时的路径文字里(如 `~/projects/stone-adventure`)。复制现有文件改名即可:

```md
---
title: '项目名称'
summary: '两句话说清:解决什么问题、上线后达到了什么结果(带数字)。'
tags: ['TypeScript', 'React', 'PostgreSQL']
metrics:
  - value: '1.2万'
    label: '月访问量'
  - value: '0.8s'
    label: 'LCP'
link: 'https://项目的在线地址'
repo: 'https://github.com/你的用户名/仓库名'
cover: '/images/projects/xxx.jpg'   # 本地路径或 https 网络图片链接;留空 '' 用线性图标封面
icon: 'layers'                      # 没有封面图时显示的线性图标
order: 1                           # 越小越靠前
---
```

| 字段 | 说明 |
| --- | --- |
| `title` | 项目名称(必填) |
| `summary` | 卡片简介(必填) |
| `tags` | 技术栈列表,卡片里显示成 `TypeScript / React / PostgreSQL` 一行等宽文字 |
| `metrics` | 关键数据(数据对比),显示在卡片中间的浅色数据块里,`value` 等宽数字 + `label` 说明;最多 3 个显示效果最好;不需要写 `metrics: []` |
| `link` | 在线预览 / 发布帖 / 下载地址;没有写 `''` |
| `repo` | 源码地址;没有写 `''` |
| `cover` | 封面图:本地路径 `'/images/projects/xxx.jpg'` 或网络链接 `'https://...'`;留空 `''` 自动使用中性底色 + 线性图标封面;加载失败自动退回该封面 |
| `icon` | 没有封面图时的线性图标名,例如 `compass`、`terminal`、`activity`、`layers`、`folder`、`moon`、`package`、`mic`、`book-open`、`gem`、`pickaxe` |
| `order` | 排序数字,越小越靠前 |

- 桌面端每行 3 张卡片,平板 2 张,手机 1 张;`link` 和 `repo` 都留空时卡片不显示底部链接。
- 不想显示某个项目就删掉对应 `.md`;全部删掉后「项目」板块和导航项会自动隐藏。
- 当前 6 个项目:`stone-adventure.md`(主项目)、`stonecraft-je.md`、`bee-night-vision.md`、`bedrock-recipe-renderer.md`、`notecraft.md`、`gudai-wenxue-questionbank.md`。

### 4. `src/content/friends/`:友链(当前 3 个)

一位朋友 = 一个 `.md` 文件:

```md
---
name: '朋友的站点名'
url: 'https://朋友的网站'
avatar: 'https://example.com/avatar.png'   # 可留空 '' 用首字头像;也支持 '/images/friends/xxx.png'
description: '一句话说清对方的站点写什么、更新频率。'
order: 1
---
```

- `avatar` 留空 `''` 时,自动用站点名第一个字做头像;填本地路径或网络链接都可以,加载失败会自动回退到首字头像。
- `description` 最多显示两行;全部删掉后「友链」板块和导航项会自动隐藏。
- 当前 3 个友链:隐藏之年²(苦力怕论坛原帖)、星屹工作室官网(网络图片头像)、中式甲兵 Wiki。

---

## 四、站点的颜色、栅格与字体(想微调外观时看)

都集中在 `src/styles/global.css` 顶部变量:

- **间距刻度**:`--space-1` 到 `--space-9`(4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 px),所有内外边距都取自这套刻度。
- **栅格**:容器最大 1200px,12 列,列间距 `--gutter`(16~24px)。关于我按 7/5 列分栏,项目 4/4/4 列,友链 3/3/3/3 列,平板和手机自动减少列数。
- **颜色**:`--bg`、`--surface-1/2/3`、`--text`、`--text-secondary`、`--text-muted` 全是中性灰阶;强调色只有 `--accent`(默认黑白灰 `mono`),只用在主按钮、导航当前项的小圆点、序号、状态点、时间线最新一项。
- **字体**:`--font-sans` 以 Inter 开头(英文无衬线),中文回退到系统苹方 / 微软雅黑 / Noto Sans SC;`--font-mono` 是 JetBrains Mono,所有数字统计、日期、标签、代码都用它,并开启等宽数字对齐(`tabular-nums`)。
- **圆角**:`--radius-sm/md/lg/xl`(8 / 12 / 16 / 20 px),卡片统一 `--radius-lg`。

### 强调色预设

`src/data/site.config.ts`:

```ts
export const ACCENTS = {
  default: 'mono', // 默认强调色:mono | emerald | violet | amber
  enabled: ['mono', 'emerald', 'violet', 'amber'], // 右上角色板里允许访客切换的预设
};
```

| id | 颜色 |
| --- | --- |
| `mono` | 黑白灰(默认,画面几乎没有彩色) |
| `emerald` | 青绿 |
| `violet` | 蓝紫 |
| `amber` | 暖橙 |

访客切换后的选择会记在自己的浏览器里,不影响其他人。把 `enabled` 只留一个值,右上角的色板按钮会自动隐藏。想新增预设:在 `global.css` 里仿照 `:root[data-accent='emerald']` 加一组变量,再在 `src/components/Header.astro` 的 `ACCENT_META` 里加一项。

---

## 五、开启留言板(Giscus)

留言板用 [Giscus](https://giscus.app):访客用 GitHub 账号登录后留言,留言保存在你仓库的 Discussions 里,不需要服务器也不花钱。没配置之前会显示占位文案(可在 `site.config.ts` 的 `GUESTBOOK.placeholder` 改)。仓库已经是 Public,但 Discussions 目前还没开启,按下面步骤做一次即可:

1. 仓库 <https://github.com/YesNewBeeBar/newbee-personal-website> → **Settings** → **General** → **Features** → 勾选 **Discussions**。
2. 打开仓库的 **Discussions** 标签页 → 点分类列表旁的铅笔(或 ⚙ 管理分类)→ **New category**:
   - 名称填 `Announcements`(或任意你喜欢的名字)
   - 类型(Discussion format)选 **Announcements**
   - 保存。这种类型只有你(和 Giscus 机器人)能建新帖,其他人只能在帖子里评论。
3. 打开 <https://github.com/apps/giscus> → **Configure** → 选择 `newbee-personal-website` 仓库并授权安装。
4. 打开 <https://giscus.app>:
   - 「仓库」填 `YesNewBeeBar/newbee-personal-website`,应提示 ✅ 可用;
   - 「页面 ↔ Discussion 映射关系」保持 `pathname`;
   - 「Discussion 分类」选刚才建的 `Announcements`;
   - 往下翻到「启用 giscus」,从生成的代码里找到 `data-repo`、`data-repo-id`、`data-category`、`data-category-id` 四个值。
5. 填进 `src/data/site.config.ts` 的 `GISCUS`:

```ts
export const GISCUS = {
  repo: 'YesNewBeeBar/newbee-personal-website',
  repoId: 'R_kgDOxxxxxxx',
  category: 'Announcements',
  categoryId: 'DIC_kwDOxxxxxxx',
};
```

提交后等自动部署完成,留言板就会出现在「留言板」板块。四个值填全之前会一直显示占位文案,不会报错。留言板脚本在滚动到附近时才加载,不拖慢首屏。

---

## 六、访问统计(已预留,默认关闭)

`site.config.ts` 里已留好 Umami 统计配置,默认 `enabled: false`,页面不会加载任何统计脚本。想启用:去 <https://umami.is> 注册并添加网站 → 填好 `ANALYTICS.websiteId` → 把 `enabled` 改成 `true` → 提交部署。自建服务的话把 `scriptUrl` 换成你的脚本地址。

---

## 七、首次上线与本地预览

### 上线(GitHub Pages)

仓库 `YesNewBeeBar/newbee-personal-website` 已创建,本地仓库已配置好 `site` / `base` 并关联好 `origin`。在 `D:\MyWeb` 打开终端执行:

```bash
git push -u origin main
```

然后到仓库页面操作一次:

1. **Settings** → 左侧 **Pages**。
2. **Build and deployment → Source** 选 **GitHub Actions**。
3. 回到 **Actions** 标签页,等「部署到 GitHub Pages」从黄色变成绿色 ✅。

完成后访问 <https://yesnewbeebar.github.io/newbee-personal-website/>。之后**每次往 `main` 分支提交修改,都会自动重新部署**;日常修改只需要:

```bash
git add .
git commit -m "更新内容"
git push
```

> 如果以后把仓库改名为 `你的用户名.github.io`,记得把 `astro.config.mjs` 里的 `base` 改回 `'/'`。

### 本地预览(可选)

1. 安装 [Node.js](https://nodejs.org/)(建议 24,最低 22.23 以上;本机已验证 24.19 可用)。
2. 在 `D:\MyWeb` 打开终端,执行:

```bash
npm install
npm run dev
```

3. 浏览器打开终端提示的地址(默认 `http://localhost:4321/newbee-personal-website/`),改文件保存后页面会自动刷新。

其他命令:`npm run build`(构建到 `dist/`)、`npm run preview`(预览构建结果)。

> Windows 小提示:如果 `npm run dev` 报错「在此系统上禁止运行脚本 … npm.ps1」,把命令换成 `npm.cmd run dev` 即可(本机已验证可用)。

---

## 八、常见问题

**改完提交了,网站没变化?**
打开仓库 **Actions** 页面看最新运行:黄色进行中,绿色成功(等半分钟刷新网站),红色失败。点进失败那次 → `构建` → 展开红色步骤,通常能看到是哪个文件哪一行写错了。最常见的是:少了单引号、少了逗号、列表缩进错位、`href: '#projects'` 忘了加引号。

**页面打开空白 / 404?**
检查:仓库 **Settings → Pages → Source** 是否选了 **GitHub Actions**;`astro.config.mjs` 的 `site` 是否为 `https://yesnewbeebar.github.io`、`base` 是否为 `'/newbee-personal-website'`;仓库名是否仍为 `newbee-personal-website`。

**图片不显示?**
本地图片:确认图片确实在 `public/` 下对应路径,`.md` 里写的是 `/文件名`(前面有斜杠、区分大小写)。网络图片:确认链接可以直接在浏览器打开,并且是 `https://` 开头;失败时会自动退回默认占位图,不会破坏页面。

**导航里少了「项目」或「友链」?**
对应文件夹里没有可用的 `.md` 文件时,板块和导航项会自动隐藏;加回文件就会重新出现。

**留言板一直是占位文案?**
说明 `GISCUS` 四项没填全,按第五节检查即可。

**想加文章 / 博客板块?**
目前是单页结构。后续思路是在 `src/content/` 新增 `posts` 集合存放 Markdown 文章,新增列表与详情页,并复用 Giscus 组件——需要时再扩展即可。

---

## 九、目录结构

```text
.
├─ .github/workflows/deploy.yml   GitHub Actions 自动部署脚本
├─ public/                         原样发布的静态文件
│  ├─ avatar.jpg                   头像(本地图片)
│  ├─ favicon.svg
│  ├─ .nojekyll
│  └─ images/projects/             项目封面(stone-adventure.jpg、stonecraft-je.jpg)
├─ src/
│  ├─ content/                    ★ 你的全部个人信息(只改这里就够了)
│  │  ├─ profile.md               站点信息、首页名片、数据概览、社交链接、联系邮箱
│  │  ├─ about.md                 关于我正文(Markdown)+ 技能 + 经历时间线
│  │  ├─ projects/*.md            项目(6 个,含关键数据与封面)
│  │  └─ friends/*.md             友链(3 个)
│  ├─ data/site.config.ts         功能设置:强调色预设、Giscus、访问统计
│  ├─ content.config.ts           内容字段规则(校验 Markdown 头部字段)
│  ├─ utils/content.ts            读取 profile.md / about.md 的小工具
│  ├─ utils/url.ts                路径工具(本地路径自动补 base,网络链接原样保留)
│  ├─ pages/index.astro           首页(拼起各板块并自动生成导航)
│  ├─ pages/404.astro             404 页面
│  ├─ layouts/BaseLayout.astro    页面骨架、SEO、字体、首屏主题色恢复
│  ├─ components/                 各板块组件(Header / Hero / About / Projects / Friends / Guestbook / Contact / Footer 等)
│  ├─ scripts/main.ts             交互脚本(滚动显现、导航高亮、换色、菜单、卡片高光、复制邮箱、Giscus 懒加载)
│  └─ styles/global.css           设计系统变量(颜色、间距刻度、栅格、字体、按钮、Markdown 正文样式)
├─ astro.config.mjs               站点地址配置(site / base 已按当前仓库设置)
├─ package.json / package-lock.json
└─ README.md
```
