import React, { useState } from 'react';
import { Play, Menu, X, ArrowRight } from 'lucide-react';

interface HeaderProps {
  onNavClick: (target: string) => void;
  onFocusInput: () => void;
  currentPath?: string;
}

export const Header: React.FC<HeaderProps> = ({
  onNavClick,
  onFocusInput,
  currentPath = '/',
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (target: string) => {
    onNavClick(target);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/95 dark:bg-slate-900/95 border-b border-slate-200/80 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        {/* Brand Zone */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="flex items-center gap-2.5 text-left group cursor-pointer shrink-0"
          aria-label="ClipFatch Home"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
            <Play className="w-5 h-5 fill-white ml-0.5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            Clip<span className="text-blue-600 dark:text-blue-400">Fatch</span>
          </span>
        </a>

        {/* Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/');
            }}
            className={`hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer whitespace-nowrap ${
              currentPath === '/' ? 'text-blue-600 dark:text-blue-400 font-semibold' : ''
            }`}
          >
            Home
          </a>
          <a
            href="/facebook-downloader"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/facebook-downloader');
            }}
            className={`hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer whitespace-nowrap ${
              currentPath === '/facebook-downloader' || currentPath === '/facebook'
                ? 'text-blue-600 dark:text-blue-400 font-semibold'
                : ''
            }`}
          >
            Facebook
          </a>
          <a
            href="/instagram-downloader"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/instagram-downloader');
            }}
            className={`hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer whitespace-nowrap ${
              currentPath === '/instagram-downloader' || currentPath === '/instagram'
                ? 'text-blue-600 dark:text-blue-400 font-semibold'
                : ''
            }`}
          >
            Instagram
          </a>
          <a
            href="/x-downloader"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/x-downloader');
            }}
            className={`hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer whitespace-nowrap ${
              currentPath === '/x-downloader' || currentPath === '/x' || currentPath === '/twitter'
                ? 'text-blue-600 dark:text-blue-400 font-semibold'
                : ''
            }`}
          >
            X (Twitter)
          </a>
          <button
            onClick={() => handleLinkClick('how-it-works')}
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer whitespace-nowrap"
          >
            How It Works
          </button>
          <button
            onClick={() => handleLinkClick('formats')}
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer whitespace-nowrap"
          >
            Formats
          </button>
          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/about');
            }}
            className={`hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer whitespace-nowrap ${
              currentPath === '/about' ? 'text-blue-600 dark:text-blue-400 font-semibold' : ''
            }`}
          >
            About
          </a>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/contact');
            }}
            className={`hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer whitespace-nowrap ${
              currentPath === '/contact' ? 'text-blue-600 dark:text-blue-400 font-semibold' : ''
            }`}
          >
            Contact
          </a>
          <button
            onClick={() => handleLinkClick('faq')}
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer whitespace-nowrap"
          >
            FAQ
          </button>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onFocusInput}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm shadow-blue-500/25 transition-all cursor-pointer whitespace-nowrap active:scale-95"
          >
            <span>Paste Link</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-3 pb-6 space-y-2">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/');
            }}
            className="block w-full text-left py-2 px-3 rounded-lg text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            Home
          </a>
          <a
            href="/facebook-downloader"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/facebook-downloader');
            }}
            className="block w-full text-left py-2 px-3 rounded-lg text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            Facebook Downloader
          </a>
          <a
            href="/instagram-downloader"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/instagram-downloader');
            }}
            className="block w-full text-left py-2 px-3 rounded-lg text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            Instagram Downloader
          </a>
          <a
            href="/x-downloader"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/x-downloader');
            }}
            className="block w-full text-left py-2 px-3 rounded-lg text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            X (Twitter) Downloader
          </a>
          <button
            onClick={() => handleLinkClick('how-it-works')}
            className="block w-full text-left py-2 px-3 rounded-lg text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            How It Works
          </button>
          <button
            onClick={() => handleLinkClick('formats')}
            className="block w-full text-left py-2 px-3 rounded-lg text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            Supported Formats
          </button>
          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/about');
            }}
            className="block w-full text-left py-2 px-3 rounded-lg text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            About
          </a>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/contact');
            }}
            className="block w-full text-left py-2 px-3 rounded-lg text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            Contact
          </a>
          <button
            onClick={() => handleLinkClick('faq')}
            className="block w-full text-left py-2 px-3 rounded-lg text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            FAQ
          </button>
          <div className="pt-2">
            <button
              onClick={() => {
                onFocusInput();
                setMobileMenuOpen(false);
              }}
              className="w-full py-3 px-4 rounded-xl text-center font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-md transition-colors"
            >
              Paste Video Link
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
