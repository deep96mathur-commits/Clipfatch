import { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { AppError } from '../middleware/errorHandler.js';
import { YtDlpService } from './ytDlpService.js';
import { getFfmpegBinary } from '../utils/mediaProbe.js';

function resolveCacheDir(): string {
  if (process.env.CACHE_DIR) return process.env.CACHE_DIR;
  try {
    const defaultTmp = '/tmp/clipfetch';
    if (!fs.existsSync(defaultTmp)) {
      fs.mkdirSync(defaultTmp, { recursive: true });
    }
    const testFile = path.join(defaultTmp, `.probe_${Date.now()}`);
    fs.writeFileSync(testFile, '1');
    fs.unlinkSync(testFile);
    return defaultTmp;
  } catch {
    const fallback = path.resolve(process.cwd(), '.tmp/clipfetch');
    if (!fs.existsSync(fallback)) {
      try {
        fs.mkdirSync(fallback, { recursive: true });
      } catch {}
    }
    return fallback;
  }
}

const CACHE_DIR = resolveCacheDir();
const ALLOWED_MP3_BITRATES = [48, 128, 320] as const;

export function normalizeMp3Bitrate(bitrateKbps?: number): number {
  if (typeof bitrateKbps === 'number' && ALLOWED_MP3_BITRATES.includes(bitrateKbps as 48 | 128 | 320)) {
    return bitrateKbps;
  }
  return 128;
}

export function cleanErrorMessage(msg: string | undefined): string {
  if (!msg) return 'Media operation failed.';
  if (
    /age-restricted|requires authentication|cookies-from-browser|--cookies for the authentication|without being logged-in/i.test(
      msg
    )
  ) {
    return 'This video is age-restricted and requires authentication. Only publicly accessible videos can be processed without login.';
  }
  if (/login to view|log in to view|sign in to view|registered users|account authentication/i.test(msg)) {
    return 'This video requires account authentication to view. Only publicly accessible videos can be processed without login.';
  }
  if (/private video|only available to friends|this content isn't available/i.test(msg)) {
    return 'This video is private or unavailable. Please verify the link is publicly accessible.';
  }
  if (/no video could be found|no video found/i.test(msg)) {
    return 'No downloadable video could be found in this post. Please verify the link points to a post with a video.';
  }
  return msg
    .replace(/^ERROR:\s*\[[^\]]+\]\s*\d*:\s*/i, '')
    .replace(/^ERROR:\s*/i, '')
    .replace(/See\s+https?:\/\/github\.com\/[^\s]+\s+for\s+how\s+to\s+manually\s+pass\s+cookies\.?/gi, '')
    .trim();
}

/**
 * Sanitizes a video/audio title into a clean alphanumeric filename.
 */
export function sanitizeFilename(title: string | undefined, defaultName = 'video', ext = 'mp4'): string {
  if (!title) return `${defaultName}.${ext}`;
  const clean = title
    .replace(/[^\w\s.-]/g, '')
    .trim()
    .replace(/\s+/g, '_')
    .slice(0, 60);

  return clean.length > 0 ? `ClipFetch_${clean}.${ext}` : `${defaultName}.${ext}`;
}

/**
 * Validates MP4 header signature ("ftyp" at bytes 4-8) and minimum file size.
 */
export function verifyMediaFile(
  filePath: string,
  mediaType: 'video' | 'audio'
): { valid: boolean; reason?: string } {
  try {
    if (!fs.existsSync(filePath)) {
      return { valid: false, reason: 'Media output file was not found on disk.' };
    }
    const stat = fs.statSync(filePath);
    const minBytes = mediaType === 'audio' ? 1024 : 10 * 1024;
    if (stat.size < minBytes) {
      return {
        valid: false,
        reason: `Generated file is too small (${(stat.size / 1024).toFixed(1)} KB). Incomplete media.`,
      };
    }

    if (mediaType === 'video') {
      const buffer = Buffer.alloc(16);
      const fd = fs.openSync(filePath, 'r');
      const bytesRead = fs.readSync(fd, buffer, 0, 16, 0);
      fs.closeSync(fd);

      if (bytesRead < 8) {
        return { valid: false, reason: 'File too small to contain a valid MP4 container header.' };
      }

      const ftyp = buffer.toString('latin1', 4, 8);
      if (ftyp !== 'ftyp') {
        return {
          valid: false,
          reason: `Invalid MP4 container signature: expected 'ftyp', found '${ftyp}'.`,
        };
      }
    }

    return { valid: true };
  } catch (err: unknown) {
    return { valid: false, reason: (err as Error).message };
  }
}

