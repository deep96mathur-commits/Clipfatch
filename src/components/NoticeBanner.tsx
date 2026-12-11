import React from 'react';
import { ShieldAlert, Info } from 'lucide-react';

interface NoticeBannerProps {
  variant?: 'prominent' | 'compact';
  className?: string;
}

export const NoticeBanner: React.FC<NoticeBannerProps> = ({ variant = 'prominent', className = '' }) => {
  if (variant === 'compact') {
    return (
      <div className={`p-3 rounded-xl bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200/80 dark:border-blue-900/60 text-xs text-blue-900 dark:text-blue-200 flex items-center gap-2.5 ${className}`}>
        <Info className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
        <p className="leading-relaxed">
          <strong className="font-semibold">Permission Notice:</strong> Only download videos you own or have explicit permission from the copyright owner to save for personal offline use.
        </p>
      </div>
    );
  }

  return (
    <div
      role="region"
      aria-label="Permission to download notice"
      className={`max-w-4xl mx-auto px-4 sm:px-6 my-6 ${className}`}
    >
      <div className="p-4 sm:p-5 rounded-2xl bg-amber-500/10 dark:bg-amber-950/30 border border-amber-500/25 dark:border-amber-700/40 text-amber-950 dark:text-amber-200 shadow-xs flex items-start gap-3.5">
        <div className="p-2 rounded-xl bg-amber-500/15 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5">
          <ShieldAlert className="w-5 h-5" />
        </div>
        <div className="space-y-1 text-xs sm:text-sm">
          <h4 className="font-bold tracking-tight text-amber-900 dark:text-amber-100 flex items-center gap-2">
            <span>Important Legal Notice: Permission to Download</span>
          </h4>
          <p className="text-amber-800/90 dark:text-amber-300/90 leading-relaxed">
            ClipFatch is designed exclusively for downloading public content that you own, have created, or have received explicit permission from the copyright owner to download for personal, offline use. Do not use this tool to infringe copyright or download intellectual property without authorization. Respect creator rights and platform terms of service.
          </p>
        </div>
      </div>
    </div>
  );
};
