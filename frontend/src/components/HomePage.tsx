import { useState, useEffect, lazy, Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from './Navbar';
import SectionSkeleton from './ui/SectionSkeleton';
import ScrollProgress from './ui/ScrollProgress';
import { Heart } from 'lucide-react';

const HeroSection = lazy(() => import('./HeroSection'));
const CapabilitiesSection = lazy(() => import('./CapabilitiesSection'));
const ProjectsSection = lazy(() => import('./ProjectsSection'));
const TechStackSection = lazy(() => import('./TechStackSection'));
const ContactSection = lazy(() => import('./ContactSection'));
const AICopilot = lazy(() => import('./AICopilot'));

export default function HomePage() {
  const { t, i18n } = useTranslation(['common']);
  const [activeSection, setActiveSection] = useState('hero');
  const [copilotOpen, setCopilotOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = i18n.language || 'zh-CN';
  }, [i18n.language]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const navbarElement = document.getElementById('top-navbar');
      const offset = navbarElement ? navbarElement.offsetHeight : 70;
      const elementPosition = el.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setActiveSection(id);
    }
  };

  useEffect(() => {
    const sections = ['hero', 'skills', 'projects', 'stack', 'contact'];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#13131b] text-[#e4e1ed] relative select-none">
      <ScrollProgress />
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main className="relative z-10" id="main-content">
        <Suspense fallback={<SectionSkeleton />}>
          <HeroSection onNavigate={scrollToSection} onOpenAICopilot={() => setCopilotOpen(true)} />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <CapabilitiesSection onNavigate={scrollToSection} />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <ProjectsSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <TechStackSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <ContactSection onOpenAICopilot={() => setCopilotOpen(true)} />
        </Suspense>
      </main>

      <footer className="py-12 relative overflow-hidden bg-[#0d0d15] border-t border-white/5 select-text">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded overflow-hidden">
                <img src="/assets/avatar.svg" alt="Portfolio Owner" className="w-full h-full object-cover" />
              </div>
              <span className="font-display text-sm font-bold tracking-tight text-white">
                {t('common:site.title')}
              </span>
            </div>

            <div className="text-[11px] font-mono text-outline flex items-center gap-1">
              <span>{t('common:footer.craftedWith')}</span>
              <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
              <span>{t('common:footer.excellence')}</span>
            </div>

            <div className="text-[10px] font-mono text-outline leading-relaxed text-center md:text-right">
              <div>{t('common:site.copyright')}</div>
            </div>
          </div>
        </div>
      </footer>

      <Suspense fallback={null}>
        <AICopilot
          isOpen={copilotOpen}
          onClose={() => setCopilotOpen(false)}
          onOpen={() => setCopilotOpen(true)}
        />
      </Suspense>
    </div>
  );
}
