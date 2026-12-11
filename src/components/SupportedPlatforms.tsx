import React from 'react';
import { Check, ArrowRight } from 'lucide-react';

interface SupportedPlatformsProps {
  onSelectSample?: (sampleUrl: string) => void;
  onNavigate?: (path: string) => void;
}

export const SupportedPlatforms: React.FC<SupportedPlatformsProps> = ({
  onSelectSample,
  onNavigate,
}) => {
  return (
    <section id="platforms" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
          Platform Coverage
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
          Dedicated Platform Downloaders
        </h2>
        <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-600 dark:text-slate-400">
          ClipFatch specializes in high-speed, reliable video and audio extraction for the world's most popular platforms.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Facebook */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-5">
              <div className="w-12 h-12 rounded-2xl bg-[#1877F2]/10 flex items-center justify-center">
                <div className="w-8 h-8 rounded-xl bg-[#1877F2] text-white flex items-center justify-center font-bold text-lg shadow-xs">
                  f
                </div>
              </div>
              <span className="text-[11px] font-bold font-mono px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300">
                1080p FULL HD
              </span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              Facebook Downloader
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-5 leading-relaxed">
              Download public Facebook Reels, Watch clips, and timeline videos with synchronized audio.
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-6">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Reels &amp; Watch in 1080p &amp; 720p HD</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Synchronized AAC audio remuxing</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>320 kbps MP3 audio conversion</span>
              </li>
            </ul>
          </div>
          <div className="space-y-2 pt-2">
            {onNavigate && (
              <a
                href="/facebook-downloader"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/facebook-downloader');
                }}
                className="w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm shadow-blue-500/20"
              >
                <span>Open Facebook Downloader</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            )}
            {onSelectSample && (
              <button
                type="button"
                onClick={() => onSelectSample('https://www.facebook.com/reel/10158792070386729')}
                className="w-full py-2 px-3 rounded-lg text-xs font-medium text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/60 transition-colors cursor-pointer text-center"
              >
                Test Sample FB Reel
              </button>
            )}
          </div>
        </div>

        {/* Instagram */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-5">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500/10 via-rose-500/10 to-purple-600/10 flex items-center justify-center">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center font-bold text-sm shadow-xs">
                  ig
                </div>
              </div>
              <span className="text-[11px] font-bold font-mono px-2.5 py-1 rounded-md bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300">
                NO WATERMARK
              </span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              Instagram Downloader
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-5 leading-relaxed">
              Save public Instagram Reels, videos, and music audio in original high-definition MP4.
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-6">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Original 1080x1920 vertical format</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Zero added watermarks or logos</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Reel soundtrack &amp; audio to MP3</span>
              </li>
            </ul>
          </div>
          <div className="space-y-2 pt-2">
            {onNavigate && (
              <a
                href="/instagram-downloader"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/instagram-downloader');
                }}
                className="w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-amber-500 via-rose-500 to-purple-600 hover:opacity-95 transition-opacity flex items-center justify-center gap-2 cursor-pointer shadow-sm shadow-rose-500/20"
              >
                <span>Open Instagram Downloader</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            )}
            {onSelectSample && (
              <button
                type="button"
                onClick={() => onSelectSample('https://www.instagram.com/reel/C8xyzSAMPLE/')}
                className="w-full py-2 px-3 rounded-lg text-xs font-medium text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/60 transition-colors cursor-pointer text-center"
              >
                Test Sample IG Reel
              </button>
            )}
          </div>
        </div>

        {/* X (Twitter) */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-5">
              <div className="w-12 h-12 rounded-2xl bg-slate-900/10 dark:bg-white/10 flex items-center justify-center">
                <div className="w-8 h-8 rounded-xl bg-black text-white flex items-center justify-center font-bold text-sm shadow-xs">
                  𝕏
                </div>
              </div>
              <span className="text-[11px] font-bold font-mono px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                MASTER HLS
              </span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              X (Twitter) Downloader
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-5 leading-relaxed">
              Extract high-bitrate video tweets, clips, and animated GIFs from X (Twitter).
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-6">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Highest available bitrate MP4 quality</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Animated GIF to playable MP4</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Direct 320 kbps MP3 conversion</span>
              </li>
            </ul>
          </div>
          <div className="space-y-2 pt-2">
            {onNavigate && (
              <a
                href="/x-downloader"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/x-downloader');
                }}
                className="w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold text-white bg-slate-900 hover:bg-black dark:bg-slate-700 dark:hover:bg-slate-600 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm shadow-slate-900/20"
              >
                <span>Open X Downloader</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            )}
            {onSelectSample && (
              <button
                type="button"
                onClick={() => onSelectSample('https://twitter.com/NASA/status/1800000000000000000')}
                className="w-full py-2 px-3 rounded-lg text-xs font-medium text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/60 transition-colors cursor-pointer text-center"
              >
                Test Sample X Tweet
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
