/* klpbbs-stats 实时数据:
 * 1) 页面加载时请求 /api/v1/threads,更新首页三个总和与项目卡片上的三个指标;
 * 2) 项目卡片里的「数据」窗口:打开时实时读取该帖最新数据与历史快照,
 *    并用原生 SVG 绘制阅读量折线图、下载量折线图与下载量饼图(像素阶梯风格)。
 * 不依赖任何图表库;外部字符串一律用 textContent 写入。
 */

import {
  KLPBBS_API_BASE,
  KLPBBS_HISTORY_LIMIT,
  getKlpbbsFallback,
  klpbbsDetailUrl,
  klpbbsHistoryUrl,
  klpbbsThreadUrl,
  type KlpbbsAttachment,
  type KlpbbsHistoryResponse,
  type KlpbbsSnapshot,
  type KlpbbsThreadDetail,
  type KlpbbsThreadListResponse,
} from '../data/klpbbs';

const SVG_NS = 'http://www.w3.org/2000/svg';
const REQUEST_TIMEOUT_MS = 10_000;
const RELOAD_THROTTLE_MS = 30_000; // 30 秒内重复打开同一帖子不重复请求
const MAX_LINE_POINTS = 240;
const MARKER_MAX_POINTS = 48;
const PIE_COLOR_COUNT = 6;

const numberFormatter = new Intl.NumberFormat('zh-CN');
const dateTimeFormatter = new Intl.DateTimeFormat('zh-CN', {
  timeZone: 'Asia/Shanghai',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

type LineMetric = 'views' | 'downloads_total';
type LineKind = 'views' | 'downloads';

interface TimeParts {
  year: string;
  month: string;
  day: string;
  hour: string;
  minute: string;
}

function timeParts(ms: number): TimeParts | null {
  if (!Number.isFinite(ms)) return null;
  const parts: Record<string, string> = {};
  for (const part of dateTimeFormatter.formatToParts(new Date(ms))) {
    if (part.type !== 'literal') parts[part.type] = part.value;
  }
  return {
    year: parts.year || '0000',
    month: parts.month || '00',
    day: parts.day || '00',
    hour: parts.hour || '00',
    minute: parts.minute || '00',
  };
}

function formatDateTime(ms: number): string {
  const p = timeParts(ms);
  return p ? `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute}` : '时间未知';
}

function formatShortTime(ms: number): string {
  const p = timeParts(ms);
  return p ? `${p.month}-${p.day} ${p.hour}:${p.minute}` : '';
}

function formatIsoDateTime(iso: string | null | undefined): string {
  if (!iso) return '更新时间未知';
  return formatDateTime(Date.parse(iso));
}

function formatNumber(value: number | null | undefined): string {
  return typeof value === 'number' && Number.isFinite(value) ? numberFormatter.format(value) : '—';
}

function formatDelta(value: number | null | undefined): string {
  if (typeof value !== 'number' || !Number.isFinite(value)) return '较上次 —';
  if (value === 0) return '较上次 0';
  return `较上次 ${value > 0 ? '+' : '-'}${numberFormatter.format(Math.abs(value))}`;
}

function formatCompact(value: number): string {
  const abs = Math.abs(value);
  if (abs >= 1e8) return `${(value / 1e8).toFixed(1)}亿`;
  if (abs >= 1e4) return `${(value / 1e4).toFixed(1)}万`;
  return numberFormatter.format(Math.round(value));
}

function shortFileName(filename: string): string {
  return filename.replace(/\.(mcaddon|mcpack|mcworld|zip)$/i, '');
}

function svgEl<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: Record<string, string | number> = {},
  text?: string,
): SVGElementTagNameMap[K] {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, String(value));
  if (text !== undefined) el.textContent = text;
  return el;
}

function createSvg(width: number, height: number, ariaLabel: string): SVGSVGElement {
  return svgEl('svg', {
    viewBox: `0 0 ${width} ${height}`,
    preserveAspectRatio: 'xMidYMid meet',
    role: 'img',
    'aria-label': ariaLabel,
  });
}

function emptyChartSvg(width: number, height: number, message: string): SVGSVGElement {
  const svg = createSvg(width, height, message);
  svg.append(
    svgEl('text', { x: width / 2, y: height / 2, 'text-anchor': 'middle', class: 'chart-empty' }, message),
  );
  return svg;
}

