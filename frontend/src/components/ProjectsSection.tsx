import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { projectsData } from '../data';
import { Project } from '../types';
import ProjectDetailView from './ProjectDetailView';
import { FileText, Cpu, CheckCircle, Scale, ShieldAlert, X, ChevronRight, BarChart4, FolderGit2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function ProjectsSection() {
  const { t } = useTranslation(['projects', 'projectData']);
  const [activeFilter, setActiveFilter] = useState<'all' | 'healthcare' | 'ai' | 'saas'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filters = [
    { id: 'all', nameKey: 'projects:filters.all' },
    { id: 'healthcare', nameKey: 'projects:filters.healthcare' },
    { id: 'ai', nameKey: 'projects:filters.ai' },
    { id: 'saas', nameKey: 'projects:filters.saas' },
  ] as const;

  const filteredProjects = projectsData.filter((p) => {
    if (activeFilter === 'all') return true;
    return p.category === activeFilter;
  });

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#13131b]">
      {/* Background radial effects */}
      <div className="absolute inset-x-0 bottom-0 top-1/2 bg-[radial-gradient(ellipse_at_bottom,rgba(76,215,246,0.03),transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
          <div className="max-w-xl space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20">
              <span className="text-[10px] font-mono font-medium tracking-widest text-secondary uppercase">
                {t('projects:badge')}
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
              {t('projects:title')}
            </h2>
            <p className="text-sm text-on-surface-variant font-sans font-light">
              {t('projects:description')}
            </p>
          </div>

          {/* Dynamic Filter Bubble list */}
          <div className="flex flex-wrap gap-2 md:self-end">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`px-4.5 py-2.5 min-h-[44px] rounded-xl text-xs font-medium transition-all duration-300 cursor-pointer ${
                  activeFilter === f.id
                    ? 'bg-secondary text-surface font-semibold shadow-[0_4px_14px_rgba(76,215,246,0.3)]'
                    : 'bg-white/5 hover:bg-white/10 text-on-surface-variant hover:text-on-surface border border-white/5'
                }`}
              >
                {t(f.nameKey)}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Project Grid with motion layout animations */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className="rounded-2xl glass-card container border border-white/10 overflow-hidden flex flex-col group justify-between"
              >
                {/* Visual Image container */}
                <div className="relative h-48 w-full bg-surface-container-low overflow-hidden border-b border-white/5 select-none">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
                  />
                  {/* Category label */}
                  <span className="absolute top-4 left-4 z-20 px-2.5 py-1 rounded-md bg-[#13131b]/90 backdrop-blur-md text-[10px] font-mono tracking-wide text-[#ffb783] border border-[#ffb783]/20">
                    {project.category.toUpperCase()}
                  </span>
                </div>

                {/* Info details */}
                <div className="p-6 flex-grow flex flex-col justify-between space-y-6">
                  <div className="space-y-2 text-left">
                    <h3 className="font-display text-base font-bold text-white group-hover:text-secondary transition-colors leading-snug">
                      {t(`projectData:projects.${project.id}.title`, project.title)}
                    </h3>
                    <p className="text-xs text-on-surface-variant font-sans font-light line-clamp-2">
                      {t(`projectData:projects.${project.id}.subtitle`, project.subtitle)}
                    </p>
                  </div>

                  {/* Achievements bullet teaser */}
                  <ul className="space-y-1.5 text-left text-[11px] text-on-surface-variant font-sans font-light flex-grow">
                    {project.achievements.slice(0, 2).map((ach, idx) => (
                      <li key={idx} className="flex items-start gap-1.5 line-clamp-2">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                        <span>{t(`projectData:projects.${project.id}.achievements.${idx}`, ach)}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tags bubble list */}
                  <div className="flex flex-wrap gap-1.5 pt-2 select-none border-t border-white/5">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded bg-white/5 text-[10px] font-mono text-outline"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions trigger */}
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="w-full mt-4 py-3 min-h-[44px] rounded-xl bg-white/5 group-hover:bg-[#4cd7f6]/10 text-on-side-variant group-hover:text-[#4cd7f6] border border-white/5 group-hover:border-[#4cd7f6]/30 text-xs font-medium tracking-wide transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {t('projects:buttons.viewDetail')}
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Project Details Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50"
            >
              <ProjectDetailView 
                project={selectedProject} 
                onClose={() => setSelectedProject(null)} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
