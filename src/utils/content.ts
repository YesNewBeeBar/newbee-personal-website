import { getCollection, type CollectionEntry } from 'astro:content';

/** 读取 src/content/profile.md(站点信息与首页名片) */
export async function getProfile(): Promise<CollectionEntry<'profile'>> {
  const [entry] = await getCollection('profile');
  if (!entry) {
    throw new Error('缺少 src/content/profile.md,请检查该文件是否存在且头部字段格式正确。');
  }
  return entry;
}

/** 读取 src/content/about.md(关于我正文 + 技能 + 时间线) */
export async function getAbout(): Promise<CollectionEntry<'about'>> {
  const [entry] = await getCollection('about');
  if (!entry) {
    throw new Error('缺少 src/content/about.md,请检查该文件是否存在且头部字段格式正确。');
  }
  return entry;
}
