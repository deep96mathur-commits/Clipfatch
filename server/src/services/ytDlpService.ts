import { spawn, execFile } from 'child_process';
import { promisify } from 'util';
import fs from 'fs';
import path from 'path';
import { VideoFormat } from '../types/index.js';
import { deduplicateAndSortVideoFormats } from '../utils/formatNormalizer.js';
import { probeMediaFile, MediaProbeResult, getFfmpegBinary } from '../utils/mediaProbe.js';
import { AppError } from '../middleware/errorHandler.js';

const execFileAsync = promisify(execFile);

export interface YtDlpFormatRaw {
  format_id: string;
  format_note?: string;
  format?: string;
  protocol?: string;
  ext: string;
  resolution?: string;
  width?: number;
  height?: number;
  vcodec?: string;
  acodec?: string;
  filesize?: number;
  filesize_approx?: number;
  url?: string;
  tbr?: number;
  fps?: number;
}

export interface YtDlpExtractionResult {
  id?: string;
  title?: string;
  description?: string;
  uploader?: string;
  thumbnail?: string;
  duration?: number;
  formats: VideoFormat[];
  isAuthRequired?: boolean;
  isPrivate?: boolean;
  errorMessage?: string;
}

export interface LoggedProcessResult {
  code: number | null;
  durationMs: number;
  stdout: string;
  stderr: string;
  last20StderrLines: string;
}

export function getYtDlpEnv(): NodeJS.ProcessEnv {
  const localTmpDir = path.resolve(process.cwd(), '.tmp');
  if (!fs.existsSync(localTmpDir)) {
    try {
      fs.mkdirSync(localTmpDir, { recursive: true });
    } catch {}
  }
  return {
    ...process.env,
    TMPDIR: localTmpDir,
    TEMP: localTmpDir,
    TMP: localTmpDir,
    PYTHONWARNINGS: 'ignore',
  };
}

export function runLoggedProcess(
  toolName: 'yt-dlp' | 'ffmpeg',
  binaryPath: string,
  args: string[],
  timeoutMs = 60000
): Promise<LoggedProcessResult> {
  return new Promise((resolve) => {
    console.log(`[Audio ${toolName}] Arguments:`, args);
    const startTime = Date.now();

    const proc = spawn(binaryPath, args, {
      env: getYtDlpEnv(),
    });

    let stdout = '';
    let stderr = '';
    let isResolved = false;

    const timer = setTimeout(() => {
      try {
        proc.kill('SIGKILL');
      } catch {}
    }, timeoutMs);

    proc.stdout?.on('data', (chunk) => {
      stdout += chunk.toString();
    });

    proc.stderr?.on('data', (chunk) => {
      stderr += chunk.toString();
    });

    proc.on('close', (code) => {
      if (isResolved) return;
      isResolved = true;
      clearTimeout(timer);

      const durationMs = Date.now() - startTime;
      console.log(`[Audio ${toolName}] Exit code:`, code);
      console.log(`[Audio ${toolName}] Duration in milliseconds: ${durationMs}ms`);

      const lines = stderr.trim().split('\n');
      const last20StderrLines = lines.slice(-20).join('\n');

      if (code !== 0) {
        console.log(`[Audio ${toolName}] Last 20 lines of stderr on failure:\n${last20StderrLines}`);

        const isMmapError =
          stderr.includes('failed to map segment') ||
          stderr.includes('error while loading shared libraries');
        const zipPath = path.resolve(process.cwd(), 'bin/yt-dlp-zip');
        if (toolName === 'yt-dlp' && isMmapError && binaryPath !== 'python3' && fs.existsSync(zipPath)) {
          console.warn('[yt-dlp runLoggedProcess] PyInstaller shared library blocked by OS; retrying via python3 zipapp...');
          runLoggedProcess('yt-dlp', 'python3', [zipPath, ...args], timeoutMs).then(resolve);
          return;
        }
      }

      resolve({
        code,
        durationMs,
        stdout,
        stderr,
        last20StderrLines,
      });
    });

    proc.on('error', (err) => {
      if (isResolved) return;
      isResolved = true;
      clearTimeout(timer);

      const durationMs = Date.now() - startTime;
      console.log(`[Audio ${toolName}] Process error:`, err.message);
      console.log(`[Audio ${toolName}] Exit code: -1`);
      console.log(`[Audio ${toolName}] Duration in milliseconds: ${durationMs}ms`);

      const last20StderrLines = `Process failed to spawn: ${err.message}`;
      console.log(`[Audio ${toolName}] Last 20 lines of stderr on failure:\n${last20StderrLines}`);

      resolve({
        code: -1,
        durationMs,
        stdout,
        stderr: err.message,
        last20StderrLines,
      });
    });
  });
}

export class YtDlpService {
  private static findCommandInPath(command: string): string | null {
    const pathEnv = process.env.PATH || '';
    for (const dir of pathEnv.split(path.delimiter)) {
      if (!dir) continue;
      const fullPath = path.join(dir, command);
      try {
        if (fs.existsSync(fullPath) && fs.statSync(fullPath).isFile()) {
          return fullPath;
        }
      } catch {}
    }
    return null;
  }

