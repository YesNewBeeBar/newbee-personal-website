/**
 * ╔════════════════════════════════════════════════════════════════╗
 * ║  站点总配置 —— 改个人信息,只需要动这一个文件                     ║
 * ╚════════════════════════════════════════════════════════════════╝
 *
 * 编辑小贴士:
 *  1. 只改单引号 '...' 里面的文字;不要删掉字段名(冒号前面的英文)、逗号、括号。
 *  2. 文字里想用引号时,请用中文引号「」或 “”,不要出现英文单引号 '。
 *  3. 以 // 或 /** 开头的都是说明文字,不会被显示在网页上。
 *  4. 某个列表不想显示,把它留成空数组即可,例如:timeline: []
 */

// ───────────────────────── 1. 站点基本信息 ─────────────────────────
export const SITE = {
  /** 你的名字(显示在首页大标题、导航栏、页脚) */
  title: '你的名字',
  /** 一句话介绍 / 身份标签(显示在名字下方,也用于浏览器标题) */
  tagline: '独立开发者 · 热爱折腾各种有趣的小东西',
  /** 给搜索引擎和分享卡片看的简介 */
  description: '你的名字的个人主页 —— 关于我、项目作品、友情链接与联系方式。',
  /** 导航栏左上角的小 Logo 文字(建议 1 个字或 1 个字母) */
  logo: '名',
  /** 建站年份,显示在页脚版权里 */
  since: 2026,
};

// ───────────────────────── 2. 首页名片(Hero) ─────────────────────────
export const HERO = {
  /** 头像图片:把图片放进 public 文件夹,这里写 '/文件名',例如 '/avatar.jpg';留空 '' 会显示一个自动配色的默认占位头像 */
  avatar: '',
  /** 名字上方的小字 */
  greeting: '你好,我是',
  /** 名字下方的状态小标签(左侧带一个呼吸的小圆点) */
  status: '欢迎交流与合作',
  /** 两三行的自我介绍 */
  intro:
    '这里写一段自我介绍:你正在做什么、喜欢什么、最近在折腾什么。不用很长,真诚就好。',
  /** 名字下方的小标签:图标 + 文字,最多放 3 个比较好看;留空 [] 就不显示 */
  highlights: [
    { icon: 'lucide:map-pin', text: '中国 · 你的城市' },
    { icon: 'lucide:briefcase', text: '你的职业 / 身份' },
    { icon: 'lucide:sparkles', text: '正在学习:xxx' },
  ],
  /** 两个按钮(第一个是主按钮)。href 以 # 开头表示跳到本页对应板块 */
  primaryCta: { label: '看看我的项目', href: '#projects' },
  secondaryCta: { label: '和我聊聊', href: '#contact' },
};

// ───────────────────────── 3. 社交链接 ─────────────────────────
// 会显示在首页、联系我、页脚。
// icon 可选(直接复制使用):
//   simple-icons:github / simple-icons:bilibili / simple-icons:zhihu / simple-icons:x
//   simple-icons:youtube / simple-icons:telegram / simple-icons:discord / simple-icons:qq
//   simple-icons:wechat / simple-icons:xiaohongshu / simple-icons:juejin / simple-icons:csdn
//   simple-icons:steam / simple-icons:neteasecloudmusic / simple-icons:rss / simple-icons:gmail
//   lucide:mail / lucide:send / lucide:link / lucide:message-circle / lucide:globe
// 写成不认识的图标也没关系,会自动显示一个通用链接图标。
export const SOCIALS = [
  { label: 'GitHub', icon: 'simple-icons:github', href: 'https://github.com/yourname' },
  { label: 'Bilibili', icon: 'simple-icons:bilibili', href: 'https://space.bilibili.com/你的UID' },
  { label: '知乎', icon: 'simple-icons:zhihu', href: 'https://www.zhihu.com/people/你的主页' },
  { label: '邮箱', icon: 'lucide:mail', href: 'mailto:you@example.com' },
];