/** 失败时保留已有旧图,避免网络抖动把图表清空 */
function showChartMessage(host: HTMLElement | null, message: string): void {
  if (!host || host.querySelector('svg')) return;
  host.replaceChildren(emptyChartSvg(440, 180, message));
}

function hintEl(text: string): HTMLElement {
  const p = document.createElement('p');
  p.className = 'stats-chart-hint';
  p.textContent = text;
  return p;
}

function renderLineChart(
  host: HTMLElement | null,
  snapshots: KlpbbsSnapshot[],
  metric: LineMetric,
  kind: LineKind,
  subEl: HTMLElement | null,
): void {
  if (!host) return;

  const W = 440;
  const H = 250;
  const pad = { l: 66, r: 12, t: 14, b: 30 };
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;
  const baseY = pad.t + plotH;

  const parsed: Array<{ t: number; v: number | null }> = [];
  for (const snapshot of snapshots) {
    const t = Date.parse(snapshot.captured_at);
    if (!Number.isFinite(t)) continue;
    const raw = snapshot[metric];
    const v = typeof raw === 'number' && Number.isFinite(raw) ? raw : null;
    parsed.push({ t, v });
  }
  parsed.sort((a, b) => a.t - b.t);
  const valid = parsed.filter((p): p is { t: number; v: number } => p.v !== null);

  const metricName = kind === 'views' ? '阅读量' : '下载量';
  const svg = createSvg(W, H, `${metricName}累计折线图`);

  if (valid.length === 0) {
    host.replaceChildren(emptyChartSvg(W, H, '暂无历史快照数据'));
    if (subEl) subEl.textContent = '暂无快照';
    return;
  }

  // 快照太多时等距抽样,保留首尾
  let points = valid;
  if (valid.length > MAX_LINE_POINTS) {
    const sampled: Array<{ t: number; v: number }> = [];
    const step = (valid.length - 1) / (MAX_LINE_POINTS - 1);
    for (let i = 0; i < MAX_LINE_POINTS; i += 1) sampled.push(valid[Math.round(i * step)]);
    points = sampled;
  }

  const tMin = points[0].t;
  const tMax = points[points.length - 1].t;
  const xOf = (t: number): number =>
    tMax === tMin ? pad.l + plotW / 2 : pad.l + ((t - tMin) / (tMax - tMin)) * plotW;

  let vMin = Math.min(...points.map((p) => p.v));
  let vMax = Math.max(...points.map((p) => p.v));
  if (vMin === vMax) {
    const padValue = Math.max(1, Math.abs(vMax) * 0.005);
    vMin -= padValue;
    vMax += padValue;
  } else {
    const span = vMax - vMin;
    vMin -= span * 0.12;
    vMax += span * 0.12;
  }
  const yOf = (value: number): number => pad.t + (1 - (value - vMin) / (vMax - vMin)) * plotH;

  // 数据跨度大时用「万 / 亿」缩写,跨度小时直接显示精确整数
  const useCompact = vMax - vMin >= 2000;
  const formatTick = (value: number): string =>
    useCompact ? formatCompact(value) : String(Math.round(value));

  // 横向网格与 Y 轴刻度
  const tickCount = 4;
  for (let i = 0; i <= tickCount; i += 1) {
    const value = vMin + ((vMax - vMin) * i) / tickCount;
    const y = Math.round(yOf(value)) + 0.5;
    svg.append(
      svgEl('line', {
        x1: pad.l,
        y1: y,
        x2: pad.l + plotW,
        y2: y,
        class: i === 0 ? 'chart-axis' : 'chart-grid',
      }),
    );
    svg.append(
      svgEl(
        'text',
        { x: pad.l - 8, y: y + 4, 'text-anchor': 'end', class: 'chart-text' },
        formatTick(value),
      ),
    );
  }

  // X 轴时间标签:按时间轴等分取首 / 中 / 尾,避免数据点疏密不均时标签挤在一起
  const startParts = timeParts(tMin);
  const endParts = timeParts(tMax);
  const sameDay =
    !!startParts &&
    !!endParts &&
    startParts.year === endParts.year &&
    startParts.month === endParts.month &&
    startParts.day === endParts.day;
  const formatAxisTime = (ms: number): string => {
    const p = timeParts(ms);
    if (!p) return '';
    return sameDay ? `${p.hour}:${p.minute}` : `${p.month}-${p.day} ${p.hour}:${p.minute}`;
  };
  if (tMax === tMin) {
    svg.append(
      svgEl(
        'text',
        { x: pad.l + plotW / 2, y: H - 9, 'text-anchor': 'middle', class: 'chart-text' },
        formatAxisTime(tMin),
      ),
    );
  } else {
    const fractions = [0, 0.5, 1];
    fractions.forEach((frac, position) => {
      const isFirst = position === 0;
      const isLast = position === fractions.length - 1;
      const anchor = isFirst ? 'start' : isLast ? 'end' : 'middle';
      const x = isFirst ? pad.l : isLast ? pad.l + plotW : pad.l + plotW / 2;
      svg.append(
        svgEl(
          'text',
          { x, y: H - 9, 'text-anchor': anchor, class: 'chart-text' },
          formatAxisTime(tMin + (tMax - tMin) * frac),
        ),
      );
    });
  }

  // 阶梯折线:先水平再垂直,像素风
  const stepCommands: string[] = [];
  points.forEach((point, index) => {
    const x = xOf(point.t).toFixed(1);
    const y = yOf(point.v).toFixed(1);
    stepCommands.push(index === 0 ? `M ${x} ${y}` : `H ${x} V ${y}`);
  });
  const linePath = stepCommands.join(' ');

  if (points.length >= 2) {
    const firstX = xOf(points[0].t).toFixed(1);
    const lastX = xOf(points[points.length - 1].t).toFixed(1);
    const areaPath = `${linePath} L ${lastX} ${baseY} L ${firstX} ${baseY} Z`;
    svg.append(svgEl('path', { d: areaPath, class: `chart-area chart-area--${kind}` }));
    const line = svgEl('path', { d: linePath, class: `chart-line chart-line--${kind}` });
    line.append(
      svgEl(
        'title',
        {},
        `${metricName}累计趋势:${formatNumber(points[0].v)} → ${formatNumber(points[points.length - 1].v)}`,
      ),
    );
    svg.append(line);
  }

  // 方形数据点:点少时全部显示,点多时只保留首尾
  const showAllMarkers = points.length <= MARKER_MAX_POINTS;
  points.forEach((point, index) => {
    const isLast = index === points.length - 1;
    if (!showAllMarkers && !isLast && index !== 0) return;
    const size = isLast ? 8 : 6;
    const marker = svgEl('rect', {
      x: (xOf(point.t) - size / 2).toFixed(1),
      y: (yOf(point.v) - size / 2).toFixed(1),
      width: size,
      height: size,
      class: `chart-marker chart-marker--${kind}`,
    });
    marker.append(svgEl('title', {}, `${formatDateTime(point.t)} · ${formatNumber(point.v)}`));
    svg.append(marker);
  });

  host.replaceChildren(svg);
  if (subEl) {
    subEl.textContent = `近 ${valid.length} 次采集 · 最新 ${formatNumber(points[points.length - 1].v)}`;
  }
}

