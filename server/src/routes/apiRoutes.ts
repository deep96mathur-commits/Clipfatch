import { Router, Request, Response, NextFunction } from 'express';
import crypto from 'crypto';
import fs from 'fs';
import {
  videoInfoSchema,
  videoDownloadSchema,
  videoInfoQuerySchema,
  downloadQuerySchema,
  videoStreamQuerySchema,
} from '../validators/videoValidator.js';
import { processVideoInfo } from '../services/videoService.js';
import {
  streamMediaToClient,
  streamAudioToClient,
  streamVideoWithRange,
  sanitizeFilename,
  getOrPrepareVideoFile,
  getOrPrepareAudioFile,
  normalizeMp3Bitrate,
} from '../services/downloadService.js';
import { YtDlpService } from '../services/ytDlpService.js';
import { getFfmpegBinary, getFfprobeBinary } from '../utils/mediaProbe.js';
import { AppError } from '../middleware/errorHandler.js';

export const apiRouter = Router();

// In-memory store for secure, short-lived download tokens (30-minute TTL)
interface DownloadTicket {
  id: string;
  url: string;
  pageUrl: string;
  formatId?: string;
  mediaType: 'video' | 'audio';
  audioBitrate?: number;
  title?: string;
  filename: string;
  readyFilePath?: string;
  filesize?: number;
  stage?: string;
  stageLabel?: string;
  createdAt: number;
}

export const ticketStore = new Map<string, DownloadTicket>();

// Periodic cleanup of expired tickets
setInterval(() => {
  const now = Date.now();
  for (const [id, ticket] of ticketStore.entries()) {
    if (now - ticket.createdAt > 30 * 60 * 1000) {
      ticketStore.delete(id);
    }
  }
}, 60 * 1000).unref();

function checkBinary(paths: string[]): boolean {
  for (const p of paths) {
    if (fs.existsSync(p)) return true;
  }
  return false;
}

// GET /api/health - Dependency checks and operational status
apiRouter.get('/health', (_req: Request, res: Response) => {
  const ffmpegBin = getFfmpegBinary();
  const ffprobeBin = getFfprobeBinary();
  const hasFfmpeg = ffmpegBin === 'ffmpeg' ? true : checkBinary([ffmpegBin]);
  const hasFfprobe = ffprobeBin === 'ffprobe' ? true : checkBinary([ffprobeBin]);
  let hasYtDlp = false;
  try {
    YtDlpService.getBinaryPath();
    hasYtDlp = true;
  } catch {
    hasYtDlp = false;
  }

  return res.json({
    success: true,
    data: {
      status: 'operational',
      version: '2.0.0',
      service: 'ClipFatch Video Output Engine',
      timestamp: new Date().toISOString(),
      supportedPlatforms: ['facebook', 'instagram', 'youtube', 'tiktok', 'twitter', 'reddit', 'vimeo', 'direct'],
      dependencies: {
        ffmpeg: hasFfmpeg,
        ffprobe: hasFfprobe,
        ytdlp: hasYtDlp,
      },
      features: ['video_streaming', 'range_requests', 'hd_download', 'mp3_extraction', 'ffmpeg_muxing'],
      uptimeSeconds: Math.floor(process.uptime()),
    },
  });
});

// GET /api/stream & /api/video/stream - Range request streaming for HTML5 <video> elements
const handleStreamRequest = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // Check for array query params (repeated parameters)
    if (Array.isArray(req.query.url) || Array.isArray(req.query.pageUrl) || Array.isArray(req.query.audioBitrate)) {
      return res.status(400).json({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Repeated query parameters are not permitted.' },
      });
    }

    const rawUrl = (req.query.url as string) || (req.query.pageUrl as string);
    if (!rawUrl || typeof rawUrl !== 'string') {
      return res.status(400).json({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'url or pageUrl parameter is required.' },
      });
    }

    if (req.query.audioBitrate) {
      const parsedBitrate = Number(req.query.audioBitrate);
      if (isNaN(parsedBitrate) || parsedBitrate <= 0) {
        return res.status(400).json({
          success: false,
          error: { code: 'VALIDATION_ERROR', message: 'audioBitrate must be a positive number.' },
        });
      }
    }

    // Validate formatId if passed
    if (req.query.formatId) {
      const fid = String(req.query.formatId);
      const validFormatPatterns = /^(1080p?|720p?|480p?|360p?|hd|sd|standard|high|audio-mp3-\d+k?|best)$/i;
      if (!validFormatPatterns.test(fid)) {
        return res.status(400).json({
          success: false,
          error: { code: 'INVALID_FORMAT', message: 'Requested formatId is not available for this video.' },
        });
      }
    }

    await streamVideoWithRange(req, res);
  } catch (err) {
    next(err);
  }
};

