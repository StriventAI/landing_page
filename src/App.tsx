import React, { useEffect, useState, lazy, Suspense } from 'react';
import './styles/globals.css';

// Layout
import Sidebar from './components/layout/Sidebar';
import Footer from './components/layout/Footer';

// Critical Sections (Eager Load)
import Hero from './components/sections/Hero';
import SocialProof from './components/sections/SocialProof';
import ECGMarquee from './components/ui/ECGMarquee';
import CookieBanner from './components/ui/CookieBanner';

// Non-Critical Sections (Lazy Load)
const Problems = lazy(() => import('./components/sections/Problems'));
const AISolution = lazy(() => import('./components/sections/AISolution'));
const Features = lazy(() => import('./components/sections/Features'));
const HowItWorks = lazy(() => import('./components/sections/HowItWorks'));
const Dashboard = lazy(() => import('./components/sections/Dashboard'));
const PerformanceMetrics = lazy(() => import('./components/sections/PerformanceMetrics'));
const AIIntelligence = lazy(() => import('./components/sections/AIIntelligence'));
const UseCases = lazy(() => import('./components/sections/UseCases'));
const Blog = lazy(() => import('./components/sections/Blog'));
const Testimonials = lazy(() => import('./components/sections/Testimonials'));
const CTA = lazy(() => import('./components/sections/Pricing'));
const FAQ = lazy(() => import('./components/sections/FAQ'));
const Contact = lazy(() => import('./components/sections/Contact'));
const Strivex = lazy(() => import('./components/pages/Strivex'));
const PrivacyPolicy = lazy(() => import('./components/pages/PrivacyPolicy'));
const TermsAndConditions = lazy(() => import('./components/pages/TermsAndConditions'));
const CookiesPolicy = lazy(() => import('./components/pages/CookiesPolicy'));

// Loading Fallback
const SectionLoader = () => (
  <div style={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#050608' }}>
    <div className="loader-pulse"></div>
  </div>
);

const App: React.FC = () => {
  const [page, setPage] = useState<string>(() => {
    const hash = window.location.hash.replace('#', '');
    const validPages = ['home', 'strivex', 'privacy', 'terms', 'cookies'];
    return validPages.includes(hash) ? hash : 'home';
  });

  useEffect(() => {
    // Force instant scroll to top on initial mount and page changes
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    
    // Update hash when page changes (if not already matching)
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
  }, [page]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      const validPages = ['home', 'strivex', 'privacy', 'terms', 'cookies'];
      if (validPages.includes(hash)) {
        setPage(hash);
      }
    };

    window.addEventListener('popstate', handleHashChange);
    return () => window.removeEventListener('popstate', handleHashChange);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
      }
    );

    const observeSections = () => {
      const sections = document.querySelectorAll('.scroll-section');
      sections.forEach((sec) => {
        if (!sec.classList.contains('is-visible')) {
          observer.observe(sec);
        }
      });
    };

    // Initial observation
    observeSections();

    // Use MutationObserver to catch sections when they are lazy-loaded and mounted
    const mutationObserver = new MutationObserver(observeSections);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [page]);

  return (
    <div style={{ '--sidebar-width': '100px' } as React.CSSProperties}>
      <CookieBanner setPage={setPage} />
      <Sidebar page={page} setPage={setPage} />

      <main>
        <Suspense fallback={<SectionLoader />}>
          {page === 'home' ? (
            <>
              {/* Stacked cinematic scroll — each section is sticky and gets overlaid by the next */}
              <Hero />
              <ECGMarquee />
              <SocialProof />
              <ECGMarquee reverse />
              <Problems />
              <ECGMarquee />
              <AISolution />
              <ECGMarquee reverse />
              <Features />
              <ECGMarquee />
              <HowItWorks />
              <ECGMarquee reverse />
              <Dashboard />
              <ECGMarquee />
              <PerformanceMetrics />
              <ECGMarquee reverse />
              <AIIntelligence />
              <ECGMarquee />
              <UseCases />
              <ECGMarquee reverse />
              <Blog />
              <ECGMarquee />
              <Testimonials />
              <ECGMarquee reverse />
              <CTA />
              <ECGMarquee />
              <FAQ />
              <ECGMarquee reverse />
              <Contact />
            </>
          ) : page === 'strivex' ? (
            <Strivex />
          ) : page === 'privacy' ? (
            <PrivacyPolicy />
          ) : page === 'terms' ? (
            <TermsAndConditions />
          ) : page === 'cookies' ? (
            <CookiesPolicy />
          ) : null}
          <Footer setPage={setPage} page={page} />
        </Suspense>
      </main>
    </div>
  );
}

export default App;
