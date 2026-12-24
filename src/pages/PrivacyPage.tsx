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
          Last Updated: December 24, 2026 · Effective Date: January 1, 2026
        </p>
      </div>

      {/* Permission Notice */}
      <NoticeBanner variant="compact" />

      {/* Policy Content */}
      <div className="prose prose-slate dark:prose-invert max-w-none space-y-8 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
        <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 text-slate-900 dark:text-white font-bold text-lg">
            <Lock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h2>1. Privacy Architecture &amp; No Registration</h2>
          </div>
          <p>
            At <strong>ClipFatch</strong> ("we", "our", or "us", accessible via{' '}
            <a href="https://clipfatch.com" className="text-blue-600 dark:text-blue-400 underline">
              clipfatch.com
            </a>
            ), we respect user privacy and operate transparent data handling practices.
          </p>
          <p>
            You do <strong>not</strong> need to register an account, log in with social profiles, provide your name, credit card, phone number, or disclose your personal contact information to use ClipFatch.
          </p>
        </section>

        <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 text-slate-900 dark:text-white font-bold text-lg">
            <Server className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h2>2. Ephemeral Media Processing &amp; Temporary Storage</h2>
          </div>
          <p>When you enter a public video link into ClipFatch:</p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
            <li>
              <strong>Manifest Retrieval:</strong> Our backend servers query the public stream manifest from the host platform (Facebook, Instagram, or X).
            </li>
            <li>
              <strong>Metadata Caching:</strong> Public video metadata (title, duration, stream URLs) is temporarily kept in an in-memory cache for up to 10 minutes to minimize repetitive server calls.
            </li>
            <li>
              <strong>Temporary Media Transcoding:</strong> When audio extraction or video remuxing is required (e.g., merging 1080p video with separate AAC audio streams), temporary media chunks are stored in an isolated system directory (<code className="px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-900 font-mono text-xs">.tmp/</code>). Once the download file is delivered to your browser or the task expires, these temporary files are deleted.
            </li>
            <li>
              <strong>No Permanent Media Archive:</strong> ClipFatch does not maintain a permanent video archive, database of downloaded files, or historical log of user download links.
            </li>
          </ul>
        </section>

        <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 text-slate-900 dark:text-white font-bold text-lg">
            <ShieldCheck className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            <h2>3. Information Collected for Security &amp; Operations</h2>
          </div>
          <p>
            To prevent service abuse, Distributed Denial-of-Service (DDoS) attacks, and brute-force hammering, our infrastructure processes operational technical information:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
            <li>
              <strong>IP Addresses:</strong> Client IP addresses are processed in volatile memory by our rate limiter across a 15-minute rolling window to prevent automated scraping. In the event of system exceptions or server errors, IP addresses may be recorded in server-side diagnostic logs solely for infrastructure debugging and security analysis.
            </li>
            <li>
              <strong>HTTP Headers &amp; User-Agent:</strong> Standard browser headers are analyzed to deliver compatible media formats and responsive layouts.
            </li>
          </ul>
        </section>

        <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 text-slate-900 dark:text-white font-bold text-lg">
            <Cookie className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            <h2>4. Cookies, Local Storage &amp; Third-Party Services</h2>
          </div>
          <p>
            We use browser storage and integrate third-party services as described below:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
            <li>
              <strong>Local Storage:</strong> We use browser <code className="px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-900 font-mono text-xs">localStorage</code> to remember your interface preferences, such as Dark/Light mode.
            </li>
            <li>
              <strong>Google Fonts:</strong> Web typography is delivered from Google Fonts (<code className="px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-900 font-mono text-xs">fonts.googleapis.com</code> and <code className="px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-900 font-mono text-xs">fonts.gstatic.com</code>).
            </li>
            <li>
              <strong>Google AdSense Advertising:</strong> We display online advertisements via Google AdSense. Google and its third-party advertising partners use cookies, device identifiers, and similar technologies to serve and personalize ads based on a user's prior visits to this website or other sites across the internet.
            </li>
            <li>
              <strong>Advertising Opt-Out Options:</strong> You may manage or opt out of personalized Google advertising by visiting{' '}
              <a
                href="https://www.google.com/settings/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 underline"
              >
                Google Ads Settings
              </a>
              . Additionally, you can opt out of third-party vendor cookies for personalized advertising through the Digital Advertising Alliance at{' '}
              <a
                href="https://optout.aboutads.info/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 underline"
              >
                aboutads.info
              </a>{' '}
              or{' '}
              <a
                href="https://youradchoices.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 underline"
              >
                youradchoices.com
              </a>
              .
            </li>
          </ul>
        </section>

        <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 text-slate-900 dark:text-white font-bold text-lg">
            <EyeOff className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h2>5. Data Subject Rights (GDPR &amp; CCPA)</h2>
          </div>
          <p>
            Under the European General Data Protection Regulation (GDPR) and the California Consumer Privacy Act (CCPA), individuals hold specific rights regarding their personal information. ClipFatch does not require accounts, does not create persistent user profiles, and does not sell or rent personal information to data brokers.
          </p>
        </section>

        <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 text-slate-900 dark:text-white font-bold text-lg">
            <HelpCircle className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h2>6. Contact Us About Privacy</h2>
          </div>
          <p>
            If you have questions, feedback, or inquiries regarding our privacy policy or operational practices, please contact our support team at:
          </p>
          <p className="font-semibold text-slate-900 dark:text-white">
            Email:{' '}
            <a href="mailto:support@clipfatch.com" className="text-blue-600 dark:text-blue-400 underline">
              support@clipfatch.com
            </a>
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
