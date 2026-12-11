import React from 'react';
import { ArrowLeft, Home, FileQuestion, Search } from 'lucide-react';

interface NotFoundPageProps {
  onNavigate: (target: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl w-full text-center space-y-8 bg-white dark:bg-slate-900 p-8 sm:p-12 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xl shadow-slate-200/30 dark:shadow-slate-950/40 animate-fadeIn">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/60 shadow-xs">
          <FileQuestion className="w-10 h-10" />
        </div>

        <div className="space-y-3">
          <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300">
            HTTP 404 Status
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Page Not Found
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
            The page you are looking for does not exist or has been moved. You can use ClipFatch to download videos from Facebook, Instagram, or X.
          </p>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-md shadow-blue-500/20 transition-all cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </a>
          <a
            href="/facebook-downloader"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/facebook-downloader');
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-sm transition-all cursor-pointer"
          >
            <Search className="w-4 h-4" />
            <span>Facebook Downloader</span>
          </a>
        </div>

        <div className="pt-6 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 flex flex-wrap justify-center gap-4">
          <a href="/about" onClick={(e) => { e.preventDefault(); onNavigate('/about'); }} className="hover:underline">About</a>
          <span>·</span>
          <a href="/contact" onClick={(e) => { e.preventDefault(); onNavigate('/contact'); }} className="hover:underline">Contact</a>
          <span>·</span>
          <a href="/terms" onClick={(e) => { e.preventDefault(); onNavigate('/terms'); }} className="hover:underline">Terms</a>
          <span>·</span>
          <a href="/privacy" onClick={(e) => { e.preventDefault(); onNavigate('/privacy'); }} className="hover:underline">Privacy</a>
          <span>·</span>
          <a href="/llms.txt" className="hover:underline font-mono">llms.txt</a>
        </div>
      </div>
    </div>
  );
};