  /**
   * Discovers the best available yt-dlp binary path.
   * Order: process.env.YTDLP_PATH, bin/yt-dlp, /usr/local/bin/yt-dlp, then "yt-dlp".
   */
  public static getBinaryPath(): string {
    const candidates = [
      process.env.YTDLP_PATH,
      path.resolve(process.cwd(), 'bin/yt-dlp'),
      '/usr/local/bin/yt-dlp',
      'yt-dlp',
    ];

    for (const cand of candidates) {
      if (!cand) continue;
      if (cand.includes('/') || cand.includes('\\') || cand.startsWith('.')) {
        try {
          if (fs.existsSync(cand) && fs.statSync(cand).isFile()) {
            try {
              fs.chmodSync(cand, 0o755);
            } catch {}
            return cand;
          }
        } catch {}
      } else {
        const resolved = this.findCommandInPath(cand);
        if (resolved) {
          return cand;
        }
      }
    }

    throw new AppError(
      'yt-dlp binary is missing. Checked YTDLP_PATH, bin/yt-dlp, /usr/local/bin/yt-dlp, and system PATH. Please run "node scripts/get-ytdlp.mjs" to install it.',
      502,
      'YTDLP_MISSING'
    );
  }

  /**
   * Checks if yt-dlp is available in the environment.
   */
  public static async isAvailable(): Promise<boolean> {
    return new Promise((resolve) => {
      let binary: string;
      try {
        binary = this.getBinaryPath();
      } catch {
        resolve(false);
        return;
      }
      const proc = spawn(binary, ['--version'], { env: getYtDlpEnv() });
      let stderr = '';
      proc.stderr?.on('data', (d) => { stderr += d.toString(); });
      proc.on('error', () => resolve(false));
      proc.on('close', (code) => {
        if (code === 0) return resolve(true);
        if (stderr.includes('failed to map segment') || stderr.includes('error while loading shared libraries')) {
          const zipPath = path.resolve(process.cwd(), 'bin/yt-dlp-zip');
          if (fs.existsSync(zipPath)) {
            const pyProc = spawn('python3', [zipPath, '--version'], { env: getYtDlpEnv() });
            pyProc.on('close', (pyCode) => resolve(pyCode === 0));
            pyProc.on('error', () => resolve(false));
            return;
          }
        }
        resolve(false);
      });
    });
  }

  /**
   * Discovers platform-optimized extractor arguments for yt-dlp.
   */
  public static getExtractorArgs(url: string): string[] {
    const args: string[] = [];
    const lower = url.toLowerCase();
    if (lower.includes('twitter.com') || lower.includes('x.com') || lower.includes('t.co')) {
      args.push('--extractor-args', 'twitter:api=syndication');
    } else if (lower.includes('instagram.com') || lower.includes('instagr.am')) {
      args.push('--extractor-args', 'instagram:app_id=936619743392459');
    } else if (lower.includes('youtube.com') || lower.includes('youtu.be')) {
      args.push('--extractor-args', 'youtube:player_client=tv_samsung,visionos,android,mweb,web');
    }
    return args;
  }

