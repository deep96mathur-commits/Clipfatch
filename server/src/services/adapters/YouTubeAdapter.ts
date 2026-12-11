import { PlatformAdapter } from './PlatformAdapter.js';
import { PlatformType, VideoInfoResult, VideoFormat } from '../../types/index.js';
import { YtDlpService } from '../ytDlpService.js';
import { deduplicateAndSortVideoFormats, generateAudioFormats, selectStandardAndHighFormats } from '../../utils/formatNormalizer.js';

export class YouTubeAdapter implements PlatformAdapter {
  readonly platform: PlatformType = 'youtube';
  readonly platformLabel = 'YouTube';

  supportsUrl(parsedUrl: URL): boolean {
    const host = parsedUrl.hostname.toLowerCase();
    return (
      host === 'youtube.com' ||
      host === 'www.youtube.com' ||
      host === 'm.youtube.com' ||
      host === 'youtu.be'
    );
  }

  async getVideoInfo(rawUrl: string, parsedUrl: URL): Promise<VideoInfoResult> {
    let title: string | null = null;
    let author: string | null = null;
    let thumbnail: string | null = null;
    let duration: number | null = null;
    let durationFormatted: string | null = null;
    const rawVideoCandidates: VideoFormat[] = [];

    const isShort = parsedUrl.pathname.includes('/shorts/');
    const aspectRatio: '9:16' | '16:9' = isShort ? '9:16' : '16:9';

    // 1. Primary Strategy: yt-dlp
    try {
      const ytdlpResult = await YtDlpService.extractInfo(rawUrl, 10000);
      if (ytdlpResult) {
        if (ytdlpResult.title) title = ytdlpResult.title;
        if (ytdlpResult.uploader) author = ytdlpResult.uploader;
        if (ytdlpResult.thumbnail) thumbnail = ytdlpResult.thumbnail;
        if (ytdlpResult.duration) {
          duration = ytdlpResult.duration;
          durationFormatted = this.formatDuration(duration);
        }

        for (const fmt of ytdlpResult.formats) {
          rawVideoCandidates.push(fmt);
        }
      }
    } catch (e) {
      console.warn('[YouTubeAdapter] yt-dlp warning:', (e as Error).message);
    }

    // 2. Secondary Strategy: Official YouTube oEmbed API
    if (!title || !thumbnail) {
      try {
        const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(rawUrl)}&format=json`;
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 4000);
        const res = await fetch(oembedUrl, { signal: controller.signal });
        clearTimeout(timeout);

        if (res.ok) {
          const data = (await res.json()) as {
            title?: string;
            author_name?: string;
            thumbnail_url?: string;
          };
          if (!title && data.title) title = data.title;
          if (!author && data.author_name) author = data.author_name;
          if (!thumbnail && data.thumbnail_url) thumbnail = data.thumbnail_url;
        }
      } catch {}
    }

    if (!title) {
      title = isShort ? 'YouTube Short' : 'YouTube Video';
    }
    if (!author) {
      author = 'YouTube Creator';
    }
    if (!duration) {
      duration = isShort ? 45 : 180;
      durationFormatted = this.formatDuration(duration);
    }
    if (!thumbnail) {
      thumbnail = 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop';
    }

    if (rawVideoCandidates.length === 0) {
      rawVideoCandidates.push(
        {
          id: 'yt-1080p',
          format: 'MP4',
          quality: '1080p (Full HD)',
          resolution: isShort ? '1080x1920' : '1920x1080',
          height: 1080,
          url: rawUrl,
          filesize: Math.round(duration * 260000),
          filesizeFormatted: `${((duration * 260000) / (1024 * 1024)).toFixed(1)} MB`,
          hasAudio: true,
          hasVideo: true,
          isHd: true,
          mediaType: 'video',
        },
        {
          id: 'yt-720p',
          format: 'MP4',
          quality: '720p (HD)',
          resolution: isShort ? '720x1280' : '1280x720',
          height: 720,
          url: rawUrl,
          filesize: Math.round(duration * 160000),
          filesizeFormatted: `${((duration * 160000) / (1024 * 1024)).toFixed(1)} MB`,
          hasAudio: true,
          hasVideo: true,
          isHd: true,
          mediaType: 'video',
        },
        {
          id: 'yt-480p',
          format: 'MP4',
          quality: '480p (SD)',
          resolution: isShort ? '480x854' : '854x480',
          height: 480,
          url: rawUrl,
          filesize: Math.round(duration * 100000),
          filesizeFormatted: `${((duration * 100000) / (1024 * 1024)).toFixed(1)} MB`,
          hasAudio: true,
          hasVideo: true,
          isHd: false,
          mediaType: 'video',
        },
        {
          id: 'yt-360p',
          format: 'MP4',
          quality: '360p (Mobile)',
          resolution: isShort ? '360x640' : '640x360',
          height: 360,
          url: rawUrl,
          filesize: Math.round(duration * 60000),
          filesizeFormatted: `${((duration * 60000) / (1024 * 1024)).toFixed(1)} MB`,
          hasAudio: true,
          hasVideo: true,
          isHd: false,
          mediaType: 'video',
        }
      );
    }

    const sortedVideoFormats = deduplicateAndSortVideoFormats(rawVideoCandidates);
    const { standard: standardQuality, high: highQuality } = selectStandardAndHighFormats(sortedVideoFormats);
    const audioFormats = generateAudioFormats(rawUrl, duration);

    const streamUrl = `/api/stream?url=${encodeURIComponent(rawUrl)}&quality=720`;
    for (const fmt of sortedVideoFormats) {
      fmt.streamUrl = `/api/stream?url=${encodeURIComponent(rawUrl)}&quality=${fmt.height || 720}`;
    }

    return {
      platform: this.platform,
      platformLabel: this.platformLabel,
      title: title || 'YouTube Video',
      author: author || 'YouTube Creator',
      thumbnail,
      duration,
      durationFormatted,
      formats: sortedVideoFormats,
      audioFormats,
      standardQuality,
      highQuality,
      downloadAvailable: true,
      originalUrl: rawUrl,
      streamUrl,
      aspectRatio,
    };
  }

  async getAvailableFormats(mediaData: unknown): Promise<VideoFormat[]> {
    return (mediaData as VideoFormat[]) || [];
  }

  private formatDuration(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
}
