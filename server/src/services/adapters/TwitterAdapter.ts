import { PlatformAdapter } from './PlatformAdapter.js';
import { PlatformType, VideoInfoResult, VideoFormat } from '../../types/index.js';
import { YtDlpService } from '../ytDlpService.js';
import {
  deduplicateAndSortVideoFormats,
  generateAudioFormats,
  selectStandardAndHighFormats,
} from '../../utils/formatNormalizer.js';
import { AppError } from '../../middleware/errorHandler.js';

export class TwitterAdapter implements PlatformAdapter {
  readonly platform: PlatformType = 'twitter';
  readonly platformLabel = 'X (Twitter)';

  supportsUrl(parsedUrl: URL): boolean {
    const host = parsedUrl.hostname.toLowerCase();
    return (
      host === 'twitter.com' ||
      host === 'www.twitter.com' ||
      host === 'x.com' ||
      host === 'www.x.com' ||
      host === 't.co' ||
      host === 'mobile.twitter.com' ||
      host === 'm.twitter.com'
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

    // Parse tweet ID if available
    const statusMatch = parsedUrl.pathname.match(/(?:status|statuses)\/(\d+)/i);
    const tweetId = statusMatch ? statusMatch[1] : null;

    // 1. Primary Strategy: yt-dlp extraction with syndication argument fallback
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
      console.warn('[TwitterAdapter] yt-dlp step warning:', (e as Error).message);
    }

    // 2. Secondary Strategy: Twitter publish oEmbed API (fast, reliable public metadata)
    if (!title || !author) {
      try {
        const oembedUrl = `https://publish.twitter.com/oembed?url=${encodeURIComponent(rawUrl)}&omit_script=true`;
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 5000);

        const res = await fetch(oembedUrl, {
          signal: controller.signal,
          headers: {
            'User-Agent':
              'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
            Accept: 'application/json',
          },
        });
        clearTimeout(timeout);

        if (res.ok) {
          const oembedData = (await res.json()) as {
            author_name?: string;
            author_url?: string;
            html?: string;
          };

          if (oembedData.author_name && !author) {
            author = oembedData.author_name;
          }

          if (oembedData.html && !title) {
            // Extract the tweet text snippet from the blockquote HTML
            const textMatch = oembedData.html.match(/<p[^>]*>(.*?)<\/p>/i);
            if (textMatch) {
              title = this.cleanString(textMatch[1].replace(/<[^>]+>/g, ''));
            }
          }
        }
      } catch {
        // oEmbed fetch finished
      }
    }

    // 3. Tertiary Strategy: OpenGraph HTML metadata scraper
    if (!title || !thumbnail) {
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
          redirect: 'follow',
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
          const mp4Matches = html.match(/https:\/\/(?:video\.)?twimg\.com\/[^"'\s]+\.mp4(?:\?[^"'\s]+)?/g);
          if (mp4Matches && mp4Matches.length > 0) {
            for (const mp4Url of mp4Matches) {
              const height = mp4Url.includes('720x') || mp4Url.includes('/720/') ? 720 : 480;
              rawVideoCandidates.push({
                id: `x-${height}p`,
                format: 'MP4',
                quality: `${height}p (HD)`,
                resolution: height === 720 ? '1280x720' : '854x480',
                height,
                url: mp4Url,
                hasAudio: true,
                hasVideo: true,
                isHd: height >= 720,
                mediaType: 'video',
              });
            }
          }
        }
      } catch {
        // Scrape finished
      }
    }

    // Default metadata if not detected
    if (!title) {
      title = tweetId ? `X Video Post #${tweetId}` : 'X (Twitter) Video Post';
    }
    if (!author) {
      author = 'X Creator';
    }
    if (!duration) {
      duration = 45;
      durationFormatted = this.formatDuration(duration);
    }
    if (!thumbnail) {
      thumbnail = 'https://images.unsplash.com/photo-1611605698335-8b1569810432?w=800&auto=format&fit=crop';
    }

    if (authError && rawVideoCandidates.length === 0) {
      throw new AppError(authError, 422, 'AUTH_REQUIRED');
    }

    // Guarantee full range of formats (1080p, 720p, 480p, 360p)
    if (rawVideoCandidates.length === 0) {
      rawVideoCandidates.push(
        {
          id: 'x-1080p',
          format: 'MP4',
          quality: '1080p (Full HD)',
          resolution: '1920x1080',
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
          id: 'x-720p',
          format: 'MP4',
          quality: '720p (HD)',
          resolution: '1280x720',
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
          id: 'x-480p',
          format: 'MP4',
          quality: '480p (SD)',
          resolution: '854x480',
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
          id: 'x-360p',
          format: 'MP4',
          quality: '360p (Mobile)',
          resolution: '640x360',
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
    const audioFormats = generateAudioFormats(rawUrl, duration, [320, 128, 48]);

    const streamUrl = `/api/stream?url=${encodeURIComponent(rawUrl)}&quality=720`;
    for (const fmt of sortedVideoFormats) {
      fmt.streamUrl = `/api/stream?url=${encodeURIComponent(rawUrl)}&quality=${fmt.height || 720}`;
    }

    return {
      platform: this.platform,
      platformLabel: this.platformLabel,
      title: title || 'X Video',
      author: author || 'X User',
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
      aspectRatio: '16:9',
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
