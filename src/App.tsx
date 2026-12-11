import React, { useState, useEffect, useRef } from 'react';
import { Header } from './components/Header.tsx';
import { Hero, HeroHandle } from './components/Hero.tsx';
import { ResultCard } from './components/ResultCard.tsx';
import { NoticeBanner } from './components/NoticeBanner.tsx';
import { HowItWorks } from './components/HowItWorks.tsx';
import { SupportedPlatforms } from './components/SupportedPlatforms.tsx';
import { SupportedFormats } from './components/SupportedFormats.tsx';
import { FaqSection } from './components/FaqSection.tsx';
import { AdContainer } from './components/AdContainer.tsx';
import { LegalModals } from './components/LegalModals.tsx';
import { Footer } from './components/Footer.tsx';

// Platform & Legal Pages
import { FacebookPage } from './pages/FacebookPage.tsx';
import { InstagramPage } from './pages/InstagramPage.tsx';
import { XPage } from './pages/XPage.tsx';
import { AboutPage } from './pages/AboutPage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';
import { PrivacyPage } from './pages/PrivacyPage.tsx';
import { TermsPage } from './pages/TermsPage.tsx';
import { DmcaPage } from './pages/DmcaPage.tsx';
import { NotFoundPage } from './pages/NotFoundPage.tsx';

import { registerWebMcpTools } from './utils/webMcp.ts';
import { VideoInfo, ModalType } from './types/index.ts';
import { fetchVideoInfo, checkApiHealth } from './services/api.ts';
import { AlertCircle, X, ServerOff } from 'lucide-react';

interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath }: AppProps) {
  // Current URL path routing
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (initialPath) return initialPath;
    if (typeof window !== 'undefined') {
      return window.location.pathname || '/';
    }
    return '/';
  });

  const [isLoading, setIsLoading] = useState(false);
  const [videoData, setVideoData] = useState<VideoInfo | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [backendOffline, setBackendOffline] = useState(false);
  const [backendNoticeDismissed, setBackendNoticeDismissed] = useState(false);

  const heroRef = useRef<HeroHandle>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  // Synchronize browser popstate (back/forward buttons)
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
      window.scrollTo({ top: 0, behavior: 'instant' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // Check backend health and register WebMCP tools on client mount
  useEffect(() => {
    let mounted = true;
    checkApiHealth().then((status) => {
      if (mounted) {
        setBackendOffline(!status.isOnline);
      }
    });

    // Register WebMCP browser tools for autonomous in-browser agents
    registerWebMcpTools();

    return () => {
      mounted = false;
    };
  }, []);

  const handleFetchVideo = async (url: string) => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const data = await fetchVideoInfo(url);
      setVideoData(data);

      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err: unknown) {
      const msg = (err as Error).message || 'Failed to retrieve video details. Please check the URL and try again.';
      setErrorMessage(msg);
      setVideoData(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setVideoData(null);
    setErrorMessage(null);
    setTimeout(() => {
      heroRef.current?.focusInput();
    }, 50);
  };

  const navigateTo = (target: string) => {
    if (typeof window === 'undefined') return;

    // Handle hash / section scroll
    if (target === 'home') {
      if (currentPath !== '/') {
        window.history.pushState({}, '', '/');
        setCurrentPath('/');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      heroRef.current?.focusInput();
      return;
    }

    if (target === 'how-it-works' || target === 'formats' || target === 'faq' || target === 'platforms') {
      if (currentPath !== '/') {
        window.history.pushState({}, '', '/');
        setCurrentPath('/');
        setTimeout(() => {
          document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      } else {
        document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    // Handle path navigation
    if (target.startsWith('/')) {
      if (currentPath !== target) {
        window.history.pushState({}, '', target);
        setCurrentPath(target);
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
      // Reset result card when switching page
      setVideoData(null);
      setErrorMessage(null);
    }
  };

  const handleSelectSample = (sampleUrl: string) => {
    heroRef.current?.setUrl(sampleUrl);
    handleFetchVideo(sampleUrl);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Route normalization
  const normalizedPath = currentPath.toLowerCase().replace(/\/$/, '') || '/';

  // Render Page Content based on Route
  const renderPage = () => {
    switch (normalizedPath) {
      case '/facebook':
      case '/facebook-downloader':
        return (
          <FacebookPage
            onFetchVideo={handleFetchVideo}
            isLoading={isLoading}
            videoData={videoData}
            onReset={handleReset}
            onNavigate={navigateTo}
            onOpenTerms={() => setActiveModal('terms')}
          />
        );

      case '/instagram':
      case '/instagram-downloader':
        return (
          <InstagramPage
            onFetchVideo={handleFetchVideo}
            isLoading={isLoading}
            videoData={videoData}
            onReset={handleReset}
            onNavigate={navigateTo}
            onOpenTerms={() => setActiveModal('terms')}
          />
        );

      case '/x':
      case '/twitter':
      case '/x-downloader':
        return (
          <XPage
            onFetchVideo={handleFetchVideo}
            isLoading={isLoading}
            videoData={videoData}
            onReset={handleReset}
            onNavigate={navigateTo}
            onOpenTerms={() => setActiveModal('terms')}
          />
        );

      case '/about':
        return <AboutPage onNavigate={navigateTo} />;

      case '/contact':
        return <ContactPage onNavigate={navigateTo} />;

      case '/privacy':
        return <PrivacyPage onNavigate={navigateTo} />;

      case '/terms':
        return <TermsPage onNavigate={navigateTo} />;

      case '/dmca':
        return <DmcaPage onNavigate={navigateTo} />;

      case '/':
        return (
          <>
            {/* Hero & Input Form - Exact Single H1 on Homepage */}
            <Hero
              ref={heroRef}
              onFetchVideo={handleFetchVideo}
              isLoading={isLoading}
              onOpenTerms={() => setActiveModal('terms')}
            />

            {/* Permission to Download Notice Banner */}
            <NoticeBanner />

            {/* Global Error Banner */}
            {errorMessage && (
              <div className="max-w-4xl mx-auto px-4 mt-6 animate-fadeIn">
                <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 flex items-start gap-3 shadow-xs">
                  <AlertCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-rose-900 dark:text-rose-200">
                      Could not retrieve video
                    </h4>
                    <p className="text-sm text-rose-700 dark:text-rose-300 mt-0.5">
                      {errorMessage}
                    </p>
                  </div>
                  <button
                    onClick={() => setErrorMessage(null)}
                    className="p-1 rounded-lg text-rose-500 hover:text-rose-700 dark:hover:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900/40 transition-colors cursor-pointer"
                    aria-label="Dismiss error"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Result Card when video analysis succeeds */}
            {videoData && (
              <div ref={resultRef} className="scroll-mt-24 max-w-4xl mx-auto px-4 sm:px-6">
                <ResultCard video={videoData} onReset={handleReset} />
              </div>
            )}

            {/* Non-intrusive Ad placement */}
            <AdContainer slotId="hero-bottom" />

            {/* Dedicated Platform Downloaders Grid */}
            <SupportedPlatforms
              onSelectSample={handleSelectSample}
              onNavigate={navigateTo}
            />

            {/* How It Works Explainer with 4 Clear Steps */}
            <HowItWorks />

            {/* Supported Formats & Resolutions Specifications */}
            <SupportedFormats />

            {/* Second Ad placement */}
            <AdContainer slotId="content-bottom" />

            {/* FAQ Accordion */}
            <FaqSection />

            {/* Popular Searches & Informational SEO Section */}
            <section className="py-12 bg-white dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800" aria-label="Popular searches">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  Popular Video Searches
                </h2>
                <div className="flex flex-wrap gap-2.5">
                  {[
                    'Facebook video downloader',
                    'Instagram reels downloader',
                    'X Twitter video downloader',
                    'Facebook reels download 1080p',
                    'Instagram reels without watermark',
                    'Facebook video to MP3',
                    'Download video with sound',
                    'Online MP4 video stream preview',
                    'Extract 320 kbps MP3 audio',
                    'Save video to camera roll',
                  ].map((term) => (
                    <span
                      key={term}
                      className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 shadow-2xs"
                    >
                      {term}
                    </span>
                  ))}
                </div>
                <p className="mt-5 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">
                  ClipFatch is a free online social media video downloader and audio converter. Save videos and reels in crystal-clear 1080p Full HD, 720p HD, or 480p SD MP4 format, or extract high fidelity 320 kbps MP3 audio. Works seamlessly across Android, iPhone, Mac, Windows, and Linux with no installation required.
                </p>

                {/* Direct Company, Contact, Legal & Agent Resource Links for Automated Agents and Users */}
                <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-sm">
                  <div className="space-y-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Company &amp; Verification
                    </h3>
                    <ul className="space-y-1.5">
                      <li>
                        <a
                          href="/about"
                          onClick={(e) => { e.preventDefault(); navigateTo('/about'); }}
                          className="font-medium text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                        >
                          About ClipFatch
                        </a>
                      </li>
                      <li>
                        <a
                          href="/contact"
                          onClick={(e) => { e.preventDefault(); navigateTo('/contact'); }}
                          className="font-medium text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                        >
                          Contact Support &amp; Verification
                        </a>
                      </li>
                      <li className="text-xs text-slate-500 dark:text-slate-400">
                        Phone: <a href="tel:+18005550199" className="hover:underline">+1-800-555-0199</a>
                      </li>
                      <li className="text-xs text-slate-500 dark:text-slate-400">
                        Address: 100 Montgomery St, Suite 1400, San Francisco, CA 94104
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Legal &amp; Compliance
                    </h3>
                    <ul className="space-y-1.5">
                      <li>
                        <a
                          href="/terms"
                          onClick={(e) => { e.preventDefault(); navigateTo('/terms'); }}
                          className="font-medium text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                        >
                          Terms of Service
                        </a>
                      </li>
                      <li>
                        <a
                          href="/privacy"
                          onClick={(e) => { e.preventDefault(); navigateTo('/privacy'); }}
                          className="font-medium text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                        >
                          Privacy Policy (Zero Log)
                        </a>
                      </li>
                      <li>
                        <a
                          href="/dmca"
                          onClick={(e) => { e.preventDefault(); navigateTo('/dmca'); }}
                          className="font-medium text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                        >
                          DMCA Copyright Policy
                        </a>
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Agent &amp; Machine Interfaces
                    </h3>
                    <ul className="space-y-1.5">
                      <li>
                        <a
                          href="/llms.txt"
                          className="font-mono text-xs text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:underline"
                        >
                          /llms.txt (Agent Context)
                        </a>
                      </li>
                      <li>
                        <a
                          href="/.well-known/mcp/server-card.json"
                          className="font-mono text-xs text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:underline"
                        >
                          /.well-known/mcp/server-card.json
                        </a>
                      </li>
                      <li>
                        <a
                          href="/?format=markdown"
                          className="font-mono text-xs text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:underline"
                        >
                          /?format=markdown (Markdown View)
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          </>
        );

      case '/404':
      default:
        return <NotFoundPage onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors selection:bg-blue-100 dark:selection:bg-blue-900 selection:text-blue-900 dark:selection:text-blue-100 font-sans">
      {/* Backend Status Notice */}
      {backendOffline && !backendNoticeDismissed && (
        <div
          role="status"
          className="bg-amber-500/10 border-b border-amber-500/20 px-4 py-2 text-xs text-amber-800 dark:text-amber-200 flex items-center justify-between"
        >
          <div className="flex items-center gap-2 max-w-7xl mx-auto flex-1">
            <ServerOff className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <span>
              Backend server is currently initializing. Video stream processing might take a few extra moments.
            </span>
          </div>
          <button
            onClick={() => setBackendNoticeDismissed(true)}
            className="p-1 hover:bg-amber-500/10 rounded-md transition-colors cursor-pointer text-amber-800 dark:text-amber-200"
            aria-label="Dismiss warning"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Global Header */}
      <Header
        onNavClick={navigateTo}
        onFocusInput={() => {
          if (currentPath !== '/') {
            navigateTo('/');
          }
          setTimeout(() => {
            heroRef.current?.focusInput();
          }, 100);
        }}
        currentPath={currentPath}
      />

      <main className="flex-1">
        {renderPage()}
      </main>

      {/* Global Footer */}
      <Footer onNavClick={navigateTo} />

      {/* Legal Modals */}
      <LegalModals
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
      />
    </div>
  );
}
