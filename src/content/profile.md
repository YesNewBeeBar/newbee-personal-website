---
# ════════════════════════════════════════════════════════════════════
#  站点信息与首页名片 —— NewBee 的个人资料
#
#  · 所有文字都用英文单引号 '...' 包住;文字里需要引号时请用中文引号「」或 “”
#  · 行首的 # 是注释;以 - 开头的是列表项,短横线和缩进不要丢
#  · 图片字段(这里的 avatar、项目里的 cover、友链里的 avatar)支持两种写法:
#      本地图片:图片放进 public/ 文件夹后写 '/文件名',例如 '/avatar.jpg'
#      网络图片:直接写完整链接,例如 'https://example.com/avatar.png'
#    网络图片加载失败时会自动退回默认占位图(字母头像 / 图标封面 / 首字头像)。
# ════════════════════════════════════════════════════════════════════

# ── 基本信息 ────────────────────────────────────────────────────────
name: 'NewBee'
logo: '蜂'                    # 导航栏左上角的方形标记,建议 1 个字或 1 个字母
tagline: '《石头工艺》&《磐石之旅》原作 · 星屹工作室(CTN STUDIO)'
description: 'NewBee 的个人主页 —— 《石头工艺》与《磐石之旅》原作,星屹工作室(CTN STUDIO)成员,专注 Minecraft 基岩版附加包与开源工具。'
since: 2026                   # 建站年份,用于页脚版权
avatar: '/avatar.jpg'         # 本地图片:把头像放进 public/ 后写 '/文件名';也可以直接写网络图片链接

# ── 首页名片 ────────────────────────────────────────────────────────
greeting: '你好,我是'
status: '《磐石之旅》1.3.2 已发布'      # 名字上方的状态文字;留空 '' 不显示
intro: '星屹工作室(CTN STUDIO)成员,《石头工艺》与《磐石之旅》原作。2022 年起做 Minecraft 基岩版附加包,负责玩法策划与程序实现;也写 Python / Kotlin 小工具。'
highlights:
  - icon: 'gamepad-2'
    text: 'Minecraft 基岩版附加包'
  - icon: 'users'
    text: '星屹工作室 CTN STUDIO'
  - icon: 'clock'
    text: 'UTC+8'

# 图标名用单色线性图标(lucide),常用可选:
#   map-pin / briefcase / clock / globe / code / terminal / layers / mail / link / send / rss / github
#   gamepad-2 / users / message-square / heart / moon / mic / book-open / package / pickaxe
# 也支持品牌图标:simple-icons:bilibili / simple-icons:zhihu / simple-icons:wechat / simple-icons:juejin / simple-icons:qq

# ── 数据概览(显示在首页下方,等宽数字;不想要就写 stats: [])──────────
# 数据来源:苦力怕论坛《石头工艺&磐石之旅》主帖(截至 2026-12-17)
stats:
  - value: '108万'
    suffix: '+'
    label: '主帖浏览'
  - value: '6.3万'
    suffix: '+'
    label: '论坛附件下载'
  - value: '20,908'
    suffix: ''
    label: '主帖回复'
  - value: '4'
    suffix: '种'
    label: '附加包语言'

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
    href: 'https://github.com/YesNewBeeBar'
  - label: 'Bilibili'
    icon: 'simple-icons:bilibili'
    href: 'https://space.bilibili.com/1902303091'
  - label: '苦力怕论坛'
    icon: 'message-square'
    href: 'https://klpbbs.com/space-uid-254543.html'
  - label: '爱发电'
    icon: 'heart'
    href: 'https://ifdian.net/a/bakaBee'
  - label: '邮箱'
    icon: 'mail'
    href: 'mailto:ctn_captain@163.com'

# ── 联系我板块 ──────────────────────────────────────────────────────
contact:
  title: '有项目或合作意向?'
  description: '可以通过 B 站私信、苦力怕论坛或邮件联系我;Bug 与功能建议请优先在 GitHub Issues 反馈。'
  email: 'ctn_captain@163.com'     # 留空 '' 则不显示邮件按钮
---
