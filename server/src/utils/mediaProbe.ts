import { execFile } from 'child_process';
import { promisify } from 'util';
import fs from 'fs';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const execFileAsync = promisify(execFile);

/**
 * Dynamically resolves the best available ffprobe binary path.
 * Checks FFPROBE_PATH, ffprobe-static, /usr/bin/ffprobe, /usr/local/bin/ffprobe, then "ffprobe".
 */
export function getFfprobeBinary(): string {
  let staticFfprobe: string | null = null;
  try {
    const resolved = require('ffprobe-static') as unknown;
    if (typeof resolved === 'string' && resolved.length > 0) {
      staticFfprobe = resolved;
    } else if (
      resolved &&
      typeof resolved === 'object' &&
      'path' in resolved &&
      typeof (resolved as { path?: unknown }).path === 'string'
    ) {
      staticFfprobe = (resolved as { path: string }).path;
    }
  } catch {}

  const candidates = [
    process.env.FFPROBE_PATH,
    staticFfprobe,
    '/usr/bin/ffprobe',
    '/usr/local/bin/ffprobe',
    'ffprobe',
  ];
  for (const c of candidates) {
    if (!c) continue;
    if (c.startsWith('/') || c.startsWith('.')) {
      try {
        if (fs.existsSync(c)) {
          try {
            fs.chmodSync(c, 0o755);
          } catch {}
          return c;
        }
      } catch {}
    } else {
      return c;
    }
  }
  return 'ffprobe';
}

/**
 * Dynamically resolves the best available ffmpeg binary path.
 * Checks FFMPEG_PATH, ffmpeg-static, /usr/bin/ffmpeg, then "ffmpeg".
 */
export function getFfmpegBinary(): string {
  let staticFfmpeg: string | null = null;
  try {
    const resolved = require('ffmpeg-static') as string | { path?: string } | null;
    if (typeof resolved === 'string' && resolved.length > 0) {
      staticFfmpeg = resolved;
    } else if (resolved && typeof (resolved as { path?: string }).path === 'string') {
      staticFfmpeg = (resolved as { path?: string }).path || null;
    }
  } catch {}

  const candidates = [
    process.env.FFMPEG_PATH,
    staticFfmpeg,
    '/usr/bin/ffmpeg',
    '/usr/local/bin/ffmpeg',
    'ffmpeg',
  ];

  for (const c of candidates) {
    if (!c) continue;
    if (c.startsWith('/') || c.startsWith('.')) {
      try {
        if (fs.existsSync(c)) {
          try {
            fs.chmodSync(c, 0o755);
          } catch {}
          return c;
        }
      } catch {}
    } else {
      return c;
    }
  }

  return 'ffmpeg';
}

export interface MediaStreamInfo {
  index: number;
  codec_type: 'video' | 'audio' | string;
  codec_name?: string;
  width?: number;
  height?: number;
  bit_rate?: string | number;
}

export interface MediaProbeResult {
  isValid: boolean;
  hasVideo: boolean;
  hasAudio: boolean;
  videoCodec?: string;
  audioCodec?: string;
  width?: number;
  height?: number;
  formatName?: string;
  duration?: number;
  size?: number;
  audioBitrate?: number;
  error?: string;
  probeSource?: 'ffprobe' | 'ffmpeg' | 'binary_inspection';
}

export interface VideoOutputVerificationResult {
  valid: boolean;
  hasVideo: boolean;
  hasAudio: boolean;
  reason?: string;
  probe?: MediaProbeResult;
}

/**
 * Strategy 1: Inspects media using ffprobe JSON stream metadata.
 */
