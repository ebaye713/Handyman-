import React, { Suspense, lazy, useEffect, useState } from 'react';
import { ContactBar } from './components/ContactBar';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SERVICES } from './config/siteConfig';

// Defer heavy below-the-fold sections (including Google Maps SDK) so initial boot is near-instant.
const ServicesSection = lazy(() =>
  import('./components/ServicesSection').then((m) => ({
    default: m.ServicesSection,
  }))
);
const WhyChooseUs = lazy(() =>
  import('./components/WhyChooseUs').then((m) => ({
    default: m.WhyChooseUs,
  }))
);
const HowItWorks = lazy(() =>
  import('./components/HowItWorks').then((m) => ({
    default: m.HowItWorks,
  }))
);
const ProjectGallery = lazy(() =>
  import('./components/ProjectGallery').then((m) => ({
    default: m.ProjectGallery,
  }))
);
const Testimonials = lazy(() =>
  import('./components/Testimonials').then((m) => ({
    default: m.Testimonials,
  }))
);
const ServiceArea = lazy(() =>
  import('./components/ServiceArea').then((m) => ({
    default: m.ServiceArea,
  }))
);
const QuoteForm = lazy(() =>
  import('./components/QuoteForm').then((m) => ({
    default: m.QuoteForm,
  }))
);
const Faq = lazy(() =>
  import('./components/Faq').then((m) => ({
    default: m.Faq,
  }))
);
const Footer = lazy(() =>
  import('./components/Footer').then((m) => ({
    default: m.Footer,
  }))
);

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].title);
  const [selectedArea, setSelectedArea] = useState<string>('');
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const saved = window.localStorage.getItem('hm_theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      window.localStorage.setItem('hm_theme', 'dark');
    } else {
      root.classList.remove('dark');
      window.localStorage.setItem('hm_theme', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-body)]">
      {/* Accessible skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-[#0F1B2D] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#FBFAF7] focus:outline-2 focus:outline-[#B98A4B]"
      >
        Skip to main content
      </a>

      {mapsQuotaExceeded && (
        <div className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header isDark={isDark} onToggleTheme={() => setIsDark((d) => !d)} />

      <main id="main-content">
        <Hero isDark={isDark} onToggleTheme={() => setIsDark((d) => !d)} />
        <Suspense fallback={<div className="min-h-[320px] bg-[var(--bg-canvas)]" />}>
          <ServicesSection onSelectService={setSelectedService} />
          <WhyChooseUs />
          <HowItWorks />
          <ProjectGallery />
          <Testimonials />
          <ServiceArea onSelectArea={setSelectedArea} />
          <QuoteForm selectedService={selectedService} selectedArea={selectedArea} />
          <Faq />
          <Footer isDark={isDark} onToggleTheme={() => setIsDark((d) => !d)} />
        </Suspense>
      </main>

      <ContactBar />
    </div>
  );
}