// ───────────────────────── 4. 关于我 / 技能 / 经历 ─────────────────────────
export const ABOUT = {
  /** 关于我的段落,每段一条,写 2~3 段即可 */
  paragraphs: [
    '你好!我是「你的名字」,这里用两三句话介绍你自己:目前在做什么、对什么感兴趣、相信什么。',
    '这一部分是「关于我」板块的第一段正文。你可以写自己的学习或工作方向、做过的有趣事情,或者为什么喜欢折腾这个网站。',
  ],
  /** 技能标签:group 是分组名,items 是标签列表;不想显示技能就把整个 skills 写为 [] */
  skills: [
    { group: '前端', items: ['HTML', 'CSS', 'JavaScript', 'Astro'] },
    { group: '工具', items: ['Git', 'GitHub', 'Markdown', 'Figma'] },
    { group: '正在学', items: ['TypeScript', 'Node.js'] },
  ],
  /** 经历时间线(从新到旧):period 是左侧时间段,title 是标题,role 是身份/专业,description 是一句话说明 */
  timeline: [
    {
      period: '20XX — 至今',
      title: '示例经历 · 把你现在的故事写在这里',
      role: '你的身份 / 专业',
      description: '一句话描述你在这段时间里做的事情、学到的东西或取得的成果。',
    },
    {
      period: '20XX — 20XX',
      title: '示例经历 · 上一段经历',
      role: '你的身份 / 专业',
      description: '例如某段学习经历、工作经历或参与过的项目,替换成你的真实经历即可。',
    },
  ],
};

// ───────────────────────── 5. 联系我(Contact) ─────────────────────────
export const CONTACT = {
  /** 联系板块里的大标题 */
  title: '有想法?欢迎随时来聊。',
  /** 大标题下方的说明 */
  description:
    '不管是项目合作、技术交流,还是单纯想打个招呼,我都很乐意收到你的消息。',
  /** 你的邮箱(会显示成按钮,访客点一下就能复制);不想显示邮箱就写 '' */
  email: 'you@example.com',
};

// ───────────────────────── 6. 留言板(Giscus) ─────────────────────────
export const GUESTBOOK = {
  /** 留言板标题下方的说明文字 */
  description: '路过的话,留下一句话吧。你的留言会公开显示在这个页面上。',
  /** 还没接入 Giscus 时,访客看到的占位提示 */
  placeholder: '留言板正在搭建中,很快就能在这里见到你啦。也可以先通过下方的联系方式找到我。',
};

/**
 * 接入 Giscus 留言板(完整步骤见 README 的「开启留言板」):
 *  1. 在 GitHub 上建好本站仓库,并把它设为 Public(公开)。
 *  2. 打开 https://giscus.app ,输入仓库名(例如 yourname/yourname.github.io)。
 *  3. 在页面里开启 Discussions 功能、装好 giscus App、选择 Discussion 分类(推荐 Announcements)。
 *  4. 把 giscus.app 页面「启用 giscus」下方生成的 4 个值填到下面。
 * 四项都填好之前,留言板会显示上面那句占位提示。
 */
export const GISCUS = {
  repo: '', // 例如 'yourname/yourname.github.io'
  repoId: '', // 例如 'R_kgDOxxxxxxx'
  category: '', // 例如 'Announcements'
  categoryId: '', // 例如 'DIC_kwDOxxxxxxx'
};

// ───────────────────────── 7. 强调色预设 ─────────────────────────
// 四种预设:emerald 青绿 / violet 蓝紫 / amber 暖橙 / mono 黑白灰
export const ACCENTS = {
  /** 默认强调色:emerald | violet | amber | mono */
  default: 'emerald',
  /** 导航栏里给访客切换的预设列表;只留一个就自动隐藏切换按钮,例如 ['emerald'] */
  enabled: ['emerald', 'violet', 'amber', 'mono'],
};

// ───────────────────────── 8. 访问统计(可选,暂未启用) ─────────────────────────
// 想启用时:去 https://umami.is 注册并添加网站,拿到 website id 填下面,再把 enabled 改成 true。
export const ANALYTICS = {
  enabled: false,
  /** Umami 的脚本地址(自建服务的话换成你自己的地址) */
  scriptUrl: 'https://cloud.umami.is/script.js',
  /** 你的网站 ID */
  websiteId: '',
};
