import { motion } from 'motion/react';
import { Terminal, Cpu, Zap, Shield, ArrowRight, Bot, ChevronDown, Award } from 'lucide-react';
import { heroStats, certificatesData } from '../data';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { animationConfig, getTransition } from '../config/animations';
import { SpotlightGlassCard } from './ui/SpotlightCard';
import MagneticButton from './ui/MagneticButton';
import CertificateCarousel from './ui/CertificateCarousel';
import MiniTerminal from './ui/MiniTerminal';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
  onOpenAICopilot: () => void;
}

export default function HeroSection({ onNavigate, onOpenAICopilot }: HeroSectionProps) {
  const { t, i18n } = useTranslation(['hero']);
  const locale = i18n.language?.startsWith('zh') ? 'zh-CN' : 'en-US';
  const [timeStr, setTimeStr] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString(locale, { hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [locale]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: animationConfig.stagger.normal,
        delayChildren: animationConfig.stagger.delayChildren,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: getTransition('slow', 'easeOut') },
  };

  return (
    <section id="hero" className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center overflow-hidden">
      {/* Dynamic Background Mesh Grid Glow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[120px] animated-glow-indigo" />
        <div className="absolute bottom-1/3 right-1/4 w-[350px] h-[350px] bg-secondary/10 rounded-full blur-[100px] animated-glow-cyan" />
        {/* Abstract Grid background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#13131b_90%),linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] opacity-40" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex-grow flex flex-col justify-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Left Text Detail */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 sm:gap-2.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 max-w-full overflow-hidden">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse shrink-0" />
              <span className="text-[10px] sm:text-xs font-mono font-medium tracking-wider text-secondary uppercase truncate">
                {t('hero:badge.role')}
              </span>
              <span className="text-white/20 shrink-0">|</span>
              <span className="text-[10px] font-mono text-outline select-none shrink-0">
                {timeStr || '00:00:00'}
              </span>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-4">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1] text-left">
                <span className="block">{t('hero:title.line1')}</span>
                <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-[#c0c1ff] via-[#4cd7f6] to-[#ffb783]">
                  {t('hero:title.line2')}
                </span>
              </h1>
              <p className="max-w-xl text-base sm:text-lg text-on-surface-variant font-sans font-light leading-relaxed text-left">
                {t('hero:description')}
              </p>
            </motion.div>

            {/* Interactive Actions Grid */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-2">
              <MagneticButton
                onClick={() => onNavigate('projects')}
                variant="primary"
                className="px-6 py-3.5 rounded-2xl"
              >
                {t('hero:buttons.projects')}
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </MagneticButton>

              <MagneticButton
                onClick={onOpenAICopilot}
                variant="default"
                className="px-6 py-3.5 rounded-2xl"
              >
                <Bot className="w-4 h-4 text-secondary mr-2 group-hover:animate-bounce" />
                {t('hero:buttons.aiCopilot')}
              </MagneticButton>
            </motion.div>

            {/* Metrics block */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm"
            >
              {heroStats.map((stat) => (
                <div key={stat.id} className="space-y-1">
                  <div className="font-display text-2xl font-bold text-white tracking-tight flex items-baseline">
                    {stat.value}
                    <span className="text-sm font-light text-secondary ml-0.5">{stat.suffix}</span>
                  </div>
                  <div className="text-[11px] font-mono text-outline uppercase tracking-wider">{t(`hero:stats.${stat.id}`)}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Visual - Certificate Carousel + Mini Terminal */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <div className="absolute inset-x-0 -top-4 -bottom-4 bg-gradient-to-tr from-primary/5 to-secondary/5 rounded-3xl blur-2xl transform rotate-3" />

            <motion.div
              variants={itemVariants}
              className="relative space-y-4"
            >
              {/* Certificate Carousel */}
              <CertificateCarousel
                certificates={certificatesData}
                autoPlay={true}
                interval={4000}
              />

              {/* Mini Terminal */}
              <MiniTerminal />
            </motion.div>
          </div>
        </motion.div>

        {/* Feature Teaser Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 relative z-10 text-left">
          {teaserColumns.map((col, index) => {
            const Icon = col.icon;
            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...getTransition('normal', 'easeOut'), delay: 0.4 + index * animationConfig.stagger.normal }}
                key={index}
              >
                <SpotlightGlassCard className="p-6 rounded-2xl h-full group">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:bg-primary/10 group-hover:border-primary/30 transition-all duration-300">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <h3 className="font-display text-sm font-semibold text-white group-hover:text-primary transition-colors">
                    {t(col.titleKey)}
                  </h3>
                  <p className="mt-2 text-xs text-on-surface-variant font-sans font-light leading-relaxed">
                    {t(col.descKey)}
                  </p>
                </SpotlightGlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Bounce Down Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-60 hover:opacity-100 cursor-pointer transition-opacity z-10 select-none pb-4" onClick={() => onNavigate('skills')}>
        <span className="text-[10px] font-mono tracking-widest text-outline uppercase">{t('hero:scrollHint')}</span>
        <ChevronDown className="w-4 h-4 text-secondary animate-bounce" />
      </div>
    </section>
  );
}

const teaserColumns = [
  {
    icon: Cpu,
    titleKey: 'hero:teaser.architecture.title',
    descKey: 'hero:teaser.architecture.desc',
  },
  {
    icon: Zap,
    titleKey: 'hero:teaser.performance.title',
    descKey: 'hero:teaser.performance.desc',
  },
  {
    icon: Shield,
    titleKey: 'hero:teaser.security.title',
    descKey: 'hero:teaser.security.desc',
  },
];
