import { useState, useEffect, lazy, Suspense } from 'react';
import { Project } from '../types';
import { Settings, X, FileText, ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const OncohubDetail = lazy(() => import('./project-details/OncohubDetail'));
const DiamondErpDetail = lazy(() => import('./project-details/DiamondErpDetail'));
const HihiAiDetail = lazy(() => import('./project-details/HihiAiDetail'));
const DefaultDetail = lazy(() => import('./project-details/DefaultDetail'));

interface ProjectDetailViewProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectDetailView({ project, onClose }: ProjectDetailViewProps) {
  const { t } = useTranslation(['projectData', 'common']);
  const [liveMeterPulse, setLiveMeterPulse] = useState(true);

  useEffect(() => {
    const pulseInterval = setInterval(() => {
      setLiveMeterPulse((prev) => !prev);
    }, 1500);
    return () => clearInterval(pulseInterval);
  }, []);

  const renderDetailContent = () => {
    switch (project.id) {
      case 'project-1':
        return <OncohubDetail project={project} />;
      case 'project-7':
        return <DiamondErpDetail project={project} />;
      case 'project-5':
        return <HihiAiDetail project={project} />;
      default:
        return <DefaultDetail project={project} />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
      />

      <div className="relative w-full max-w-4xl max-h-[90vh] rounded-3xl bg-[#13131b] border border-white/10 shadow-[0_24px_50px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col text-left text-on-surface">
        <div className="flex items-center justify-between p-6 bg-[#1a1a24] border-b border-white/5 select-none shrink-0">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-secondary" />
            <span className="text-xs font-mono tracking-widest text-[#ffb783] uppercase truncate">
              ARCHITECTURAL DIAGNOSTICS DEEP DIVE
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-outline hover:text-white transition-colors cursor-pointer"
            id="close-modal-btn"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-6 sm:p-8 lg:p-10 space-y-8 custom-scroller">
          <Suspense fallback={<div className="text-on-surface-variant text-sm">{t('common:loading')}</div>}>
            {renderDetailContent()}
          </Suspense>

          {project.galleryImages && project.galleryImages.length > 0 && (
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-secondary" />
                {t('projectData:common.gallery')}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.galleryImages.map((imgUrl, idx) => (
                  <div
                    key={idx}
                    className="relative rounded-xl overflow-hidden border border-white/10 hover:border-secondary/30 transition-colors group"
                  >
                    <img
                      src={imgUrl}
                      alt={t('projectData:common.galleryAlt', { title: project.title, index: idx + 1 })}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="p-5 bg-[#1a1a24] border-t border-white/5 flex items-center justify-between select-none shrink-0">
          {project.websiteUrl ? (
            <a
              href={project.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[11px] font-mono text-secondary hover:text-secondary/80 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>{t('projectData:common.visitWebsite')}</span>
            </a>
          ) : (
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-outline">
              <span className={`w-2 h-2 rounded-full ${liveMeterPulse ? 'bg-emerald-500' : 'bg-emerald-500/40'} transition-opacity duration-300`} />
              <span>{t('projectData:common.deliveryRate')}</span>
            </div>
          )}

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-secondary hover:bg-secondary/90 text-surface text-xs font-mono font-bold transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-lg shadow-secondary/15"
          >
            {t('projectData:common.closeDetail')}
          </button>
        </div>
      </div>
    </div>
  );
}