  /**
   * Discovers common flags for yt-dlp, such as JavaScript runtime, cookies, and proxy.
   */
  public static getCommonArgs(): string[] {
    const common: string[] = [];

    // Provide modern browser User-Agent and headers to prevent automated request blocking
    common.push(
      '--user-agent',
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
    );
    common.push('--add-header', 'Accept-Language:en-US,en;q=0.9');
    common.push('--add-header', 'Sec-Fetch-Mode:navigate');

    // Provide node runtime for YouTube JS challenges if available
    if (process.execPath && fs.existsSync(process.execPath)) {
      common.push('--js-runtimes', `node:${process.execPath}`);
    }

    // Cookie support: check inline env string first, then standard file paths
    const cookieText =
      process.env.YTDL_COOKIES ||
      process.env.COOKIES_CONTENT ||
      process.env.COOKIES ||
      process.env.FACEBOOK_COOKIES;

    let resolvedCookiePath: string | null = null;

    if (cookieText && typeof cookieText === 'string' && cookieText.trim().length > 0) {
      try {
        const tmpFile = '/tmp/clipfetch_cookies.txt';
        fs.writeFileSync(tmpFile, cookieText.trim(), 'utf8');
        resolvedCookiePath = tmpFile;
      } catch {}
    }

    if (!resolvedCookiePath) {
      const candidateCookiePaths = [
        process.env.YTDL_COOKIES_FILE,
        process.env.COOKIES_FILE,
        path.resolve(process.cwd(), 'cookies.txt'),
        path.resolve(process.cwd(), 'bin/cookies.txt'),
        '/tmp/clipfetch_cookies.txt',
        '/tmp/cookies.txt',
      ];
      for (const p of candidateCookiePaths) {
        if (p && fs.existsSync(p)) {
          resolvedCookiePath = p;
          break;
        }
      }
    }

    if (resolvedCookiePath) {
      common.push('--cookies', resolvedCookiePath);
    } else if (process.env.YTDL_COOKIES_BROWSER) {
      common.push('--cookies-from-browser', process.env.YTDL_COOKIES_BROWSER);
    }

    // Proxy support
    const proxyUrl = process.env.YTDL_PROXY || process.env.PROXY_URL || process.env.HTTP_PROXY;
    if (proxyUrl) {
      common.push('--proxy', proxyUrl);
    }

    return common;
  }

function parseExtractionJson(rawJson: string): YtDlpExtractionResult | null {
  try {
    const raw = JSON.parse(rawJson.trim());
    const candidateFormats: VideoFormat[] = [];
    const rawFormats: YtDlpFormatRaw[] = Array.isArray(raw.formats) ? raw.formats : [];

    for (const rf of rawFormats) {
      // Filter out storyboard thumbnails, mhtml fragments, or formats without URLs
      if (rf.format_id?.startsWith('sb') || rf.protocol === 'mhtml' || rf.ext === 'mhtml') continue;
      if (!rf.url) continue;

      const isAudioOnly = rf.acodec && rf.acodec !== 'none' && (!rf.vcodec || rf.vcodec === 'none');
      if (isAudioOnly) continue; // Audio handled separately as MP3

      const isVideoOnly = rf.vcodec && rf.vcodec !== 'none' && (!rf.acodec || rf.acodec === 'none');

      // Robust height resolution
      let height = rf.height || 0;
      if (!height && rf.width && rf.width > 0) {
        height = rf.width === 1920 ? 1080 : Math.round((rf.width * 9) / 16);
      }
      if (!height && rf.resolution) {
        const match = rf.resolution.match(/(\d+)\s*[xX*×]\s*(\d+)/);
        if (match) {
          height = Math.min(parseInt(match[1], 10), parseInt(match[2], 10));
        }
      }
      if (!height && (rf.format_note || rf.format)) {
        const match = `${rf.format_note || ''} ${rf.format || ''}`.match(/(\d{3,4})\s*p?/i);
        if (match) {
          height = parseInt(match[1], 10);
        }
      }

      // Exclude micro thumbnails below 144p
      if (height < 144) continue;

      const sizeBytes = rf.filesize || rf.filesize_approx;
      let filesizeFormatted: string | undefined;
      if (sizeBytes && sizeBytes > 0) {
        filesizeFormatted = `${(sizeBytes / (1024 * 1024)).toFixed(1)} MB`;
      } else if (raw.duration && (rf.tbr || 0) > 0) {
        const estimatedBytes = Math.round(((rf.tbr! * 1000) / 8) * raw.duration);
        filesizeFormatted = `~${(estimatedBytes / (1024 * 1024)).toFixed(1)} MB`;
      }

      const standardRes = rf.resolution || (rf.width && rf.height ? `${rf.width}x${rf.height}` : `${Math.round((height * 16) / 9)}x${height}`);

      candidateFormats.push({
        id: `ytdlp-${rf.format_id || height}-${height}p`,
        format: 'MP4',
        quality: `${height}p`,
        resolution: standardRes,
        height,
        url: rf.url,
        filesize: sizeBytes,
        filesizeFormatted,
        hasAudio: !isVideoOnly,
        hasVideo: true,
        isHd: height >= 720,
        mediaType: 'video',
      });
    }

    // Deduplicate by effective height and sort in ASCENDING order (lowest to highest)
    const deduplicated = deduplicateAndSortVideoFormats(candidateFormats);

    return {
      id: raw.id,
      title: raw.title || null,
      description: raw.description || null,
      uploader: raw.uploader || raw.channel || null,
      thumbnail: raw.thumbnail || null,
      duration: typeof raw.duration === 'number' ? Math.round(raw.duration) : undefined,
      formats: deduplicated,
    };
  } catch {
    return null;
  }
}

  /**
   * Extracts structured video metadata and format variants from a URL using yt-dlp.
   */
  public static async extractInfo(url: string, timeoutMs = 20000): Promise<YtDlpExtractionResult | null> {
    let binary: string;
    try {
      binary = this.getBinaryPath();
    } catch {
      return null;
    }

    return new Promise((resolve) => {
      const extraArgs = this.getExtractorArgs(url);

      const args = [
        '--dump-single-json',
        '--no-playlist',
        '--no-warnings',
        '--skip-download',
        '--no-check-certificates',
        '--no-check-formats',
        '--socket-timeout',
        '15',
        '--format-sort',
        'res,ext:mp4:m4a',
        ...extraArgs,
        ...this.getCommonArgs(),
        url,
      ];

      let stdoutData = '';
      let stderrData = '';
      let timer: NodeJS.Timeout | null = null;

      const proc = spawn(binary, args, {
        env: getYtDlpEnv(),
      });

      timer = setTimeout(() => {
        try {
          proc.kill('SIGKILL');
        } catch {}
        resolve(null);
      }, timeoutMs);

      proc.stdout.on('data', (chunk) => {
        stdoutData += chunk.toString();
      });

      proc.stderr.on('data', (chunk) => {
        stderrData += chunk.toString();
      });

      proc.on('error', () => {
        if (timer) clearTimeout(timer);
        resolve(null);
      });

      proc.on('close', (code) => {
        if (timer) clearTimeout(timer);

        if (code !== 0 || !stdoutData.trim()) {
          // If PyInstaller failed due to shared library mapping on noexec host, fallback to python3 zipapp
          const isMmapError =
            stderrData.includes('failed to map segment') ||
            stderrData.includes('error while loading shared libraries');
          const zipPath = path.resolve(process.cwd(), 'bin/yt-dlp-zip');
          if (isMmapError && fs.existsSync(zipPath)) {
            console.warn('[yt-dlp extractInfo] PyInstaller shared library blocked by OS; retrying via python3 zipapp...');
            const pyProc = spawn('python3', [zipPath, ...args], { env: getYtDlpEnv() });
            let pyOut = '';
            let pyErr = '';
            pyProc.stdout.on('data', (c) => { pyOut += c.toString(); });
            pyProc.stderr.on('data', (c) => { pyErr += c.toString(); });
            pyProc.on('close', (pyCode) => {
              if (pyCode === 0 && pyOut.trim()) {
                resolve(parseExtractionJson(pyOut));
                return;
              }
              const isAuthRetry = /age-restricted|requires authentication|cookies-from-browser|--cookies for the authentication|without being logged-in|login to view|log in to view|sign in to view|account authentication/i.test(pyErr);
              if (isAuthRetry) {
                resolve({
                  formats: [],
                  isAuthRequired: true,
                  errorMessage:
                    'This video is age-restricted and requires authentication. Only publicly accessible videos can be processed without login.',
                });
                return;
              }
              resolve(null);
            });
            pyProc.on('error', () => resolve(null));
            return;
          }

          const isAuth = /age-restricted|requires authentication|cookies-from-browser|--cookies for the authentication|without being logged-in|login to view|log in to view|sign in to view|account authentication/i.test(stderrData);
          if (isAuth) {
            resolve({
              formats: [],
              isAuthRequired: true,
              errorMessage:
                'This video is age-restricted and requires authentication. Only publicly accessible videos can be processed without login.',
            });
            return;
          }
          if (/private video|only available to friends|this content isn't available/i.test(stderrData)) {
            resolve({
              formats: [],
              isPrivate: true,
              errorMessage:
                'This video is private or unavailable. Please verify the link is publicly accessible.',
            });
            return;
          }
          resolve(null);
          return;
        }

        resolve(parseExtractionJson(stdoutData));
      });
    });
  }

