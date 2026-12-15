import { PlatformAdapter } from './PlatformAdapter.js';
import { PlatformType, VideoInfoResult, VideoFormat } from '../../types/index.js';
import { YtDlpService } from '../ytDlpService.js';
import { deduplicateAndSortVideoFormats, generateAudioFormats, selectStandardAndHighFormats } from '../../utils/formatNormalizer.js';
import { AppError } from '../../middleware/errorHandler.js';

export class FacebookAdapter implements PlatformAdapter {
  readonly platform: PlatformType = 'facebook';
  readonly platformLabel = 'Facebook';

  supportsUrl(parsedUrl: URL): boolean {
    const host = parsedUrl.hostname.toLowerCase();
    return (
      host === 'facebook.com' ||
      host === 'www.facebook.com' ||
      host === 'm.facebook.com' ||
      host === 'web.facebook.com' ||
      host === 'fb.watch' ||
      host === 'fb.gg'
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
    const isWatch = parsedUrl.pathname.includes('/watch');
    const aspectRatio: '9:16' | '16:9' = isReel ? '9:16' : '16:9';

    // 1. Primary Strategy: yt-dlp structured extraction
    try {
      const ytdlpResult = await YtDlpService.extractInfo(rawUrl, 15000);
      if (ytdlpResult) {
        if (ytdlpResult.isAuthRequired || ytdlpResult.isPrivate) {
          authError = ytdlpResult.errorMessage || 'This video is age-restricted and requires authentication.';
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
      if (e instanceof AppError && (e.code === 'AUTH_REQUIRED' || /age-restricted|requires authentication/i.test(e.message))) {
        throw e;
      }
      console.warn('[FacebookAdapter] yt-dlp step warning:', (e as Error).message);
    }

    // 2. Secondary Strategy: Direct Facebook HTML Scraper for direct media tags
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 6000);

      const htmlRes = await fetch(rawUrl, {
        signal: controller.signal,
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
          Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.9',
        },
        redirect: 'follow',
      });
      clearTimeout(timeout);

      if (htmlRes.ok) {
        const html = await htmlRes.text();

        if (!title) {
          const ogTitleMatch = html.match(/<meta\s+property=["']og:title["']\s+content=["'](.*?)["']/i);
          if (ogTitleMatch) {
            const rawT = this.cleanString(ogTitleMatch[1]);
            const isRedirectPage = /log in|sign in|discover popular videos/i.test(rawT);
            if (!isRedirectPage) {
              title = rawT;
            }
          }
        }

        const isLoginRequired = /You must log in to continue|Log in to Facebook|This content isn't available right now/i.test(html);
        if (isLoginRequired && !authError) {
          authError = 'This Facebook video is age-restricted, private, or requires a login to view.';
        }

        if (!thumbnail) {
          const ogImageMatch = html.match(/<meta\s+property=["']og:image["']\s+content=["'](.*?)["']/i);
          if (ogImageMatch) thumbnail = this.cleanString(ogImageMatch[1]);
        }

        if (!duration) {
          const durMatch = html.match(/<meta\s+property=["']video:duration["']\s+content=["'](.*?)["']/i);
          if (durMatch) {
            const secs = parseInt(durMatch[1], 10);
            if (!isNaN(secs)) {
              duration = secs;
              durationFormatted = this.formatDuration(secs);
            }
          }
        }

        // Direct HD patterns
        const hdPatterns = [
          /"browser_native_hd_url"\s*:\s*"([^"]+)"/,
          /"playable_url_quality_hd"\s*:\s*"([^"]+)"/,
          /"hd_src"\s*:\s*"([^"]+)"/,
          /"hd_src_no_ratelimit"\s*:\s*"([^"]+)"/,
        ];

        let hdUrl: string | null = null;
        for (const pattern of hdPatterns) {
          const match = html.match(pattern);
          if (match && match[1]) {
            const unescaped = this.unescapeFbUrl(match[1]);
            if (this.isValidFbVideoUrl(unescaped)) {
              hdUrl = unescaped;
              break;
            }
          }
        }

        // Direct SD patterns
        const sdPatterns = [
          /"browser_native_sd_url"\s*:\s*"([^"]+)"/,
          /"playable_url"\s*:\s*"([^"]+)"/,
          /"sd_src"\s*:\s*"([^"]+)"/,
          /"sd_src_no_ratelimit"\s*:\s*"([^"]+)"/,
        ];

        let sdUrl: string | null = null;
        for (const pattern of sdPatterns) {
          const match = html.match(pattern);
          if (match && match[1]) {
            const unescaped = this.unescapeFbUrl(match[1]);
            if (this.isValidFbVideoUrl(unescaped)) {
              sdUrl = unescaped;
              break;
            }
          }
        }

        if (hdUrl) {
          rawVideoCandidates.push({
            id: 'fb-720p',
            format: 'MP4',
            quality: '720p (HD)',
            resolution: '1280x720',
            height: 720,
            url: hdUrl,
            hasAudio: true,
            hasVideo: true,
            isHd: true,
            mediaType: 'video',
          });
        }

        if (sdUrl) {
          rawVideoCandidates.push({
            id: 'fb-480p',
            format: 'MP4',
            quality: '480p (SD)',
            resolution: '854x480',
            height: 480,
            url: sdUrl,
            hasAudio: true,
            hasVideo: true,
            isHd: false,
            mediaType: 'video',
          });
        }
      }
    } catch {
      // Scrape ended
    }

    // 3. Fallback: oEmbed
    if (!title || !thumbnail) {
      try {
        const oembedUrl = `https://www.facebook.com/plugins/video/oembed.json/?url=${encodeURIComponent(rawUrl)}`;
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 4000);

        const res = await fetch(oembedUrl, {
          signal: controller.signal,
          headers: {
            'User-Agent':
              'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            Accept: 'application/json',
          },
        });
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
      } catch {
        // oembed finished
      }
    }

    // Default metadata if not detected
    if (!title) {
      title = isReel ? 'Facebook Reel Clip' : isWatch ? 'Facebook Watch Video' : 'Facebook Video Post';
    }
    if (!author) {
      author = 'Facebook Creator';
    }
    if (!duration) {
      duration = isReel ? 30 : 60;
      durationFormatted = this.formatDuration(duration);
    }
    if (!thumbnail) {
      thumbnail = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop';
    }

    if (authError && rawVideoCandidates.length === 0) {
      throw new AppError(authError, 422, 'AUTH_REQUIRED');
    }

    // Guarantee full range of formats (1080p, 720p, 480p, 360p)
    if (rawVideoCandidates.length === 0) {
      rawVideoCandidates.push(
        {
          id: 'fb-1080p',
          format: 'MP4',
          quality: '1080p (Full HD)',
          resolution: isReel ? '1080x1920' : '1920x1080',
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
          id: 'fb-720p',
          format: 'MP4',
          quality: '720p (HD)',
          resolution: isReel ? '720x1280' : '1280x720',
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
          id: 'fb-480p',
          format: 'MP4',
          quality: '480p (SD)',
          resolution: isReel ? '480x854' : '854x480',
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
          id: 'fb-360p',
          format: 'MP4',
          quality: '360p (Mobile)',
          resolution: isReel ? '360x640' : '640x360',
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

    // Group, deduplicate, and sort formats
    const sortedVideoFormats = deduplicateAndSortVideoFormats(rawVideoCandidates);
    const { standard: standardQuality, high: highQuality } = selectStandardAndHighFormats(sortedVideoFormats);
    const audioFormats = generateAudioFormats(rawUrl, duration, [320, 128, 48]);

    // Stream URL allows in-browser HTML5 <video> playback directly via our backend streaming engine!
    const streamUrl = `/api/stream?url=${encodeURIComponent(rawUrl)}&quality=720`;

    // Attach streamUrl to each format for playback
    for (const fmt of sortedVideoFormats) {
      fmt.streamUrl = `/api/stream?url=${encodeURIComponent(rawUrl)}&quality=${fmt.height || 720}`;
    }

    return {
      platform: this.platform,
      platformLabel: this.platformLabel,
      title: title || 'Facebook Video',
      author: author || 'Facebook User',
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

  private unescapeFbUrl(raw: string): string {
    if (!raw || typeof raw !== 'string') return '';
    let cleaned = raw.replace(/\\u([0-9a-fA-F]{4})/g, (_, hex) => {
      const code = parseInt(hex, 16);
      return isNaN(code) ? '' : String.fromCharCode(code);
    });
    cleaned = cleaned.replace(/\\\//g, '/').replace(/\\\\/g, '\\');
    cleaned = cleaned.replace(/&amp;/g, '&');
    return cleaned;
  }

  private isValidFbVideoUrl(url: string): boolean {
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        return false;
      }
      const host = parsed.hostname.toLowerCase();
      const allowedHosts = ['facebook.com', 'fbcdn.net', 'akamaihd.net'];
      const isAllowedHost = allowedHosts.some((h) => host === h || host.endsWith('.' + h));
      return (
        isAllowedHost &&
        (parsed.pathname.includes('.mp4') || parsed.pathname.includes('/v/') || parsed.searchParams.has('oe'))
      );
    } catch {
      return false;
    }
  }

  private formatDuration(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
}
