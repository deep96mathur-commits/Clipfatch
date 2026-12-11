import React from 'react';
import { NoticeBanner } from '../components/NoticeBanner.tsx';
import { ShieldCheck, Lock, EyeOff, Server, Cookie, HelpCircle } from 'lucide-react';

interface LegalPageProps {
  onNavigate: (path: string) => void;
}

export const PrivacyPage: React.FC<LegalPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      {/* Header with single H1 */}
      <div>
        <span className="text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 tracking-wider uppercase">
          Legal &amp; Privacy Statement
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-2 mb-3">
          Privacy Policy
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Last Updated: December 11, 2026 · Effective Date: January 1, 2026
        </p>
      </div>

      {/* Permission Notice */}
      <NoticeBanner variant="compact" />

      {/* Policy Content */}
      <div className="prose prose-slate dark:prose-invert max-w-none space-y-8 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
        <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 text-slate-900 dark:text-white font-bold text-lg">
            <Lock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h2>1. Our Privacy Commitment: Privacy by Default</h2>
          </div>
          <p>
            At <strong>ClipFatch</strong> ("we", "our", or "us", accessible via <a href="https://clipfatch.com" className="text-blue-600 dark:text-blue-400 underline">clipfatch.com</a>), we strongly believe that user privacy is a fundamental human right. ClipFatch is architected from the ground up as a stateless, privacy-first web application.
          </p>
          <p>
            You do <strong>not</strong> need to register an account, log in with social profiles, provide your name, credit card, phone number, or disclose your email address to use ClipFatch.
          </p>
        </section>

        <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 text-slate-900 dark:text-white font-bold text-lg">
            <Server className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h2>2. Ephemeral Processing &amp; No Media Retention</h2>
          </div>
          <p>
            When you enter a public video URL into ClipFatch:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
            <li>Our backend servers query the public stream manifest from the host platform (Facebook, Instagram, or X).</li>
            <li>If remuxing is necessary (e.g., merging 1080p video with separate audio streams), a temporary media cache is created in an isolated system directory (<code className="px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-900 font-mono text-xs">/tmp/clipfetch/</code>).</li>
            <li>Once the media file is delivered to your browser, temporary files are automatically pruned.</li>
            <li><strong>ClipFatch does not maintain a permanent video archive, database of downloaded links, or historical search log.</strong></li>
          </ul>
        </section>

        <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 text-slate-900 dark:text-white font-bold text-lg">
            <ShieldCheck className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            <h2>3. Information We Collect Automatically</h2>
          </div>
          <p>
            Like virtually all web servers, our infrastructure may temporarily process minimal network diagnostics to prevent abuse, Distributed Denial-of-Service (DDoS) attacks, and brute-force hammering:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
            <li><strong>IP Addresses:</strong> Used solely in volatile memory by our rate limiter to prevent automated scraping (e.g. limiting excessive API queries within a 15-minute rolling window). We do not correlate IP addresses with user identities.</li>
            <li><strong>User-Agent &amp; Browser Type:</strong> Analyzed to serve optimal responsive HTML and compatible media codecs.</li>
          </ul>
        </section>

        <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 text-slate-900 dark:text-white font-bold text-lg">
            <Cookie className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            <h2>4. Cookies &amp; Local Storage</h2>
          </div>
          <p>
            ClipFatch does not use intrusive third-party cross-site tracking cookies. We only use local browser storage (<code className="px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-900 font-mono text-xs">localStorage</code>) to store your preferred UI settings (such as Dark/Light mode preference).
          </p>
        </section>

        <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 text-slate-900 dark:text-white font-bold text-lg">
            <EyeOff className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h2>5. GDPR &amp; CCPA Privacy Rights</h2>
          </div>
          <p>
            Under the European General Data Protection Regulation (GDPR) and the California Consumer Privacy Act (CCPA), individuals have rights regarding their personal information. Because ClipFatch adheres to a zero-account, zero-retention model, we do not store, sell, or rent your personal data to advertisers or data brokers.
          </p>
        </section>

        <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 text-slate-900 dark:text-white font-bold text-lg">
            <HelpCircle className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h2>6. Contact Us About Privacy</h2>
          </div>
          <p>
            If you have questions, feedback, or concerns regarding our privacy practices, please contact our privacy compliance team directly at:
          </p>
          <p className="font-semibold text-slate-900 dark:text-white">
            Email: <a href="mailto:support@clipfatch.com" className="text-blue-600 dark:text-blue-400 underline">support@clipfatch.com</a>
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
            onClick={() => onNavigate('/terms')}
            className="hover:underline cursor-pointer"
          >
            Terms of Service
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
