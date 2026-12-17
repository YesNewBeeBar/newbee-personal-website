/**
 * 给站内静态资源路径自动补上 base 前缀。
 * 例如部署在 https://xxx.github.io/my-web 时,'/avatar.svg' 会变成 '/my-web/avatar.svg'。
 * 外部链接、锚点(#projects)、mailto: 等原样返回。
 */
export function withBase(path: string | undefined | null): string {
  if (!path) return '';
  if (/^(https?:)?\/\//i.test(path) || /^(mailto:|tel:|data:|#)/i.test(path)) {
    return path;
  }
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
