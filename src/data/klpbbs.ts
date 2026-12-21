/**
 * 苦力怕论坛数据采集服务(klpbbs-stats)公开只读 API 配置。
 *
 * 服务部署在 IP HTTPS 上,接口公开只读、CORS 为 *;以后如果换成正式域名,
 * 只需要改这里的 KLPBBS_API_BASE。
 */

export const KLPBBS_API_BASE = 'https://8.166.119.70';

/** 折线图最多取最近多少条快照(接口上限 5000) */
export const KLPBBS_HISTORY_LIMIT = 2000;

/** 内置了兜底数据的帖子 ID(目前只有石头工艺 & 磐石之旅) */
export const KLPBBS_FALLBACK_TID = 28013;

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

/**
 * 静态兜底数据:API 暂时不可达、或首次加载还没返回时先显示这一份。
 * 数值取自 2026-12-21 的最新快照,只作占位,打开窗口后会用实时数据覆盖。
 */
export const KLPBBS_FALLBACK = {
  capturedAt: '2026-12-21T12:20:03Z',
  views: 1085772,
  replies: 20908,
  downloadsTotal: 63496,
  increment: { views: 37, replies: 0, downloads: 2 },
  attachments: [
    { filename: 'StoneAdventure-BE1.3.2(26.60+).mcaddon', downloads: 25936 },
    { filename: 'CTN-A&S兼容包_0.1.8.mcpack', downloads: 397 },
    { filename: '石头工艺v1.5.0(1.26.20+).mcaddon', downloads: 37163 },
  ],
};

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
