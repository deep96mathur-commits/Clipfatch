import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const binDir = path.join(projectRoot, 'bin');
const targetFile = path.join(binDir, 'yt-dlp');
const DOWNLOAD_URL = 'https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp_linux';
const MIN_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
const MAX_RETRIES = 3;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function downloadOnce() {
  const res = await fetch(DOWNLOAD_URL, { redirect: 'follow' });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} ${res.statusText}`);
  }

  const arrayBuffer = await res.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  if (buffer.length <= MIN_SIZE_BYTES) {
    throw new Error(
      `Downloaded yt-dlp_linux file is too small (${buffer.length} bytes, expected > ${MIN_SIZE_BYTES} bytes)`
    );
  }

  const tempFile = `${targetFile}.tmp`;
  fs.writeFileSync(tempFile, buffer);

  const stats = fs.statSync(tempFile);
  if (stats.size <= MIN_SIZE_BYTES) {
    try {
      fs.unlinkSync(tempFile);
    } catch {}
    throw new Error(
      `Written yt-dlp binary failed size check (${stats.size} bytes, expected > ${MIN_SIZE_BYTES} bytes)`
    );
  }

  fs.chmodSync(tempFile, 0o755);
  fs.renameSync(tempFile, targetFile);
}

async function main() {
  if (process.platform !== 'linux') {
    return;
  }

  // Ensure local .tmp directory exists for PyInstaller shared library extraction on noexec hosts
  const localTmp = path.join(projectRoot, '.tmp');
  if (!fs.existsSync(localTmp)) {
    fs.mkdirSync(localTmp, { recursive: true });
  }

  // Ensure ffmpeg-static and ffprobe-static binaries have executable permissions (+x) on Linux
  try {
    const ffmpegPkg = await import('ffmpeg-static').then((m) => m.default || m).catch(() => null);
    if (ffmpegPkg && typeof ffmpegPkg === 'string' && fs.existsSync(ffmpegPkg)) {
      try { fs.chmodSync(ffmpegPkg, 0o755); } catch {}
    }
  } catch {}

  try {
    const ffprobePkg = await import('ffprobe-static').then((m) => m.default || m).catch(() => null);
    const ffPath = ffprobePkg?.path || (typeof ffprobePkg === 'string' ? ffprobePkg : null);
    if (ffPath && fs.existsSync(ffPath)) {
      try { fs.chmodSync(ffPath, 0o755); } catch {}
    }
  } catch {}

  // Also download the standalone Python zipapp as a backup engine for environments with restricted mmap
  const zipappFile = path.join(binDir, 'yt-dlp-zip');
  if (!fs.existsSync(zipappFile) || fs.statSync(zipappFile).size < 1000000) {
    try {
      const zipRes = await fetch('https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp', { redirect: 'follow' });
      if (zipRes.ok) {
        const zipBuf = Buffer.from(await zipRes.arrayBuffer());
        if (zipBuf.length > 1000000) {
          fs.writeFileSync(zipappFile, zipBuf);
          fs.chmodSync(zipappFile, 0o755);
        }
      }
    } catch {}
  }

  if (fs.existsSync(targetFile)) {
    try {
      const stats = fs.statSync(targetFile);
      if (stats.size > MIN_SIZE_BYTES) {
        fs.chmodSync(targetFile, 0o755);
        console.log(`[ytdlp] ready (${(stats.size / (1024 * 1024)).toFixed(1)} MB)`);
        return;
      }
      fs.unlinkSync(targetFile);
    } catch {}
  }

  if (!fs.existsSync(binDir)) {
    fs.mkdirSync(binDir, { recursive: true });
  }

  let lastError = null;
  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      console.log(`[ytdlp] downloading standalone Linux binary (attempt ${attempt}/${MAX_RETRIES})...`);
      await downloadOnce();
      const finalStats = fs.statSync(targetFile);
      console.log(`[ytdlp] ready (${(finalStats.size / (1024 * 1024)).toFixed(1)} MB)`);
      return;
    } catch (err) {
      lastError = err;
      try {
        if (fs.existsSync(`${targetFile}.tmp`)) fs.unlinkSync(`${targetFile}.tmp`);
        if (fs.existsSync(targetFile)) fs.unlinkSync(targetFile);
      } catch {}
      console.error(`[ytdlp] attempt ${attempt}/${MAX_RETRIES} failed: ${err.message}`);
      if (attempt < MAX_RETRIES) {
        await sleep(1500 * attempt);
      }
    }
  }

  console.error(`[ytdlp] failed to download yt-dlp_linux after ${MAX_RETRIES} attempts: ${lastError?.message}`);
  process.exitCode = 1;
}

main();
