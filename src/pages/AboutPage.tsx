import React from 'react';
import { NoticeBanner } from '../components/NoticeBanner.tsx';
import { ShieldCheck, Zap, Lock, Cpu, Heart, CheckCircle2, ArrowRight } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      {/* Header with single H1 */}
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 tracking-wider uppercase">
          Our Mission &amp; Technology
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-2 mb-4">
          About ClipFatch
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          ClipFatch is a high-speed, privacy-first web utility built to help users analyze, stream, and save public social media videos and audio for lawful, personal offline use.
        </p>
      </div>

      {/* Permission Notice */}
      <NoticeBanner />

      {/* Mission Section */}
      <section className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-md space-y-6">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          Why We Built ClipFatch
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Modern social platforms make it difficult for creators, educators, journalists, and everyday users to backup public content they own or have permission to archive. Many online download tools are clogged with invasive popup advertisements, malware threats, slow queues, or require installing suspicious desktop extensions.
        </p>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          ClipFatch was developed to deliver a clean, dependable media extraction experience. Leveraging backend stream remuxing with FFmpeg, we combine separate video and audio streams into synchronized Full HD MP4 files and extract MP3 audio. Note that conversion fidelity depends on source quality, and 320 kbps encoding does not improve lower-quality source audio.
        </p>
      </section>

      {/* Core Principles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Ephemeral Processing</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              We process media ephemerally and do not require user accounts. Temporary files created during transcoding are deleted after delivery.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700 text-[11px] font-medium text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Strict Ephemeral Processing</span>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">FFmpeg Remuxing</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              We leverage high-performance media processing engines to resolve separated audio/video tracks into clean, universally playable MP4 and MP3 files.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700 text-[11px] font-medium text-blue-600 dark:text-blue-400 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>FastStart Moov Atom Included</span>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Copyright Respect</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              We uphold creator rights and copyright laws. ClipFatch provides designated DMCA contact channels and complies with intellectual property guidelines.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700 text-[11px] font-medium text-purple-600 dark:text-purple-400 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Dedicated DMCA Takedown Agent</span>
          </div>
        </div>
      </div>

      {/* Platform Navigation CTA */}
      <div className="p-8 rounded-3xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-center space-y-4">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
          Ready to try ClipFatch?
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-lg mx-auto">
          Start converting public videos from Facebook, Instagram, or X right now without registration.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={() => onNavigate('/')}
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors flex items-center gap-2 cursor-pointer shadow-md shadow-blue-500/25"
          >
            <span>Open Downloader</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => onNavigate('/contact')}
            className="px-6 py-3 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-sm font-semibold border border-slate-300 dark:border-slate-600 transition-colors cursor-pointer"
          >
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );
};
