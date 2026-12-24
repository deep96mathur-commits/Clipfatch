import React from 'react';
import { Film, Music, CheckCircle2, Monitor, Smartphone, Cpu, ShieldCheck } from 'lucide-react';

export const SupportedFormats: React.FC = () => {
  return (
    <section className="py-16 bg-white dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800 transition-colors" id="formats">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 tracking-wider uppercase">
            High Fidelity Specifications
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mt-2">
            Supported Formats &amp; Resolutions
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            ClipFatch analyzes video streams in real-time, remuxing separate video and audio channels into fully compatible, synchronized MP4 video or pristine MP3 audio.
          </p>
        </div>

        {/* Two-Column Grid: Video Formats & Audio Formats */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Column 1: Video Output Specifications */}
          <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-blue-600/10 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                  <Film className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">MP4 Video Output</h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Universal H.264 video with AAC stereo audio</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700/60 flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-900 dark:text-white">1080p Full HD</span>
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">Recommended</span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">1920x1080 pixels (or 1080x1920 vertical for Reels). Full sharpness, original frame rate.</p>
                  </div>
                  <span className="text-xs font-mono font-medium text-slate-400 shrink-0">~15–50 MB</span>
                </div>

                <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700/60 flex items-start justify-between gap-4">
                  <div>
                    <span className="font-bold text-sm text-slate-900 dark:text-white">720p HD</span>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">1280x720 pixels (or 720x1280 vertical). Fast download, crisp on mobile screens.</p>
                  </div>
                  <span className="text-xs font-mono font-medium text-slate-400 shrink-0">~8–25 MB</span>
                </div>

                <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700/60 flex items-start justify-between gap-4">
                  <div>
                    <span className="font-bold text-sm text-slate-900 dark:text-white">480p SD</span>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">854x480 standard definition. Balanced data usage for limited connections.</p>
                  </div>
                  <span className="text-xs font-mono font-medium text-slate-400 shrink-0">~4–12 MB</span>
                </div>

                <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700/60 flex items-start justify-between gap-4">
                  <div>
                    <span className="font-bold text-sm text-slate-900 dark:text-white">360p Mobile</span>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">640x360 compact video. Ultra-lightweight file for instant messaging &amp; sharing.</p>
                  </div>
                  <span className="text-xs font-mono font-medium text-slate-400 shrink-0">~2–6 MB</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Includes FastStart moov atom for immediate web playback without buffering.</span>
            </div>
          </div>

          {/* Column 2: Audio Extraction Specifications */}
          <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-indigo-600/10 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                  <Music className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">MP3 Audio Extraction</h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Pure MPEG Audio Layer III converted with FFmpeg</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700/60 flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-900 dark:text-white">320 kbps (High Quality MP3)</span>
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">Highest Audio</span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Maximum bit rate available in MP3. High dynamic range, optimal for music &amp; podcasts (fidelity limited by original source audio).</p>
                  </div>
                  <span className="text-xs font-mono font-medium text-slate-400 shrink-0">~2.4 MB/min</span>
                </div>

                <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700/60 flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-900 dark:text-white">128 kbps Standard</span>
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">Default</span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Industry standard MP3 encoding. Great acoustic fidelity with small download size.</p>
                  </div>
                  <span className="text-xs font-mono font-medium text-slate-400 shrink-0">~0.9 MB/min</span>
                </div>

                <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700/60 flex items-start justify-between gap-4">
                  <div>
                    <span className="font-bold text-sm text-slate-900 dark:text-white">48 kbps Compact Voice</span>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Optimized for spoken interviews, lectures, and voice memos. Minimal data footprint.</p>
                  </div>
                  <span className="text-xs font-mono font-medium text-slate-400 shrink-0">~0.3 MB/min</span>
                </div>

                <div className="p-4 rounded-xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200/60 dark:border-blue-900/40">
                  <div className="flex items-center gap-2 text-xs font-semibold text-blue-900 dark:text-blue-200">
                    <ShieldCheck className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <span>Optimized Bitrate Muxing</span>
                  </div>
                  <p className="text-[11px] text-blue-800/80 dark:text-blue-300/80 mt-1">
                    Standard-compliant encoding at 320, 128, and 48 kbps guarantees clean header synchronization across legacy car stereos, iOS Music, and Android players.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Direct FFmpeg stream extraction with accurate ID3 tags.</span>
            </div>
          </div>
        </div>

        {/* Platform Compatibility Matrix */}
        <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-4">
            Cross-Platform Device &amp; Browser Compatibility
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs sm:text-sm">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 border border-slate-200 dark:border-slate-700">
                <Smartphone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 dark:text-white">iPhone &amp; iPad (iOS)</h4>
                <p className="text-slate-500 dark:text-slate-400 mt-0.5">
                  Save directly to Safari Downloads or camera roll via Files app. Full support for iOS 13+ with native MP4 &amp; MP3 playback.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 border border-slate-200 dark:border-slate-700">
                <Monitor className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 dark:text-white">Android Mobile</h4>
                <p className="text-slate-500 dark:text-slate-400 mt-0.5">
                  Downloads directly to your device storage in Google Chrome, Samsung Internet, Brave, and Firefox with one tap.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-white dark:bg-slate-900 text-purple-600 dark:text-purple-400 border border-slate-200 dark:border-slate-700">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 dark:text-white">Mac, Windows &amp; Linux</h4>
                <p className="text-slate-500 dark:text-slate-400 mt-0.5">
                  Full desktop browser support. Instant HTTP range seeking in-browser and high-speed multi-threaded downloads.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
