import React, { useRef } from 'react';
import { Hero, HeroHandle } from '../components/Hero.tsx';
import { ResultCard } from '../components/ResultCard.tsx';
import { NoticeBanner } from '../components/NoticeBanner.tsx';
import { FaqSection } from '../components/FaqSection.tsx';
import { VideoInfo } from '../types/index.ts';
import { CheckCircle2, Film, Music, ShieldCheck, ArrowRight, Share2, Smartphone } from 'lucide-react';

interface PlatformPageProps {
  onFetchVideo: (url: string) => void;
  isLoading: boolean;
  videoData: VideoInfo | null;
  onReset: () => void;
  onNavigate: (path: string) => void;
  onOpenTerms: () => void;
}

export const FacebookPage: React.FC<PlatformPageProps> = ({
  onFetchVideo,
  isLoading,
  videoData,
  onReset,
  onNavigate,
  onOpenTerms,
}) => {
  const heroRef = useRef<HeroHandle>(null);

  const fbFaqs = [
    {
      question: 'Can I download Facebook Reels in 1080p Full HD with sound?',
      answer:
        'Yes. ClipFatch identifies the highest resolution video track (up to 1080x1920) and automatically remuxes the separated AAC audio stream using backend FFmpeg, ensuring your downloaded MP4 file has synchronized audio.',
    },
    {
      question: 'How do I copy a Facebook video or reel link from the mobile app?',
      answer:
        'In the Facebook app on iPhone or Android, tap the "Share" button beneath the video, then tap "Copy Link". If viewing a Reel, tap the three dots icon on the right and select "Copy link".',
    },
    {
      question: 'Can I download private Facebook videos or private group posts?',
      answer:
        'No. ClipFatch only works with publicly accessible Facebook links. We do not bypass privacy settings, account logins, or closed group restrictions.',
    },
    {
      question: 'Can I extract audio (MP3) from Facebook Watch clips?',
      answer:
        'Yes! Switch to the Audio tab after analysis to download a 320 kbps, 128 kbps, or 48 kbps MP3 file directly extracted from the original video stream.',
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
        badge="Dedicated Facebook Video Downloader"
        title={
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12] mb-4 text-balance">
            Facebook{' '}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Video Downloader
            </span>
          </h1>
        }
        subtitle="Download public Facebook Reels, Watch videos, and feed clips in 1080p Full HD MP4 or extract 320 kbps MP3 audio with full audio-video synchronization."
        placeholder="Paste Facebook video or reel URL (e.g., https://www.facebook.com/watch/?v=...)"
        sampleLinks={[
          {
            label: 'Sample FB Reel',
            url: 'https://www.facebook.com/reel/10158792070386729',
            icon: 'f',
            bg: 'bg-[#1877F2]',
          },
          {
            label: 'Sample FB Watch',
            url: 'https://www.facebook.com/watch/?v=10158792070386729',
            icon: 'f',
            bg: 'bg-[#1877F2]',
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

      {/* Unique Facebook Explainer Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-md">
          <div className="max-w-3xl">
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Facebook Stream Technology
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1 mb-4">
              How ClipFatch Downloads Facebook Videos in Full HD
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              Facebook uses dynamic DASH (Dynamic Adaptive Streaming over HTTP) manifests for videos, which splits 1080p video frames and AAC audio tracks into separate streams. Traditional downloaders fail or produce silent videos. ClipFatch runs real-time stream aggregation on our engine, remuxing both feeds into a standard MP4 file with the FastStart moov atom so your video plays instantly on all devices.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-slate-100 dark:border-slate-700/60">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 shrink-0">
                <Film className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Reels &amp; Watch in 1080p</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Vertical 9:16 reels and horizontal 16:9 watch programs saved at original resolution without compression artifacts.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 shrink-0">
                <Music className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">320 kbps MP3 Extraction</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Extract speeches, music performances, and background audio in pure high-bitrate MP3 format.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Public Media Privacy</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Zero logging, no account credentials required, and no persistent storage of downloaded media.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to Download from Facebook */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-8 text-center">
          How to Download Facebook Videos in 3 Steps
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <div className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400 mb-2">STEP 1</div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">Copy the Facebook Link</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Open Facebook, tap "Share" beneath any public video or reel, and click "Copy Link".
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <div className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 mb-2">STEP 2</div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">Paste into ClipFatch</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Paste the link in the input bar above. ClipFatch analyzes the available resolutions and audio channels.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <div className="text-xs font-mono font-bold text-purple-600 dark:text-purple-400 mb-2">STEP 3</div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">Download MP4 or MP3</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Pick 1080p, 720p, or 480p MP4, or switch to MP3 for audio only, and save directly to your device.
            </p>
          </div>
        </div>
      </section>

      {/* Facebook Specific FAQ */}
      <FaqSection
        faqs={fbFaqs}
        title="Facebook Video Downloader FAQ"
        subtitle="Common questions about saving Facebook public reels, watch videos, and audio tracks."
      />

      {/* Cross-linking to other platforms */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-900 to-indigo-950 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold">Need to download from other platforms?</h3>
            <p className="text-xs sm:text-sm text-blue-200 mt-1">
              ClipFatch also provides dedicated downloaders for Instagram Reels and X (Twitter) videos.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate('/instagram-downloader')}
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <span>Instagram Downloader</span>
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
