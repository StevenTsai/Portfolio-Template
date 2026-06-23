import { motion } from 'motion/react';
import { skillCategories } from '../data';
import { Layers, BrainCircuit, Rocket, HardDrive, Compass, Code, Lightbulb } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { animationConfig, getTransition } from '../config/animations';

interface CapabilitiesSectionProps {
  onNavigate: (sectionId: string) => void;
}

export default function CapabilitiesSection({ onNavigate }: CapabilitiesSectionProps) {
  const { t } = useTranslation(['capabilities']);
  const getCategoryIcon = (iconId: string) => {
    switch (iconId) {
      case 'architecture':
        return <Layers className="w-5 h-5 text-secondary" />;
      case 'neurology':
        return <BrainCircuit className="w-5 h-5 text-secondary" />;
      case 'settings_input_component':
        return <Rocket className="w-5 h-5 text-secondary" />;
      case 'security':
        return <HardDrive className="w-5 h-5 text-secondary" />;
      default:
        return <Layers className="w-5 h-5 text-secondary" />;
    }
  };

  const methodologies = [
    {
      num: '01',
      titleKey: 'capabilities:methodologies.items.ddd.title',
      descKey: 'capabilities:methodologies.items.ddd.desc',
      icon: Compass,
    },
    {
      num: '02',
      titleKey: 'capabilities:methodologies.items.progressive.title',
      descKey: 'capabilities:methodologies.items.progressive.desc',
      icon: Code,
    },
    {
      num: '03',
      titleKey: 'capabilities:methodologies.items.maker.title',
      descKey: 'capabilities:methodologies.items.maker.desc',
      icon: Lightbulb,
    },
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#0d0d15]/50 border-y border-white/5">
      {/* Visual background accents */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-tertiary/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
        {/* Module Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20">
            <span className="text-[10px] font-mono font-medium tracking-widest text-secondary uppercase">
              {t('capabilities:badge')}
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
            {t('capabilities:title')}
          </h2>
          <p className="text-sm sm:text-base text-on-surface-variant font-sans font-light leading-relaxed">
            {t('capabilities:description')}
          </p>
        </div>

        {/* Skill Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {skillCategories.map((category) => (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={animationConfig.viewport}
              transition={getTransition('normal', 'easeOut')}
              key={category.id}
              className="p-8 rounded-2xl glass-card relative overflow-hidden group"
            >
              {/* Top border glowing highlight line */}
              <div className="absolute top-0 left-0 w-0 h-[2px] bg-gradient-to-r from-primary to-secondary group-hover:w-full transition-all duration-500" />
              
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    {getCategoryIcon(category.icon)}
                  </div>
                  <h3 className="font-display text-lg font-bold text-white group-hover:text-secondary transition-colors">
                    {t(`capabilities:categories.${category.id}.name`)}
                  </h3>
                </div>
              </div>

              <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-2 select-none mb-6 font-sans font-light">
                {t(`capabilities:categories.${category.id}.description`)}
              </p>

              {/* Progress Meters */}
              <div className="space-y-4 mb-6">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-on-surface">{t(`capabilities:categories.${category.id}.skills.${sIdx}`)}</span>
                      <span className="text-secondary font-medium">{skill.percentage}%</span>
                    </div>
                    {/* Visual Meter bar */}
                    <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.percentage}%` }}
                        viewport={animationConfig.viewport}
                        transition={{ duration: animationConfig.duration.slower, ease: 'easeOut' }}
                        className="h-full rounded-full bg-gradient-to-r from-primary via-primary-container to-secondary"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Tags bubble list */}
              <div className="flex flex-wrap gap-2 pt-2 border-t border-white/5">
                {category.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-1 rounded-md bg-surface-container-low text-[10px] font-mono text-outline border border-[#464554]/30"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Methodology & Mindset Section */}
        <div className="pt-16 border-t border-white/5">
          <div className="max-w-2xl mb-12">
            <h3 className="font-display text-2xl font-bold text-white tracking-tight">
              {t('capabilities:methodologies.title')}
            </h3>
            <p className="mt-2 text-xs text-on-surface-variant font-sans font-light">
              {t('capabilities:methodologies.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {methodologies.map((m, idx) => {
              const MIcon = m.icon;
              return (
                <div key={idx} className="relative p-6 rounded-2xl bg-white/[0.01] border border-white/5 group hover:border-white/10 transition-colors">
                  <div className="absolute top-6 right-6 font-display text-4xl font-extrabold text-white/5 select-none tracking-tighter">
                    {m.num}
                  </div>

                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center mb-5 text-primary group-hover:text-secondary group-hover:bg-secondary/10 transition-all duration-300">
                    <MIcon className="w-5 h-5" />
                  </div>

                  <h4 className="font-display text-sm font-semibold text-white tracking-wide mb-2.5">
                    {t(m.titleKey)}
                  </h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed font-sans font-light">
                    {t(m.descKey)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
