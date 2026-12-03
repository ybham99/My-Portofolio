import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { Navbar, type NavSectionId } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { WelcomeOverlay } from './components/WelcomeOverlay';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { TechMarquee } from './components/TechMarquee';
import { TimelineSection } from './components/TimelineSection';
import { FolderSection, type PortfolioTab } from './components/FolderSection';
import { PortfolioSection } from './components/PortfolioSection';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { PROFILE_DATA } from './data/portfolioData';
import { PortfolioTransition } from './components/PortfolioTransition';
import { useBackgroundMusic } from './hooks/useBackgroundMusic';
import { ExperienceJourneySection } from './components/ExperienceJourneySection';

export function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [isLightMode, setIsLightMode] = useState(false);
  const [portfolioTab, setPortfolioTab] = useState<PortfolioTab>('projects');
  const [hasEntered, setHasEntered] = useState(false);

  const lightZoneRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const {
    isPlaying: isPlayingMusic,
    playMusic,
    toggleMusic,
  } = useBackgroundMusic('/assets/audio/bgm.mp3', 0.35);

  // 1. Inisialisasi Smooth Scroll (Lenis) HANYA di Desktop (bukan layar sentuh / HP)
  useEffect(() => {
    const isDesktop =
      window.innerWidth >= 1024 &&
      window.matchMedia('(pointer: fine)').matches;

    if (!isDesktop) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 0.82,
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.stop();

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // 2. Paksa halaman selalu kembali ke posisi paling atas (Home) saat di-reload
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    if (window.location.hash) {
      window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search
      );
    }

    window.scrollTo(0, 0);
    lenisRef.current?.scrollTo(0, { immediate: true });
    setActiveSection('home');
    setIsLightMode(false);
  }, []);

  // 3. Kunci scroll di belakang WelcomeOverlay agar posisi tetap diam di Home
  useEffect(() => {
    if (!hasEntered) {
      document.body.style.overflow = 'hidden';
      lenisRef.current?.stop();
      window.scrollTo(0, 0);
    } else {
      document.body.style.overflow = '';
      lenisRef.current?.start();
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [hasEntered]);

  // 4. Scroll-spy ringan (dengan rAF throttling) untuk Navbar & tema Dark/Light
  useEffect(() => {
    let ticking = false;

    const updateScrollState = () => {
      if (lightZoneRef.current) {
        const rect = lightZoneRef.current.getBoundingClientRect();
        setIsLightMode(rect.top <= 75);
      }

      const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (isAtBottom) {
        setActiveSection('contact');
        ticking = false;
        return;
      }

      const sectionIds: NavSectionId[] = [
        'home',
        'about',
        'portfolio',
        'contact',
      ];

      const triggerPoint = window.innerHeight * 0.4;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerPoint) {
            setActiveSection(sectionIds[i]);
            break;
          }
        }
      }

      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updateScrollState);
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateScrollState();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: NavSectionId) => {
    setActiveSection(id);
    const target = document.getElementById(id);
    if (target) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { duration: 1.2 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleOpenPortfolioTab = (tab: PortfolioTab) => {
    setPortfolioTab(tab);
    scrollToSection('portfolio');
  };

  const handleEnterPortfolio = (withSound: boolean) => {
    if (withSound) {
      playMusic();
    }
    window.scrollTo(0, 0);
    lenisRef.current?.scrollTo(0, { immediate: true });
    setActiveSection('home');
    setIsLightMode(false);
    setHasEntered(true);
  };

  return (
    <div className="min-h-dvh w-full overflow-x-clip selection:bg-blue-600 selection:text-white">
      {/* Layar Pembuka */}
      <WelcomeOverlay
        isOpen={!hasEntered}
        onEnterWithSound={() => handleEnterPortfolio(true)}
        onEnterMuted={() => handleEnterPortfolio(false)}
      />

      {/* Garis Progres Scroll */}
      <ScrollProgress />

      {/* Floating Navbar */}
      <Navbar
        activeSection={activeSection}
        isLightMode={isLightMode}
        onNavigate={scrollToSection}
        isPlayingMusic={isPlayingMusic}
        onToggleMusic={toggleMusic}
      />

      <main>
        {/* ZONA DARK MODE */}
        <div className="bg-topo-dark">
          <HeroSection hasEntered={hasEntered} />
          <AboutSection
            onViewProjects={() => handleOpenPortfolioTab('projects')}
          />
          <TechMarquee />
          <TimelineSection />
          <FolderSection onSelectFolder={handleOpenPortfolioTab} />
        </div>

        {/* PETA PERJALANAN EXPERIENCE (BANDUNG RAYA) */}
        <ExperienceJourneySection />

        {/* EFEK ZOOM MASUK KE HURUF "O" PORTFOLIO */}
        <PortfolioTransition />

        {/* ZONA LIGHT MODE */}
        <div
          ref={lightZoneRef}
          className="bg-topo-light relative z-10"
        >
          <PortfolioSection
            activeTab={portfolioTab}
            onTabChange={setPortfolioTab}
          />
          <GallerySection />
          <ContactSection />

          {/* Footer */}
          <footer className="border-t border-slate-200/80 py-8 px-4 text-center text-xs sm:text-sm text-slate-500">
            <p className="font-semibold text-slate-700">
              © {new Date().getFullYear()} {PROFILE_DATA.fullName}. All rights
              reserved.
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Built with React, TypeScript, Tailwind CSS v4 &amp; Node.js
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;