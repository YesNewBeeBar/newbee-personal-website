<div align="center">

# NewBee

**《石头工艺》&《磐石之旅》原作 · 星屹工作室(CTN STUDIO)**

Minecraft 基岩版附加包开发者,也写 Python / Kotlin 工具。

[个人主页](https://yesnewbeebar.github.io/newbee-personal-website/) · [GitHub](https://github.com/YesNewBeeBar) · [Bilibili](https://space.bilibili.com/1902303091) · [苦力怕论坛](https://klpbbs.com/space-uid-254543.html)

![Astro](https://img.shields.io/badge/Astro-7-0a0b0d?logo=astro&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-0a0b0d?logo=github&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-22.23%2B-0a0b0d?logo=nodedotjs&logoColor=white)

</div>

---

## 关于这个仓库

这是个人主页 **[yesnewbeebar.github.io/newbee-personal-website](https://yesnewbeebar.github.io/newbee-personal-website/)** 的源码仓库。

一个 **Minecraft 低像素风格**的单页站点:深板岩像素底纹、石头斜面面板、附魔紫边框的物品提示框卡片、物品栏凹槽与经验绿数字,搭配 Monocraft + 缝合像素字体。用 Astro 静态构建,页面内容全部由 Markdown 驱动,推送到 `main` 后由 GitHub Actions 自动部署到 GitHub Pages。图标与字体都打包进站点,不依赖外部资源 CDN。

- **实时数据**:首页数据概览(全部帖子浏览 / 回复 / 下载)实时统计 klpbbs-stats 中已收录的全部苦力怕论坛帖子;三个 Minecraft 项目卡片各自显示对应帖子的帖子浏览 / 帖子回复 / 附件下载,点击卡片底部的「数据」可查看折线图与饼图(API 不可达时回退到内置缓存值)

## 页面内容

| 板块 | 内容 |
| --- | --- |
| 首页 | 个人名片、简介、社交链接与数据概览 |
| 关于我 | 个人介绍、技能分组、经历时间线 |
| 项目 | 7 个项目卡片,带封面、技术栈、关键数据与外部链接(其中 3 个 Minecraft 附加包接入实时论坛数据) |
| 友链 | 隐藏之年²、星屹工作室、中式甲兵 |
| 留言板 | 基于 Giscus(GitHub Discussions) |
| 联系我 | 邮箱与社交链接 |

## 项目

| 项目 | 简介 | 链接 |
| --- | --- | --- |
| **石头工艺 & 磐石之旅** | Minecraft 基岩版冒险附加包:五级压缩石头、二十余种镶髓石珠、磐石大典、石心 / 石盾、七兆封印、石潮事件与多个 BOSS;网易版《石头工艺》已获正版授权上线。主页卡片内点「数据」可看实时阅读量 / 下载量图表 | [发布帖](https://klpbbs.com/thread-28013-1-1.html) · [仓库](https://github.com/CTNStudio/StoneAdventure) |
| **石头工艺 Java 版** | Java 版重制,新增进度、石盾与散射 / 穿透附魔;支持 NeoForge / Forge / Fabric | [发布帖](https://klpbbs.com/thread-164580-1-1.html) · [仓库](https://github.com/CTNStudio/StoneCraft-JE) |
| **命中反馈** | 给基岩版加上射击游戏式命中反馈:命中 / 击杀音效、击杀提示与白色 / 红色动态叉号,支持准星 / 生物前方显示与自定义音效 | [发布帖](https://klpbbs.com/thread-162265-1-1.html) |
| **Bee 的夜视行为包** | 用脚本 API 实现,无需作弊、不影响成就的常驻夜视行为包 | [发布帖](https://klpbbs.com/thread-172833-1-1.html) |
| **Bedrock Recipe Renderer** | 把基岩版附加包配方渲染成游戏内界面 PNG,7 类配方机型,可离线批量出图 | [仓库](https://github.com/YesNewBeeBar/bedrock-recipe-renderer) |
| **NoteCraft** | 录音 → 转写 → AI 整理 → 导出 Markdown 的 Android 应用 | [仓库](https://github.com/YesNewBeeBar/Android-NoteCraft) |
| **中国古代文学史 · 期末题库** | 可离线使用的课程复习网页题库:自动判分、错题本与 80+ 篇背诵篇目自测 | [在线体验](https://yesnewbeebar.github.io/JNU-gudai-wenxue-questionbank/) · [仓库](https://github.com/YesNewBeeBar/JNU-gudai-wenxue-questionbank) |

## 设计与技术

- **框架**:[Astro](https://astro.build) 7,纯静态输出,无前端框架运行时
- **MC 像素设计系统**:12 列栅格 + 8px 间距刻度;程序生成的深板岩 / 石头像素纹理;2px 黑描边 + 亮暗斜面(bevel)的石头面板与物品栏槽位;项目卡片做成 MC 物品提示框(深紫黑底 + 附魔紫渐变边框 + 鼠标跟随微光);数据数字用经验绿,链接用附魔青
- **强调色预设**:黄金(默认)/ 绿宝石 / 紫水晶 / 铁灰四套,访客可在右上角切换,选择会记在本地
- **字体**:[Monocraft](https://github.com/IdreesInc/Monocraft)(Minecraft 风格西文与数字,SIL OFL)与 [缝合像素字体 Fusion Pixel](https://github.com/TakWolf/fusion-pixel-font)(中文 12px 像素字体,SIL OFL),均为本地 woff2,子集转换后共约 800 KB
- **图标**:[Pixelarticons](https://github.com/halfmage/pixelarticons)(像素图标,MIT)为主,缺失时回退 Lucide / Simple Icons,构建时内联为 SVG
- **交互**:原生 TypeScript —— 滚动显现、导航高亮、强调色切换、移动端菜单、卡片微光、复制邮箱、Giscus 懒加载;尊重系统"减弱动效"设置
- **实时数据**:浏览器直连 klpbbs-stats 公开只读 API —— 页面加载时用 `/api/v1/threads` 更新首页三个总和与各项目卡片的三项指标;点击卡片底部「数据」还会打开 MC 物品提示框风格的数据窗口,用原生 SVG 现场绘制阅读量 / 下载量折线图(直线连接各数据点)与附件下载量饼图。不依赖任何图表库,API 不可达时回退到内置缓存值
- **评论**:[Giscus](https://giscus.app)
- **部署**:GitHub Actions → GitHub Pages

## 本地运行

需要 Node.js 22.23 或更高版本。

```bash
npm install
npm run dev      # 本地预览:http://localhost:4321/newbee-personal-website/
npm run build    # 构建到 dist/
npm run preview  # 预览构建结果
```

## 目录结构

```text
.
├─ .github/workflows/deploy.yml   GitHub Actions 构建与部署
├─ public/                        头像、项目封面、友链头像、favicon、字体许可文本
├─ src/
│  ├─ assets/
│  │  ├─ fonts/                   Monocraft + Fusion Pixel 像素字体(woff2)
│  │  └─ textures/                程序生成的深板岩 / 石头像素纹理(SVG)
│  ├─ content/                    站点内容(Markdown)
│  │  ├─ profile.md               站点信息与首页名片
│  │  ├─ about.md                 关于我、技能与经历
│  │  ├─ projects/*.md            项目
│  │  └─ friends/*.md             友链
│  ├─ data/site.config.ts         强调色预设、Giscus、访问统计
│  ├─ data/klpbbs.ts              论坛数据 API 地址、类型、兜底数据
│  ├─ components/                 各板块组件(含 ProjectStats 数据窗口)
│  ├─ layouts/BaseLayout.astro    页面骨架、SEO、主题色恢复
│  ├─ pages/                      首页与 404(死亡界面风格)
│  ├─ scripts/main.ts             交互脚本
│  ├─ scripts/project-stats.ts    数据窗口取数 + 原生 SVG 折线图 / 饼图
│  └─ styles/global.css           设计系统变量、MC 面板 / 按钮 / Markdown 样式
├─ astro.config.mjs
└─ package.json
```

## 说明

- 页面中的个人资料、项目截图与美术资源版权归 NewBee / 星屹工作室(CTN STUDIO)所有,未经许可请勿单独提取或用于商业项目;《石头工艺》《磐石之旅》的代码与美术资源许可详见 [CTNStudio/StoneAdventure](https://github.com/CTNStudio/StoneAdventure)。
- 站点使用的开源资源:[Monocraft](https://github.com/IdreesInc/Monocraft)(SIL OFL 1.1)、[Fusion Pixel Font](https://github.com/TakWolf/fusion-pixel-font)(SIL OFL 1.1)、[Pixelarticons](https://github.com/halfmage/pixelarticons)(MIT)、[Lucide](https://lucide.dev)(ISC)、[Simple Icons](https://simpleicons.org)(CC0),许可文本见 `public/licenses/`。
- 页面中的石头 / 深板岩纹理为程序生成的原创像素图,未使用游戏原始素材。
- 欢迎参考本站的结构与样式;对页面内容或展示有建议的话,可以在 [Issues](https://github.com/YesNewBeeBar/newbee-personal-website/issues) 留言。
