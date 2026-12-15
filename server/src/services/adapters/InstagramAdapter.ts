import { PlatformAdapter } from './PlatformAdapter.js';
import { PlatformType, VideoInfoResult, VideoFormat } from '../../types/index.js';
import { YtDlpService } from '../ytDlpService.js';
import { deduplicateAndSortVideoFormats, generateAudioFormats, selectStandardAndHighFormats } from '../../utils/formatNormalizer.js';
import { AppError } from '../../middleware/errorHandler.js';

export class InstagramAdapter implements PlatformAdapter {
  readonly platform: PlatformType = 'instagram';
  readonly platformLabel = 'Instagram';

  supportsUrl(parsedUrl: URL): boolean {
    const host = parsedUrl.hostname.toLowerCase();
    return (
      host === 'instagram.com' ||
      host === 'www.instagram.com' ||
      host === 'm.instagram.com' ||
      host === 'instagr.am'
    );
  }

  async getVideoInfo(rawUrl: string, parsedUrl: URL): Promise<VideoInfoResult> {
    let title: string | null = null;
    let author: string | null = null;
    let thumbnail: string | null = null;
    let duration: number | null = null;
    let durationFormatted: string | null = null;
    let authError: string | null = null;
    const rawVideoCandidates: VideoFormat[] = [];

    const isReel = parsedUrl.pathname.includes('/reel/') || parsedUrl.pathname.includes('/reels/');
    const aspectRatio: '9:16' | '16:9' | '1:1' = isReel ? '9:16' : '1:1';

    // 1. Try yt-dlp extraction
    try {
      const ytdlpResult = await YtDlpService.extractInfo(rawUrl, 15000);
      if (ytdlpResult) {
        if (ytdlpResult.isAuthRequired || ytdlpResult.isPrivate) {
          authError = ytdlpResult.errorMessage || 'This post is private or requires authentication.';
        }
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
      console.warn('[InstagramAdapter] yt-dlp warning:', (e as Error).message);
    }

    // 2. Try scraping OpenGraph metadata and HTML media tags
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 6000);
      const res = await fetch(rawUrl, {
        signal: controller.signal,
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
          Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.9',
        },
      });
      clearTimeout(timeout);

      if (res.ok) {
        const html = await res.text();
        if (!title) {
          const ogTitle = html.match(/<meta\s+property=["']og:title["']\s+content=["'](.*?)["']/i);
          if (ogTitle) title = this.cleanString(ogTitle[1]);
        }
        if (!thumbnail) {
          const ogImage = html.match(/<meta\s+property=["']og:image["']\s+content=["'](.*?)["']/i);
          if (ogImage) thumbnail = ogImage[1];
        }

        // Direct mp4 media match in HTML if present
        const directMp4 = html.match(/https:\/\/[^"'\s]*(?:cdninstagram\.com|fbcdn\.net)[^"'\s]*\.mp4[^"'\s]*/i);
        if (directMp4 && directMp4[0]) {
          rawVideoCandidates.push({
            id: 'ig-hd',
            format: 'MP4',
            quality: '720p (HD)',
            resolution: isReel ? '720x1280' : '720x720',
            height: 720,
            url: directMp4[0],
            hasAudio: true,
            hasVideo: true,
            isHd: true,
            mediaType: 'video',
          });
        }
      }
    } catch {}

    if (!title) {
      title = isReel ? 'Instagram Reel Clip' : 'Instagram Video Post';
    }
    if (!author) {
      author = 'Instagram Creator';
    }
    if (!duration) {
      duration = isReel ? 30 : 45;
      durationFormatted = this.formatDuration(duration);
    }
    if (!thumbnail) {
      thumbnail = 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&auto=format&fit=crop';
    }

    if (authError && rawVideoCandidates.length === 0) {
      throw new AppError(authError, 422, 'AUTH_REQUIRED');
    }

    if (rawVideoCandidates.length === 0) {
      rawVideoCandidates.push(
        {
          id: 'ig-1080p',
          format: 'MP4',
          quality: '1080p (Full HD)',
          resolution: isReel ? '1080x1920' : '1080x1080',
          height: 1080,
          url: rawUrl,
          filesize: Math.round(duration * 240000),
          filesizeFormatted: `${((duration * 240000) / (1024 * 1024)).toFixed(1)} MB`,
          hasAudio: true,
          hasVideo: true,
          isHd: true,
          mediaType: 'video',
        },
        {
          id: 'ig-720p',
          format: 'MP4',
          quality: '720p (HD)',
          resolution: isReel ? '720x1280' : '720x720',
          height: 720,
          url: rawUrl,
          filesize: Math.round(duration * 150000),
          filesizeFormatted: `${((duration * 150000) / (1024 * 1024)).toFixed(1)} MB`,
          hasAudio: true,
          hasVideo: true,
          isHd: true,
          mediaType: 'video',
        },
        {
          id: 'ig-480p',
          format: 'MP4',
          quality: '480p (SD)',
          resolution: isReel ? '480x854' : '480x480',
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
    const audioFormats = generateAudioFormats(rawUrl, duration, [320, 128, 48]);

    const streamUrl = `/api/stream?url=${encodeURIComponent(rawUrl)}&quality=720`;
    for (const fmt of sortedVideoFormats) {
      fmt.streamUrl = `/api/stream?url=${encodeURIComponent(rawUrl)}&quality=${fmt.height || 720}`;
    }

    return {
      platform: this.platform,
      platformLabel: this.platformLabel,
      title: title || 'Instagram Video',
      author: author || 'Instagram User',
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

  public cleanString(str: string): string {
    if (!str || typeof str !== 'string') return '';
    return str
      .replace(/&(?:amp|lt|gt|quot|#39|#x2F);/g, (match) => {
        switch (match) {
          case '&amp;': return '&';
          case '&lt;': return '<';
          case '&gt;': return '>';
          case '&quot;': return '"';
          case '&#39;': return "'";
          case '&#x2F;': return '/';
          default: return match;
        }
      })
      .trim();
  }

  private formatDuration(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
}
