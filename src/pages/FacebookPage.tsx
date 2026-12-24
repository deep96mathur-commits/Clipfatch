import React, { useRef } from 'react';
import { Hero, HeroHandle } from '../components/Hero.tsx';
import { ResultCard } from '../components/ResultCard.tsx';
import { NoticeBanner } from '../components/NoticeBanner.tsx';
import { FaqSection } from '../components/FaqSection.tsx';
import { VideoInfo } from '../types/index.ts';
import {
  Film,
  Music,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Smartphone,
  Globe,
  Radio,
  CheckCircle2,
  Copy,
  Download,
  Zap,
} from 'lucide-react';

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
      question: 'How do I download Facebook videos without watermarks?',
      answer:
        'To download Facebook videos in original quality, copy the URL of any public video or Reel. Paste the URL into ClipFatch to download clean MP4 video without added watermarks or logos. ClipFatch preserves the original resolution directly from source streams.',
    },
    {
      question: 'How do I save Facebook Reels to my mobile gallery?',
      answer:
        'Saving Facebook Reels to your device is quick and straightforward. Tap Share on any Reel, copy the link, and paste it into ClipFatch. When downloading on Android or iOS, the file saves directly to your device storage and camera roll for offline viewing.',
    },
    {
      question: 'Can I download private Facebook videos or restricted group content?',
      answer:
        'No. ClipFatch is strictly dedicated to public media. We do not download private Facebook videos or bypass privacy restrictions, closed group gates, or login walls, ensuring complete respect for user privacy and copyright compliance.',
    },
    {
      question: 'How can I extract audio from a Facebook video or convert to MP3?',
      answer:
        'Our audio converter makes extracting MP3 audio quick and simple. After analyzing your link, choose high quality 320 kbps, standard 128 kbps, or compact 48 kbps MP3 format.',
    },
    {
      question: 'Do I need to install an app or APK file?',
      answer:
        'No. You do not need to install any apps, APK files, or browser extensions. ClipFatch runs entirely online in your browser on both mobile and desktop with zero installations required.',
    },
    {
      question: 'Can I download Facebook Live broadcasts?',
      answer:
        'Yes. You can download Facebook Live streams once the broadcast has concluded and the creator has published the recording as a public post.',
    },
    {
      question: 'Is ClipFatch compatible with Google Chrome and mobile browsers?',
      answer:
        'Yes. ClipFatch works across all modern browsers including Google Chrome, Safari, Firefox, Edge, Samsung Internet, and Brave without requiring plugins or extensions.',
    },
  ];

  return (
    <div className="space-y-12">
      {/* Hero Downloader with exact single H1 */}
      <Hero
        ref={heroRef}
        onFetchVideo={onFetchVideo}
        isLoading={isLoading}
        onOpenTerms={onOpenTerms}
        badge="Facebook Video &amp; Reels Downloader"
        title={
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12] mb-4 text-balance">
            Facebook{' '}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Video Downloader
            </span>
          </h1>
        }
        subtitle="Download public Facebook videos, Reels, and Watch clips in 1080p Full HD MP4 or extract 320 kbps MP3 audio. Fast, free online downloads with no account required."
        placeholder="Paste Facebook video or reel URL (e.g., https://www.facebook.com/watch/?v=...)"
      />

      {/* Permission Notice Banner */}
      <NoticeBanner />

      {/* Results Container */}
      {videoData && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <ResultCard video={videoData} onReset={onReset} />
        </div>
      )}

      {/* How to Download Guide (Step-by-Step) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Simple 3-Step Process
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mt-1 mb-3">
            How to download video from Facebook with ClipFatch
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Follow this quick guide to save any public Facebook clip, Reel, or Watch stream directly to your device.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-md flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center font-mono font-bold text-lg mb-4">
                01
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Copy Video or Reel Link
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                Open Facebook on mobile or web. Tap &quot;Share&quot; beneath any public video or Reel and copy the link from the share menu.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5 font-medium">
              <Copy className="w-3.5 h-3.5 text-blue-500" />
              <span>Supports public Facebook video &amp; reel links</span>
            </div>
          </div>

          <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-md flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-mono font-bold text-lg mb-4">
                02
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Paste Link into ClipFatch
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                Paste the URL in our input field above and tap Get Video. Our system immediately analyzes the stream and extracts available resolutions without requiring an app.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5 font-medium">
              <Zap className="w-3.5 h-3.5 text-indigo-500" />
              <span>Instant stream resolution &amp; format analysis</span>
            </div>
          </div>

          <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-md flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-mono font-bold text-lg mb-4">
                03
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Download MP4 or Extract MP3 Audio
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                Pick your preferred quality (1080p Full HD, 720p HD, or 480p SD), or extract high-bitrate MP3 audio with direct, fast downloads.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5 font-medium">
              <Download className="w-3.5 h-3.5 text-emerald-500" />
              <span>Full HD MP4 &amp; 320 kbps MP3 ready</span>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Matrix */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-md">
          <div className="max-w-3xl mb-8">
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Facebook Downloader Features
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1 mb-3">
              Reliable, Fast Facebook Media Downloads
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              ClipFatch is engineered from the ground up to solve the real challenges of downloading from Facebook: DASH audio-video stream separation, watermarks, and mobile gallery compatibility.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature 1: No watermark */}
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-700/60">
              <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-3">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
                No Added Watermarks
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Save clean, original content without blurry overlays or stamps. Perfect for creators archiving their original public footage with verified quality.
              </p>
            </div>

            {/* Feature 2: Reels Downloader */}
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-700/60">
              <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-3">
                <Film className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
                Facebook Reels Downloader
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Perform high-speed Reels downloads in vertical 9:16 aspect ratio up to 1080p, saving directly to your phone.
              </p>
            </div>

            {/* Feature 3: Audio Extraction */}
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-700/60">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-3">
                <Music className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
                High Quality Audio Extraction
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Effortlessly extract audio from Facebook video clips in 320 kbps, 128 kbps, or 48 kbps MP3 format.
              </p>
            </div>

            {/* Feature 4: No App / APK Required */}
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-700/60">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
                No App or APK Required
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Never install risky third-party downloader apps or sideload unverified APK files. ClipFatch works securely inside your browser.
              </p>
            </div>

            {/* Feature 5: Chrome & Browser Compatibility */}
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-700/60">
              <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-3">
                <Globe className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
                Full Browser Compatibility
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Operates smoothly directly from your web browser. Lightweight, fast, and works without bloated browser extensions.
              </p>
            </div>

            {/* Feature 6: Facebook Live */}
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-700/60">
              <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400 flex items-center justify-center mb-3">
                <Radio className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
                Save Recorded Live Videos
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Easily save Facebook Live streams once the broadcast has completed and been posted as a public recording by the creator.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technology & Workflow Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-md space-y-5 flex flex-col justify-between">
            <div>
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Audio &amp; Video Synchronization
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1 mb-4">
                DASH Stream Remuxing with FFmpeg
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                Facebook delivers high-definition video using dynamic DASH streams, which transmit 1080p video frames and AAC audio tracks through separate channels. When using basic tools or outdated scripts, users frequently end up with muted MP4 files.
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                ClipFatch solves this with backend FFmpeg pipeline remuxing. When you request a download, our server aggregates the separated video and audio feeds into a synchronized container with FastStart moov atom optimization. Whether you want to download Reels or Watch clips, the output is always 100% playable.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200/80 dark:border-blue-900/60">
              <p className="text-xs font-bold text-blue-900 dark:text-blue-200 uppercase tracking-wider mb-1">
                Direct In-Browser Preview &amp; Conversion
              </p>
              <p className="text-xs text-blue-800 dark:text-blue-300 leading-relaxed">
                ClipFatch delivers instant in-browser streaming previews, clean and direct downloads, and no deceptive download buttons or confusing redirects.
              </p>
            </div>
          </div>

          <div className="p-7 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white shadow-xl space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-blue-400" />
              <span>Mobile &amp; Gallery Saving Workflow</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Want to save Facebook videos directly to your smartphone?
            </p>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">iPhone / iPad:</strong> In Safari, paste the copied link, click Download, and tap the Downloads icon in Safari to save directly to Files or Photos.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Android:</strong> In Chrome, tap Download to trigger an automatic video download so it appears directly in your device gallery or camera roll.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Desktop (PC / Mac):</strong> Direct MP4 file saved to your standard Downloads directory in original 1080p Full HD.
                </span>
              </li>
            </ul>
            <div className="pt-2 text-xs text-slate-400 border-t border-slate-800">
              Compatible with Chrome, Safari, Firefox, Samsung Internet, and Brave browsers.
            </div>
          </div>
        </div>
      </section>

      {/* Comprehensive Facebook FAQ Accordion */}
      <FaqSection
        faqs={fbFaqs}
        title="Facebook Video Downloader FAQ"
        subtitle="Frequently asked questions about downloading Facebook Reels, Watch videos, MP3 audio, and privacy."
      />

      {/* Cross-linking to other platform downloaders */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold">Looking to download from Instagram or X?</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              ClipFatch supports Full HD video downloads and MP3 conversions across all top social platforms.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate('/instagram-downloader')}
              className="px-5 py-2.5 rounded-xl bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-semibold hover:border-blue-500 transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <span>Instagram Downloader</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('/x-downloader')}
              className="px-5 py-2.5 rounded-xl bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-semibold hover:border-blue-500 transition-colors cursor-pointer flex items-center gap-1.5"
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
