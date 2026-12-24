import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface FaqItem {
  question: string;
  answer: string;
}

export const MAIN_FAQS: FaqItem[] = [
  {
    question: 'Is ClipFatch completely free to use?',
    answer:
      'Yes, ClipFatch is 100% free with no hidden charges, premium subscriptions, or user account registrations. You can analyze public video links, watch streams in-browser, and download HD MP4 or MP3 audio whenever you need.',
  },
  {
    question: 'How do I download Facebook Reels and Watch videos in 1080p Full HD?',
    answer:
      'When a Facebook Reel or Watch video is uploaded in 1080p, ClipFatch automatically detects the high-definition stream. Simply paste the link, wait a moment for the format inspection to finish, and choose the 1080p Full HD MP4 download option.',
  },
  {
    question: 'Can I download Instagram Reels without watermarks?',
    answer:
      'Yes. ClipFatch pulls the original clean MP4 video stream directly from public Instagram CDN servers, so the downloaded file contains no added watermarks, logos, or overlay bars.',
  },
  {
    question: 'Does ClipFatch support X (Twitter) video and GIF downloads?',
    answer:
      'Yes! ClipFatch fully supports public X (formerly Twitter) tweets containing videos or animated GIFs. We automatically parse the multi-bitrate HLS playlist and provide the highest quality 1080p or 720p MP4 file as well as MP3 audio extraction.',
  },
  {
    question: 'What is the difference between 320 kbps and 128 kbps MP3 audio?',
    answer:
      '320 kbps is the highest bitrate supported by the MP3 standard, providing studio-grade acoustic depth and dynamic range (ideal for music, DJ sets, and concerts). 128 kbps is standard quality with great clarity and approximately one-third the file size (ideal for podcasts, lectures, and quick sharing).',
  },
  {
    question: 'How do I save downloaded videos to my iPhone or iPad camera roll?',
    answer:
      'On iOS Safari, tap Download on your chosen quality. Safari will show a download progress icon in the address bar. Once complete, tap the Downloads list, open the video, tap the iOS Share icon at the bottom left, and tap "Save Video" to place it straight into your Photos library.',
  },
  {
    question: 'Why do other tools produce videos without sound, and how does ClipFatch fix it?',
    answer:
      'Modern platforms (including Facebook, Instagram, and YouTube) store 1080p video and audio tracks as separate streams. Basic downloaders only grab the video track, resulting in silent media. ClipFatch runs high-speed FFmpeg remuxing on the backend, combining the HD video stream and AAC audio track into a single synchronized MP4 container.',
  },
  {
    question: 'Can I download private videos or content from private accounts?',
    answer:
      'No. ClipFatch strictly respects creator privacy, user permissions, and platform security rules. We do not bypass logins, private account walls, or restricted groups. Only publicly accessible media can be analyzed.',
  },
];

interface FaqSectionProps {
  faqs?: FaqItem[];
  title?: string;
  subtitle?: string;
}

export const FaqSection: React.FC<FaqSectionProps> = ({
  faqs = MAIN_FAQS,
  title = 'Frequently Asked Questions',
  subtitle = 'Everything you need to know about video downloading, formats, and supported platforms.',
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 sm:py-20 bg-slate-100/60 dark:bg-slate-900/50 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
            Clear Answers
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
            {title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            {subtitle}
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <details
                key={idx}
                open={isOpen}
                className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 overflow-hidden shadow-xs transition-colors group"
              >
                <summary
                  onClick={(e) => {
                    e.preventDefault();
                    toggleFaq(idx);
                  }}
                  className="w-full py-4.5 px-6 flex items-center justify-between text-left cursor-pointer gap-4 group list-none [&::-webkit-details-marker]:hidden select-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {faq.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 group-hover:bg-blue-50 dark:group-hover:bg-blue-950 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-all ${
                      isOpen ? 'rotate-180 bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </summary>

                <div className="px-6 pb-5 pt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-700/60">
                  {faq.answer}
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
};
