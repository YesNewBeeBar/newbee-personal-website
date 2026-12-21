/**
 * 站点功能设置(强调色、留言板、访问统计)
 *
 * 个人信息不在这里,全部在 src/content/ 的 Markdown 文件里:
 *   src/content/profile.md     名字、首页名片、数据概览、按钮、社交链接、联系邮箱
 *   src/content/about.md       关于我正文、技能分组、经历时间线
 *   src/content/projects/*.md  项目(一个文件 = 一个项目)
 *   src/content/friends/*.md   友链(一个文件 = 一位朋友)
 */

// ───────────────────────── 强调色预设 ─────────────────────────
// 四种预设:amber MC 金 / emerald 苦力怕绿 / violet 紫水晶 / mono 铁灰
// 页面用灰阶石头面板打底,强调色只用于标题序号、导航当前项、图标、悬停高亮等点缀。
export const ACCENTS = {
  /** 默认强调色:amber | emerald | violet | mono */
  default: 'amber',
  /** 导航栏允许访客切换的预设;只留一个就自动隐藏切换按钮 */
  enabled: ['amber', 'emerald', 'violet', 'mono'],
};

// ───────────────────────── 留言板(Giscus) ─────────────────────────
export const GUESTBOOK = {
  /** 还没接入 Giscus 时显示的占位文案 */
  placeholder: '留言板暂未开放,可通过邮件联系。',
};

/**
 * 接入 Giscus(完整步骤见 EDITING.md「开启留言板」):
 *  1. 仓库 YesNewBeeBar/newbee-personal-website 已经是 Public;到 Settings → Features 勾选 Discussions。
 *  2. 在 Discussions 里新建一个 Announcements 类型的分类,例如 Announcements。
 *  3. 打开 https://giscus.app ,输入 YesNewBeeBar/newbee-personal-website,选择该分类。
 *  4. 把页面生成的 data-repo / data-repo-id / data-category / data-category-id 四个值填到下面。
 * 四项都填好之前,留言板显示上面那句占位文案。
 */
export const GISCUS = {
  repo: 'YesNewBeeBar/newbee-personal-website',
  repoId: 'R_kgDOWWtPTg',
  category: 'Announcements',
  categoryId: 'DIC_kwDOWWtPTs4DNrmB',
};

// ───────────────────────── 访问统计(可选,默认关闭) ─────────────────────────
// 想启用:去 https://umami.is 注册并添加网站,填入 websiteId,再把 enabled 改成 true。
export const ANALYTICS = {
  enabled: true,
  scriptUrl: 'https://cloud.umami.is/script.js',
  websiteId: '7c9f2dc9-5988-4bc3-bc9c-2217417ef920',
};
