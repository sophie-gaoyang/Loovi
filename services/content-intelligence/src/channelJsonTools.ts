const TIME_CANDIDATES = ["releaseDate", "publishedAt", "publishDate", "date", "timestamp", "createdAt"];

const ORDINAL_WORDS: Record<string, number> = {
  first: 1,
  second: 2,
  third: 3,
  fourth: 4,
  fifth: 5,
  sixth: 6,
  seventh: 7,
  eighth: 8,
  ninth: 9,
  tenth: 10,
};

export type ChannelVideoRow = Record<string, unknown>;

export type ChannelJsonToolName = "compute_stats_json" | "play_video" | "plot_metric_vs_time";

export interface ChannelToolResult {
  error?: string;
  [key: string]: unknown;
}

const normalize = (value: unknown) =>
  String(value || "")
    .toLowerCase()
    .replace(/[\s_-]+/g, "");

export const toChannelRows = (jsonData: unknown): ChannelVideoRow[] => {
  if (!jsonData) return [];
  if (Array.isArray(jsonData)) return jsonData.filter(isObjectRow);
  if (isObjectRow(jsonData) && Array.isArray(jsonData.videos)) {
    return jsonData.videos.filter(isObjectRow);
  }
  return [];
};

const isObjectRow = (value: unknown): value is ChannelVideoRow =>
  Boolean(value) && typeof value === "object" && !Array.isArray(value);

const resolveKey = (row: ChannelVideoRow, key: unknown) => {
  const keys = Object.keys(row || {});
  if (!key) return null;
  if (keys.includes(String(key))) return String(key);
  const keyNorm = normalize(key);
  return keys.find((candidate) => normalize(candidate) === keyNorm) || null;
};

const detectTimeField = (rows: ChannelVideoRow[], preferred?: unknown) => {
  const sample = rows.find(isObjectRow);
  if (!sample) return null;
  if (preferred) {
    const resolved = resolveKey(sample, preferred);
    if (resolved) return resolved;
  }
  for (const key of Object.keys(sample)) {
    const value = sample[key];
    if (typeof value === "string" && !Number.isNaN(Date.parse(value))) return key;
  }
  for (const candidate of TIME_CANDIDATES) {
    const resolved = resolveKey(sample, candidate);
    if (resolved) return resolved;
  }
  return null;
};

const numericValuesForField = (rows: ChannelVideoRow[], field: string) =>
  rows.map((row) => Number(row[field])).filter((value) => Number.isFinite(value));

const median = (values: number[]) => {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
};

const stdDev = (values: number[], mean: number) => {
  if (!values.length) return null;
  const variance = values.reduce((acc, value) => acc + (value - mean) ** 2, 0) / values.length;
  return Math.sqrt(variance);
};

export const executeChannelJsonTool = (
  toolName: ChannelJsonToolName,
  args: Record<string, unknown>,
  jsonData: unknown,
): ChannelToolResult => {
  const rows = toChannelRows(jsonData);
  if (!rows.length) return { error: "No channel video rows found in JSON context." };

  if (toolName === "play_video") return selectVideo(rows, args);
  if (toolName === "compute_stats_json") return computeStats(rows, args);
  return plotMetricVsTime(rows, args);
};

const selectVideo = (rows: ChannelVideoRow[], args: Record<string, unknown>) => {
  const byViewDesc = [...rows].sort((a, b) => Number(b.viewCount || 0) - Number(a.viewCount || 0));
  const selection = String(args.selection || "").trim();
  const titleQuery = String(args.title_query || "").trim();
  const ordinal = Number(args.ordinal) || parseOrdinalFromText(selection);
  const mostViewed = Boolean(args.most_viewed) || /most\s+viewed/i.test(selection);

  let pick: ChannelVideoRow | undefined;
  if (mostViewed) pick = byViewDesc[0];
  else if (ordinal && ordinal > 0 && ordinal <= rows.length) pick = rows[ordinal - 1];
  else if (titleQuery || selection) {
    const query = normalize(titleQuery || selection);
    pick = rows.find((row) => normalize(row.title || "").includes(query));
  }
  pick = pick || rows[0];

  const videoId = String(pick.videoId || "");
  const videoUrl = String(pick.videoUrl || (videoId ? `https://www.youtube.com/watch?v=${videoId}` : ""));
  const thumbnailUrl = String(
    pick.thumbnailUrl || pick.thumbnail || (videoId ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` : ""),
  );

  if (!videoUrl) return { error: "Could not resolve video URL from the selected row." };

  return {
    type: "play_video_card",
    title: pick.title || "Untitled video",
    thumbnailUrl,
    videoUrl,
    releaseDate: pick.releaseDate || null,
    viewCount: Number(pick.viewCount || 0) || null,
    reason: mostViewed ? "most_viewed" : ordinal ? `ordinal_${ordinal}` : titleQuery || selection ? "title_match" : "default_first",
  };
};

const parseOrdinalFromText = (value: string) => {
  const text = String(value || "").toLowerCase();
  const direct = text.match(/\b(\d+)(?:st|nd|rd|th)?\b/);
  if (direct) return Number(direct[1]);
  for (const [word, number] of Object.entries(ORDINAL_WORDS)) {
    if (text.includes(word)) return number;
  }
  return null;
};

const computeStats = (rows: ChannelVideoRow[], args: Record<string, unknown>) => {
  const sample = rows.find(isObjectRow) || rows[0];
  const field = resolveKey(sample, args.field);
  if (!field) return { error: `Field "${String(args.field)}" not found.` };

  const values = numericValuesForField(rows, field);
  if (!values.length) return { error: `Field "${field}" has no numeric values.` };

  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const med = median(values);
  const sd = stdDev(values, mean);

  return {
    field,
    count: values.length,
    mean: Number(mean.toFixed(6)),
    median: med == null ? null : Number(med.toFixed(6)),
    std: sd == null ? null : Number(sd.toFixed(6)),
    min: Math.min(...values),
    max: Math.max(...values),
  };
};

const plotMetricVsTime = (rows: ChannelVideoRow[], args: Record<string, unknown>) => {
  const sample = rows.find(isObjectRow) || rows[0];
  const metricField = resolveKey(sample, args.metric_field);
  if (!metricField) return { error: `Metric field "${String(args.metric_field)}" not found.` };

  const timeField = detectTimeField(rows, args.time_field);
  if (!timeField) return { error: "No date/time field found for X-axis." };

  const maxPoints = Math.min(500, Math.max(2, Number(args.max_points) || 100));
  const data = rows
    .map((row) => {
      const timestamp = Date.parse(String(row[timeField]));
      const y = Number(row[metricField]);
      if (Number.isNaN(timestamp) || Number.isNaN(y)) return null;
      return {
        x: new Date(timestamp).toISOString().slice(0, 10),
        y,
        title: row.title || row.videoTitle || row.videoId || "",
        videoUrl: row.videoUrl || row.url || "",
      };
    })
    .filter(Boolean)
    .sort((a, b) => String(a!.x).localeCompare(String(b!.x)))
    .slice(-maxPoints);

  if (!data.length) return { error: `Could not produce points from ${metricField} vs ${timeField}.` };
  return { type: "metric_vs_time", title: `${metricField} vs ${timeField}`, metricField, timeField, data };
};

