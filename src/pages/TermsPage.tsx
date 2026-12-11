import React from 'react';
import { NoticeBanner } from '../components/NoticeBanner.tsx';
import { FileText, ShieldAlert, AlertTriangle, Scale, CheckCircle2 } from 'lucide-react';

interface LegalPageProps {
  onNavigate: (path: string) => void;
}

export const TermsPage: React.FC<LegalPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      {/* Header with single H1 */}
      <div>
        <span className="text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 tracking-wider uppercase">
          User Agreement
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-2 mb-3">
          Terms of Service
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Last Updated: December 11, 2026 · Effective Date: January 1, 2026
        </p>
      </div>

      {/* Permission Notice */}
      <NoticeBanner variant="compact" />

      {/* Terms Content */}
      <div className="prose prose-slate dark:prose-invert max-w-none space-y-8 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
        <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 text-slate-900 dark:text-white font-bold text-lg">
            <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h2>1. Acceptance of Terms</h2>
          </div>
          <p>
            By accessing or using <strong>ClipFatch</strong> (<a href="https://clipfatch.com" className="text-blue-600 dark:text-blue-400 underline">clipfatch.com</a>), you agree to be bound by these Terms of Service and all applicable local, national, and international laws. If you do not agree with any part of these terms, you must discontinue use of the service immediately.
          </p>
        </section>

        <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 text-slate-900 dark:text-white font-bold text-lg">
            <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            <h2>2. Permitted Use &amp; User Warranties</h2>
          </div>
          <p>
            ClipFatch is an online educational and technical utility designed to assist users in inspecting, streaming, and saving publicly accessible social media video content.
          </p>
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-950 dark:text-amber-200 text-xs sm:text-sm">
            <strong>Mandatory Affirmation:</strong> By using ClipFatch, you represent, warrant, and certify that you own the intellectual property rights to the media you download, OR that you have received express, written permission from the copyright owner to download the media for personal, non-commercial offline backup.
          </div>
          <p>
            You agree <strong>never</strong> to use ClipFatch to:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
            <li>Download or duplicate copyrighted movies, broadcast television, commercial music tracks, or paid video content without authorization.</li>
            <li>Bypass paywalls, DRM (Digital Rights Management) technologies, or private account privacy walls.</li>
            <li>Redistribute, resell, monetize, or broadcast downloaded content in violation of creator licensing agreements.</li>
            <li>Flood, overload, or execute denial-of-service attempts against ClipFatch or third-party platform infrastructure.</li>
          </ul>
        </section>

        <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 text-slate-900 dark:text-white font-bold text-lg">
            <Scale className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h2>3. Intellectual Property Rights &amp; Third-Party Trademarks</h2>
          </div>
          <p>
            ClipFatch does not host, store, or catalogue media files on its servers. All media data retrieved via ClipFatch is streamed ephemerally from public third-party content delivery networks (CDNs).
          </p>
          <p>
            Facebook, Instagram, and X (Twitter) are trademarks and service marks of Meta Platforms, Inc. and X Corp., respectively. ClipFatch is not affiliated with, endorsed by, or operated in conjunction with any of these entities.
          </p>
        </section>

        <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 text-slate-900 dark:text-white font-bold text-lg">
            <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400" />
            <h2>4. Disclaimer of Warranties &amp; Limitation of Liability</h2>
          </div>
          <p>
            ClipFatch is provided on an <strong>"AS IS"</strong> and <strong>"AS AVAILABLE"</strong> basis without warranties of any kind, whether express or implied.
          </p>
          <p>
            We do not warrant that the service will be uninterrupted, error-free, or that third-party platform API changes will not disrupt functionality. In no event shall ClipFatch or its operators be liable for any direct, indirect, incidental, special, or consequential damages resulting from your use or inability to use the service.
          </p>
        </section>

        <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 text-slate-900 dark:text-white font-bold text-lg">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h2>5. Changes to These Terms</h2>
          </div>
          <p>
            We reserve the right to revise these Terms of Service at any time. Continued use of ClipFatch following the posting of changes constitutes your binding acceptance of the updated terms.
          </p>
          <p className="font-semibold text-slate-900 dark:text-white pt-2">
            Questions? Contact: <a href="mailto:support@clipfatch.com" className="text-blue-600 dark:text-blue-400 underline">support@clipfatch.com</a>
          </p>
        </section>
      </div>

      {/* Navigation Footer */}
      <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
        <button
          onClick={() => onNavigate('/')}
          className="text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
        >
          ← Return to ClipFatch Home
        </button>
        <div className="flex gap-4">
          <button
            onClick={() => onNavigate('/privacy')}
            className="hover:underline cursor-pointer"
          >
            Privacy Policy
          </button>
          <span>·</span>
          <button
            onClick={() => onNavigate('/dmca')}
            className="hover:underline cursor-pointer"
          >
            DMCA Policy
          </button>
        </div>
      </div>
    </div>
  );
};
