import { motion } from 'motion/react';
import { Database, Binary, Code, Cpu, Shield, HelpCircle, HardDriveDownload, Server } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { animationConfig, getTransition } from '../config/animations';

export default function TechStackSection() {
  const { t } = useTranslation(['techStack']);
  const categoryIds = ['backend', 'frontend', 'ai', 'devops'] as const;
  const categoryIcons = [Server, Code, Cpu, Database];

  const categories = categoryIds.map((id, idx) => ({
    id,
    icon: categoryIcons[idx],
    itemIds: ['fastapi', 'springboot', 'sql', 'redis', 'react', 'vue', 'tailwind', 'framer', 'bm25', 'breaker', 'promptCaching', 'sse', 'docker', 'nginx', 'prometheus', 'grafana'].slice(idx * 4, (idx + 1) * 4),
  }));

  return (
    <section id="stack" className="py-24 relative overflow-hidden bg-[#0d0d15]/50 border-t border-white/5">
      <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
        {/* Module Title */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20">
            <span className="text-[10px] font-mono font-medium tracking-widest text-secondary uppercase">
              {t('techStack:badge')}
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
            {t('techStack:title')}
          </h2>
          <p className="text-sm text-on-surface-variant font-sans font-light">
            {t('techStack:description')}
          </p>
        </div>

        {/* Categories grid with bento structure layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {categories.map((cat, idx) => {
            const CatIcon = cat.icon;
            return (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ ...getTransition('normal', 'easeOut'), delay: idx * animationConfig.stagger.normal }}
                key={idx}
                className="p-8 rounded-3xl glass-card relative group flex flex-col justify-between space-y-6"
              >
                {/* Header */}
                <div className="space-y-3 text-left">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-secondary group-hover:bg-secondary/10 transition-colors">
                    <CatIcon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-base font-bold text-white group-hover:text-secondary transition-colors">
                    {t(`techStack:categories.${cat.id}.title`)}
                  </h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed font-sans font-light">
                    {t(`techStack:categories.${cat.id}.desc`)}
                  </p>
                </div>

                {/* Sub items grid block */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/5 text-left">
                  {cat.itemIds.map((itemId, iIdx) => (
                    <div
                      key={iIdx}
                      className="p-4 rounded-xl bg-white/[0.01] hover:bg-white/[0.03] border border-white/5 hover:border-white/10 transition-all duration-300 space-y-1"
                    >
                      <div className="font-display text-xs font-bold text-white font-medium flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary/80" />
                        {t(`techStack:categories.${cat.id}.items.${itemId}.name`)}
                      </div>
                      <div className="text-[11px] text-outline leading-normal font-sans font-light">
                        {t(`techStack:categories.${cat.id}.items.${itemId}.desc`)}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