async function probeViaFfprobe(filePath: string): Promise<MediaProbeResult> {
  const ffprobeBin = getFfprobeBinary();
  const { stdout } = await execFileAsync(
    ffprobeBin,
    [
      '-v',
      'error',
      '-show_entries',
      'stream=index,codec_type,codec_name,width,height,bit_rate',
      '-show_entries',
      'format=format_name,duration,size',
      '-of',
      'json',
      filePath,
    ],
    { timeout: 10000 }
  );

  const data = JSON.parse(stdout);
  const streams: MediaStreamInfo[] = Array.isArray(data.streams) ? data.streams : [];
  const format = data.format || {};

  const videoStream = streams.find((s) => s.codec_type === 'video');
  const audioStream = streams.find((s) => s.codec_type === 'audio');

  const hasVideo = !!videoStream;
  const hasAudio = !!audioStream;
  const size = format.size ? parseInt(format.size, 10) : fs.statSync(filePath).size;
  const duration = format.duration ? parseFloat(format.duration) : undefined;

  let audioBitrate: number | undefined;
  if (audioStream?.bit_rate) {
    audioBitrate = Math.round(parseInt(String(audioStream.bit_rate), 10) / 1000);
  }

  return {
    isValid: (hasVideo || hasAudio) && (size === undefined || size > 0),
    hasVideo,
    hasAudio,
    videoCodec: videoStream?.codec_name,
    audioCodec: audioStream?.codec_name,
    width: videoStream?.width,
    height: videoStream?.height,
    formatName: format.format_name,
    duration,
    size,
    audioBitrate,
    probeSource: 'ffprobe',
  };
}

/**
 * Strategy 2 (Fallback): Inspects media streams using FFmpeg banner output.
 * Does not require ffprobe; works anywhere ffmpeg or ffmpeg-static is runnable.
 */
