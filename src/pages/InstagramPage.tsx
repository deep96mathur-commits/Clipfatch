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
  EyeOff,
  Globe,
  Radio,
  Download,
  Copy,
  Zap,
  CheckCircle2,
  Layers,
  Monitor,
} from 'lucide-react';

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
      question: 'How to download Instagram videos online?',
      answer:
        'To download Instagram video files online, open Instagram and copy the link of any public post or Reel. Open our online Instagram video downloader at ClipFatch, paste the URL in the box, and tap Get Video. You can perform an Instagram video download online free directly to your mobile phone or PC in seconds.',
    },
    {
      question: 'How to download Instagram Reels?',
      answer:
        'Using our dedicated Instagram reels video downloader, simply tap the Share icon on any public Reel and copy the URL. Paste it into ClipFatch to perform an Instagram reels video download. The tool fetches the original high-bitrate vertical video so you can download Instagram reels video in native quality.',
    },
    {
      question: 'How to download Instagram videos without watermark?',
      answer:
        'ClipFatch directly retrieves the original source stream from Instagram CDN servers. Unlike screen recorders, you get a clean Instagram video download without watermark and Instagram video download without logo. There are no stamps, author overlays, or watermarks added to your downloaded file.',
    },
    {
      question: 'How to download Instagram videos in HD?',
      answer:
        'ClipFatch automatically selects the highest resolution manifest provided by Instagram. You can complete an Instagram video download HD and Instagram video download 1080p with full fidelity and synchronized stereo audio, preserving original colors and frame rates.',
    },
    {
      question: 'Can I download Instagram videos in 4K?',
      answer:
        'Instagram natively caps video uploads at 1080p Full HD resolution. When you request an Instagram video download 4K, our engine delivers the maximum possible 1080p source bit rate without artificial compression or upscaling artifacts.',
    },
    {
      question: 'How to save Instagram Reels in my gallery?',
      answer:
        'On mobile, complete an Instagram reels video download in gallery by downloading the MP4 file in your mobile browser. On Android, the file automatically saves to your Downloads and Gallery. On iPhone, open the downloaded file in Safari, tap Share, and select "Save Video" to place it into your Photos camera roll.',
    },
    {
      question: 'Can I download Instagram videos using a link?',
      answer:
        'Yes. You can perform an Instagram video download by link or Instagram link video download with ease. Simply copy the public link and use ClipFatch to download video from Instagram link without installing any software.',
    },
    {
      question: 'Can I download Instagram videos on Android?',
      answer:
        'Yes! You do not need an Instagram video download app or an untrusted Instagram video downloader APK. Simply visit our website in Chrome or any browser to enjoy an Instagram video download application free experience on Android.',
    },
    {
      question: 'Can I download Instagram videos on iPhone?',
      answer:
        'Yes. Open Safari on iOS, paste your link, tap Get Video, and download the MP4. You can play it immediately or save it directly into the iOS Files or Photos app.',
    },
    {
      question: 'Can I download Instagram videos with music?',
      answer:
        'Yes. Every Instagram video download with music remuxes the original soundtrack and voiceover into the MP4 container so your video never plays silently.',
    },
    {
      question: 'Can I download Instagram videos as MP3?',
      answer:
        'Yes. Our built-in audio converter lets you do an Instagram video to MP3 download and Instagram video audio download in 320 kbps, 128 kbps, or 48 kbps MP3 format.',
    },
    {
      question: 'Is Instagram video downloading free?',
      answer:
        'Yes. ClipFatch is a 100% Instagram video downloader free platform. You can enjoy unlimited Instagram video download for free without paying subscription fees or creating an account.',
    },
    {
      question: 'Does the Instagram video downloader work on Chrome?',
      answer:
        'Yes. It functions seamlessly as an Instagram video downloader Chrome web tool, operating on Google Chrome, Safari, Firefox, Edge, and mobile browsers without requiring extensions.',
    },
    {
      question: 'Can I download private Instagram videos?',
      answer:
        'No. ClipFatch is strictly designed for publicly accessible media. The service cannot bypass Instagram privacy restrictions, private account locks, or access content without authorization.',
    },
  ];

  return (
    <div className="space-y-12">
      {/* Hero Downloader with exact Single H1 */}
      <Hero
        ref={heroRef}
        onFetchVideo={onFetchVideo}
        isLoading={isLoading}
        onOpenTerms={onOpenTerms}
        badge="Online Instagram Video Downloader"
        title={
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.14] mb-4 text-balance">
            Instagram Video Downloader{' '}
            <span className="bg-gradient-to-r from-amber-500 via-rose-500 to-purple-600 bg-clip-text text-transparent">
              – Download Instagram Reels, Videos &amp; Stories Online
            </span>
          </h1>
        }
        subtitle="ClipFatch (along with FBDownloader.in tools) helps users download publicly accessible Instagram videos, Reels, and public stories using a copied link. Enjoy an Instagram video download online free in crystal-clear 1080p HD MP4 or extract 320 kbps MP3 without watermark."
        placeholder="Paste Instagram video, reel, or story link (e.g., https://www.instagram.com/reel/...)"
      />

      {/* Permission Notice Banner */}
      <NoticeBanner />

      {/* Results Container */}
      {videoData && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <ResultCard video={videoData} onReset={onReset} />
        </div>
      )}

      {/* Introduction Overview Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-md">
          <div className="max-w-3xl">
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">
              Reliable Social Media Tool
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1 mb-4">
              Download Instagram Videos Online Free
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
              ClipFatch provides a reliable, browser-based solution for anyone who wants to{' '}
              <strong className="text-slate-900 dark:text-white">download Instagram video</strong> clips and Reels without friction. Whether you are archiving your own creative portfolio, saving public educational reels, or grabbing memorable posts, our{' '}
              <strong className="text-slate-900 dark:text-white">Instagram video download website</strong> lets you complete an{' '}
              <strong className="text-slate-900 dark:text-white">Instagram video download online free</strong> with zero registration and zero software installation.
            </p>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              With our fast <strong className="text-slate-900 dark:text-white">online Instagram video downloader</strong>, all you need is an{' '}
              <strong className="text-slate-900 dark:text-white">Instagram video download link</strong>. Simply paste the link, inspect the stream in our built-in video player, and save the MP4 or MP3 file straight to your device.
            </p>
          </div>
        </div>
      </section>

      {/* 9 Structured H2 Sections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* H2 - Section 2: Reels Video Downloader */}
          <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-md flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-4">
                <Film className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                Instagram Reels Video Downloader
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                Our dedicated <strong className="text-slate-900 dark:text-white">Instagram reels video downloader</strong> is engineered for vertical 9:16 short clips. Perform an effortless{' '}
                <strong className="text-slate-900 dark:text-white">Instagram reel video download</strong> or full{' '}
                <strong className="text-slate-900 dark:text-white">Instagram reels download video</strong> task with complete audio-video synchronization.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 text-xs text-purple-600 dark:text-purple-400 font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>Full 9:16 vertical reels supported</span>
            </div>
          </div>

          {/* H2 - Section 3: Without Watermark */}
          <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-md flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                Download Instagram Videos Without Watermark
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                Avoid ugly screen stamps and author watermarks. Every{' '}
                <strong className="text-slate-900 dark:text-white">Instagram video download without watermark</strong> and{' '}
                <strong className="text-slate-900 dark:text-white">Instagram video download without logo</strong> provides untouched MP4 stream quality. Also popular for users searching for{' '}
                <strong className="text-slate-900 dark:text-white">Instagram video download bina watermark</strong>.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 text-xs text-rose-600 dark:text-rose-400 font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>No logos or watermarks added</span>
            </div>
          </div>

          {/* H2 - Section 4: HD and 4K */}
          <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-md flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4">
                <Monitor className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                Instagram Video Downloader HD and 4K
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                Get crystal-clear <strong className="text-slate-900 dark:text-white">Instagram video download HD</strong> and{' '}
                <strong className="text-slate-900 dark:text-white">Instagram video download 1080p</strong> directly from source manifests. While users frequently search for{' '}
                <strong className="text-slate-900 dark:text-white">Instagram video download 4K</strong>, we deliver the maximum native resolution provided by Instagram without quality loss.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 text-xs text-amber-600 dark:text-amber-400 font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>Native 1080p source bitrates</span>
            </div>
          </div>

          {/* H2 - Section 5: MP4 Format */}
          <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-md flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                <Layers className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                Download Instagram Videos in MP4 Format
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                Every file is packaged as a universally compatible{' '}
                <strong className="text-slate-900 dark:text-white">Instagram video download MP4</strong> container with FastStart moov atom optimization. Whether for an{' '}
                <strong className="text-slate-900 dark:text-white">Instagram post video download</strong> or status clip, it plays seamlessly on iOS, Android, macOS, and Windows.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 text-xs text-blue-600 dark:text-blue-400 font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>H.264 / AAC universal compatibility</span>
            </div>
          </div>

          {/* H2 - Section 6: Story Video Downloader */}
          <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-md flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
                <Radio className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                Instagram Story Video Downloader
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                Save publicly accessible stories and highlights before they expire with our{' '}
                <strong className="text-slate-900 dark:text-white">Instagram story video download</strong> and{' '}
                <strong className="text-slate-900 dark:text-white">Instagram status video download</strong> utility. Only public creator stories that are freely accessible without a login can be retrieved.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>Public stories &amp; highlights</span>
            </div>
          </div>

          {/* H2 - Section 7: Video to MP3 & Audio */}
          <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-md flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4">
                <Music className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                Instagram Video to MP3 and Audio Download
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                Love a trending background sound? Use our{' '}
                <strong className="text-slate-900 dark:text-white">Instagram video to MP3 download</strong> and{' '}
                <strong className="text-slate-900 dark:text-white">Instagram video audio download</strong> features. Save high-bitrate 320 kbps, 128 kbps, or 48 kbps audio or get an{' '}
                <strong className="text-slate-900 dark:text-white">Instagram video download with music</strong>.
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 text-xs text-indigo-600 dark:text-indigo-400 font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>320 kbps studio MP3 conversion</span>
            </div>
          </div>
        </div>

        {/* H2 - Section 8: How to Download Using a Link */}
        <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-md">
          <div className="max-w-3xl mb-8">
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">
              Link-Based Workflow
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1 mb-3">
              How to Download Instagram Videos Using a Link
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Downloading is simple when you do an <strong className="text-slate-900 dark:text-white">Instagram video download by link</strong> or{' '}
              <strong className="text-slate-900 dark:text-white">Instagram link video download</strong>. Follow these straightforward steps to{' '}
              <strong className="text-slate-900 dark:text-white">download video from Instagram link</strong>:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-700/60">
              <div className="w-9 h-9 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 font-bold flex items-center justify-center mb-3">
                1
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">Copy Instagram Link</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Open Instagram on phone or PC. Tap the Share button or three dots on any public Reel or video and choose &quot;Copy Link&quot;.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-700/60">
              <div className="w-9 h-9 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 font-bold flex items-center justify-center mb-3">
                2
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">Paste into ClipFatch</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Paste the URL into our search bar above. ClipFatch analyzes the available resolutions and extracts the clean CDN stream.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-700/60">
              <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 font-bold flex items-center justify-center mb-3">
                3
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">Download MP4 or MP3</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Choose 1080p, 720p, or 480p MP4 or audio MP3 to save the file directly to your camera roll or downloads folder.
              </p>
            </div>
          </div>
        </div>

        {/* H2 - Section 9: Mobile & Desktop Downloader */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 text-white shadow-xl">
          <div className="max-w-3xl mb-6">
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-rose-400">
              Cross-Device Freedom
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 mb-3">
              Instagram Video Downloader for Mobile and Desktop
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-4">
              You do not need to install an untrusted <strong className="text-white">Instagram video downloader APK</strong>, download a bloated{' '}
              <strong className="text-white">Instagram video download app</strong>, or search for an{' '}
              <strong className="text-white">Instagram video download application free</strong> on shady websites. ClipFatch is an{' '}
              <strong className="text-white">Instagram video downloader free</strong> tool that runs natively on Google Chrome as an{' '}
              <strong className="text-white">Instagram video downloader Chrome</strong> alternative, as well as Safari, Edge, and Firefox.
            </p>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              For users searching for regional phrases such as <strong className="text-white">Instagram se video download</strong>,{' '}
              <strong className="text-white">Instagram ki video download</strong>, or <strong className="text-white">Instagram ke video download</strong>: our platform works identically across all languages, enabling effortless{' '}
              <strong className="text-white">Instagram reels video download in gallery</strong> on Android and iPhone with zero watermarks.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-800 text-xs sm:text-sm text-slate-300">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Android Chrome &amp; Samsung Internet</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>iPhone &amp; iPad Safari camera roll</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Windows, Mac &amp; Linux desktops</span>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Search Term Cloud for High SEO Relevance */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4" aria-label="Popular search queries">
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-3">
            Popular Instagram Video Downloader Queries
          </h2>
          <div className="flex flex-wrap gap-2">
            {[
              'Instagram video downloader',
              'Instagram video download',
              'Download Instagram video',
              'Instagram reels video download',
              'Instagram video downloader online',
              'Instagram video download online free',
              'Instagram reels video downloader',
              'Instagram video download without watermark',
              'Instagram video download link',
              'Instagram video download MP4',
              'Instagram reel video download',
              'Instagram story video download',
              'Instagram reels download video',
              'Instagram reels video download in gallery',
              'Instagram status video download',
              'Instagram post video download',
              'Instagram video download 4K',
              'Instagram video download HD',
              'Instagram video download 1080p',
              'Instagram video download without logo',
              'Instagram video download with music',
              'Instagram video to MP3 download',
              'Instagram video audio download',
              'Instagram video download by link',
              'Instagram link video download',
              'Download video from Instagram link',
              'Online Instagram video downloader',
              'Instagram video downloader Chrome',
              'Instagram video downloader free',
              'Instagram video download website',
              'Instagram video downloader APK',
              'Instagram video download app',
              'Instagram video download application free',
              'Instagram se video download',
              'Instagram ki video download',
              'Instagram ke video download',
              'Instagram video download bina watermark',
              'Instagram video download for free',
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
            ClipFatch offers an efficient way to download publicly accessible Instagram video content. Simply paste your link to download MP4 video or 320 kbps MP3 audio directly to your device.
          </p>
        </div>
      </section>

      {/* Comprehensive 14-Question FAQ Accordion */}
      <FaqSection
        faqs={igFaqs}
        title="Frequently Asked Questions – Instagram Video Downloader"
        subtitle="Detailed answers on how to save Instagram Reels, videos, audio tracks, and mobile camera roll integration."
      />

      {/* Cross-linking to other platforms */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-purple-900 to-rose-950 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-lg">
          <div>
            <h3 className="text-xl font-bold">Need Facebook or X Video Downloader?</h3>
            <p className="text-xs sm:text-sm text-rose-200 mt-1">
              ClipFatch also provides dedicated tools for Facebook Reels, Watch videos, and X (Twitter) clips in Full HD.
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