  /**
   * Discovers the best available ffmpeg binary path.
   */
  public static getFfmpegPath(): string {
    return getFfmpegBinary();
  }

  /**
   * Downloads and merges video and audio streams using yt-dlp and FFmpeg.
   * Guarantees that the resulting MP4 contains both video and audio streams,
   * verified using ffprobe. Never returns intermediate video-only or audio-only files.
   */
  public static async downloadToLocalFile(
    url: string,
    formatId: string,
    outputDir = '/tmp/clipfetch',
    requireAudio = true,
    onStageChange?: (stage: 'preparing' | 'downloading' | 'finalizing') => void
  ): Promise<{ filePath: string; probe: MediaProbeResult; cleanup: () => void } | null> {
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    const uniqueId = `clip_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const outputTemplate = path.join(outputDir, `${uniqueId}.%(ext)s`);
    const binary = this.getBinaryPath();
    const ffmpegBin = this.getFfmpegPath();

    // Quality selection behavior:
    // Standard Quality: lower-resolution, bandwidth-friendly video with audio, preferably around 480p.
    // High Quality (Default): Video must come only 720p (capped strictly at 720p, no upscaling).
    const fLower = (formatId || '').toLowerCase();
    let formatSelector: string;

    const explicitHeightMatch = fLower.match(/(\d{3,4})p?/);
    const parsedHeight = explicitHeightMatch ? parseInt(explicitHeightMatch[1], 10) : 0;

    if (parsedHeight >= 144) {
      formatSelector = `bestvideo[height<=${parsedHeight}]+bestaudio/best[height<=${parsedHeight}]/bestvideo+bestaudio/best`;
    } else if (fLower.includes('1080') || fLower.includes('fhd')) {
      formatSelector = 'bestvideo[height<=1080]+bestaudio/best[height<=1080]/bestvideo+bestaudio/best';
    } else if (fLower.includes('720') || fLower.includes('hd') || fLower === 'high') {
      formatSelector = 'bestvideo[height<=720]+bestaudio/best[height<=720]/bestvideo+bestaudio/best';
    } else if (fLower.includes('480') || fLower.includes('sd') || fLower === 'standard') {
      formatSelector = 'bestvideo[height<=480]+bestaudio/best[height<=480]/bestvideo+bestaudio/best';
    } else if (fLower.includes('360')) {
      formatSelector = 'bestvideo[height<=360]+bestaudio/best[height<=360]/bestvideo+bestaudio/best';
    } else {
      formatSelector = 'bestvideo+bestaudio/best';
    }

    const cleanupFiles: string[] = [];

    const cleanup = () => {
      for (const f of cleanupFiles) {
        try {
          if (fs.existsSync(f)) fs.unlinkSync(f);
        } catch {}
      }
      // Also clean up any lingering intermediate files with this uniqueId
      try {
        if (fs.existsSync(outputDir)) {
          const leftovers = fs.readdirSync(outputDir).filter((f) => f.startsWith(uniqueId));
          for (const l of leftovers) {
            try { fs.unlinkSync(path.join(outputDir, l)); } catch {}
          }
        }
      } catch {}
    };

    onStageChange?.('preparing');

    // Direct Media Link Fast-Path (e.g. direct fbcdn, cdninstagram, twimg MP4 streams)
    const isDirectMedia = (() => {
      try {
        const parsed = new URL(url);
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false;
        const host = parsed.hostname.toLowerCase();
        const allowedMediaDomains = ['fbcdn.net', 'facebook.com', 'akamaihd.net', 'cdninstagram.com', 'twimg.com'];
        const isAllowedDomain = allowedMediaDomains.some((d) => host === d || host.endsWith('.' + d));
        const pathname = parsed.pathname.toLowerCase();
        const hasMediaExt = pathname.endsWith('.mp4') || pathname.endsWith('.m4a') || pathname.endsWith('.webm') || pathname.includes('.mp4');
        return isAllowedDomain && hasMediaExt;
      } catch {
        return false;
      }
    })();

    if (isDirectMedia) {
      const directMp4 = path.join(outputDir, `${uniqueId}_direct.mp4`);
      cleanupFiles.push(directMp4);
      try {
        onStageChange?.('downloading');
        await execFileAsync(ffmpegBin, [
          '-y',
          '-user_agent',
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
          '-headers',
          'Accept-Language: en-US,en;q=0.9\r\n',
          '-i',
          url,
          '-c',
          'copy',
          '-movflags',
          '+faststart',
          directMp4,
        ]);

        if (fs.existsSync(directMp4) && fs.statSync(directMp4).size > 10240) {
          const directProbe = await probeMediaFile(directMp4);
          if (directProbe.isValid && directProbe.hasVideo && (!requireAudio || directProbe.hasAudio)) {
            onStageChange?.('finalizing');
            return {
              filePath: directMp4,
              probe: directProbe,
              cleanup,
            };
          }
        }
      } catch {
        // Direct download failed, proceed with yt-dlp pipeline
      }
    }

    const extraArgs = this.getExtractorArgs(url);

    const args = [
      '-f',
      formatSelector,
      '--merge-output-format',
      'mp4',
      '--ffmpeg-location',
      ffmpegBin,
      '--no-playlist',
      '--no-warnings',
      '--no-check-certificates',
      '--socket-timeout',
      '20',
      '--retries',
      '3',
      '--fragment-retries',
      '3',
      '--concurrent-fragments',
      '5',
      ...extraArgs,
      ...this.getCommonArgs(),
      '-o',
      outputTemplate,
      url,
    ];

    const env = getYtDlpEnv();

    return new Promise((resolve, reject) => {
      const proc = spawn(binary, args, { env });
      let stderrOutput = '';
      let settled = false;

      proc.stdout?.on('data', (chunk) => {
        const text = chunk.toString();
        if (text.includes('[download]')) {
          onStageChange?.('downloading');
        } else if (text.includes('[Merger]') || text.includes('ffmpeg') || text.includes('Merging')) {
          onStageChange?.('finalizing');
        }
      });

      proc.stderr?.on('data', (chunk) => {
        const text = chunk.toString();
        stderrOutput += text;
        if (text.includes('[download]')) {
          onStageChange?.('downloading');
        } else if (text.includes('[Merger]') || text.includes('ffmpeg') || text.includes('Merging')) {
          onStageChange?.('finalizing');
        }
      });

      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        try {
          proc.kill('SIGKILL');
        } catch {}
        cleanup();
        const snippet = stderrOutput.trim().split('\n').slice(-5).join(' | ');
        reject(
          new AppError(
            snippet ? `Video download timed out: ${snippet}` : 'Video download timed out while fetching from source.',
            502,
            'VIDEO_DOWNLOAD_TIMEOUT'
          )
        );
      }, 60000);

      proc.on('close', async (code) => {
        if (settled) return;
        clearTimeout(timer);

        // Find created file, filtering out intermediate or unmerged artifacts (.part, .ytdl, etc.)
        let createdFile: string | null = null;
        const expectedMp4 = path.join(outputDir, `${uniqueId}.mp4`);

        if (fs.existsSync(expectedMp4)) {
          createdFile = expectedMp4;
        } else {
          // Look for finished container files, excluding intermediate fragments (.f137, .part, etc.)
          const matched = fs
            .readdirSync(outputDir)
            .filter(
              (f) =>
                f.startsWith(uniqueId) &&
                !f.endsWith('.part') &&
                !f.endsWith('.ytdl') &&
                !f.includes('.temp.') &&
                !/\.f\d+\./.test(f)
            );
          if (matched.length > 0) {
            createdFile = path.join(outputDir, matched[0]);
          }
        }

        // If no file found, check for shared library mapping errors on noexec host and retry via python3 zipapp
        if (!createdFile || !fs.existsSync(createdFile)) {
          const isMmapError =
            stderrOutput.includes('failed to map segment') ||
            stderrOutput.includes('error while loading shared libraries');
          const zipPath = path.resolve(process.cwd(), 'bin/yt-dlp-zip');
          if (isMmapError && fs.existsSync(zipPath)) {
            console.warn('[yt-dlp downloadToLocalFile] PyInstaller shared library blocked by OS; retrying via python3 zipapp...');
            try {
              await new Promise<void>((resRetry) => {
                const retryProc = spawn('python3', [zipPath, ...args], { env });
                retryProc.stdout?.on('data', (c) => {
                  const text = c.toString();
                  if (text.includes('[download]')) onStageChange?.('downloading');
                  else if (text.includes('[Merger]') || text.includes('ffmpeg') || text.includes('Merging')) onStageChange?.('finalizing');
                });
                retryProc.stderr?.on('data', (c) => {
                  stderrOutput += c.toString();
                  const text = c.toString();
                  if (text.includes('[download]')) onStageChange?.('downloading');
                  else if (text.includes('[Merger]') || text.includes('ffmpeg') || text.includes('Merging')) onStageChange?.('finalizing');
                });
                retryProc.on('close', () => resRetry());
                retryProc.on('error', () => resRetry());
              });

              if (fs.existsSync(expectedMp4)) {
                createdFile = expectedMp4;
              } else {
                const matched = fs
                  .readdirSync(outputDir)
                  .filter(
                    (f) =>
                      f.startsWith(uniqueId) &&
                      !f.endsWith('.part') &&
                      !f.endsWith('.ytdl') &&
                      !f.includes('.temp.') &&
                      !/\.f\d+\./.test(f)
                  );
                if (matched.length > 0) {
                  createdFile = path.join(outputDir, matched[0]);
                }
              }
            } catch {}
          }
        }

        // If no finished file found, check if separate video and audio fragments exist to merge manually
        if (!createdFile || !fs.existsSync(createdFile)) {
          const allMatches = fs.readdirSync(outputDir).filter((f) => f.startsWith(uniqueId));
          const videoFrag = allMatches.find((f) => f.includes('.f') && (f.endsWith('.mp4') || f.endsWith('.webm')));
          const audioFrag = allMatches.find((f) => f.includes('.f') && (f.endsWith('.m4a') || f.endsWith('.webm') || f.endsWith('.opus')));

          if (videoFrag && audioFrag) {
            const manualMerged = path.join(outputDir, `${uniqueId}_manual_merged.mp4`);
            cleanupFiles.push(manualMerged);
            try {
              await execFileAsync(ffmpegBin, [
                '-y',
                '-i', path.join(outputDir, videoFrag),
                '-i', path.join(outputDir, audioFrag),
                '-c:v', 'copy',
                '-c:a', 'aac',
                '-b:a', '192k',
                '-movflags', '+faststart',
                manualMerged,
              ]);
              if (fs.existsSync(manualMerged) && fs.statSync(manualMerged).size > 0) {
                createdFile = manualMerged;
              }
            } catch {
              // Manual merge failed
            }
          }
        }

        if (!createdFile || !fs.existsSync(createdFile)) {
          cleanup();
          settled = true;
          const errLines = stderrOutput
            .trim()
            .split('\n')
            .filter((l) => l.trim().length > 0)
            .slice(-6)
            .join(' | ');

          const isAuth = /age-restricted|requires authentication|cookies-from-browser|--cookies for the authentication|without being logged-in|login to view|log in to view|sign in to view|account authentication/i.test(errLines);
          if (isAuth) {
            reject(
              new AppError(
                'This video is age-restricted and requires authentication. Only publicly accessible videos can be processed without login.',
                422,
                'AUTH_REQUIRED'
              )
            );
            return;
          }

          if (/private video|only available to friends|this content isn't available/i.test(errLines)) {
            reject(
              new AppError(
                'This video is private or unavailable. Please verify the link is publicly accessible.',
                422,
                'VIDEO_PRIVATE'
              )
            );
            return;
          }

          reject(
            new AppError(
              errLines || `Video download failed (exit code ${code ?? 'unknown'}).`,
              502,
              'VIDEO_DOWNLOAD_FAILED'
            )
          );
          return;
        }

        cleanupFiles.push(createdFile);

        // Probe media with ffprobe
        let probe = await probeMediaFile(createdFile);

        // If the video has NO AUDIO (e.g. video-only stream from DASH source),
        // fetch separate best audio stream and merge it using FFmpeg
        if (probe.hasVideo && !probe.hasAudio && requireAudio) {
          console.log(`[Audio Merger] Video stream detected without audio (${createdFile}). Fetching separate audio to merge.`);
          const audioTempTemplate = path.join(outputDir, `${uniqueId}_audio.%(ext)s`);
          const audioArgs = [
            '-f',
            'bestaudio',
            '--ffmpeg-location',
            ffmpegBin,
            '--no-playlist',
            '--no-warnings',
            '--no-check-certificates',
            ...this.getCommonArgs(),
            '-o',
            audioTempTemplate,
            url,
          ];

          try {
            await new Promise<void>((resAudio) => {
              const audioProc = spawn(binary, audioArgs, { env });
              audioProc.on('close', () => resAudio());
              audioProc.on('error', () => resAudio());
            });

            // Locate downloaded audio file
            const audioMatches = fs
              .readdirSync(outputDir)
              .filter((f) => f.startsWith(`${uniqueId}_audio`) && !f.endsWith('.part') && !f.endsWith('.ytdl'));

            if (audioMatches.length > 0) {
              const audioPath = path.join(outputDir, audioMatches[0]);
              cleanupFiles.push(audioPath);

              // Merge video and audio with FFmpeg into playable MP4 with AAC
              const mergedMp4 = path.join(outputDir, `${uniqueId}_merged.mp4`);
              cleanupFiles.push(mergedMp4);

              await execFileAsync(ffmpegBin, [
                '-y',
                '-i',
                createdFile,
                '-i',
                audioPath,
                '-c:v',
                'copy',
                '-c:a',
                'aac',
                '-b:a',
                '192k',
                '-movflags',
                '+faststart',
                mergedMp4,
              ], { env });

              if (fs.existsSync(mergedMp4) && fs.statSync(mergedMp4).size > 0) {
                const mergedProbe = await probeMediaFile(mergedMp4);
                if (mergedProbe.isValid && mergedProbe.hasVideo && mergedProbe.hasAudio) {
                  createdFile = mergedMp4;
                  probe = mergedProbe;
                  console.log(`[Audio Merger] Successfully merged audio and video into ${mergedMp4}`);
                }
              }
            }
          } catch (mergeErr) {
            console.error('[Audio Merger] Failed to merge separate audio:', (mergeErr as Error)?.message);
          }
        }

        // If audio is required but still missing, do NOT treat download as successful!
        // Attempt a fallback download with a single pre-muxed combined stream (best[ext=mp4]/best)
        if (requireAudio && (!probe.hasAudio || !probe.hasVideo)) {
          console.warn('[Audio Merger] Output lacks audio stream after merge attempt. Trying pre-muxed combined format fallback.');
          const fallbackTemplate = path.join(outputDir, `${uniqueId}_fallback.%(ext)s`);
          const fallbackArgs = [
            '-f',
            'best[height<=1080][ext=mp4]/best[height<=1080]/best[ext=mp4]/best',
            '--no-playlist',
            '--no-warnings',
            '--no-check-certificates',
            ...this.getCommonArgs(),
            '-o',
            fallbackTemplate,
            url,
          ];

          try {
            await new Promise<void>((resFallback) => {
              const fbProc = spawn(binary, fallbackArgs, { env });
              fbProc.on('close', () => resFallback());
              fbProc.on('error', () => resFallback());
            });

            const fallbackMatches = fs
              .readdirSync(outputDir)
              .filter((f) => f.startsWith(`${uniqueId}_fallback`) && !f.endsWith('.part') && !f.endsWith('.ytdl'));

            if (fallbackMatches.length > 0) {
              const fbFile = path.join(outputDir, fallbackMatches[0]);
              cleanupFiles.push(fbFile);
              const fbProbe = await probeMediaFile(fbFile);
              if (fbProbe.isValid && fbProbe.hasVideo && fbProbe.hasAudio) {
                createdFile = fbFile;
                probe = fbProbe;
                console.log('[Audio Merger] Pre-muxed format fallback succeeded with video and audio.');
              }
            }
          } catch {}
        }

        // MOOV atom placement with faststart for standard playback in browsers and players
        const optimizedMp4 = path.join(outputDir, `${uniqueId}_opt.mp4`);
        cleanupFiles.push(optimizedMp4);

        try {
          await execFileAsync(ffmpegBin, [
            '-y',
            '-i',
            createdFile,
            '-c',
            'copy',
            '-movflags',
            '+faststart',
            optimizedMp4,
          ]);

          if (fs.existsSync(optimizedMp4) && fs.statSync(optimizedMp4).size > 0) {
            const optProbe = await probeMediaFile(optimizedMp4);
            if (optProbe.isValid && optProbe.hasVideo && (!requireAudio || optProbe.hasAudio)) {
              createdFile = optimizedMp4;
              probe = optProbe;
            }
          }
        } catch {
          // If faststart remux failed, stick with createdFile
        }

        // Strict final verification check:
        // Must be valid media with video stream, non-zero size, and audio if required
        if (!probe.isValid || !probe.hasVideo || (probe.size || 0) === 0) {
          cleanup();
          settled = true;
          reject(new AppError('Downloaded video file is invalid or contains no video stream.', 502, 'VIDEO_INVALID'));
          return;
        }

        if (requireAudio && !probe.hasAudio) {
          console.error('[Audio Merger] Download rejected: final output has no audio stream and audio was required.');
          cleanup();
          settled = true;
          reject(new AppError('Downloaded video has no audio stream.', 502, 'VIDEO_NO_AUDIO'));
          return;
        }

        settled = true;
        resolve({
          filePath: createdFile,
          probe,
          cleanup,
        });
      });

      proc.on('error', (err) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        cleanup();
        reject(new AppError(`Failed to execute yt-dlp: ${err.message}`, 502, 'YTDLP_EXEC_ERROR'));
      });
    });
  }

  /**
   * FIX 3: Extracts audio and converts to MP3 at specified bitrate (48, 128, 320 kbps)
   * using FFmpeg libmp3lame and verifies output using ffprobe.
   */
  public static async extractAndConvertAudio(
    url: string,
    bitrateKbps: number = 128,
    outputDir = '/tmp/clipfetch'
  ): Promise<{ filePath: string; probe: MediaProbeResult; cleanup: () => void } | null> {
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    // Strictly validate bitrate against supported targets
    const targetBitrate = [48, 128, 320].includes(bitrateKbps) ? bitrateKbps : 128;
    const uniqueId = `audio_${Date.now()}_${targetBitrate}k_${Math.random().toString(36).slice(2, 8)}`;
    const outputMp3 = path.join(outputDir, `${uniqueId}.mp3`);
    const tempRawTemplate = path.join(outputDir, `${uniqueId}_raw.%(ext)s`);
    const binary = this.getBinaryPath();

    const cleanupFiles: string[] = [outputMp3];
    const cleanup = () => {
      for (const f of cleanupFiles) {
        try {
          if (fs.existsSync(f)) fs.unlinkSync(f);
        } catch {}
      }
    };

    // If url is a direct video/media link (e.g. .mp4 or fbcdn), attempt direct FFmpeg conversion first
    const isDirectMedia = (() => {
      try {
        const parsed = new URL(url);
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false;
        const host = parsed.hostname.toLowerCase();
        const allowedMediaDomains = ['fbcdn.net', 'facebook.com', 'akamaihd.net', 'googlevideo.com', 'cdninstagram.com', 'twimg.com', 'twitter.com'];
        const isAllowedDomain = allowedMediaDomains.some((d) => host === d || host.endsWith('.' + d));
        const pathname = parsed.pathname.toLowerCase();
        const hasMediaExt = pathname.endsWith('.mp4') || pathname.endsWith('.m4a') || pathname.endsWith('.webm') || pathname.includes('.mp4');
        return isAllowedDomain && hasMediaExt;
      } catch {
        return false;
      }
    })();

    const ffmpegBin = getFfmpegBinary();

    if (isDirectMedia) {
      const directFfmpegArgs = [
        '-y',
        '-user_agent',
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        '-headers',
        'Accept-Language: en-US,en;q=0.9\r\n',
        '-i',
        url,
        '-vn',
        '-c:a',
        'libmp3lame',
        '-b:a',
        `${targetBitrate}k`,
        '-ar',
        '44100',
        '-ac',
        '2',
        outputMp3,
      ];

      const resDirect = await runLoggedProcess('ffmpeg', ffmpegBin, directFfmpegArgs, 45000);
      if (resDirect.code === 0 && fs.existsSync(outputMp3)) {
        const stat = fs.statSync(outputMp3);
        if (stat.size > 0) {
          console.log('[Audio] Final file size in bytes:', stat.size);
          const probe = await probeMediaFile(outputMp3);
          if (probe.isValid && probe.hasAudio) {
            return { filePath: outputMp3, probe, cleanup };
          }
        }
      }
    }

    // Stage 1: Download raw audio or media stream using yt-dlp
    let rawAudioFile: string | null = null;
    const dlArgs = [
      '-f',
      'bestaudio/best',
      '--no-playlist',
      '--no-warnings',
      '--no-check-certificates',
      ...this.getCommonArgs(),
      '-o',
      tempRawTemplate,
      url,
    ];

    const resDl = await runLoggedProcess('yt-dlp', binary, dlArgs, 50000);

    const matched = fs.readdirSync(outputDir).filter((f) => f.startsWith(`${uniqueId}_raw`));
    if (matched.length > 0) {
      rawAudioFile = path.join(outputDir, matched[0]);
      cleanupFiles.push(rawAudioFile);
    }

    // Stage 2: Convert to MP3 using FFmpeg with explicit libmp3lame and -b:a ${targetBitrate}k
    let resFfmpeg: LoggedProcessResult | null = null;
    const inputTarget = rawAudioFile || (isDirectMedia ? url : null);
    if (inputTarget) {
      const ffmpegArgs = [
        '-y',
        '-i',
        inputTarget,
        '-vn',
        '-c:a',
        'libmp3lame',
        '-b:a',
        `${targetBitrate}k`,
        '-ar',
        '44100',
        '-ac',
        '2',
        outputMp3,
      ];

      resFfmpeg = await runLoggedProcess('ffmpeg', ffmpegBin, ffmpegArgs, 45000);
      if (resFfmpeg.code === 0 && fs.existsSync(outputMp3)) {
        const stat = fs.statSync(outputMp3);
        if (stat.size > 0) {
          console.log('[Audio] Final file size in bytes:', stat.size);
          const probe = await probeMediaFile(outputMp3);
          if (probe.isValid && probe.hasAudio && probe.audioCodec === 'mp3') {
            return {
              filePath: outputMp3,
              probe,
              cleanup,
            };
          }
        }
      }
    }

    // Fallback: Try yt-dlp integrated conversion if direct FFmpeg failed
    const ytdlpAudioArgs = [
      '-x',
      '--audio-format',
      'mp3',
      '--audio-quality',
      `${targetBitrate}K`,
      '--ffmpeg-location',
      ffmpegBin,
      '--no-playlist',
      '--no-warnings',
      '--no-check-certificates',
      ...this.getCommonArgs(),
      '-o',
      outputMp3,
      url,
    ];

    const resYtdlp = await runLoggedProcess('yt-dlp', binary, ytdlpAudioArgs, 50000);
    if (resYtdlp.code === 0 && fs.existsSync(outputMp3)) {
      const stat = fs.statSync(outputMp3);
      if (stat.size > 0) {
        console.log('[Audio] Final file size in bytes:', stat.size);
        const probe = await probeMediaFile(outputMp3);
        if (probe.isValid && probe.hasAudio) {
          return {
            filePath: outputMp3,
            probe,
            cleanup,
          };
        }
      }
    }

    cleanup();
    const errorReason =
      resYtdlp.last20StderrLines ||
      resFfmpeg?.last20StderrLines ||
      resDl.last20StderrLines ||
      'Unable to extract and convert MP3 audio from the source URL.';
    throw new AppError(errorReason, 502, 'AUDIO_EXTRACTION_FAILED');
  }
}
