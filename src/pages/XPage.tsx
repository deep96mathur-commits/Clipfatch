import React, { useRef } from 'react';
import { Hero, HeroHandle } from '../components/Hero.tsx';
import { ResultCard } from '../components/ResultCard.tsx';
import { NoticeBanner } from '../components/NoticeBanner.tsx';
import { FaqSection } from '../components/FaqSection.tsx';
import { VideoInfo } from '../types/index.ts';
import { Film, Music, ShieldCheck, ArrowRight, Zap, Share2, Smartphone } from 'lucide-react';

interface PlatformPageProps {
  onFetchVideo: (url: string) => void;
  isLoading: boolean;
  videoData: VideoInfo | null;
  onReset: () => void;
  onNavigate: (path: string) => void;
  onOpenTerms: () => void;
}

export const XPage: React.FC<PlatformPageProps> = ({
  onFetchVideo,
  isLoading,
  videoData,
  onReset,
  onNavigate,
  onOpenTerms,
}) => {
  const heroRef = useRef<HeroHandle>(null);

  const xFaqs = [
    {
      question: 'How do I download videos from X (Twitter) in the highest resolution?',
      answer:
        'X encodes videos into multiple HLS bitrates (usually 360p, 720p, and 1080p). ClipFatch analyzes the master manifest and automatically provides the highest available bitrate MP4 video file.',
    },
    {
      question: 'Can I save Twitter animated GIFs as MP4 files?',
      answer:
        'Yes. On X, GIFs are technically delivered as silent looped MP4 video streams. ClipFatch downloads them as standard MP4 files that you can play, share, or edit anywhere.',
    },
    {
      question: 'How do I copy a video link from the X mobile app?',
      answer:
        'Below the tweet containing the video, tap the "Share" icon (arrow pointing up or connected dots) and tap "Copy Link". Then paste the URL into ClipFatch.',
    },
    {
      question: 'Can I extract MP3 audio from X video tweets or interviews?',
      answer:
        'Yes! You can choose 320 kbps, 128 kbps, or 48 kbps MP3 audio to download podcasts, news clips, or music performances published on X.',
    },
  ];

  return (
    <div className="space-y-12">
      {/* Hero Downloader with single H1 */}
      <Hero
        ref={heroRef}
        onFetchVideo={onFetchVideo}
        isLoading={isLoading}
        onOpenTerms={onOpenTerms}
        badge="Dedicated X (Twitter) Video Downloader"
        title={
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12] mb-4 text-balance">
            X (Twitter){' '}
            <span className="bg-gradient-to-r from-slate-900 via-blue-600 to-indigo-600 dark:from-white dark:via-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
              Video Downloader
            </span>
          </h1>
        }
        subtitle="Save public videos, tweet clips, and animated GIFs from X (Twitter) in crystal-clear MP4 or convert to 320 kbps MP3 audio. Fast, secure, and mobile-ready."
        placeholder="Paste X or Twitter tweet URL (e.g., https://x.com/username/status/...)"
        sampleLinks={[
          {
            label: 'Sample X Tweet Clip',
            url: 'https://twitter.com/NASA/status/1800000000000000000',
            icon: '𝕏',
            bg: 'bg-black',
          },
        ]}
      />

      {/* Permission Notice */}
      <NoticeBanner />

      {/* Results Container */}
      {videoData && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <ResultCard video={videoData} onReset={onReset} />
        </div>
      )}

      {/* Unique X Explainer Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-md">
          <div className="max-w-3xl">
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              High-Bitrate HLS Parsing
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1 mb-4">
              Download Full HD Videos &amp; GIFs from X (Twitter)
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              Videos on X are delivered via complex adaptive HTTP Live Streaming (HLS) protocols with dynamic segment fragmentation. ClipFatch inspects the complete m3u8 playlist, selects the highest resolution bitrate variant, and packages the stream into a clean, standalone MP4 file ready for offline storage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-slate-100 dark:border-slate-700/60">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white shrink-0">
                <Film className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Master HLS Quality</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Automatically extracts the maximum 1080p or 720p resolution without buffering loss.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">GIF to MP4 Conversion</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Save Twitter animated GIFs as lightweight, universally playable MP4 video files.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 shrink-0">
                <Music className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Speech &amp; Music MP3</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Extract clear audio tracks from press conferences, interview clips, and musical moments.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to Download from X */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-8 text-center">
          How to Download X (Twitter) Videos in 3 Steps
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <div className="text-xs font-mono font-bold text-slate-900 dark:text-white mb-2">STEP 1</div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">Copy Tweet URL</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Find the tweet with the video or GIF. Tap the Share icon and click "Copy link".
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <div className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400 mb-2">STEP 2</div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">Paste into ClipFatch</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Paste the tweet URL into ClipFatch to parse available resolutions and audio streams.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <div className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 mb-2">STEP 3</div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">Download File</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Select your quality and download high-definition MP4 or extract MP3 audio immediately.
            </p>
          </div>
        </div>
      </section>

      {/* X Specific FAQ */}
      <FaqSection
        faqs={xFaqs}
        title="X (Twitter) Video Downloader FAQ"
        subtitle="Common questions about downloading videos, clips, and GIFs from X."
      />

      {/* Cross-linking to other platforms */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 to-indigo-950 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold">Download Facebook &amp; Instagram Videos Too</h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Save reels, stories, and watch videos in 1080p Full HD with ClipFatch.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate('/facebook-downloader')}
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <span>Facebook Downloader</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('/instagram-downloader')}
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <span>Instagram Downloader</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
