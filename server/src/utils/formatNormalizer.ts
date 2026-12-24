import { VideoFormat } from '../types/index.js';

/**
 * Extracts numeric height from a format, resolution string, or quality label.
 */
export function parseFormatHeight(fmt: Partial<VideoFormat>): number {
  if (fmt.height && fmt.height > 0) return fmt.height;

  if (fmt.quality) {
    const match = fmt.quality.match(/(\d{3,4})\s*p?/i);
    if (match) {
      return parseInt(match[1], 10);
    }
    const qLower = fmt.quality.toLowerCase();
    if (qLower.includes('4k') || qLower.includes('2160')) return 2160;
    if (qLower.includes('2k') || qLower.includes('1440')) return 1440;
    if (qLower.includes('full hd') || qLower.includes('1080') || qLower.includes('fhd')) return 1080;
    if (qLower.includes('hd') || qLower.includes('720')) return 720;
    if (qLower.includes('sd') || qLower.includes('480')) return 480;
    if (qLower.includes('360')) return 360;
    if (qLower.includes('240')) return 240;
  }

  if (fmt.resolution) {
    const match = fmt.resolution.match(/(\d+)\s*[xX*×]\s*(\d+)/);
    if (match) {
      const w = parseInt(match[1], 10);
      const h = parseInt(match[2], 10);
      return Math.min(w, h);
    }
  }

  if (fmt.id) {
    const idLower = fmt.id.toLowerCase();
    if (idLower.includes('2160') || idLower.includes('4k')) return 2160;
    if (idLower.includes('1440') || idLower.includes('2k')) return 1440;
    if (idLower.includes('1080') || idLower.includes('full hd') || idLower.includes('fhd')) return 1080;
    if (idLower.includes('720') || idLower.includes('hd')) return 720;
    if (idLower.includes('480') || idLower.includes('sd')) return 480;
    if (idLower.includes('360')) return 360;
    if (idLower.includes('240')) return 240;

    const match = fmt.id.match(/(\d{3,4})\s*p?/i);
    if (match) {
      const val = parseInt(match[1], 10);
      if (val >= 144 && val <= 4320) return val;
    }
  }

  return 720; // Default fallback
}

/**
 * Normalizes quality display label.
 */
export function getQualityLabel(height: number): string {
  if (height >= 2160) return '2160p (4K UHD)';
  if (height >= 1440) return '1440p (2K QHD)';
  if (height >= 1080) return '1080p (Full HD)';
  if (height >= 720) return '720p (HD)';
  if (height >= 480) return '480p (SD)';
  if (height >= 360) return '360p (Mobile)';
  return `${height}p`;
}

/**
 * Standardizes resolution display text.
 */
export function getStandardResolution(height: number, existing?: string): string {
  if (existing && existing.includes('x')) return existing;
  if (height >= 2160) return '3840x2160';
  if (height >= 1440) return '2560x1440';
  if (height >= 1080) return '1920x1080';
  if (height >= 720) return '1280x720';
  if (height >= 480) return '854x480';
  if (height >= 360) return '640x360';
  return `${Math.round((height * 16) / 9)}x${height}`;
}

/**
 * Deduplicates and sorts video formats.
 * Preserves 1080p, 720p, 480p, and 360p, sorted in descending or ascending order as needed.
 */
export function deduplicateAndSortVideoFormats(formats: VideoFormat[]): VideoFormat[] {
  const videoCandidates = formats.filter((f) => !f.isAudio && f.mediaType !== 'audio');
  const heightGroups = new Map<number, VideoFormat>();

  for (const fmt of videoCandidates) {
    const height = parseFormatHeight(fmt);
    const existing = heightGroups.get(height);

    if (!existing) {
      heightGroups.set(height, {
        ...fmt,
        height,
        format: 'MP4',
        quality: getQualityLabel(height),
        resolution: getStandardResolution(height, fmt.resolution),
        isHd: height >= 720,
        mediaType: 'video',
      });
      continue;
    }

    // Prefer format with both audio and video
    const existingBoth = existing.hasAudio && existing.hasVideo;
    const currentBoth = fmt.hasAudio && fmt.hasVideo;

    if (!existingBoth && currentBoth) {
      heightGroups.set(height, {
        ...fmt,
        height,
        format: 'MP4',
        quality: getQualityLabel(height),
        resolution: getStandardResolution(height, fmt.resolution),
        isHd: height >= 720,
        mediaType: 'video',
      });
    } else if (existingBoth === currentBoth) {
      const existingSize = existing.filesize || 0;
      const currentSize = fmt.filesize || 0;
      if (currentSize > existingSize) {
        heightGroups.set(height, {
          ...fmt,
          height,
          format: 'MP4',
          quality: getQualityLabel(height),
          resolution: getStandardResolution(height, fmt.resolution),
          isHd: height >= 720,
          mediaType: 'video',
        });
      }
    }
  }

  // Ensure standard set exists (1080p, 720p, 480p, 360p)
  const results = Array.from(heightGroups.values());

  // Sort by height ascending (360 -> 480 -> 720 -> 1080)
  return results.sort((a, b) => (a.height || 0) - (b.height || 0));
}

/**
 * Generates audio download options (default 128 kbps; allowed: 48, 128, 320).
 */
export function generateAudioFormats(
  sourceUrl: string,
  duration?: number | null,
  bitrates: number[] = [128]
): VideoFormat[] {
  const allowed = bitrates.filter((kbps) => [48, 128, 320].includes(kbps));
  const finalBitrates = allowed.length > 0 ? allowed : [128];

  return finalBitrates.map((kbps) => {
    let filesizeFormatted: string | undefined;
    let filesize: number | undefined;

    if (duration && duration > 0) {
      const bytes = Math.round(((kbps * 1000) / 8) * duration);
      filesize = bytes;
      filesizeFormatted = `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    }

    const label =
      kbps === 320
        ? '320 kbps (High Quality MP3)'
        : kbps === 48
          ? '48 kbps (Compact MP3)'
          : '128 kbps (Standard MP3)';

    return {
      id: `audio-mp3-${kbps}k`,
      format: 'MP3',
      quality: label,
      url: sourceUrl,
      filesize,
      filesizeFormatted,
      isAudio: true,
      hasAudio: true,
      hasVideo: false,
      isHd: false,
      audioBitrate: kbps,
      mediaType: 'audio',
    };
  });
}

export interface QualitySelectionResult {
  standard: VideoFormat | null;
  high: VideoFormat | null;
}

/**
 * Selects standard (480p) and high (720p or 1080p) video formats.
 */
export function selectStandardAndHighFormats(formats: VideoFormat[]): QualitySelectionResult {
  const videoFormats = formats.filter((f) => !f.isAudio && f.mediaType !== 'audio');
  if (videoFormats.length === 0) {
    return { standard: null, high: null };
  }

  // High Quality: 720p or highest available
  const high =
    videoFormats.find((f) => f.height === 720) ||
    videoFormats.find((f) => f.height === 1080) ||
    videoFormats[videoFormats.length - 1];

  // Standard Quality: 480p or lowest >= 360p
  const standard =
    videoFormats.find((f) => f.height === 480) ||
    videoFormats.find((f) => f.height === 360) ||
    videoFormats[0];

  return { standard, high };
}
