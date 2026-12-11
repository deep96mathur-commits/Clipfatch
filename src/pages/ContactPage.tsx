import React, { useState } from 'react';
import { NoticeBanner } from '../components/NoticeBanner.tsx';
import { Mail, Clock, HelpCircle, Send, CheckCircle2, ShieldAlert } from 'lucide-react';

interface ContactPageProps {
  onNavigate: (path: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('general');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !message) return;
    setSubmitted(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      {/* Header with single H1 */}
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 tracking-wider uppercase">
          Get in Touch
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-2 mb-4">
          Contact ClipFatch Support
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          Have questions, technical feedback, partnership inquiries, or need copyright assistance? We are here to help.
        </p>
      </div>

      {/* Permission Notice */}
      <NoticeBanner variant="compact" />

      {/* Contact Channels Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-3">
            <Mail className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900 dark:text-white text-base">Support Email</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-2">For technical help and general inquiries:</p>
          <a
            href="mailto:support@clipfatch.com"
            className="text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
          >
            support@clipfatch.com
          </a>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-3">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900 dark:text-white text-base">DMCA &amp; Copyright</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-2">Designated takedown requests agent:</p>
          <a
            href="mailto:dmca@clipfatch.com"
            className="text-xs sm:text-sm font-semibold text-purple-600 dark:text-purple-400 hover:underline"
          >
            dmca@clipfatch.com
          </a>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3">
            <Clock className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900 dark:text-white text-base">Response Timeline</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-2">Support Hours:</p>
          <p className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200">
            Monday–Friday (9am–6pm UTC)<br />
            <span className="text-[11px] text-slate-400">Typical response within 24–48 hours</span>
          </p>
        </div>
      </div>

      {/* Inquiry Form */}
      <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-md">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          Send a Direct Message
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
          Fill out the form below and our team will get back to you promptly.
        </p>

        {submitted ? (
          <div className="p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-emerald-900 dark:text-emerald-100">
              Message Received
            </h3>
            <p className="text-sm text-emerald-800 dark:text-emerald-200 max-w-md mx-auto">
              Thank you for reaching out to ClipFatch. Our support team will review your inquiry and reply to {email} within 24–48 hours.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setMessage('');
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-colors cursor-pointer"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Smith"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white outline-hidden focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Email Address <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="yourname@example.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white outline-hidden focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Inquiry Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white outline-hidden focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              >
                <option value="general">General Support &amp; Questions</option>
                <option value="bug">Report a Broken Link or Bug</option>
                <option value="dmca">DMCA / Copyright Takedown Request</option>
                <option value="partnership">Business &amp; Partnership</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Message <span className="text-rose-500">*</span>
              </label>
              <textarea
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your question or issue in detail. If reporting a broken video, please include the video platform and error message..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white outline-hidden focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-blue-500/20 active:scale-98"
            >
              <Send className="w-4 h-4" />
              <span>Send Message</span>
            </button>
          </form>
        )}
      </div>

      {/* Helpful links */}
      <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500 dark:text-slate-400">
        <button
          onClick={() => onNavigate('/dmca')}
          className="hover:text-blue-600 dark:hover:text-blue-400 underline cursor-pointer"
        >
          View DMCA Policy &amp; Takedown Guidelines
        </button>
        <span>·</span>
        <button
          onClick={() => onNavigate('/privacy')}
          className="hover:text-blue-600 dark:hover:text-blue-400 underline cursor-pointer"
        >
          Privacy Policy
        </button>
        <span>·</span>
        <button
          onClick={() => onNavigate('/terms')}
          className="hover:text-blue-600 dark:hover:text-blue-400 underline cursor-pointer"
        >
          Terms of Service
        </button>
      </div>
    </div>
  );
};
