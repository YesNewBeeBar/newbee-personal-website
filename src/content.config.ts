import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * 项目 / 作品:src/content/projects/ 文件夹下,一个项目 = 一个 .md 文件。
 * 字段说明见 README「添加 / 修改项目」。
 */
const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.md' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    link: z.string().default(''),
    repo: z.string().default(''),
    cover: z.string().default(''),
    order: z.number().default(99),
  }),
});

/**
 * 友情链接:src/content/friends/ 文件夹下,一个朋友 = 一个 .md 文件。
 * 字段说明见 README「添加 / 修改友链」。
 */
const friends = defineCollection({
  loader: glob({ base: './src/content/friends', pattern: '*.md' }),
  schema: z.object({
    name: z.string(),
    url: z.string(),
    avatar: z.string().default(''),
    description: z.string().default(''),
    order: z.number().default(99),
  }),
});

export const collections = { projects, friends };
