import React from 'react';
import { NoticeBanner } from '../components/NoticeBanner.tsx';
import { ShieldAlert, Mail, Clock, CheckCircle2, FileCheck } from 'lucide-react';

interface LegalPageProps {
  onNavigate: (path: string) => void;
}

export const DmcaPage: React.FC<LegalPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      {/* Header with single H1 */}
      <div>
        <span className="text-xs sm:text-sm font-semibold text-rose-600 dark:text-rose-400 tracking-wider uppercase">
          Copyright Compliance
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-2 mb-3">
          DMCA Copyright Policy &amp; Takedown Notice
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Last Updated: December 11, 2026 · Digital Millennium Copyright Act Compliance (17 U.S.C. § 512)
        </p>
      </div>

      {/* Permission Notice */}
      <NoticeBanner variant="compact" />

      {/* DMCA Content */}
      <div className="prose prose-slate dark:prose-invert max-w-none space-y-8 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
        <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 text-slate-900 dark:text-white font-bold text-lg">
            <ShieldAlert className="w-5 h-5 text-rose-600 dark:text-rose-400" />
            <h2>1. Statement of Copyright Respect &amp; Non-Hosting Architecture</h2>
          </div>
          <p>
            <strong>ClipFatch</strong> respects the intellectual property rights of artists, creators, broadcasters, and copyright owners worldwide. We expect our users to do the same.
          </p>
          <p>
            <strong>Crucial Architecture Fact:</strong> ClipFatch <strong>does not host, archive, index, or store video or audio files on its servers</strong>. ClipFatch functions strictly as a client-side and ephemeral proxy utility that parses public video links hosted externally on third-party platforms (such as Facebook, Instagram, and X). All video streaming data passes transiently through memory and is never preserved in persistent storage.
          </p>
        </section>

        <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 text-slate-900 dark:text-white font-bold text-lg">
            <Mail className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h2>2. Designated Copyright Agent</h2>
          </div>
          <p>
            If you are a copyright owner, or are authorized to act on behalf of one, and you believe that your copyrighted work is being accessed through ClipFatch in a manner that constitutes infringement, please submit a written DMCA notice to our designated copyright agent:
          </p>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm space-y-1">
            <p className="font-bold text-slate-900 dark:text-white">ClipFatch Designated DMCA Agent</p>
            <p>Email: <a href="mailto:dmca@clipfatch.com" className="text-blue-600 dark:text-blue-400 font-semibold underline">dmca@clipfatch.com</a></p>
            <p>Subject Line: <span className="font-mono text-xs">DMCA Copyright Infringement Notice - [Content Title]</span></p>
          </div>
        </section>

        <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 text-slate-900 dark:text-white font-bold text-lg">
            <FileCheck className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h2>3. Information Required in a Valid DMCA Notice</h2>
          </div>
          <p>
            To enable our compliance team to take expeditious action, your notification must include all of the following information pursuant to 17 U.S.C. § 512(c)(3):
          </p>
          <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm">
            <li>
              <strong>Physical or Electronic Signature:</strong> A physical or electronic signature of the copyright owner or a person authorized to act on their behalf.
            </li>
            <li>
              <strong>Identification of Copyrighted Work:</strong> Clear description of the copyrighted work claimed to have been infringed.
            </li>
            <li>
              <strong>Identification of the Infringing Material:</strong> The exact specific URL(s) on third-party platforms (e.g. specific Facebook, Instagram, or X post URLs) that should be blocked from ClipFatch's processing engine.
            </li>
            <li>
              <strong>Contact Information:</strong> Your name, physical mailing address, telephone number, and email address.
            </li>
            <li>
              <strong>Good Faith Statement:</strong> A statement that you have a good faith belief that use of the material in the manner complained of is not authorized by the copyright owner, its agent, or the law.
            </li>
            <li>
              <strong>Statement of Accuracy Under Penalty of Perjury:</strong> A statement that the information in the notification is accurate, and under penalty of perjury, that you are authorized to act on behalf of the owner of an exclusive right that is allegedly infringed.
            </li>
          </ol>
        </section>

        <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 text-slate-900 dark:text-white font-bold text-lg">
            <Clock className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h2>4. Takedown Actions &amp; Response Timeline</h2>
          </div>
          <p>
            Upon receipt of a valid and complete DMCA notice conforming to the statutory requirements above, ClipFatch will act expeditiously (typically within <strong>24 to 48 business hours</strong>) to:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
            <li>Add the reported content URL, video identifier, or account domain to our server-side blacklist filters, preventing ClipFatch from parsing or converting the media.</li>
            <li>Notify the submitter once the filter has been deployed.</li>
          </ul>
        </section>

        <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 text-slate-900 dark:text-white font-bold text-lg">
            <CheckCircle2 className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            <h2>5. Counter-Notification Procedure</h2>
          </div>
          <p>
            If you believe that your content was blacklisted or blocked as a result of mistake or misidentification, you may submit a formal counter-notification to <a href="mailto:dmca@clipfatch.com" className="text-blue-600 dark:text-blue-400 underline">dmca@clipfatch.com</a> complying with 17 U.S.C. § 512(g)(3).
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
            onClick={() => onNavigate('/contact')}
            className="hover:underline cursor-pointer"
          >
            Contact Support
          </button>
          <span>·</span>
          <button
            onClick={() => onNavigate('/terms')}
            className="hover:underline cursor-pointer"
          >
            Terms of Service
          </button>
        </div>
      </div>
    </div>
  );
};