function normalizeSlices(
  attachments: KlpbbsAttachment[] | undefined,
): Array<{ name: string; value: number }> {
  const raw = (attachments ?? [])
    .map((attachment, index) => ({
      name: shortFileName(attachment.filename || `附件 ${attachment.aid ?? index + 1}`),
      value:
        typeof attachment.downloads === 'number' && Number.isFinite(attachment.downloads)
          ? Math.max(0, attachment.downloads)
          : 0,
    }))
    .filter((slice) => slice.value > 0)
    .sort((a, b) => b.value - a.value);

  if (raw.length <= PIE_COLOR_COUNT) return raw;
  const top = raw.slice(0, PIE_COLOR_COUNT - 1);
  const rest = raw.slice(PIE_COLOR_COUNT - 1);
  return [
    ...top,
    { name: `其他 ${rest.length} 个附件`, value: rest.reduce((sum, slice) => sum + slice.value, 0) },
  ];
}

function renderPieChart(
  host: HTMLElement | null,
  legendHost: HTMLElement | null,
  attachments: KlpbbsAttachment[] | undefined,
  subEl: HTMLElement | null,
): void {
  if (!host) return;

  const slices = normalizeSlices(attachments);
  const W = 240;
  const H = 240;
  const svg = createSvg(W, H, '附件下载量占比饼图');
  if (legendHost) legendHost.replaceChildren();

  if (slices.length === 0) {
    host.replaceChildren(emptyChartSvg(W, H, '暂无附件下载数据'));
    if (subEl) subEl.textContent = '暂无数据';
    return;
  }

  const total = slices.reduce((sum, slice) => sum + slice.value, 0);
  const cx = W / 2;
  const cy = H / 2;
  const radius = 100;
  let angle = -Math.PI / 2;

  slices.forEach((slice, index) => {
    const fraction = slice.value / total;
    const colorIndex = index % PIE_COLOR_COUNT;
    const colorClass = `pie-slice pie-slice--${colorIndex}`;
    let node: SVGElement;

    if (fraction >= 0.9999) {
      node = svgEl('circle', { cx, cy, r: radius, class: colorClass });
    } else {
      const start = angle;
      const end = angle + fraction * Math.PI * 2;
      const x1 = cx + radius * Math.cos(start);
      const y1 = cy + radius * Math.sin(start);
      const x2 = cx + radius * Math.cos(end);
      const y2 = cy + radius * Math.sin(end);
      const largeArc = fraction > 0.5 ? 1 : 0;
      node = svgEl('path', {
        d: `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${radius} ${radius} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`,
        class: colorClass,
      });
      angle = end;
    }

    const percent = (fraction * 100).toFixed(1);
    node.append(svgEl('title', {}, `${slice.name} · ${formatNumber(slice.value)} 次(${percent}%)`));
    svg.append(node);

    if (legendHost) {
      const item = document.createElement('li');
      item.className = 'pie-legend-item';

      const swatch = document.createElement('span');
      swatch.className = `pie-swatch pie-swatch--${colorIndex}`;
      swatch.setAttribute('aria-hidden', 'true');

      const text = document.createElement('span');
      text.className = 'pie-legend-text';

      const name = document.createElement('span');
      name.className = 'pie-legend-name';
      name.textContent = slice.name;

      const meta = document.createElement('span');
      meta.className = 'pie-legend-meta num';
      meta.textContent = `${numberFormatter.format(slice.value)} 次 · ${percent}%`;

      text.append(name, meta);
      item.append(swatch, text);
      legendHost.append(item);
    }
  });

  host.replaceChildren(svg);
  if (subEl) subEl.textContent = `合计 ${numberFormatter.format(total)} 次`;
}

