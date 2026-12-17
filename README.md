# 我的个人主页

一个**深色极简风**的单页个人主页:首页名片、关于我 / 技能 / 经历时间线、项目卡片、友情链接、留言板、联系方式。

- **改内容不用懂代码**:个人信息集中在 `src/data/site.config.ts`,项目、友链各是一个个 Markdown 文件。
- **推送到 GitHub 就自动上线**:仓库里已经配好 GitHub Actions,每次修改后 1~2 分钟自动部署到 GitHub Pages。
- **好看的细节**:四种强调色预设(访客也能在右上角切换)、卡片跟随鼠标的高光、滚动渐显、吸顶毛玻璃导航、手机端适配、自动跟随系统的"减弱动效"设置。
- **轻量**:构建后是纯静态 HTML/CSS/JS,没有前端框架运行时;图标、字体都已打包进站点,不依赖外部 CDN(留言板 Giscus 除外,且滚动到附近才加载)。

用到的开源库:[Astro](https://astro.build)、[Iconify](https://iconify.design)(Lucide + Simple Icons 图标)、[Fontsource](https://fontsource.org)(Inter、JetBrains Mono 字体)、[Giscus](https://giscus.app)(留言板)。

---

## 一、先看这里:你平时只会改这几个地方

| 想改什么 | 改哪个文件 |
| --- | --- |
| 名字、一句话介绍、社交链接、关于我、技能标签、经历时间线、联系邮箱、强调色、留言板配置、访问统计 | `src/data/site.config.ts` |
| 项目 / 作品 | `src/content/projects/` 文件夹,一个项目一个 `.md` 文件 |
| 友情链接 | `src/content/friends/` 文件夹,一个朋友一个 `.md` 文件 |
| 头像、项目封面图 | `public/` 文件夹(例如 `public/avatar.png`、`public/images/projects/xxx.png`) |
| 上线网址 | `astro.config.mjs`(首次部署时改一次) |
| 自动部署脚本 | `.github/workflows/deploy.yml`(不用动) |

> 其余文件都是网站的外观和功能代码,不需要改。

### 编辑文字的三条规矩(很重要)

1. **只改引号里面的字**。字段名(冒号前面的英文)、逗号 `,`、括号 `{ } [ ]`、行尾不要删。
2. 文字里想用引号,请用中文引号 `「」` 或 `“”`,**不要出现英文单引号 `'`**(它会把文字提前截断)。
3. 列表不想显示可以清空,例如 `timeline: []`;`//` 和 `/** */` 开头的是说明文字,不会被显示。

改错了也不用慌:GitHub 自动构建失败时页面**不会变**,你会在 Actions 页面看到红色 ❌,点进去能看到哪一行有问题,改回来再提交就行。

---

## 二、第一次上线(GitHub Pages)

前提:已经有一个 GitHub 账号。下面两种上传方式任选一种。

### 第 1 步:新建仓库

1. 打开 GitHub,点右上角 **+ → New repository**。
2. **Repository name** 填 `你的用户名.github.io`
   (例如用户名是 `zhangsan`,就填 `zhangsan.github.io`——这样网址最干净:`https://zhangsan.github.io`)。
3. 可见性选 **Public(公开)**,其他都保持默认,点 **Create repository**。

### 第 2 步:把网站文件传上去

**方式 A:网页上传(最直观)**

1. 在新仓库页面点 **uploading an existing file**。
2. 把本项目里的这些**文件和文件夹**拖进去(保持目录结构):
   - `.github` 文件夹(如果拖拽不进去,见下面方式 B 或 GitHub Desktop)
   - `public`、`src` 文件夹
   - `astro.config.mjs`、`package.json`、`package-lock.json`、`tsconfig.json`、`.gitignore`、`README.md`
3. **不要上传** `node_modules` 和 `dist` 文件夹(体积大且不需要,里面有 `.gitignore` 会自动忽略,但网页拖拽不会管它)。
4. 点 **Commit changes**。

> 提示:用网页拖拽时,隐藏文件夹 `.github` 可能拖不进去(Windows 资源管理器默认不显示以点开头的文件夹)。遇到这种情况,推荐用下面的方式 B 或 GitHub Desktop。

**方式 B:用 Git 命令行(推荐,一次配好以后很省心)**

本项目文件夹已经是初始化好的 Git 仓库(分支名 `main`,并且已经提交过一次)。在 `D:\MyWeb` 里打开终端(PowerShell 或 Git Bash),把下面命令里的 `zhangsan` 换成你的用户名,执行两行即可:

```bash
git remote add origin https://github.com/zhangsan/zhangsan.github.io.git
git push -u origin main
```

> 如果文件夹里没有 `.git` 目录(例如你是下载压缩包得到的),先补三步:`git init -b main`、`git add .`、`git commit -m "first commit"`,再执行上面两行。

以后每次改完内容,只需要:

```bash
git add .
git commit -m "更新内容"
git push
```

也可以安装 [GitHub Desktop](https://desktop.github.com/),用鼠标完成提交和推送。

### 第 3 步:改网址

打开 `astro.config.mjs`,把 `site` 改成你的真实地址(把 `zhangsan` 换成你的用户名):

```js
export default defineConfig({
  site: 'https://zhangsan.github.io',
  base: '/',
  devToolbar: { enabled: false },
});
```

改完提交一次(网页上直接点铅笔图标改也行)。

> 如果你没用 `用户名.github.io` 这种仓库名,而是用了普通仓库名(比如 `my-web`),那么 `base` 要改成 `'/my-web'`。

### 第 4 步:打开 Pages

1. 仓库页面 → **Settings** → 左侧 **Pages**。
2. **Build and deployment → Source** 选 **GitHub Actions**。
3. 回到仓库的 **Actions** 标签页,应该能看到「部署到 GitHub Pages」正在运行(黄色转圈),等它变成绿色 ✅。

完成后访问 `https://你的用户名.github.io` 就能看到网站了。之后**每次往 `main` 分支提交修改,都会自动重新部署**。

---

## 三、日常编辑速查

### 1. 改个人信息、关于我、联系方式

都在 `src/data/site.config.ts`,每个区块都有中文注释:

- `SITE`:名字、一句话标签、站点简介、Logo 字、建站年份。
- `HERO`:头像路径、问候语、状态小标签、自我介绍、三枚小标签(图标 + 文字)、两个按钮。
- `SOCIALS`:社交链接列表。`icon` 直接复制注释里列出的名字即可,写错会自动变成通用链接图标。
- `ABOUT`:`paragraphs` 段落、`skills` 技能分组、`timeline` 经历时间线。
- `CONTACT`:联系板块的标题、说明、邮箱(留空 `''` 就不显示邮箱按钮)。
- `ACCENTS`:`default` 默认强调色,`enabled` 允许访客切换的预设列表。
- `GISCUS`、`ANALYTICS`:见下文。

在 GitHub 网页上改:打开仓库 → 点进文件 → 右上角铅笔图标 → 改完点 **Commit changes**。

### 2. 换头像

1. 把头像图片(建议正方形、不小于 400×400,`.jpg`/`.png`/`.webp` 都行)放进 `public` 文件夹,例如 `public/avatar.png`。
2. 在 `site.config.ts` 的 `HERO` 里改:`avatar: '/avatar.png'`。

`avatar` 留空 `''` 时,会显示现在这个会自动配色的默认占位头像。

### 3. 添加 / 修改项目

在 `src/content/projects/` 文件夹里,一个项目 = 一个 `.md` 文件(文件名随便取,建议用英文或拼音)。可以直接复制 `example-1.md` 改内容,或者新建文件:

```md
---
title: '我的项目名称'
summary: '用一两句话介绍这个项目:它是什么、解决了什么问题、有什么亮点。'
tags: ['Astro', 'JavaScript']
link: 'https://项目的在线地址'
repo: 'https://github.com/你的用户名/仓库名'
cover: ''
order: 1
---
```

| 字段 | 说明 |
| --- | --- |
| `title` | 项目名称(必填) |
| `summary` | 卡片上显示的简介(必填) |
| `tags` | 技术栈 / 标签,写成 `['标签1', '标签2']`,没有就写 `[]` |
| `link` | 在线预览地址;没有就写 `''` |
| `repo` | 源码仓库地址;没有就写 `''` |
| `cover` | 封面图路径,例如 `'/images/projects/my-app.png'`(图片放进 `public/images/projects/`);留空 `''` 会自动生成一张渐变封面 |
| `order` | 排序数字,越小越靠前 |

- `link` 和 `repo` 都留空时,卡片不显示底部按钮。
- 文件正文(第二个 `---` 下面的内容)目前不会显示在卡片上,可以留空。
- 三个 `example-*.md` 是占位示例,换成你的真实项目或直接删掉即可;全部删掉后「项目」板块和导航项会自动隐藏。

### 4. 添加 / 修改友链

在 `src/content/friends/` 文件夹里,一个朋友 = 一个 `.md` 文件:

```md
---
name: '朋友的站点名'
url: 'https://朋友的网站'
avatar: ''
description: '一句简短的介绍。'
order: 1
---
```

| 字段 | 说明 |
| --- | --- |
| `name` | 站点名(必填) |
| `url` | 站点地址(必填) |
| `avatar` | 头像图片地址;留空 `''` 会自动用站点名第一个字做头像。填站外完整网址或 `'/images/friends/xxx.png'` 都可以 |
| `description` | 一句介绍,最多显示两行 |
| `order` | 排序数字,越小越靠前 |

`friend-*.md` 是占位示例,换成真实的友链或删掉;全部删掉后「友链」板块和导航项会自动隐藏。

### 5. 切换默认强调色 / 增减可选预设

在 `site.config.ts` 的 `ACCENTS`:

```ts
export const ACCENTS = {
  default: 'emerald', // 默认强调色
  enabled: ['emerald', 'violet', 'amber', 'mono'], // 右上角色板里允许访客切换的预设
};
```

| id | 颜色 |
| --- | --- |
| `emerald` | 青绿(默认) |
| `violet` | 蓝紫 |
| `amber` | 暖橙 |
| `mono` | 黑白灰 |

访客切换后的选择会记在自己的浏览器里,不会影响其他人。把 `enabled` 只留一个值,右上角的色板按钮会自动隐藏。

想新增第 5 种颜色:在 `src/styles/global.css` 里仿照 `:root[data-accent='violet']` 加一段变量,再在 `src/components/Header.astro` 的 `ACCENT_META` 里加一项即可。

---

## 四、开启留言板(Giscus)

留言板用的是 [Giscus](https://giscus.app):访客用 GitHub 账号登录后留言,留言保存在你仓库的 Discussions 里,不需要服务器,也不花钱。没配置之前,页面会显示一句友好的占位提示。

1. **确认仓库是 Public(公开)**,因为访客要能看到 Discussions。
2. 仓库 → **Settings** → **General** → **Features** → 勾选 **Discussions**。
3. 打开仓库的 **Discussions** 标签页 → 点分类列表旁边的铅笔(或 ⚙ 管理分类)→ **New category**:
   - 名称填 `Announcements`(或任意你喜欢的名字)
   - 类型(Discussion format)选 **Announcements**
   - 保存。这种类型只有你(和 Giscus 机器人)能建新帖,其他人只能在帖子里评论。
4. 打开 <https://github.com/apps/giscus> → 点 **Configure** → 选择你的网站仓库并授权安装。
5. 打开 <https://giscus.app>:
   - 在「仓库」一栏填 `你的用户名/你的用户名.github.io`,应该提示 ✅ 可用;
   - 「页面 ↔ Discussion 映射关系」保持 `pathname`;
   - 「Discussion 分类」选刚才建的 `Announcements`;
   - 往下翻到「启用 giscus」,会生成一段代码,里面能找到 `data-repo`、`data-repo-id`、`data-category`、`data-category-id` 四个值。
6. 把这四个值填进 `site.config.ts` 的 `GISCUS`:

```ts
export const GISCUS = {
  repo: 'zhangsan/zhangsan.github.io',
  repoId: 'R_kgDOxxxxxxx',
  category: 'Announcements',
  categoryId: 'DIC_kwDOxxxxxxx',
};
```

提交后等自动部署完成,留言板就会出现在「留言板」板块。四个值都填好之前,留言板一直显示占位提示,不会报错。

- 想改留言板标题下方的说明文字或占位提示:改 `GUESTBOOK`。
- 以后加文章板块,文章底部也可以复用同一套 Giscus 配置。

---

## 五、访问统计(已预留,默认关闭)

`site.config.ts` 里已经留好 Umami 统计的配置,默认 `enabled: false`,页面不会加载任何统计脚本。

想启用时:

1. 去 <https://umami.is> 注册并添加你的网站,拿到 **Website ID**。
2. 填好 `ANALYTICS.websiteId`,并把 `enabled` 改成 `true`。
3. 提交后自动部署生效。

用自建 Umami 服务的话,把 `scriptUrl` 换成你自己的脚本地址。

---

## 六、本地预览(可选)

只改文字的话,直接改完提交、看 GitHub Actions 结果就行。如果想在电脑上先看效果:

1. 安装 [Node.js](https://nodejs.org/)(建议 24,最低 22.23 以上;本机已验证 24.19 可用)。
2. 在项目文件夹里打开终端,执行:

```bash
npm install
npm run dev
```

3. 浏览器打开终端提示的地址(默认 `http://localhost:4321`),改文件保存后页面会自动刷新。

其他命令:

- `npm run build`:构建生产版本到 `dist/` 文件夹。
- `npm run preview`:本地预览构建结果。

> Windows 小提示:如果 `npm run dev` 报错「在此系统上禁止运行脚本 … npm.ps1」,把命令换成 `npm.cmd run dev` 即可(本机上已验证可用)。

---

## 七、常见问题

**改完提交了,网站没变化?**
打开仓库的 **Actions** 页面看最新一次运行:黄色是进行中,绿色是成功(等半分钟刷新网站),红色是失败。点进红色那次 → 点 `构建` → 展开红色步骤,通常能看到是哪个文件哪一行写错了(最常见:少了引号、逗号,或者文字里混进了英文单引号)。

**页面打开是空白 / 404?**
检查三件事:仓库 **Settings → Pages → Source** 是否选了 **GitHub Actions**;`astro.config.mjs` 的 `site` 是否改成了你的网址;仓库名如果是普通名字,`base` 是否填了 `'/仓库名'`。

**头像不显示?**
确认图片确实在 `public/` 文件夹里,并且 `HERO.avatar` 写的是 `/文件名`(前面有斜杠、区分大小写)。

**留言板一直是"正在搭建中"?**
说明 `GISCUS` 的四项还没填全。按上面第四节重新检查一遍即可,填好之前其他功能不受影响。

**想加文章 / 博客板块?**
目前是单页结构,没有文章系统。后续要加的话,思路是在 `src/content/` 下新增 `posts` 集合存放 Markdown 文章,新增文章列表与详情页,并在文章页底部复用 Giscus 评论组件——需要时再扩展即可。

---

## 八、目录结构

```text
.
├─ .github/workflows/deploy.yml   GitHub Actions 自动部署脚本
├─ public/                         原样发布的静态文件(头像、封面图、favicon 等)
│  ├─ favicon.svg
│  ├─ .nojekyll
│  └─ images/projects/             项目封面图放这里
├─ src/
│  ├─ data/site.config.ts          ★ 站点总配置(最常改的文件)
│  ├─ content/projects/*.md        ★ 项目(一个文件一个项目)
│  ├─ content/friends/*.md         ★ 友链(一个文件一个朋友)
│  ├─ content.config.ts            内容字段规则(校验 Markdown 头部字段)
│  ├─ pages/index.astro            首页(把各板块拼起来,并自动生成导航)
│  ├─ pages/404.astro              404 页面
│  ├─ layouts/BaseLayout.astro     页面骨架、SEO、字体、首屏主题色恢复
│  ├─ components/                  各板块组件(Header / Hero / About / Projects / Friends / Guestbook / Contact / Footer 等)
│  ├─ scripts/main.ts              交互脚本(滚动显现、导航高亮、换色、菜单、光效、复制邮箱、Giscus 懒加载)
│  ├─ styles/global.css            全局样式变量(颜色、按钮、滚动显隐等)
│  └─ utils/url.ts                 路径工具(自动处理 base 前缀)
├─ astro.config.mjs                站点地址配置
├─ package.json / package-lock.json
└─ README.md
```

祝你玩得开心,把这里慢慢变成你自己的角落。
