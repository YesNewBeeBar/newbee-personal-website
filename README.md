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

一个深色极简风格的单页站点:用 Astro 静态构建,页面内容全部由 Markdown 驱动,推送到 `main` 后由 GitHub Actions 自动部署到 GitHub Pages。图标与字体都打包进站点,不依赖外部资源 CDN。

- **主帖数据**(苦力怕论坛《石头工艺&磐石之旅》,截至 2026-12-17):浏览 108 万+ · 回复 20,908 · 附件下载 6.3 万+ · 4 种语言版本

## 页面内容

| 板块 | 内容 |
| --- | --- |
| 首页 | 个人名片、简介、社交链接与数据概览 |
| 关于我 | 个人介绍、技能分组、经历时间线 |
| 项目 | 6 个项目卡片,带封面、技术栈、关键数据与外部链接 |
| 友链 | 隐藏之年²、星屹工作室、中式甲兵 |
| 留言板 | 基于 Giscus(GitHub Discussions) |
| 联系我 | 邮箱与社交链接 |

## 项目

| 项目 | 简介 | 链接 |
| --- | --- | --- |
| **石头工艺 & 磐石之旅** | Minecraft 基岩版冒险附加包:五级压缩石头、二十余种镶髓石珠、磐石大典、石心 / 石盾、七兆封印、石潮事件与多个 BOSS;网易版《石头工艺》已获正版授权上线 | [发布帖](https://klpbbs.com/thread-28013-1-1.html) · [仓库](https://github.com/CTNStudio/StoneAdventure) |
| **石头工艺 Java 版** | Java 版重制,新增进度、石盾与散射 / 穿透附魔;支持 NeoForge / Forge / Fabric | [发布帖](https://klpbbs.com/thread-164580-1-1.html) · [仓库](https://github.com/CTNStudio/StoneCraft-JE) |
| **Bee 的夜视行为包** | 用脚本 API 实现,无需作弊、不影响成就的常驻夜视行为包 | [发布帖](https://klpbbs.com/thread-172833-1-1.html) |
| **Bedrock Recipe Renderer** | 把基岩版附加包配方渲染成游戏内界面 PNG,7 类配方机型,可离线批量出图 | [仓库](https://github.com/YesNewBeeBar/bedrock-recipe-renderer) |
| **NoteCraft** | 录音 → 转写 → AI 整理 → 导出 Markdown 的 Android 应用 | [仓库](https://github.com/YesNewBeeBar/Android-NoteCraft) |
| **中国古代文学史 · 期末题库** | 可离线使用的课程复习网页题库:自动判分、错题本与 87 篇背诵篇目自测 | [在线体验](https://yesnewbeebar.github.io/JNU-gudai-wenxue-questionbank/) · [仓库](https://github.com/YesNewBeeBar/JNU-gudai-wenxue-questionbank) |

## 设计与技术

- **框架**:[Astro](https://astro.build) 7,纯静态输出,无前端框架运行时
- **设计系统**:12 列栅格 + 8px 间距刻度;中性灰阶 + 1 个强调色(黑白灰 / 青绿 / 蓝紫 / 暖橙四套预设,访客可切换);以留白与卡片底色区分层级,不使用装饰性描边、渐变与发光
- **字体**:[Inter](https://fontsource.org/fonts/inter)(英文无衬线)与 [JetBrains Mono](https://fontsource.org/fonts/jetbrains-mono)(等宽数字,`tabular-nums` 对齐)
- **图标**:[Iconify](https://iconify.design) 的 Lucide 单色线性图标与 Simple Icons 品牌图标,构建时内联为 SVG
- **交互**:原生 TypeScript —— 滚动显现、导航高亮、强调色切换、移动端菜单、卡片高光、复制邮箱、Giscus 懒加载;尊重系统"减弱动效"设置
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
├─ public/                        头像、项目封面、favicon 等静态资源
├─ src/
│  ├─ content/                    站点内容(Markdown)
│  │  ├─ profile.md               站点信息与首页名片
│  │  ├─ about.md                 关于我、技能与经历
│  │  ├─ projects/*.md            项目
│  │  └─ friends/*.md             友链
│  ├─ data/site.config.ts         强调色预设、Giscus、访问统计
│  ├─ components/                 各板块组件
│  ├─ layouts/BaseLayout.astro    页面骨架、SEO、字体
│  ├─ pages/                      首页与 404
│  ├─ scripts/main.ts             交互脚本
│  └─ styles/global.css           设计系统变量与全局样式
├─ astro.config.mjs
└─ package.json
```

## 说明

- 页面中的个人资料、项目截图与美术资源版权归 NewBee / 星屹工作室(CTN STUDIO)所有,未经许可请勿单独提取或用于商业项目;《石头工艺》《磐石之旅》的代码与美术资源许可详见 [CTNStudio/StoneAdventure](https://github.com/CTNStudio/StoneAdventure)。
- 欢迎参考本站的结构与样式;对页面内容或展示有建议的话,可以在 [Issues](https://github.com/YesNewBeeBar/newbee-personal-website/issues) 留言。