/** 页面加载时用 /api/v1/threads 更新:首页总和 + 各项目卡片的三项实时指标 */
function initLiveStats(): void {
  const totalEls = Array.from(document.querySelectorAll<HTMLElement>('[data-live-total]'));
  const metricEls = Array.from(
    document.querySelectorAll<HTMLElement>('[data-live-metric][data-live-tid]'),
  );
  if (totalEls.length === 0 && metricEls.length === 0) return;

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  fetch(`${KLPBBS_API_BASE}/api/v1/threads`, {
    headers: { Accept: 'application/json' },
    mode: 'cors',
    credentials: 'omit',
    cache: 'no-store',
    signal: controller.signal,
  })
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json() as Promise<KlpbbsThreadListResponse>;
    })
    .then((data) => {
      const threads = Array.isArray(data.threads) ? data.threads : [];
      if (threads.length === 0) return;

      const snapshotById = new Map<number, KlpbbsSnapshot>();
      for (const item of threads) {
        const id = item.thread?.id;
        if (typeof id === 'number' && item.latest_snapshot) snapshotById.set(id, item.latest_snapshot);
      }

      // 项目卡片:按各自帖子 ID 更新 帖子浏览 / 帖子回复 / 附件下载
      for (const el of metricEls) {
        const tid = Number(el.dataset.liveTid || '0');
        const field = el.dataset.liveMetric || '';
        const snapshot = snapshotById.get(tid);
        if (!snapshot) continue;
        const value =
          field === 'views'
            ? snapshot.views
            : field === 'replies'
              ? snapshot.replies
              : field === 'downloads'
                ? snapshot.downloads_total
                : null;
        if (typeof value === 'number' && Number.isFinite(value)) {
          el.textContent = numberFormatter.format(value);
        }
      }

      // 首页数据概览:接口里所有帖子的总和
      if (totalEls.length > 0) {
        const totals = { views: 0, replies: 0, downloads: 0 };
        const counts = { views: 0, replies: 0, downloads: 0 };
        for (const snapshot of snapshotById.values()) {
          if (typeof snapshot.views === 'number' && Number.isFinite(snapshot.views)) {
            totals.views += snapshot.views;
            counts.views += 1;
          }
          if (typeof snapshot.replies === 'number' && Number.isFinite(snapshot.replies)) {
            totals.replies += snapshot.replies;
            counts.replies += 1;
          }
          if (typeof snapshot.downloads_total === 'number' && Number.isFinite(snapshot.downloads_total)) {
            totals.downloads += snapshot.downloads_total;
            counts.downloads += 1;
          }
        }
        for (const el of totalEls) {
          const field = el.dataset.liveTotal || '';
          if (field === 'views' && counts.views > 0) el.textContent = numberFormatter.format(totals.views);
          if (field === 'replies' && counts.replies > 0) el.textContent = numberFormatter.format(totals.replies);
          if (field === 'downloads' && counts.downloads > 0) el.textContent = numberFormatter.format(totals.downloads);
        }
      }
    })
    .catch(() => {
      /* 接口不可达:保留服务端渲染的兜底缓存值,不打断页面 */
    })
    .finally(() => window.clearTimeout(timeoutId));
}

