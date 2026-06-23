import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Home } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface BlogLayoutProps {
  children: React.ReactNode;
}

export default function BlogLayout({ children }: BlogLayoutProps) {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { t } = useTranslation(['common']);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      {/* Minimal top nav */}
      <nav
        className={`fixed top-0 right-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-surface/85 backdrop-blur-md border-b border-white/10 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.3)]'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          {/* Left: Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 text-on-surface-variant hover:text-on-surface transition-colors"
          >
            <div className="w-8 h-8 rounded-lg overflow-hidden shadow-[0_0_15px_rgba(192,193,255,0.3)]">
              <img src="/assets/avatar.svg" alt="Portfolio Owner" className="w-full h-full object-cover" />
            </div>
            <span className="font-display text-lg font-bold tracking-tighter text-on-surface">
              {t('common:site.title')}
            </span>
          </Link>

          {/* Right: Home */}
          <Link
            to="/"
            className="flex items-center gap-1.5 text-sm text-on-surface-variant hover:text-on-surface transition-colors"
          >
            <Home size={16} />
            <span className="hidden sm:inline">{t('common:buttons.backToHome')}</span>
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 pt-24">
        {children}
      </main>
    </div>
  );
}
