import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Terminal, Download } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { animationConfig } from '../config/animations';


interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const { t } = useTranslation(['navbar', 'common']);
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen]);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const navItems = [
    { id: 'hero', nameKey: 'navbar:items.home' },
    { id: 'skills', nameKey: 'navbar:items.capabilities' },
    { id: 'projects', nameKey: 'navbar:items.projects' },
    { id: 'stack', nameKey: 'navbar:items.techStack' },
  ];

  const handleItemClick = (id: string) => {
    setIsOpen(false);
    onNavigate(id);
  };

  // Mobile menu animation variants
  const menuVariants = {
    closed: {
      opacity: 0,
      height: 0,
      transition: {
        duration: animationConfig.duration.fast,
        ease: animationConfig.easing.easeIn,
      },
    },
    open: {
      opacity: 1,
      height: 'auto',
      transition: {
        duration: animationConfig.duration.normal,
        ease: animationConfig.easing.easeOut,
        staggerChildren: animationConfig.stagger.fast,
        delayChildren: animationConfig.stagger.delayChildren,
      },
    },
  };

  const menuItemVariants = {
    closed: { opacity: 0, x: -10 },
    open: { opacity: 1, x: 0 },
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#13131b]/85 backdrop-blur-md border-b border-white/10 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.3)]'
          : 'bg-transparent py-5'
      }`}
      id="top-navbar"
      role="navigation"
      aria-label={t('navbar:aria.mainNav')}
    >
      {/* Skip link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:rounded-lg"
      >
        {t('navbar:aria.skipToContent')}
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <button
            onClick={() => handleItemClick('hero')}
            className="flex items-center gap-2 cursor-pointer focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-[#13131b] rounded-lg p-1 -ml-1"
            aria-label={t('navbar:aria.backToHome')}
          >
            <div className="w-8 h-8 rounded-lg overflow-hidden shadow-[0_0_15px_rgba(192,193,255,0.3)]">
              <img
                src="/assets/avatar.svg"
                alt="Portfolio Owner"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-display text-lg font-bold tracking-tighter text-on-surface hover:text-primary transition-colors">
              {t('common:site.title')}
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6" role="menubar">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  role="menuitem"
                  aria-current={activeSection === item.id ? 'page' : undefined}
                  className={`relative font-sans text-sm font-medium transition-colors duration-200 py-1 cursor-pointer focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-[#13131b] rounded ${
                    activeSection === item.id
                      ? 'text-secondary font-semibold'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {t(item.nameKey)}
                  {activeSection === item.id && (
                    <motion.span
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-secondary rounded-full"
                      transition={animationConfig.easing.spring}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Blog Link */}
            <Link
              to="/blog"
              className="relative font-sans text-sm font-medium transition-colors duration-200 py-1 text-on-surface-variant hover:text-on-surface focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-[#13131b] rounded"
            >
              {t('navbar:items.blog')}
            </Link>

            {/* Contact */}
            <button
              onClick={() => handleItemClick('contact')}
              className="relative font-sans text-sm font-medium transition-colors duration-200 py-1 text-on-surface-variant hover:text-on-surface focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-[#13131b] rounded cursor-pointer"
            >
              {t('navbar:items.contact')}
            </button>

            {/* CTA Button */}
            <div className="flex items-center gap-2">
              <a
                href="/resume.pdf"
                download
                className="px-5 py-2 rounded-xl bg-primary text-on-primary-container hover:bg-white/10 hover:text-primary border border-primary/20 hover:border-primary/50 text-xs font-mono font-medium tracking-wide transition-all duration-300 flex items-center gap-1.5 cursor-pointer focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#13131b]"
              >
                <Download className="w-3.5 h-3.5" />
                {t('common:buttons.downloadResume')}
              </a>
            </div>
          </div>

          {/* Mobile hamburger menu */}
          <div className="md:hidden" ref={menuRef}>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-on-surface p-2 cursor-pointer focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-[#13131b] rounded-lg"
              aria-label={isOpen ? t('navbar:aria.closeMenu') : t('navbar:aria.openMenu')}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              <motion.div
                animate={{ rotate: isOpen ? 90 : 0 }}
                transition={animationConfig.easing.spring}
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown with Animation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="md:hidden overflow-hidden bg-[#13131b]/95 backdrop-blur-lg border-b border-white/10"
            role="menu"
            aria-label={t('navbar:aria.mobileNav')}
          >
            <div className="px-4 pt-2 pb-6 space-y-3">
              {navItems.map((item) => (
                <motion.button
                  key={item.id}
                  variants={menuItemVariants}
                  onClick={() => handleItemClick(item.id)}
                  role="menuitem"
                  aria-current={activeSection === item.id ? 'page' : undefined}
                  className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-[#13131b] ${
                    activeSection === item.id
                      ? 'bg-secondary/10 text-secondary border-l-4 border-secondary pl-2'
                      : 'text-on-surface-variant hover:bg-white/5 hover:text-on-surface'
                  }`}
                >
                  {t(item.nameKey)}
                </motion.button>
              ))}
              <Link
                to="/blog"
                onClick={() => setIsOpen(false)}
                className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-on-surface-variant hover:bg-white/5 hover:text-on-surface transition-colors"
              >
                {t('navbar:items.blog')}
              </Link>
              <motion.button
                variants={menuItemVariants}
                onClick={() => handleItemClick('contact')}
                role="menuitem"
                className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-on-surface-variant hover:bg-white/5 hover:text-on-surface transition-colors focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-[#13131b]"
              >
                {t('navbar:items.contact')}
              </motion.button>
              <a
                href="/resume.pdf"
                download
                className="w-full text-center py-3 rounded-lg bg-primary text-surface font-semibold text-sm transition-transform active:scale-95 flex items-center justify-center gap-2 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#13131b]"
              >
                <Download className="w-4 h-4" />
                {t('common:buttons.downloadResume')}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
