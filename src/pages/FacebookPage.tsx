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
      question: 'How to download video from facebook without watermark?',
      answer:
        'To learn how to download video from facebook in original quality, simply copy the URL of any public video or reel using facebook download video copy link. Paste the URL into our tool to enjoy instant facebook video download without watermark. ClipFatch preserves the original resolution with zero added branding or logos.',
    },
    {
      question: 'How do I save a facebook reels video download in gallery on mobile?',
      answer:
        'Using our dedicated facebook reels video downloader, performing a facebook reels video download is effortless. Tap Share on any Reel, choose facebook video download link copy, and paste it into ClipFatch. When you download facebook reels video on Android or iOS, the file saves directly to your device storage, achieving automatic facebook reels video download in gallery for offline viewing.',
    },
    {
      question: 'Can I do a facebook private video download or download private facebook videos?',
      answer:
        'While users frequently search for facebook private video download, facebook video download private, or how to download private facebook videos mobile, ClipFatch is strictly dedicated to public media. We do not download private facebook videos or bypass privacy restrictions, closed group gates, or login walls, ensuring complete respect for user security and copyright compliance.',
    },
    {
      question: 'How can I download audio from facebook video or convert to MP3?',
      answer:
        'Our converter facebook video download engine makes facebook video to audio download quick and simple. After analyzing your link, switch to the Audio tab to access dedicated facebook video audio download options. You can easily download audio from facebook video clips in crystal-clear 320 kbps, 128 kbps, or 48 kbps MP3 format.',
    },
    {
      question: 'Do I need a facebook video downloader apk or facebook video downloader app?',
      answer:
        'No. You do not need an insecure facebook video downloader app or third-party facebook download video app. Avoid risky facebook video downloader apk files or suspicious facebook video download apps free download packages. ClipFatch runs 100% online in your browser with zero installations required.',
    },
    {
      question: 'How does ClipFatch compare to snapsave facebook video download?',
      answer:
        'ClipFatch is engineered as a faster, cleaner alternative to snapsave facebook video download. While other tools bombard you with aggressive popups or fail to sync DASH audio, our engine performs automated FFmpeg stream remuxing and browser-based stream preview before you download.',
    },
    {
      question: 'Can I download facebook live video broadcasts?',
      answer:
        'Yes! You can download facebook live video streams once the broadcast has finished and the creator has published the recorded session as a public video post. Just copy the URL and initiate your facebook video download through link.',
    },
    {
      question: 'Is www facebook video downloader compatible with Chrome and mobile browsers?',
      answer:
        'Yes. You can access the official www facebook video downloader from any modern browser. It functions as a lightweight facebook video downloader chrome alternative that works natively across Windows, Mac, iPhone, and Android without requiring extensions.',
    },
    {
      question: 'Facebook se video download kaise karein (How to save on mobile)?',
      answer:
        'Agar aap sochte hain ki facebook se video download kaise karein: Facebook app mein video ke neeche Share button dabayein, facebook copy link video download option choose karein, fir ClipFatch par paste karke ek click mein direct MP4 video apne mobile par save karein.',
    },
    {
      question: 'What is the easiest way to do a facebook video download copy link?',
      answer:
        'Simply tap the three dots or Share icon on any public post, select facebook download video link copy (or facebook video download copy), and paste it directly into our search bar for immediate processing.',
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
        badge="facebook video downloader online - download facebook videos"
        title={
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12] mb-4 text-balance">
            Facebook{' '}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Video Downloader
            </span>
          </h1>
        }
        subtitle="The ultimate facebook video downloader online - download facebook videos, Reels, and Watch clips in 1080p Full HD MP4 or extract 320 kbps MP3. Enjoy fast facebook video download online free with zero watermark."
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
            How to download video from facebook with ClipFatch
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
                Open Facebook on mobile or web. Tap &quot;Share&quot; beneath any public video and choose{' '}
                <strong className="text-slate-900 dark:text-white">facebook video download link copy</strong>. You can also use{' '}
                <strong className="text-slate-900 dark:text-white">facebook download video link copy</strong> or{' '}
                <strong className="text-slate-900 dark:text-white">facebook copy link video download</strong> from the three-dots menu.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5 font-medium">
              <Copy className="w-3.5 h-3.5 text-blue-500" />
              <span>Supports facebook video download copy link</span>
            </div>
          </div>

          <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-md flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-mono font-bold text-lg mb-4">
                02
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Paste into www facebook video downloader
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                Paste the URL in our input field above. Our system initiates an instant{' '}
                <strong className="text-slate-900 dark:text-white">facebook video download through link</strong>. It parses the video manifest and extracts available resolutions without needing a{' '}
                <strong className="text-slate-900 dark:text-white">facebook download video app</strong>.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5 font-medium">
              <Zap className="w-3.5 h-3.5 text-indigo-500" />
              <span>Instant facebook video download copy resolution</span>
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
                Pick your preferred quality (1080p Full HD, 720p HD, or 480p SD), or select{' '}
                <strong className="text-slate-900 dark:text-white">facebook video to audio download</strong> for 320 kbps MP3. Enjoy rapid{' '}
                <strong className="text-slate-900 dark:text-white">facebook video download online free</strong> with zero watermark.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5 font-medium">
              <Download className="w-3.5 h-3.5 text-emerald-500" />
              <span>Full HD MP4 &amp; 320 kbps MP3 ready</span>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Matrix for Target Keywords */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-md">
          <div className="max-w-3xl mb-8">
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Complete Facebook Downloader Toolkit
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1 mb-3">
              Why ClipFatch is the Best Facebook Video Downloader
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
                facebook video download without watermark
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
                facebook reels video downloader
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Perform high-speed <strong className="text-slate-800 dark:text-slate-200">facebook reels video download</strong> in vertical 9:16 aspect ratio up to 1080p, saving directly to your phone.
              </p>
            </div>

            {/* Feature 3: Audio Extraction */}
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-700/60">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-3">
                <Music className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
                facebook video audio download
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Use our <strong className="text-slate-800 dark:text-slate-200">converter facebook video download</strong> tool to effortlessly <strong className="text-slate-800 dark:text-slate-200">download audio from facebook video</strong> clips in 320 kbps MP3.
              </p>
            </div>

            {/* Feature 4: No App / APK Required */}
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-700/60">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
                No App or APK Download Needed
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Never install a risky <strong className="text-slate-800 dark:text-slate-200">facebook video downloader app</strong> or sideload a dangerous <strong className="text-slate-800 dark:text-slate-200">facebook video downloader apk</strong>. Avoid third-party <strong className="text-slate-800 dark:text-slate-200">facebook video download apps free download</strong> stores.
              </p>
            </div>

            {/* Feature 5: Chrome & Browser Compatibility */}
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-700/60">
              <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-3">
                <Globe className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
                facebook video downloader chrome ready
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Operates like a native <strong className="text-slate-800 dark:text-slate-200">facebook video downloader chrome</strong> solution directly from your browser. Lightweight, fast, and works without bloated extensions.
              </p>
            </div>

            {/* Feature 6: Facebook Live */}
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-700/60">
              <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400 flex items-center justify-center mb-3">
                <Radio className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
                download facebook live video streams
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Easily <strong className="text-slate-800 dark:text-slate-200">download facebook live video</strong> once the broadcast has completed and been posted as a public recording by the creator.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Advanced Technology & Snapsave Comparison Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              DASH Remuxing Engine
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Why Traditional Facebook Downloaders Give Silent Videos
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Facebook delivers high-definition video using dynamic DASH streams, which transmit 1080p video frames and AAC audio tracks through separate channels. When using basic tools or outdated scripts, users frequently end up with muted MP4 files.
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              ClipFatch solves this with backend FFmpeg pipeline remuxing. When you trigger a{' '}
              <strong className="text-slate-900 dark:text-white">facebook video download online free</strong>, our server aggregates the separated video and audio feeds into a synchronized container with FastStart moov atom optimization. Whether you want to{' '}
              <strong className="text-slate-900 dark:text-white">download facebook reels video</strong> or convert full-length Watch episodes, the output is always 100% playable.
            </p>
            <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200/80 dark:border-blue-900/60">
              <h4 className="text-xs font-bold text-blue-900 dark:text-blue-200 uppercase tracking-wider mb-1">
                Better than snapsave facebook video download
              </h4>
              <p className="text-xs text-blue-800 dark:text-blue-300 leading-relaxed">
                Unlike ad-heavy platforms like <strong className="font-semibold">snapsave facebook video download</strong>, ClipFatch delivers instant in-browser streaming preview, verified zero tracking, and no deceptive download buttons.
              </p>
            </div>
          </div>

          <div className="p-7 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white shadow-xl space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-blue-400" />
              <span>Mobile &amp; Gallery Saving Workflow</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Want to learn how <strong className="text-white">facebook se video download</strong> karein on your smartphone?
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
                  <strong className="text-white">Android:</strong> In Chrome, tap Download to trigger an automatic <strong className="text-white">facebook reels video download in gallery</strong> so it appears in your camera roll.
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

      {/* Target Search Term Cloud for High SEO Relevance */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4" aria-label="Target search queries">
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-3">
            Popular Facebook Video Downloader Queries
          </h2>
          <div className="flex flex-wrap gap-2">
            {[
              'facebook video downloader',
              'facebook video downloader app',
              'facebook video download without watermark',
              'facebook reels video download',
              'facebook private video download',
              'facebook download video app',
              'facebook video download link copy',
              'facebook video downloader chrome',
              'how to download video from facebook',
              'facebook video download apps free download',
              'facebook video to audio download',
              'facebook video audio download',
              'facebook video download online free',
              'snapsave facebook video download',
              'facebook video downloader apk',
              'converter facebook video download',
              'download private facebook videos',
              'facebook se video download',
              'facebook reels video download in gallery',
              'facebook video download through link',
              'facebook reels video downloader',
              'facebook video download private',
              'download facebook live video',
              'www facebook video downloader',
              'download audio from facebook video',
              'download private facebook videos mobile',
              'facebook download video link copy',
              'facebook video download copy',
              'facebook download video copy link',
              'download facebook reels video',
              'facebook video downloader online - download facebook videos',
              'facebook copy link video download',
            ].map((keyword) => (
              <span
                key={keyword}
                className="px-3 py-1 rounded-lg text-xs font-medium bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 shadow-2xs"
              >
                {keyword}
              </span>
            ))}
          </div>
          <p className="mt-4 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            ClipFatch provides a fast, secure, and free way to perform a facebook video download through link. All downloads are fetched directly from public Facebook CDN edge servers in 1080p, 720p, or high-bitrate MP3 format.
          </p>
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
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-900 to-indigo-950 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-lg">
          <div>
            <h3 className="text-xl font-bold">Looking to download from Instagram or X?</h3>
            <p className="text-xs sm:text-sm text-blue-200 mt-1">
              ClipFatch also provides dedicated tools for Instagram Reels without watermark and X (Twitter) videos in full HD.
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
