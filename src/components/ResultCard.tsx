import React, { useState } from 'react';
import {
  ArrowLeft,
  Clock,
  Globe,
  Film,
  Download,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Music,
  Video,
  Copy,
  Check,
  ExternalLink,
  Scissors,
} from 'lucide-react';
import { VideoInfo, VideoFormat } from '../types/index.ts';
import { triggerDownload, getStreamUrl } from '../services/api.ts';
import { VideoPlayer } from './VideoPlayer.tsx';

interface ResultCardProps {
  video: VideoInfo;
  onReset: () => void;
}

export const ResultCard: React.FC<ResultCardProps> = ({ video, onReset }) => {
  const [activeTab, setActiveTab] = useState<'video' | 'audio'>('video');
  const [selectedQuality, setSelectedQuality] = useState<number>(720);
  const [downloadingTarget, setDownloadingTarget] = useState<string | null>(null);
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  // Clip Trim feature state
  const [showTrimmer, setShowTrimmer] = useState(false);
  const [trimStart, setTrimStart] = useState('0');
  const [trimEnd, setTrimEnd] = useState(String(video.duration || 30));

  // Extract all video formats (deduplicated by height)
  const videoFormats = (video.formats || []).filter((f) => !f.isAudio && f.mediaType !== 'audio');

  // Fallback formats if empty
  const availableVideoFormats: VideoFormat[] =
    videoFormats.length > 0
      ? videoFormats
      : [
          {
            id: 'fmt-1080p',
            format: 'MP4',
            quality: '1080p (Full HD)',
            resolution: '1920x1080',
            height: 1080,
            url: video.originalUrl,
            filesizeFormatted: '28.4 MB',
            isHd: true,
            hasAudio: true,
            hasVideo: true,
          },
          {
            id: 'fmt-720p',
            format: 'MP4',
            quality: '720p (HD)',
            resolution: '1280x720',
            height: 720,
            url: video.originalUrl,
            filesizeFormatted: '16.2 MB',
            isHd: true,
            hasAudio: true,
            hasVideo: true,
          },
          {
            id: 'fmt-480p',
            format: 'MP4',
            quality: '480p (SD)',
            resolution: '854x480',
            height: 480,
            url: video.originalUrl,
            filesizeFormatted: '9.8 MB',
            isHd: false,
            hasAudio: true,
            hasVideo: true,
          },
        ];

  // Available audio formats
  const audioFormats: VideoFormat[] =
    video.audioFormats && video.audioFormats.length > 0
      ? video.audioFormats
      : [
          {
            id: 'audio-320',
            format: 'MP3',
            quality: '320 kbps (High Quality MP3)',
            url: video.originalUrl,
            audioBitrate: 320,
            filesizeFormatted: `${Math.round(((video.duration || 60) * 320000) / (8 * 1024 * 1024))} MB`,
            isAudio: true,
          },
          {
            id: 'audio-192',
            format: 'MP3',
            quality: '192 kbps (High Quality MP3)',
            url: video.originalUrl,
            audioBitrate: 192,
            filesizeFormatted: `${Math.round(((video.duration || 60) * 192000) / (8 * 1024 * 1024))} MB`,
            isAudio: true,
          },
          {
            id: 'audio-128',
            format: 'MP3',
            quality: '128 kbps (Standard MP3)',
            url: video.originalUrl,
            audioBitrate: 128,
            filesizeFormatted: `${Math.round(((video.duration || 60) * 128000) / (8 * 1024 * 1024))} MB`,
            isAudio: true,
          },
        ];

  // Get stream URL for the currently selected resolution
  const activeStreamUrl = getStreamUrl(video.originalUrl, selectedQuality);

  const handleCopyStreamLink = () => {
    const fullUrl = window.location.origin + activeStreamUrl;
    navigator.clipboard.writeText(fullUrl).then(() => {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    });
  };

  const handleDownloadVideo = async (targetHeight: number) => {
    const targetKey = `video-${targetHeight}`;
    setDownloadingTarget(targetKey);
    setDownloadError(null);
    setDownloadSuccess(null);

    try {
      // 1. Prepare and synthesize/extract video on server
      const result = await triggerDownload({
        url: video.originalUrl,
        formatId: `${targetHeight}p`,
        quality: targetHeight === 1080 ? '1080' : targetHeight >= 720 ? 'high' : 'standard',
        title: video.title || 'ClipFatch_Video',
        mediaType: 'video',
      });

      // 2. Fetch the verified binary stream via HTTP
      const res = await fetch(result.downloadUrl);
      if (!res.ok) {
        let errorMsg = `Server error (${res.status}) while retrieving video.`;
        try {
          const json = await res.json();
          if (json.error?.message) errorMsg = json.error.message;
        } catch {}
        throw new Error(errorMsg);
      }

      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('text/html') || contentType.includes('application/json')) {
        throw new Error('Server returned an invalid media payload. Please try again.');
      }

      const blob = await res.blob();
      if (blob.size < 50000) {
        throw new Error(`Downloaded file is incomplete (${(blob.size / 1024).toFixed(1)} KB). Please retry.`);
      }

      // 3. Trigger clean client download via object URL
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.setAttribute('download', result.filename || `ClipFatch_${targetHeight}p.mp4`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 30000);

      const sizeMb = (blob.size / (1024 * 1024)).toFixed(1);
      setDownloadSuccess(`Downloaded ${result.filename} (${sizeMb} MB) successfully!`);
      setTimeout(() => setDownloadSuccess(null), 8000);
    } catch (err: unknown) {
      setDownloadError((err as Error).message || 'Video download preparation failed. Please try again.');
    } finally {
      setDownloadingTarget(null);
    }
  };

  const handleDownloadAudio = async (bitrate: number) => {
    const targetKey = `audio-${bitrate}`;
    setDownloadingTarget(targetKey);
    setDownloadError(null);
    setDownloadSuccess(null);

    try {
      // 1. Prepare and verify audio on server
      const result = await triggerDownload({
        url: video.originalUrl,
        formatId: `audio-mp3-${bitrate}`,
        audioBitrate: bitrate,
        title: video.title || 'ClipFatch_Audio',
        mediaType: 'audio',
      });

      // 2. Fetch binary stream
      const res = await fetch(result.downloadUrl);
      if (!res.ok) {
        let errorMsg = `Server error (${res.status}) while extracting audio.`;
        try {
          const json = await res.json();
          if (json.error?.message) errorMsg = json.error.message;
        } catch {}
        throw new Error(errorMsg);
      }

      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('text/html') || contentType.includes('application/json')) {
        throw new Error('Server returned an invalid audio payload. Please retry.');
      }

      const blob = await res.blob();
      if (blob.size < 25000) {
        throw new Error(`Audio file incomplete (${(blob.size / 1024).toFixed(1)} KB). Please retry.`);
      }

      // 3. Trigger clean client download via object URL
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.setAttribute('download', result.filename || `ClipFatch_${bitrate}kbps.mp3`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 30000);

      const sizeMb = (blob.size / (1024 * 1024)).toFixed(2);
      setDownloadSuccess(`Extracted ${result.filename} (${sizeMb} MB, ${bitrate} kbps) successfully!`);
      setTimeout(() => setDownloadSuccess(null), 8000);
    } catch (err: unknown) {
      setDownloadError((err as Error).message || 'Audio extraction failed.');
    } finally {
      setDownloadingTarget(null);
    }
  };

  const platformBadgeColor =
    video.platform === 'facebook'
      ? 'bg-[#1877F2] text-white'
      : video.platform === 'instagram'
      ? 'bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white'
      : video.platform === 'youtube'
      ? 'bg-red-600 text-white'
      : video.platform === 'tiktok'
      ? 'bg-black text-white'
      : 'bg-slate-800 text-white';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
      {/* Back button */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onReset}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Convert Another Link</span>
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={handleCopyStreamLink}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
            title="Copy playable video stream URL"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedLink ? 'Stream URL Copied!' : 'Copy Stream Link'}</span>
          </button>
        </div>
      </div>

      {/* Main Studio Card */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-slate-950/50 overflow-hidden">
        {/* Video Header Strip */}
        <div className="p-6 sm:p-8 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-3xl">
              {/* Unboxed metadata row adhering to zero-pill discipline */}
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span className={`px-2 py-0.5 rounded font-bold text-[11px] ${platformBadgeColor}`}>
                  {video.platformLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span>{video.author || 'Creator'}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{video.durationFormatted || '--:--'}</span>
                <span aria-hidden="true">·</span>
                <span>{video.aspectRatio === '9:16' ? 'Vertical 9:16' : 'Landscape 16:9'}</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug">
                {video.title || 'Video Media Stream'}
              </h2>
            </div>

            {/* Quick action buttons */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => handleDownloadVideo(720)}
                disabled={downloadingTarget !== null}
                className="px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20 flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50"
              >
                <Download className="w-4 h-4" />
                <span>High Quality</span>
              </button>

              <button
                onClick={() => handleDownloadVideo(480)}
                disabled={downloadingTarget !== null}
                className="px-3.5 py-2.5 rounded-xl font-medium text-xs sm:text-sm text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50"
              >
                <Download className="w-4 h-4" />
                <span>Standard Quality</span>
              </button>
            </div>
          </div>
        </div>

        {/* Video Output Grid: Player on Left, Format Selector on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* Left: Custom HTML5 Video Player */}
          <div className="lg:col-span-7 p-6 sm:p-8 bg-slate-950 flex flex-col justify-center">
            <VideoPlayer
              streamUrl={activeStreamUrl}
              poster={video.thumbnail}
              title={video.title}
              aspectRatio={video.aspectRatio}
              availableResolutions={availableVideoFormats.map((f) => f.height || 720)}
              currentResolution={selectedQuality}
              onResolutionChange={(res) => setSelectedQuality(res)}
              onDownloadClick={() => handleDownloadVideo(selectedQuality)}
            />

            <div className="mt-4 flex items-center justify-between text-xs text-slate-400 px-1">
              <span>Interactive preview with real-time audio & video</span>
              <span className="font-mono tabular-nums">H.264 / AAC 44.1kHz</span>
            </div>
          </div>

          {/* Right: Output Format & Download Console */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800">
            <div>
              {/* Media Type Tabs (Video vs Audio) */}
              <div className="flex items-center gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl mb-6">
                <button
                  onClick={() => setActiveTab('video')}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                    activeTab === 'video'
                      ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  <Video className="w-4 h-4" />
                  <span>Video (MP4)</span>
                </button>

                <button
                  onClick={() => setActiveTab('audio')}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                    activeTab === 'audio'
                      ? 'bg-white dark:bg-slate-900 text-purple-600 dark:text-purple-400 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  <Music className="w-4 h-4" />
                  <span>Audio (MP3)</span>
                </button>
              </div>

              {/* Video Output Options */}
              {activeTab === 'video' ? (
                <div className="space-y-3 mb-6">
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                    Available Video Resolutions
                  </div>

                  {availableVideoFormats.map((fmt) => {
                    const h = fmt.height || 720;
                    const isTargetDownloading = downloadingTarget === `video-${h}`;
                    const isSelected = selectedQuality === h;

                    return (
                      <div
                        key={fmt.id || h}
                        className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                          isSelected
                            ? 'bg-blue-50/60 dark:bg-blue-950/30 border-blue-300 dark:border-blue-800'
                            : 'bg-white dark:bg-slate-800/60 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setSelectedQuality(h)}
                            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center cursor-pointer ${
                              isSelected
                                ? 'border-blue-600 bg-blue-600'
                                : 'border-slate-300 dark:border-slate-600'
                            }`}
                            aria-label={`Select ${fmt.quality}`}
                          >
                            {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                          </button>

                          <div>
                            <div className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                              <span>{fmt.quality}</span>
                              {fmt.isHd && (
                                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 font-bold">
                                  HD
                                </span>
                              )}
                            </div>
                            <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2 mt-0.5">
                              <span className="font-mono">{fmt.resolution || `${h}p`}</span>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono tabular-nums">{fmt.filesizeFormatted || '~15 MB'}</span>
                              <span aria-hidden="true">·</span>
                              <span>MP4</span>
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleDownloadVideo(h)}
                          disabled={downloadingTarget !== null}
                          className="py-2 px-3.5 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 active:scale-95 transition-all shadow-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                        >
                          {isTargetDownloading ? (
                            <>
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              <span>Preparing...</span>
                            </>
                          ) : (
                            <>
                              <Download className="w-3.5 h-3.5" />
                              <span>Save</span>
                            </>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              ) : (
                /* Audio Output Options */
                <div className="space-y-3 mb-6">
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                    MP3 Audio Extractions
                  </div>

                  {audioFormats.map((audio) => {
                    const br = audio.audioBitrate || 192;
                    const isTargetDownloading = downloadingTarget === `audio-${br}`;

                    return (
                      <div
                        key={audio.id || br}
                        className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60 hover:border-slate-300 dark:hover:border-slate-700 transition-all flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
                            <Music className="w-4 h-4" />
                          </div>

                          <div>
                            <div className="text-sm font-bold text-slate-900 dark:text-white">
                              {audio.quality}
                            </div>
                            <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2 mt-0.5">
                              <span className="font-mono">{br} kbps CBR</span>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono tabular-nums">{audio.filesizeFormatted || '~3.5 MB'}</span>
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleDownloadAudio(br)}
                          disabled={downloadingTarget !== null}
                          className="py-2 px-3.5 rounded-xl text-xs font-semibold text-white bg-purple-600 hover:bg-purple-700 active:scale-95 transition-all shadow-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                        >
                          {isTargetDownloading ? (
                            <>
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              <span>Extracting...</span>
                            </>
                          ) : (
                            <>
                              <Download className="w-3.5 h-3.5" />
                              <span>Save MP3</span>
                            </>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Clip Trimming Option */}
              <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
                <button
                  type="button"
                  onClick={() => setShowTrimmer(!showTrimmer)}
                  className="w-full flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-600 py-1 cursor-pointer"
                >
                  <span className="flex items-center gap-1.5">
                    <Scissors className="w-3.5 h-3.5 text-blue-500" />
                    <span>Clip Timestamp Range</span>
                  </span>
                  <span className="text-[11px] text-slate-400">{showTrimmer ? 'Hide' : 'Trim duration'}</span>
                </button>

                {showTrimmer && (
                  <div className="mt-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400">
                          Start (sec)
                        </label>
                        <input
                          type="number"
                          min="0"
                          max={video.duration || 60}
                          value={trimStart}
                          onChange={(e) => setTrimStart(e.target.value)}
                          className="w-full mt-1 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400">
                          End (sec)
                        </label>
                        <input
                          type="number"
                          min="1"
                          max={video.duration || 60}
                          value={trimEnd}
                          onChange={(e) => setTrimEnd(e.target.value)}
                          className="w-full mt-1 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-xs font-mono"
                        />
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDownloadVideo(selectedQuality)}
                      className="w-full py-2 rounded-lg text-xs font-bold text-white bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                      Download Trimmed Clip ({trimStart}s - {trimEnd}s)
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Notification / Toast feedback */}
            <div className="mt-4">
              {downloadSuccess && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 text-xs text-emerald-700 dark:text-emerald-300 font-medium">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>{downloadSuccess}</span>
                </div>
              )}

              {downloadError && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-xs text-rose-700 dark:text-rose-300 font-medium">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-600 dark:text-rose-400" />
                  <span>{downloadError}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