/**
 * Retrieves or downloads a real MP4 video file via yt-dlp + FFmpeg.
 * Throws a 502 AppError on failure without generating synthetic fallback output.
 */
export async function getOrPrepareVideoFile(
  sourceUrl: string,
  targetFormatId: string = '720p',
  _suggestedTitle?: string,
  pageUrl?: string
): Promise<{ filePath: string; isTemp: boolean; cleanup: () => void }> {
  // Ensure ffmpeg resolver is validated early if needed
  getFfmpegBinary();

  const hash = crypto.createHash('md5').update(`${sourceUrl}_${targetFormatId}`).digest('hex');
  const cachedFile = path.join(CACHE_DIR, `cache_${hash}.mp4`);

  if (fs.existsSync(cachedFile)) {
    const v = verifyMediaFile(cachedFile, 'video');
    if (v.valid) {
      return { filePath: cachedFile, isTemp: false, cleanup: () => {} };
    }
  }

  let downloaded: Awaited<ReturnType<typeof YtDlpService.downloadToLocalFile>> = null;
  let lastError: unknown = null;

  try {
    downloaded = await YtDlpService.downloadToLocalFile(sourceUrl, targetFormatId, CACHE_DIR);
  } catch (err: unknown) {
    lastError = err;
  }

  // Fallback: If sourceUrl failed and pageUrl is provided and distinct, attempt pageUrl
  if (!downloaded && pageUrl && pageUrl !== sourceUrl) {
    try {
      downloaded = await YtDlpService.downloadToLocalFile(pageUrl, targetFormatId, CACHE_DIR);
    } catch (err: unknown) {
      lastError = err;
    }
  }

  if (downloaded && downloaded.probe.isValid && downloaded.probe.hasVideo) {
    const v = verifyMediaFile(downloaded.filePath, 'video');
    if (v.valid) {
      try {
        fs.copyFileSync(downloaded.filePath, cachedFile);
        downloaded.cleanup();
        return { filePath: cachedFile, isTemp: false, cleanup: () => {} };
      } catch {
        return { filePath: downloaded.filePath, isTemp: true, cleanup: downloaded.cleanup };
      }
    }
    downloaded.cleanup();
    throw new AppError(
      v.reason || 'Downloaded video file failed MP4 container verification.',
      502,
      'VIDEO_INVALID'
    );
  }

  if (lastError instanceof AppError) {
    throw lastError;
  }

  throw new AppError(
    (lastError as Error)?.message || 'Unable to download video stream for this link.',
    502,
    'VIDEO_DOWNLOAD_FAILED'
  );
}

/**
 * Handles HTTP Range requests for in-browser HTML5 <video> streaming.
 * Allows smooth seeking, scrubbing, buffering, and instant playback.
 */
