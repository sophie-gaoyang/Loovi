export interface ChannelDownloadRequest {
  channelUrl: string;
  maxVideos?: number;
}

export interface ChannelDownloadJob {
  jobId: string;
  status?: "queued" | "running" | "completed" | "failed";
  progress?: number;
  result?: unknown;
  error?: string;
}

const parseJsonResponse = async (response: Response) => {
  const text = await response.text();
  if (!response.ok) throw new Error(text || response.statusText);
  return text ? JSON.parse(text) : {};
};

export function createYouTubeDownloadClient(apiBaseUrl = "") {
  return {
    async startChannelDownload(request: ChannelDownloadRequest): Promise<ChannelDownloadJob> {
      return parseJsonResponse(
        await fetch(`${apiBaseUrl}/api/youtube/channel-download`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(request),
        }),
      );
    },

    async getChannelDownloadStatus(jobId: string): Promise<ChannelDownloadJob> {
      return parseJsonResponse(
        await fetch(`${apiBaseUrl}/api/youtube/channel-download/${encodeURIComponent(jobId)}`),
      );
    },
  };
}

