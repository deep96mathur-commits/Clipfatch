import { validateAndClassifyUrl } from '../utils/ssrfGuard.js';
import { adapterRegistry } from './adapters/AdapterRegistry.js';
import { VideoInfoResult } from '../types/index.js';
import { AppError } from '../middleware/errorHandler.js';

interface CacheEntry {
  data: VideoInfoResult;
  cachedAt: number;
  ttl: number;
}

const videoInfoCache = new Map<string, CacheEntry>();

export function getCachedVideoInfo(url: string): VideoInfoResult | null {
  const entry = videoInfoCache.get(url);
  if (!entry) return null;
  if (Date.now() - entry.cachedAt > entry.ttl) {
    videoInfoCache.delete(url);
    return null;
  }
  // Deep clone for isolation
  return JSON.parse(JSON.stringify(entry.data));
}

export function setCachedVideoInfo(url: string, data: VideoInfoResult, ttlMs: number = 10 * 60 * 1000): void {
  videoInfoCache.set(url, {
    data: JSON.parse(JSON.stringify(data)),
    cachedAt: Date.now(),
    ttl: ttlMs,
  });
}

export function clearVideoInfoCache(): void {
  videoInfoCache.clear();
}

export async function processVideoInfo(rawUrl: string): Promise<VideoInfoResult> {
  const cached = getCachedVideoInfo(rawUrl);
  if (cached) {
    return cached;
  }

  const validation = await validateAndClassifyUrl(rawUrl);

  if (!validation.safe) {
    throw new AppError(
      validation.error || 'The submitted URL is not supported or failed security validation',
      400,
      'INVALID_URL'
    );
  }

  const adapter = adapterRegistry.getAdapter(validation.parsedUrl);

  try {
    const info = await adapter.getVideoInfo(rawUrl, validation.parsedUrl);
    if (info && info.title && info.title.length > 190) {
      info.title = info.title.slice(0, 187) + '...';
    }
    setCachedVideoInfo(rawUrl, info);
    return info;
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    const msg = (err as Error)?.message || '';
    if (/sign in to confirm your age|confirm your age|age-restricted/i.test(msg)) {
      throw new AppError(
        'This video is age-restricted and requires authentication. Only publicly accessible videos can be processed without login.',
        422,
        'AUTH_REQUIRED'
      );
    }
    console.warn('[VideoService] extraction warning:', msg);
    throw new AppError(
      'Unable to retrieve video information. The video may be private, deleted, or require login.',
      422,
      'RETRIEVAL_FAILED'
    );
  }
}
