import { defineConfig } from 'astro/config';

// ── 部署地址 ─────────────────────────────────────────────────────────
// 仓库:https://github.com/YesNewBeeBar/newbee-personal-website
// 这是普通项目仓库(不是「用户名.github.io」),所以:
//   site = 'https://你的用户名.github.io'
//   base = '/仓库名'  → 最终网址 https://yesnewbeebar.github.io/newbee-personal-website/
// 以后改成「用户名.github.io」仓库时,把 base 改回 '/' 即可。
// ──────────────────────────────────────────────────────────────────
export default defineConfig({
  site: 'https://yesnewbeebar.github.io',
  base: '/newbee-personal-website',
  // 本地开发时隐藏右下角的 Astro 调试工具条,预览更干净
  devToolbar: { enabled: false },
});