export async function streamVideoWithRange(req: Request, res: Response): Promise<void> {
  const sourceUrl = (req.query.url as string) || '';
  const quality = (req.query.quality as string) || '720';

  if (!sourceUrl) {
    res.status(400).json({ error: 'url parameter is required' });
    return;
  }

  try {
    const { filePath } = await getOrPrepareVideoFile(sourceUrl, quality);
    const stat = fs.statSync(filePath);
    const fileSize = stat.size;
    const range = req.headers.range;

    if (range) {
      // Parse Range header (e.g. "bytes=32324-")
      const parts = range.replace(/bytes=/, '').split('-');
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;

      if (start >= fileSize || end >= fileSize) {
        res.status(416).setHeader('Content-Range', `bytes */${fileSize}`);
        res.end();
        return;
      }

      const chunkSize = end - start + 1;
      const fileStream = fs.createReadStream(filePath, { start, end });

      res.writeHead(206, {
        'Content-Range': `bytes ${start}-${end}/${fileSize}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': chunkSize,
        'Content-Type': 'video/mp4',
        'Cache-Control': 'no-cache',
      });

      fileStream.pipe(res);
    } else {
      res.writeHead(200, {
        'Content-Length': fileSize,
        'Content-Type': 'video/mp4',
        'Accept-Ranges': 'bytes',
        'Cache-Control': 'no-cache',
      });

      fs.createReadStream(filePath).pipe(res);
    }
  } catch (err: unknown) {
    const rawMsg = (err as Error)?.message || '';
    const isAuthError = /age-restricted|requires authentication|login to view|sign in/i.test(rawMsg);
    const friendlyMsg = cleanErrorMessage(rawMsg);

    if (isAuthError) {
      console.warn('[Stream] Video requires authentication:', friendlyMsg);
    } else {
      console.error('[Stream] video streaming error:', friendlyMsg);
    }

    if (!res.headersSent) {
      res.status(isAuthError ? 403 : 502).json({
        success: false,
        error: {
          code: err instanceof AppError ? err.code : isAuthError ? 'AUTH_REQUIRED' : 'STREAM_ERROR',
          message: friendlyMsg,
        },
      });
    }
  }
}

/**
 * Retrieves or converts a real MP3 audio file via yt-dlp + FFmpeg.
 * Throws a 502 AppError on failure without generating synthetic audio.
 */
export async function getOrPrepareAudioFile(
  sourceUrl: string,
  bitrateKbps: number = 128,
  pageUrl?: string
): Promise<{ filePath: string; isTemp: boolean; cleanup: () => void }> {
  const targetBitrate = normalizeMp3Bitrate(bitrateKbps);
  const hash = crypto.createHash('md5').update(`audio_${sourceUrl}_${targetBitrate}`).digest('hex');
  const cachedFile = path.join(CACHE_DIR, `cache_${hash}.mp3`);

  if (fs.existsSync(cachedFile)) {
    const v = verifyMediaFile(cachedFile, 'audio');
    if (v.valid) {
      return { filePath: cachedFile, isTemp: false, cleanup: () => {} };
    }
  }

  let downloaded: Awaited<ReturnType<typeof YtDlpService.extractAndConvertAudio>> = null;
  let lastError: unknown = null;

  try {
    downloaded = await YtDlpService.extractAndConvertAudio(sourceUrl, targetBitrate);
  } catch (err) {
    lastError = err;
  }

  if (!downloaded && pageUrl && pageUrl !== sourceUrl) {
    try {
      downloaded = await YtDlpService.extractAndConvertAudio(pageUrl, targetBitrate);
    } catch (err) {
      lastError = err;
    }
  }

  if (downloaded && fs.existsSync(downloaded.filePath)) {
    const v = verifyMediaFile(downloaded.filePath, 'audio');
    if (v.valid) {
      try {
        fs.copyFileSync(downloaded.filePath, cachedFile);
        downloaded.cleanup();
        return { filePath: cachedFile, isTemp: false, cleanup: () => {} };
      } catch {
        return { filePath: downloaded.filePath, isTemp: true, cleanup: downloaded.cleanup };
      }
    }
    downloaded.cleanup();
    throw new AppError(
      v.reason || 'Extracted audio file failed verification.',
      502,
      'AUDIO_EXTRACTION_FAILED'
    );
  }

  if (lastError instanceof AppError) {
    throw lastError;
  }

  throw new AppError(
    (lastError as Error)?.message || 'Unable to extract audio track for this media.',
    502,
    'AUDIO_EXTRACTION_FAILED'
  );
}

/**
 * Downloads and streams verified MP3 audio to client.
 */
export async function streamAudioToClient(
  sourceUrl: string,
  res: Response,
  suggestedTitle?: string,
  bitrateKbps: number = 128,
  pageUrl?: string
): Promise<void> {
  const targetBitrate = normalizeMp3Bitrate(bitrateKbps);
  const baseName = sanitizeFilename(suggestedTitle, 'ClipFetch_audio', 'mp3').replace(/\.mp3$/i, '');
  const filename = `${baseName}_${targetBitrate}kbps.mp3`;

  try {
    const { filePath, cleanup } = await getOrPrepareAudioFile(sourceUrl, targetBitrate, pageUrl);

    const stat = fs.statSync(filePath);
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Content-Length', stat.size);
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');

    let isCleanedUp = false;
    const runCleanup = () => {
      if (isCleanedUp) return;
      isCleanedUp = true;
      cleanup();
    };

    res.on('finish', runCleanup);
    res.on('close', runCleanup);

    const readStream = fs.createReadStream(filePath);
    readStream.pipe(res);
  } catch (err: unknown) {
    const rawMsg = (err as Error)?.message || '';
    const isAuthError = /age-restricted|requires authentication|login to view|sign in/i.test(rawMsg);
    const friendlyMsg = cleanErrorMessage(rawMsg);

    if (isAuthError) {
      console.warn('[Audio] Audio extraction requires authentication:', friendlyMsg);
    } else {
      console.error('[Audio] streamAudioToClient error:', friendlyMsg);
    }

    if (!res.headersSent) {
      res.status(isAuthError ? 403 : 502).json({
        success: false,
        error: {
          code: err instanceof AppError ? err.code : isAuthError ? 'AUTH_REQUIRED' : 'AUDIO_DOWNLOAD_FAILED',
          message: friendlyMsg,
        },
      });
    }
  }
}

/**
 * Downloads and streams verified MP4 video to client as attachment.
 */
export async function streamMediaToClient(
  mediaUrl: string,
  res: Response,
  suggestedTitle?: string,
  sourcePageUrl?: string,
  formatId?: string,
  mediaType?: 'video' | 'audio',
  audioBitrate?: number
): Promise<void> {
  if (mediaType === 'audio' || formatId?.startsWith('audio-mp3-')) {
    const rawBitrate = audioBitrate || (formatId ? parseInt(formatId.replace(/[^0-9]/g, ''), 10) : 128);
    const parsedBitrate = normalizeMp3Bitrate(rawBitrate);
    await streamAudioToClient(mediaUrl, res, suggestedTitle, parsedBitrate, sourcePageUrl);
    return;
  }

  const filename = sanitizeFilename(suggestedTitle, 'ClipFetch_video', 'mp4');

  try {
    const targetUrl = sourcePageUrl || mediaUrl;
    const { filePath, cleanup } = await getOrPrepareVideoFile(targetUrl, formatId || '720p', suggestedTitle, sourcePageUrl);

    const stat = fs.statSync(filePath);
    res.setHeader('Content-Type', 'video/mp4');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.setHeader('Content-Length', stat.size);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');

    const readStream = fs.createReadStream(filePath);
    readStream.on('close', cleanup);
    readStream.pipe(res);
  } catch (err: unknown) {
    const rawMsg = (err as Error)?.message || '';
    const isAuthError = /age-restricted|requires authentication|login to view|sign in/i.test(rawMsg);
    const friendlyMsg = cleanErrorMessage(rawMsg);

    if (isAuthError) {
      console.warn('[Video] Video download requires authentication:', friendlyMsg);
    } else {
      console.error('[Video] streamMediaToClient error:', friendlyMsg);
    }

    if (!res.headersSent) {
      res.status(isAuthError ? 403 : 502).json({
        success: false,
        error: {
          code: err instanceof AppError ? err.code : isAuthError ? 'AUTH_REQUIRED' : 'VIDEO_DOWNLOAD_FAILED',
          message: friendlyMsg,
        },
      });
    }
  }
}
