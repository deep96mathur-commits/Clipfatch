import React from 'react';
import { Play, ShieldAlert, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onNavClick: (target: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavClick }) => {
  const handleLink = (target: string, e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    onNavClick(target);
  };

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-slate-100 dark:border-slate-800/80">
          {/* Col 1: Brand & Mission */}
          <div className="space-y-3 md:col-span-1">
            <a
              href="/"
              onClick={(e) => handleLink('/', e)}
              className="flex items-center gap-2.5 text-left group cursor-pointer"
              aria-label="ClipFatch Home"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-xs">
                <Play className="w-4 h-4 fill-white ml-0.5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                Clip<span className="text-blue-600 dark:text-blue-400">Fatch</span>
              </span>
            </a>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm">
              Universal social media video downloader and audio converter. Save public videos, reels, and clips from Facebook, Instagram, and X in full 1080p MP4 or 320 kbps MP3 without accounts.
            </p>
            <div className="pt-2 flex items-center gap-2 text-[11px] text-amber-700 dark:text-amber-300 font-medium bg-amber-500/10 p-2.5 rounded-xl border border-amber-500/20">
              <ShieldAlert className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <span>Permission required: Download only public media you have rights to save.</span>
            </div>
          </div>

          {/* Col 2: Platform Downloaders */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Platform Tools
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              <li>
                <a
                  href="/facebook-downloader"
                  onClick={(e) => handleLink('/facebook-downloader', e)}
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center justify-between group"
                >
                  <span>Facebook Video Downloader</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a
                  href="/instagram-downloader"
                  onClick={(e) => handleLink('/instagram-downloader', e)}
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center justify-between group"
                >
                  <span>Instagram Reels Downloader</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a
                  href="/x-downloader"
                  onClick={(e) => handleLink('/x-downloader', e)}
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center justify-between group"
                >
                  <span>X (Twitter) Downloader</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a
                  href="/"
                  onClick={(e) => handleLink('/', e)}
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center justify-between group"
                >
                  <span>Universal URL Downloader</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Resources & Guides */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Quick Resources
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => handleLink('how-it-works')}
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer text-left"
                >
                  How It Works Guide
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleLink('formats')}
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer text-left"
                >
                  Supported Formats &amp; Resolutions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleLink('faq')}
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer text-left"
                >
                  Frequently Asked Questions
                </button>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => handleLink('/about', e)}
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left"
                >
                  About ClipFatch
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleLink('/contact', e)}
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left"
                >
                  Contact Support
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Trust & Legal */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Legal &amp; Compliance
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              <li>
                <a
                  href="/privacy"
                  onClick={(e) => handleLink('/privacy', e)}
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Privacy Policy (Zero Log)
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  onClick={(e) => handleLink('/terms', e)}
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="/dmca"
                  onClick={(e) => handleLink('/dmca', e)}
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium text-slate-800 dark:text-slate-200"
                >
                  DMCA Copyright Takedown
                </a>
              </li>
              <li>
                <span className="text-[11px] text-slate-400 dark:text-slate-500 block pt-1">
                  Designated Agent: dmca@clipfatch.com
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-slate-400 dark:text-slate-500">
          <p className="max-w-3xl leading-relaxed">
            ClipFatch is an independent educational and utility web tool. Facebook, Instagram, and X (Twitter) are trademarks of their respective owners. ClipFatch is not affiliated with, endorsed by, or sponsored by Meta Platforms, Inc. or X Corp. ClipFatch does not host or store any copyright-infringing media files on its servers.
          </p>
          <p className="shrink-0 font-mono tabular-nums">
            © {new Date().getFullYear()} ClipFatch. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