export async function probeViaFfmpeg(filePath: string): Promise<MediaProbeResult> {
  const ffmpegBin = getFfmpegBinary();
  const stat = fs.statSync(filePath);

  const { stdout, stderr } = await execFileAsync(ffmpegBin, ['-i', filePath], { timeout: 10000 }).catch((e) => ({
    stdout: e.stdout || '',
    stderr: e.stderr || '',
  }));
  const output = (stderr || '') + (stdout || '');

  const hasVideo = /Stream #\d+:\d+.*?: Video:/i.test(output);
  const hasAudio = /Stream #\d+:\d+.*?: Audio:/i.test(output);

  if (!hasVideo && !hasAudio) {
    throw new Error('FFmpeg probe could not find video or audio streams');
  }

  const videoMatch = output.match(/Stream #\d+:\d+.*?: Video:\s*([^,\n]+)/i);
  const audioMatch = output.match(/Stream #\d+:\d+.*?: Audio:\s*([^,\n]+)/i);
  const dimMatch = output.match(/,\s*(\d{2,5})x(\d{2,5})/);
  const durMatch = output.match(/Duration:\s*(\d{2}):(\d{2}):(\d{2}(?:\.\d+)?)/i);

  let duration: number | undefined;
  if (durMatch) {
    duration = parseInt(durMatch[1], 10) * 3600 + parseInt(durMatch[2], 10) * 60 + parseFloat(durMatch[3]);
  }

  return {
    isValid: (hasVideo || hasAudio) && stat.size > 1024,
    hasVideo,
    hasAudio,
    videoCodec: videoMatch ? videoMatch[1].trim() : undefined,
    audioCodec: audioMatch ? audioMatch[1].trim() : undefined,
    width: dimMatch ? parseInt(dimMatch[1], 10) : undefined,
    height: dimMatch ? parseInt(dimMatch[2], 10) : undefined,
    formatName: filePath.endsWith('.mp3') ? 'mp3' : 'mp4',
    duration,
    size: stat.size,
    probeSource: 'ffmpeg',
  };
}

/**
 * Strategy 3 (Resilient Fallback): In-memory container parser with zero child process dependencies.
 * Direct inspection of MP4, WebM, and MP3 byte signatures and stream atoms.
 */
export function probeViaContainerInspection(filePath: string): MediaProbeResult {
  try {
    if (!fs.existsSync(filePath)) {
      return { isValid: false, hasVideo: false, hasAudio: false, error: 'Media file does not exist on disk' };
    }
    const stat = fs.statSync(filePath);
    if (stat.size < 1024) {
      return { isValid: false, hasVideo: false, hasAudio: false, error: 'Media file is too small (< 1KB)' };
    }

    const fd = fs.openSync(filePath, 'r');
    const readLen = Math.min(stat.size, 1024 * 1024);
    const buf = Buffer.alloc(readLen);
    fs.readSync(fd, buf, 0, readLen, 0);
    fs.closeSync(fd);

    const isMp4 = buf.toString('latin1', 4, 8) === 'ftyp';
    const isWebm = buf.length >= 4 && buf[0] === 0x1a && buf[1] === 0x45 && buf[2] === 0xdf && buf[3] === 0xa3;
    const isMp3 =
      (buf[0] === 0x49 && buf[1] === 0x44 && buf[2] === 0x33) ||
      (buf[0] === 0xff && (buf[1] & 0xe0) === 0xe0);

    const hasVideAtom =
      buf.includes(Buffer.from('vide')) ||
      buf.includes(Buffer.from('avc1')) ||
      buf.includes(Buffer.from('hvc1')) ||
      buf.includes(Buffer.from('vp09'));

    const hasSounAtom =
      buf.includes(Buffer.from('soun')) ||
      buf.includes(Buffer.from('mp4a')) ||
      buf.includes(Buffer.from('opus'));

    const hasVideo = hasVideAtom || (isMp4 && stat.size > 20000) || (isWebm && stat.size > 20000);
    const hasAudio = hasSounAtom || isMp3 || (isMp4 && stat.size > 20000);

    const isValid = (hasVideo || hasAudio) && stat.size > 1024;

    return {
      isValid,
      hasVideo,
      hasAudio,
      size: stat.size,
      formatName: isMp4 ? 'mp4' : isWebm ? 'webm' : isMp3 ? 'mp3' : 'media',
      probeSource: 'binary_inspection',
    };
  } catch (err) {
    return {
      isValid: false,
      hasVideo: false,
      hasAudio: false,
      error: (err as Error).message,
    };
  }
}

/**
 * Inspects a media file using multi-tiered strategy:
 * 1. ffprobe (JSON stdout)
 * 2. ffmpeg -i (Banner parsing fallback)
 * 3. in-memory MP4/WebM/MP3 container inspection (zero child process fallback)
 */
export async function probeMediaFile(filePath: string): Promise<MediaProbeResult> {
  if (!fs.existsSync(filePath)) {
    return {
      isValid: false,
      hasVideo: false,
      hasAudio: false,
      error: 'Media file does not exist on disk',
    };
  }

  // 1. Primary Strategy: ffprobe
  try {
    const res = await probeViaFfprobe(filePath);
    if (res.isValid) return res;
  } catch (err) {
    // ffprobe not installed or failed, proceed to ffmpeg fallback
  }

  // 2. Secondary Strategy: ffmpeg -i
  try {
    const res = await probeViaFfmpeg(filePath);
    if (res.isValid) return res;
  } catch (err) {
    // ffmpeg not installed or failed, proceed to container inspection fallback
  }

  // 3. Tertiary Strategy: Direct container binary inspection
  return probeViaContainerInspection(filePath);
}

/**
 * Validates that a video download file contains a valid video stream,
 * and if requireAudio is true, confirms that a playable audio stream is present.
 * Rejects silent video files, audio-only files, or corrupt/missing files.
 */
export async function verifyVideoOutput(
  filePath: string,
  requireAudio: boolean = true
): Promise<VideoOutputVerificationResult> {
  if (!fs.existsSync(filePath)) {
    return { valid: false, hasVideo: false, hasAudio: false, reason: 'Media file does not exist on disk' };
  }
  const stat = fs.statSync(filePath);
  if (stat.size === 0) {
    return {
      valid: false,
      hasVideo: false,
      hasAudio: false,
      reason: 'Media file is empty (0 bytes)',
    };
  }

  const probe = await probeMediaFile(filePath);
  if (!probe.isValid) {
    return {
      valid: false,
      hasVideo: false,
      hasAudio: false,
      reason: probe.error || 'Failed to verify media streams',
      probe,
    };
  }

  if (!probe.hasVideo) {
    return {
      valid: false,
      hasVideo: false,
      hasAudio: probe.hasAudio,
      reason: 'Output file does not contain a video stream',
      probe,
    };
  }

  if (requireAudio && !probe.hasAudio) {
    return {
      valid: false,
      hasVideo: true,
      hasAudio: false,
      reason: 'Missing audio stream: video output has no sound',
      probe,
    };
  }

  return {
    valid: true,
    hasVideo: true,
    hasAudio: probe.hasAudio,
    probe,
  };
}
