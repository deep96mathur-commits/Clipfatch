import React, { useEffect, useRef } from 'react';

interface AdContainerProps {
  slotId?: string;
  className?: string;
  format?: 'auto' | 'fluid' | 'rectangle' | 'horizontal';
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export const AdContainer: React.FC<AdContainerProps> = ({
  slotId,
  className = '',
  format = 'auto',
}) => {
  const adRef = useRef<HTMLModElement>(null);
  const isPushed = useRef(false);

  useEffect(() => {
    // Only attempt push once per mount and if in browser environment
    if (typeof window === 'undefined' || isPushed.current) return;

    try {
      if (adRef.current) {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        isPushed.current = true;
      }
    } catch {
      // Gracefully catch ad-blocker or iframe sandbox exceptions without breaking the UI
    }
  }, []);

  return (
    <div
      className={`max-w-4xl mx-auto px-4 my-8 ${className}`}
      aria-label="Advertisement Container"
    >
      <div className="rounded-2xl border border-slate-200/60 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-900/30 text-center flex flex-col items-center justify-center min-h-[90px] overflow-hidden p-2 transition-colors">
        <span className="text-[10px] font-semibold tracking-wider uppercase text-slate-400 dark:text-slate-500 mb-1 select-none">
          Advertisement
        </span>
        <ins
          ref={adRef}
          className="adsbygoogle"
          style={{ display: 'block', width: '100%' }}
          data-ad-client="ca-pub-8010675799758071"
          {...(slotId ? { 'data-ad-slot': slotId } : {})}
          data-ad-format={format}
          data-full-width-responsive="true"
        />
      </div>
    </div>
  );
};

