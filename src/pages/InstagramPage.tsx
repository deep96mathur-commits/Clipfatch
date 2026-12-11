import React, { useRef } from 'react';
import { Hero, HeroHandle } from '../components/Hero.tsx';
import { ResultCard } from '../components/ResultCard.tsx';
import { NoticeBanner } from '../components/NoticeBanner.tsx';
import { FaqSection } from '../components/FaqSection.tsx';
import { VideoInfo } from '../types/index.ts';
import { Film, Music, ShieldCheck, ArrowRight, Sparkles, Smartphone, EyeOff } from 'lucide-react';

interface PlatformPageProps {
  onFetchVideo: (url: string) => void;
  isLoading: boolean;
  videoData: VideoInfo | null;
  onReset: () => void;
  onNavigate: (path: string) => void;
  onOpenTerms: () => void;
}

export const InstagramPage: React.FC<PlatformPageProps> = ({
  onFetchVideo,
  isLoading,
  videoData,
  onReset,
  onNavigate,
  onOpenTerms,
}) => {
  const heroRef = useRef<HeroHandle>(null);

  const igFaqs = [
    {
      question: 'Are downloaded Instagram reels saved without a watermark?',
      answer:
        'Yes! ClipFatch retrieves the raw MP4 video stream directly from public CDN distribution servers. The downloaded video does not have any added watermarks, usernames, or platform logo overlays.',
    },
    {
      question: 'How do I download Instagram Reels on my iPhone or iPad?',
      answer:
        'Copy the reel link from Instagram, paste it into ClipFatch on Safari, and tap Download. In Safari Downloads, tap the video file, tap the iOS Share icon at the bottom, and select "Save Video" to store it directly in your Photos camera roll.',
    },
    {
      question: 'Can I extract audio from an Instagram Reel as an MP3?',
      answer:
        'Yes. ClipFatch isolates the original audio track and lets you download a clean 320 kbps, 128 kbps, or 48 kbps MP3 file. Ideal for saving trending sounds, speeches, and podcast clips.',
    },
    {
      question: 'Why does an Instagram link say private or not found?',
      answer:
        'ClipFatch only accesses publicly viewable content. If an Instagram account is set to private, or if the reel has geographical or age restrictions, our servers cannot access the media stream without user credentials.',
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
        badge="Dedicated Instagram Video & Reels Downloader"
        title={
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12] mb-4 text-balance">
            Instagram{' '}
            <span className="bg-gradient-to-r from-amber-500 via-rose-500 to-purple-600 bg-clip-text text-transparent">
              Video Downloader
            </span>
          </h1>
        }
        subtitle="Save public Instagram Reels, videos, and audio tracks in crisp high-definition MP4 or 320 kbps MP3 without added watermarks. Fast and free."
        placeholder="Paste Instagram reel or video URL (e.g., https://www.instagram.com/reel/...)"
        sampleLinks={[
          {
            label: 'Sample Instagram Reel',
            url: 'https://www.instagram.com/reel/C8xyzSAMPLE/',
            icon: 'ig',
            bg: 'bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600',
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

      {/* Unique Instagram Explainer Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-md">
          <div className="max-w-3xl">
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">
              Clean Stream Extraction
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1 mb-4">
              Watermark-Free Instagram Video &amp; Reel Downloads
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              When you download videos through standard screen recording or generic screen-capture apps, video quality is degraded and unwanted icons cover the frame. ClipFatch analyzes the underlying media protocol to fetch the untouched H.264 stream directly. The result is crystal-clear 1080x1920 video at the original bit rate with pristine audio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-slate-100 dark:border-slate-700/60">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Zero Watermarks</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Enjoy your favorite reels without annoying watermark overlays, logos, or author tags.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 shrink-0">
                <Music className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Reel Audio to MP3</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Convert trending sounds and voiceovers directly into high-fidelity 320 kbps MP3 files.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 shrink-0">
                <Smartphone className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Mobile Camera Roll Ready</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Seamlessly saves into iOS Photos or Android Gallery ready for personal offline viewing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to Download from Instagram */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-8 text-center">
          How to Save Instagram Reels in 3 Steps
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <div className="text-xs font-mono font-bold text-rose-600 dark:text-rose-400 mb-2">STEP 1</div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">Copy Reel Link</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              In Instagram, tap the three dots or Share icon on any public reel and choose "Copy Link".
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <div className="text-xs font-mono font-bold text-purple-600 dark:text-purple-400 mb-2">STEP 2</div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">Paste into ClipFatch</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Paste the reel URL into the search box. ClipFatch verifies the video stream and quality options.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <div className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400 mb-2">STEP 3</div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">Save MP4 or MP3</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Download the clean HD MP4 video or extract the audio track as an MP3 directly to your device.
            </p>
          </div>
        </div>
      </section>

      {/* Instagram Specific FAQ */}
      <FaqSection
        faqs={igFaqs}
        title="Instagram Reels & Video Downloader FAQ"
        subtitle="Common questions about saving Instagram public reels, posts, and audio tracks."
      />

      {/* Cross-linking to other platforms */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-purple-900 to-rose-950 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold">Looking for Facebook or X Video Downloader?</h3>
            <p className="text-xs sm:text-sm text-rose-200 mt-1">
              ClipFatch supports Full HD video extraction across Facebook and X (Twitter) as well.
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
              onClick={() => onNavigate('/x-downloader')}
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <span>X (Twitter) Downloader</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
