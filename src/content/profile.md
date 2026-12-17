---
# ════════════════════════════════════════════════════════════════════
#  站点信息与首页名片 —— 把下面的示例内容换成你自己的真实信息
#
#  · 所有文字都用英文单引号 '...' 包住;文字里需要引号时请用中文引号「」或 “”
#  · 行首的 # 是注释;以 - 开头的是列表项,短横线和缩进不要丢
#  · 写完保存(或提交到 GitHub),页面会自动更新
# ════════════════════════════════════════════════════════════════════

# ── 基本信息 ────────────────────────────────────────────────────────
name: '你的名字'
logo: '名'                    # 导航栏左上角的方形标记,建议 1 个字或 1 个字母
tagline: '全栈开发 · 专注 Web 性能与开发者工具'
description: '你的名字的个人主页,包含项目、经历与联系方式。'
since: 2026                   # 建站年份,用于页脚版权
avatar: ''                    # 头像:图片放进 public/ 文件夹后写 '/avatar.jpg';留空 '' 显示默认字母头像

# ── 首页名片 ────────────────────────────────────────────────────────
greeting: '你好,我是'
status: '目前开放远程合作'      # 名字上方的状态文字;留空 '' 不显示
intro: '3 年前端与 Node.js 开发经验,目前在杭州一家 SaaS 公司负责编辑器与数据看板。关注性能、开发体验和可长期维护的工程结构。'
highlights:
  - icon: 'map-pin'
    text: '中国 · 杭州'
  - icon: 'briefcase'
    text: '前端工程师'
  - icon: 'clock'
    text: 'UTC+8'

# 图标名用单色线性图标(lucide),常用可选:
#   map-pin / briefcase / clock / globe / code / terminal / layers / mail / link / send / rss / github
# 也支持品牌图标:simple-icons:bilibili / simple-icons:zhihu / simple-icons:wechat / simple-icons:juejin / simple-icons:qq

# ── 数据概览(显示在首页下方,等宽数字;不想要就写 stats: [])──────────
# value 是数字,label 是说明,suffix 是紧跟数字的单位(可留空)
stats:
  - value: '3'
    suffix: '年'
    label: '开发经验'
  - value: '12'
    suffix: '个'
    label: '上线项目'
  - value: '2.4k'
    suffix: ''
    label: 'GitHub Stars'
  - value: '99.95'
    suffix: '%'
    label: '服务可用性'

# ── 首页按钮(第一个是主按钮;href 以 # 开头表示跳到本页板块)────────────
ctas:
  - label: '查看项目'
    href: '#projects'
  - label: '联系我'
    href: '#contact'

# ── 社交链接(首页、联系我、页脚都会显示;不想要就写 socials: [])──────
socials:
  - label: 'GitHub'
    icon: 'github'
    href: 'https://github.com/yourname'
  - label: '邮箱'
    icon: 'mail'
    href: 'mailto:you@example.com'
  - label: 'RSS'
    icon: 'rss'
    href: 'https://example.com/feed.xml'

# ── 联系我板块 ──────────────────────────────────────────────────────
contact:
  title: '有项目或合作意向?'
  description: '发邮件说明背景、目标与时间安排,通常 1 个工作日内回复。'
  email: 'you@example.com'     # 留空 '' 则不显示邮件按钮
---