function initProjectStats(): void {
  const dialog = document.querySelector<HTMLDialogElement>('[data-stats-dialog]');
  if (!dialog) return;

  const titleEl = dialog.querySelector<HTMLElement>('[data-stats-title]');
  const statusEl = dialog.querySelector<HTMLElement>('[data-stats-status]');
  const threadLink = dialog.querySelector<HTMLAnchorElement>('[data-stats-thread-link]');
  const closeBtn = dialog.querySelector<HTMLButtonElement>('[data-stats-close]');
  const chartHosts = {
    views: dialog.querySelector<HTMLElement>('[data-stats-chart="views-line"]'),
    downloads: dialog.querySelector<HTMLElement>('[data-stats-chart="downloads-line"]'),
    pie: dialog.querySelector<HTMLElement>('[data-stats-chart="downloads-pie"]'),
  };
  const legendHost = dialog.querySelector<HTMLElement>('[data-stats-pie-legend]');
  const subEls = {
    views: dialog.querySelector<HTMLElement>('[data-stats-sub="views"]'),
    downloads: dialog.querySelector<HTMLElement>('[data-stats-sub="downloads"]'),
    pie: dialog.querySelector<HTMLElement>('[data-stats-sub="pie"]'),
  };

  let currentTid = 0;
  let shownTid = 0;
  let requestSeq = 0;
  let lastLoadedTid = 0;
  let lastLoadedAt = 0;

  const setField = (field: string, text: string): void => {
    dialog.querySelectorAll<HTMLElement>(`[data-stats-field="${field}"]`).forEach((el) => {
      el.textContent = text;
    });
  };

  const setDelta = (field: string, value: number | null | undefined): void => {
    dialog.querySelectorAll<HTMLElement>(`[data-stats-delta="${field}"]`).forEach((el) => {
      el.textContent = formatDelta(value);
    });
  };

  const setStatus = (text: string, isError = false): void => {
    if (!statusEl) return;
    statusEl.textContent = text;
    statusEl.classList.toggle('is-error', isError);
  };

  /** 切换帖子时:先把窗口重置为该帖的缓存值(没有缓存就显示占位),再等实时数据覆盖 */
  const resetToFallback = (tid: number): void => {
    const fallback = getKlpbbsFallback(tid);
    setField('views', fallback ? numberFormatter.format(fallback.views) : '—');
    setField('replies', fallback ? numberFormatter.format(fallback.replies) : '—');
    setField('downloads', fallback ? numberFormatter.format(fallback.downloads) : '—');
    setDelta('views', undefined);
    setDelta('replies', undefined);
    setDelta('downloads', undefined);
    if (fallback) {
      renderPieChart(chartHosts.pie, legendHost, fallback.attachments, subEls.pie);
    } else {
      legendHost?.replaceChildren();
      chartHosts.pie?.replaceChildren(hintEl('正在读取实时数据…'));
      if (subEls.pie) subEls.pie.textContent = '最新附件占比';
    }
    chartHosts.views?.replaceChildren(hintEl('正在读取实时数据…'));
    chartHosts.downloads?.replaceChildren(hintEl('正在读取实时数据…'));
    if (subEls.views) subEls.views.textContent = '累计趋势 · 加载中';
    if (subEls.downloads) subEls.downloads.textContent = '累计趋势 · 加载中';
  };

  const fetchJson = async <T,>(url: string, signal: AbortSignal): Promise<T> => {
    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
      mode: 'cors',
      credentials: 'omit',
      cache: 'no-store',
      signal,
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return (await response.json()) as T;
  };

  const load = async (tid: number): Promise<void> => {
    const seq = (requestSeq += 1);
    if (!Number.isFinite(tid) || tid <= 0) {
      setStatus('缺少帖子 ID', true);
      return;
    }

    setStatus('正在获取实时数据…');
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const [detailResult, historyResult] = await Promise.allSettled([
        fetchJson<KlpbbsThreadDetail>(klpbbsDetailUrl(tid), controller.signal),
        fetchJson<KlpbbsHistoryResponse>(klpbbsHistoryUrl(tid, KLPBBS_HISTORY_LIMIT), controller.signal),
      ]);
      if (seq !== requestSeq || currentTid !== tid) return;

      let partialError = false;

      if (detailResult.status === 'fulfilled') {
        const snapshot = detailResult.value.latest_snapshot;
        const increment = detailResult.value.latest_increment;
        if (snapshot) {
          setField('views', formatNumber(snapshot.views));
          setField('replies', formatNumber(snapshot.replies));
          setField('downloads', formatNumber(snapshot.downloads_total));
          setDelta('views', increment?.views_delta);
          setDelta('replies', increment?.replies_delta);
          setDelta('downloads', increment?.downloads_delta);
          setStatus(`数据更新于 ${formatIsoDateTime(snapshot.captured_at)}`);
          renderPieChart(chartHosts.pie, legendHost, snapshot.attachments, subEls.pie);
        } else {
          setStatus('暂无快照数据', true);
          renderPieChart(chartHosts.pie, legendHost, [], subEls.pie);
        }
      } else {
        partialError = true;
        setStatus('实时数据暂时获取失败,当前显示上次缓存值', true);
        showChartMessage(chartHosts.pie, '下载量饼图暂时无法获取');
      }

      if (historyResult.status === 'fulfilled') {
        const snapshots = Array.isArray(historyResult.value.snapshots)
          ? historyResult.value.snapshots
          : [];
        renderLineChart(chartHosts.views, snapshots, 'views', 'views', subEls.views);
        renderLineChart(chartHosts.downloads, snapshots, 'downloads_total', 'downloads', subEls.downloads);
      } else {
        partialError = true;
        showChartMessage(chartHosts.views, '阅读量历史数据暂时无法获取');
        showChartMessage(chartHosts.downloads, '下载量历史数据暂时无法获取');
        if (subEls.views) subEls.views.textContent = '获取失败';
        if (subEls.downloads) subEls.downloads.textContent = '获取失败';
      }

      if (partialError && detailResult.status === 'fulfilled') {
        setStatus('部分图表数据暂时获取失败', true);
      }

      if (detailResult.status === 'fulfilled' && historyResult.status === 'fulfilled') {
        lastLoadedTid = tid;
        lastLoadedAt = Date.now();
      }
    } catch {
      if (seq === requestSeq) setStatus('实时数据暂时获取失败,当前显示上次缓存值', true);
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  const openFrom = (trigger: HTMLElement): void => {
    const tid = Number(trigger.dataset.statsTid || '0');
    const title = trigger.dataset.statsTitle || '项目数据';
    currentTid = tid;

    if (titleEl) titleEl.textContent = `${title} · 数据`;
    if (threadLink && Number.isFinite(tid) && tid > 0) threadLink.href = klpbbsThreadUrl(tid);
    if (!dialog.open) dialog.showModal();
    document.documentElement.classList.add('stats-dialog-open');

    // 同一帖子 30 秒内刚加载成功过,且窗口里显示的还是它:不重置、不重复请求
    const canReuse = tid === lastLoadedTid && tid === shownTid && Date.now() - lastLoadedAt < RELOAD_THROTTLE_MS;
    if (canReuse) return;

    resetToFallback(tid);
    shownTid = tid;
    void load(tid);
  };

  document.addEventListener('click', (event) => {
    const target = event.target as Element | null;
    const trigger = target?.closest<HTMLElement>('[data-stats-open]');
    if (trigger) openFrom(trigger);
  });

  closeBtn?.addEventListener('click', () => dialog.close());

  // 点击遮罩(对话框本体)关闭;点窗口内部不关闭
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('stats-dialog-open');
    requestSeq += 1;
  });
}

initLiveStats();
initProjectStats();
