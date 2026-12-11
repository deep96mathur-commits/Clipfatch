import React from 'react';
import { Copy, Search, Sliders, Download, CheckCircle } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Copy Public Video Link',
      desc: 'Open Facebook, Instagram, or X (Twitter). Tap Share or the three-dots menu on the public video, reel, or clip, and choose "Copy Link".',
      icon: Copy,
      color: 'blue',
    },
    {
      num: '02',
      title: 'Paste into ClipFatch',
      desc: 'Paste the copied URL into the search bar above. ClipFatch instantly connects to analyze the stream, resolution options, and available audio.',
      icon: Search,
      color: 'indigo',
    },
    {
      num: '03',
      title: 'Select Format & Quality',
      desc: 'Choose between 1080p Full HD, 720p HD, 480p SD MP4 video or 320 kbps high-fidelity MP3 audio. You can preview the video right in the player.',
      icon: Sliders,
      color: 'purple',
    },
    {
      num: '04',
      title: 'Save Directly to Device',
      desc: 'Click Download. The remuxed file saves directly to your device storage, Downloads folder, or iOS/Android camera roll with zero watermarks.',
      icon: Download,
      color: 'emerald',
    },
  ];

  return (
    <section id="how-it-works" className="py-16 sm:py-20 bg-slate-100/60 dark:bg-slate-900/50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Step-by-Step Guide
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-2">
            How to Download Videos with ClipFatch
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            No software installation, no browser extensions, and no registration. Follow these four quick steps:
          </p>
        </div>

        {/* 4-Step Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="relative p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-md shadow-slate-200/30 dark:shadow-slate-950/30 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                      STEP {step.num}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700/60 flex items-center gap-1.5 text-[11px] font-medium text-slate-400 dark:text-slate-500">
                  <CheckCircle className="w-3.5 h-3.5 text-blue-500" />
                  <span>Free &amp; instant processing</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
