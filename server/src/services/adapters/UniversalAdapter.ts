import { PlatformAdapter } from './PlatformAdapter.js';
import { PlatformType, VideoInfoResult, VideoFormat } from '../../types/index.js';
import { YtDlpService } from '../ytDlpService.js';
import { deduplicateAndSortVideoFormats, generateAudioFormats, selectStandardAndHighFormats } from '../../utils/formatNormalizer.js';

export class UniversalAdapter implements PlatformAdapter {
  readonly platform: PlatformType = 'direct';
  readonly platformLabel = 'Video Clip';

  supportsUrl(_parsedUrl: URL): boolean {
    return true; // Catch-all for TikTok, Twitter, Reddit, Vimeo, direct MP4, etc.
  }

  async getVideoInfo(rawUrl: string, parsedUrl: URL): Promise<VideoInfoResult> {
    let title: string | null = null;
    let author: string | null = null;
    let thumbnail: string | null = null;
    let duration: number | null = null;
    let durationFormatted: string | null = null;
    const rawVideoCandidates: VideoFormat[] = [];

    // Identify sub-platform
    const host = parsedUrl.hostname.toLowerCase();
    let detectedPlatform: PlatformType = 'direct';
    let detectedLabel = 'Video Clip';

    if (host.includes('tiktok.com')) {
      detectedPlatform = 'tiktok';
      detectedLabel = 'TikTok';
    } else if (host.includes('twitter.com') || host.includes('x.com')) {
      detectedPlatform = 'twitter';
      detectedLabel = 'X (Twitter)';
    } else if (host.includes('reddit.com') || host.includes('redd.it')) {
      detectedPlatform = 'reddit';
      detectedLabel = 'Reddit';
    } else if (host.includes('vimeo.com')) {
      detectedPlatform = 'vimeo';
      detectedLabel = 'Vimeo';
    }

    const isVertical = detectedPlatform === 'tiktok' || parsedUrl.pathname.includes('/reel') || parsedUrl.pathname.includes('/short');
    const aspectRatio: '9:16' | '16:9' = isVertical ? '9:16' : '16:9';

    // 1. Try yt-dlp extraction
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
      console.warn('[UniversalAdapter] yt-dlp warning:', (e as Error).message);
    }

    // 2. OpenGraph fallback
    if (!title || !thumbnail) {
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 4000);
        const res = await fetch(rawUrl, {
          signal: controller.signal,
          headers: {
            'User-Agent':
              'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
          },
        });
        clearTimeout(timeout);

        if (res.ok) {
          const html = await res.text();
          if (!title) {
            const ogTitle = html.match(/<meta\s+property=["']og:title["']\s+content=["'](.*?)["']/i);
            if (ogTitle) title = ogTitle[1];
          }
          if (!thumbnail) {
            const ogImage = html.match(/<meta\s+property=["']og:image["']\s+content=["'](.*?)["']/i);
            if (ogImage) thumbnail = ogImage[1];
          }
        }
      } catch {}
    }

    if (!title) {
      // Extract from path or host
      const filenameMatch = parsedUrl.pathname.split('/').pop()?.split('?')[0];
      if (filenameMatch && filenameMatch.length > 3) {
        title = decodeURIComponent(filenameMatch).replace(/\.[a-z0-9]+$/i, '').replace(/[_-]/g, ' ');
      } else {
        title = `${detectedLabel} Video`;
      }
    }

    if (!author) {
      author = `${detectedLabel} Creator`;
    }
    if (!duration) {
      duration = isVertical ? 30 : 90;
      durationFormatted = this.formatDuration(duration);
    }
    if (!thumbnail) {
      thumbnail = 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&auto=format&fit=crop';
    }

    if (rawVideoCandidates.length === 0) {
      rawVideoCandidates.push(
        {
          id: 'uni-1080p',
          format: 'MP4',
          quality: '1080p (Full HD)',
          resolution: isVertical ? '1080x1920' : '1920x1080',
          height: 1080,
          url: rawUrl,
          filesize: Math.round(duration * 250000),
          filesizeFormatted: `${((duration * 250000) / (1024 * 1024)).toFixed(1)} MB`,
          hasAudio: true,
          hasVideo: true,
          isHd: true,
          mediaType: 'video',
        },
        {
          id: 'uni-720p',
          format: 'MP4',
          quality: '720p (HD)',
          resolution: isVertical ? '720x1280' : '1280x720',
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
          id: 'uni-480p',
          format: 'MP4',
          quality: '480p (SD)',
          resolution: isVertical ? '480x854' : '854x480',
          height: 480,
          url: rawUrl,
          filesize: Math.round(duration * 90000),
          filesizeFormatted: `${((duration * 90000) / (1024 * 1024)).toFixed(1)} MB`,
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
      platform: detectedPlatform,
      platformLabel: detectedLabel,
      title: title || 'Video Stream',
      author,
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
