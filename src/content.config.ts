import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * 这里定义每个 Markdown 文件头部(frontmatter)应该有哪些字段。
 * 字段写错时构建会给出明确报错,照着提示改 src/content/ 里对应的 .md 即可。
 */

// 站点信息与首页名片:src/content/profile.md
const profile = defineCollection({
  loader: glob({ base: './src/content', pattern: 'profile.md' }),
  schema: z.object({
    name: z.string(),
    logo: z.string().default(''),
    tagline: z.string().default(''),
    description: z.string().default(''),
    since: z.number().default(2026),
    avatar: z.string().default(''),
    greeting: z.string().default('你好,我是'),
    status: z.string().default(''),
    intro: z.string().default(''),
    highlights: z
      .array(
        z.object({
          icon: z.string().default('link'),
          text: z.string(),
        }),
      )
      .default([]),
    stats: z
      .array(
        z.object({
          value: z.string(),
          suffix: z.string().default(''),
          label: z.string(),
        }),
      )
      .default([]),
    ctas: z
      .array(
        z.object({
          label: z.string(),
          href: z.string(),
        }),
      )
      .default([]),
    socials: z
      .array(
        z.object({
          label: z.string(),
          icon: z.string().default('link'),
          href: z.string(),
        }),
      )
      .default([]),
    contact: z
      .object({
        title: z.string().default('联系我'),
        description: z.string().default(''),
        email: z.string().default(''),
      })
      .default({ title: '联系我', description: '', email: '' }),
  }),
});

// 关于我:src/content/about.md(正文是 Markdown,头部放技能与经历)
const about = defineCollection({
  loader: glob({ base: './src/content', pattern: 'about.md' }),
  schema: z.object({
    subtitle: z.string().default(''),
    skills: z
      .array(
        z.object({
          group: z.string(),
          items: z.array(z.string()).default([]),
        }),
      )
      .default([]),
    timeline: z
      .array(
        z.object({
          period: z.string().default(''),
          title: z.string(),
          role: z.string().default(''),
          description: z.string().default(''),
        }),
      )
      .default([]),
  }),
});

// 项目:src/content/projects/ 下,一个项目 = 一个 .md 文件
const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.md' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    metrics: z
      .array(
        z.object({
          value: z.string(),
          label: z.string(),
        }),
      )
      .default([]),
    link: z.string().default(''),
    repo: z.string().default(''),
    cover: z.string().default(''),
    icon: z.string().default('folder'),
    /** 苦力怕论坛帖子 ID:填了之后卡片底部会多一个「数据」按钮,打开实时统计图表 */
    klpbbsThreadId: z.number().optional(),
    order: z.number().default(99),
  }),
});

// 友链:src/content/friends/ 下,一位朋友 = 一个 .md 文件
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

export const collections = { profile, about, projects, friends };
