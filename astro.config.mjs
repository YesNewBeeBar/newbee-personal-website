import { defineConfig } from 'astro/config';

// ── 部署地址(首次部署时改这里,两步就够)──────────────────────────────
// 情况 A:仓库名是「你的用户名.github.io」(推荐)
//   site 填 'https://你的用户名.github.io',base 保持 '/'
// 情况 B:仓库名是普通名字,比如 my-web
//   site 填 'https://你的用户名.github.io',base 填 '/my-web'
// ──────────────────────────────────────────────────────────────────
export default defineConfig({
  site: 'https://yourname.github.io',
  base: '/',
  // 本地开发时隐藏右下角的 Astro 调试工具条,预览更干净
  devToolbar: { enabled: false },
});
