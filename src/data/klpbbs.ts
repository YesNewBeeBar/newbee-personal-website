/**
 * 苦力怕论坛数据采集服务(klpbbs-stats)公开只读 API 配置。
 *
 * 服务部署在 IP HTTPS 上,接口公开只读、CORS 为 *;以后如果换成正式域名,
 * 只需要改这里的 KLPBBS_API_BASE。
 */

export const KLPBBS_API_BASE = 'https://8.166.119.70';

/** 折线图最多取最近多少条快照(接口上限 5000) */
export const KLPBBS_HISTORY_LIMIT = 2000;

/** 已收录的帖子 ID(与采集服务里的帖子一一对应) */
export const KLPBBS_THREADS = {
  stoneAdventure: 28013,
  hitFeedback: 162265,
  nightVision: 172833,
} as const;

export interface KlpbbsAttachment {
  aid?: number;
  filename?: string;
  size_text?: string;
  downloads?: number | null;
}

export interface KlpbbsSnapshot {
  captured_at: string;
  views?: number | null;
  replies?: number | null;
  downloads_total?: number | null;
  attachments?: KlpbbsAttachment[];
}

export interface KlpbbsIncrement {
  views_delta?: number | null;
  replies_delta?: number | null;
  downloads_delta?: number | null;
}

export interface KlpbbsThreadDetail {
  thread?: {
    id?: number;
    title?: string;
    status?: string;
    last_success_at?: string | null;
    interval_seconds?: number;
  };
  latest_snapshot?: KlpbbsSnapshot | null;
  latest_increment?: KlpbbsIncrement | null;
}

export interface KlpbbsHistoryResponse {
  thread_id?: number;
  snapshots?: KlpbbsSnapshot[];
}

export interface KlpbbsThreadListResponse {
  threads?: Array<{
    thread?: { id?: number; title?: string; status?: string };
    latest_snapshot?: KlpbbsSnapshot | null;
  }>;
}

export interface KlpbbsThreadFallback {
  tid: number;
  name: string;
  views: number;
  replies: number;
  downloads: number;
  attachments: Array<{ filename: string; downloads: number }>;
}

/**
 * 静态兜底数据:API 暂时不可达、或首屏还没请求完时先显示这一份。
 * 数值取自 2026-12-21 22:32(北京时间)的最新快照,只作占位,
 * 页面加载后会被 /api/v1/threads 的实时数据覆盖。
 */
export const KLPBBS_THREAD_FALLBACKS: KlpbbsThreadFallback[] = [
  {
    tid: KLPBBS_THREADS.stoneAdventure,
    name: '石头工艺 & 磐石之旅',
    views: 1085879,
    replies: 20908,
    downloads: 63502,
    attachments: [
      { filename: 'StoneAdventure-BE1.3.2(26.60+).mcaddon', downloads: 25938 },
      { filename: 'CTN-A&S兼容包_0.1.8.mcpack', downloads: 398 },
      { filename: '石头工艺v1.5.0(1.26.20+).mcaddon', downloads: 37166 },
    ],
  },
  {
    tid: KLPBBS_THREADS.hitFeedback,
    name: '命中反馈',
    views: 12149,
    replies: 14,
    downloads: 3099,
    attachments: [{ filename: 'Bee的命中反馈v0.2.0(1.21.90+).mcaddon', downloads: 3099 }],
  },
  {
    tid: KLPBBS_THREADS.nightVision,
    name: '夜视行为包',
    views: 10382,
    replies: 6,
    downloads: 6689,
    attachments: [{ filename: 'Bee的夜视v1.0.3(1.26.30+).mcaddon', downloads: 6689 }],
  },
];

export function getKlpbbsFallback(tid: number): KlpbbsThreadFallback | undefined {
  return KLPBBS_THREAD_FALLBACKS.find((item) => item.tid === tid);
}

/** 所有已收录帖子的兜底数值总和(首页数据概览用) */
export function getKlpbbsFallbackTotals(): { views: number; replies: number; downloads: number } {
  return KLPBBS_THREAD_FALLBACKS.reduce(
    (totals, item) => ({
      views: totals.views + item.views,
      replies: totals.replies + item.replies,
      downloads: totals.downloads + item.downloads,
    }),
    { views: 0, replies: 0, downloads: 0 },
  );
}

export function klpbbsThreadUrl(tid: number): string {
  return `https://klpbbs.com/thread-${tid}-1-1.html`;
}

export function klpbbsDetailUrl(tid: number): string {
  return `${KLPBBS_API_BASE}/api/v1/threads/${tid}`;
}

export function klpbbsHistoryUrl(tid: number, limit: number = KLPBBS_HISTORY_LIMIT): string {
  const params = new URLSearchParams({ limit: String(Math.min(5000, Math.max(1, limit))) });
  return `${KLPBBS_API_BASE}/api/v1/threads/${tid}/history?${params.toString()}`;
}