apiRouter.get('/stream', handleStreamRequest);
apiRouter.get('/video/stream', handleStreamRequest);

// POST /api/analyze & /api/video-info - Standard API endpoint for link analysis
apiRouter.post(['/analyze', '/video-info'], async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validated = videoInfoSchema.parse(req.body);
    const videoData = await processVideoInfo(validated.url);

    return res.json({
      success: true,
      platform: videoData.platform,
      platformLabel: videoData.platformLabel,
      title: videoData.title,
      author: videoData.author,
      thumbnail: videoData.thumbnail,
      duration: videoData.duration,
      durationFormatted: videoData.durationFormatted,
      streamUrl: videoData.streamUrl,
      aspectRatio: videoData.aspectRatio || '16:9',
      standardQuality: videoData.standardQuality,
      highQuality: videoData.highQuality,
      formats: videoData.formats,
      audioFormats: videoData.audioFormats || [],
      downloadAvailable: videoData.downloadAvailable,
      message: videoData.message,
      data: videoData,
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/info - YouTube & media info endpoint
apiRouter.get('/info', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validated = videoInfoQuerySchema.parse(req.query);
    const videoData = await processVideoInfo(validated.url);

    return res.json({
      id: videoData.id,
      title: videoData.title,
      channel: videoData.author,
      duration: videoData.duration,
      thumbnail: videoData.thumbnail,
      streamUrl: videoData.streamUrl,
      aspectRatio: videoData.aspectRatio,
      success: true,
      platform: videoData.platform,
      platformLabel: videoData.platformLabel,
      formats: videoData.formats,
      data: videoData,
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/info
apiRouter.post('/info', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const rawUrl =
      typeof req.body?.url === 'string'
        ? req.body.url
        : typeof req.query?.url === 'string'
          ? req.query.url
          : undefined;

    const validated = videoInfoSchema.parse({ url: rawUrl });
    const videoData = await processVideoInfo(validated.url);

    return res.json({
      url: validated.url,
      title: videoData.title,
      uploader: videoData.author || null,
      thumbnail: videoData.thumbnail || null,
      duration: videoData.duration || null,
      streamUrl: videoData.streamUrl,
      aspectRatio: videoData.aspectRatio,
      formats: videoData.formats,
      data: videoData,
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/download - Download preparation ticket generator
apiRouter.post('/download', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validated = videoDownloadSchema.parse(req.body);

    const effectiveFormatId = validated.formatId || validated.format_id || '720p';
    const effectiveMediaType: 'video' | 'audio' =
      validated.mediaType ||
      validated.type ||
      (effectiveFormatId?.startsWith('audio-mp3-') ? 'audio' : 'video');

    const rawBitrate =
      validated.audioBitrate ||
      validated.bitrate ||
      (effectiveFormatId ? parseInt(effectiveFormatId.replace(/[^0-9]/g, ''), 10) : 128);
    const effectiveBitrate = normalizeMp3Bitrate(rawBitrate);

    const isAudio = effectiveMediaType === 'audio';
    const ext = isAudio ? 'mp3' : 'mp4';
    const filename = sanitizeFilename(validated.title, 'ClipFetch_media', ext);
    const targetUrl = validated.targetMediaUrl || validated.url;

    // PRE-PREPARE AND VERIFY MEDIA FILE ON DISK
    // This ensures that when the browser requests the download file, it receives HTTP 200
    // and begins binary downloading instantly (< 5ms) without proxy timeouts (504) or corrupted 10KB files.
    let readyFilePath: string;
    if (isAudio) {
      const audioResult = await getOrPrepareAudioFile(targetUrl, effectiveBitrate, validated.url);
      readyFilePath = audioResult.filePath;
    } else {
      const videoResult = await getOrPrepareVideoFile(targetUrl, effectiveFormatId, validated.title, validated.url);
      readyFilePath = videoResult.filePath;
    }

    const stat = fs.statSync(readyFilePath);

    const ticketId = crypto.randomUUID();
    ticketStore.set(ticketId, {
      id: ticketId,
      url: targetUrl,
      pageUrl: validated.url,
      formatId: effectiveFormatId,
      mediaType: effectiveMediaType,
      audioBitrate: effectiveBitrate,
      title: validated.title,
      filename,
      readyFilePath,
      filesize: stat.size,
      createdAt: Date.now(),
    });

    const downloadEndpoint = `/api/download-file/${ticketId}`;
    return res.json({
      success: true,
      download_id: ticketId,
      downloadUrl: downloadEndpoint,
      filename,
      filesize: stat.size,
      data: {
        downloadUrl: downloadEndpoint,
        directUrl: targetUrl,
        filename,
        download_id: ticketId,
        filesize: stat.size,
      },
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/download-file/:download_id - Tokenized file download endpoint
apiRouter.get('/download-file/:download_id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const downloadId = req.params.download_id;
    const ticket = ticketStore.get(downloadId);

    if (!ticket) {
      throw new AppError('The download link has expired or is invalid. Please generate a new download.', 404, 'TICKET_NOT_FOUND');
    }

    // Fast-path: Ready file is verified and cached on disk
    if (ticket.readyFilePath && fs.existsSync(ticket.readyFilePath)) {
      const stat = fs.statSync(ticket.readyFilePath);
      const contentType = ticket.mediaType === 'audio' ? 'audio/mpeg' : 'video/mp4';

      res.setHeader('Content-Type', contentType);
      res.setHeader('Content-Length', stat.size);
      res.setHeader('Content-Disposition', `attachment; filename="${ticket.filename}"`);
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');

      const stream = fs.createReadStream(ticket.readyFilePath);
      stream.pipe(res);
      return;
    }

    // Fallback: If readyFilePath was cleaned up, regenerate on-the-fly
    if (ticket.mediaType === 'audio') {
      await streamAudioToClient(
        ticket.url,
        res,
        ticket.title,
        normalizeMp3Bitrate(ticket.audioBitrate),
        ticket.pageUrl
      );
      return;
    }

    await streamMediaToClient(
      ticket.url,
      res,
      ticket.title,
      ticket.pageUrl,
      ticket.formatId || '720p',
      'video'
    );
  } catch (err) {
    next(err);
  }
});

// HEAD /api/download - Lightweight header check endpoint
apiRouter.head('/download', (req: Request, res: Response) => {
  const rawType = Array.isArray(req.query.type) ? req.query.type[0] : req.query.type;
  const type = rawType === 'audio' ? 'audio' : 'video';
  res.setHeader('Content-Type', type === 'audio' ? 'audio/mpeg' : 'video/mp4');
  res.setHeader('Content-Disposition', `attachment; filename="ClipFetch_${type === 'audio' ? 'audio.mp3' : 'media.mp4'}"`);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  return res.status(200).end();
});

// GET /api/download - Direct streaming download query endpoint
apiRouter.get('/download', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validated = downloadQuerySchema.parse(req.query);
    const rawUrl = validated.url;
    const type = validated.type;
    const quality = validated.quality;
    const title = validated.title;

    if (type === 'audio') {
      const parsedQ = quality ? parseInt(quality.replace(/[^0-9]/g, ''), 10) : 128;
      await streamAudioToClient(rawUrl, res, title, normalizeMp3Bitrate(parsedQ), rawUrl);
      return;
    }

    let formatId = '720p';
    if (quality === '1080' || quality === '1080p') formatId = '1080p';
    else if (quality === 'standard' || quality === 'sd' || quality === '480') formatId = '480p';
    else if (quality === '360') formatId = '360p';

    await streamMediaToClient(rawUrl, res, title, rawUrl, formatId, 'video');
  } catch (err) {
    next(err);
  }
});

// GET /api/check - Lightweight health and probe check
apiRouter.all('/check', (_req: Request, res: Response) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  return res.status(200).json({ status: 'ok', time: Date.now() });
});
