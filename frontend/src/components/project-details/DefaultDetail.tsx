import { Project } from '../../types';
import { Cpu } from 'lucide-react';

interface Props {
  project: Project;
}

export default function DefaultDetail({ project }: Props) {
  return (
    <div className="space-y-6 text-left">
      <div className="space-y-2 border-b border-white/5 pb-4">
        <h3 className="font-display text-2xl font-bold text-white leading-tight">
          {project.title}
        </h3>
        <p className="text-xs text-secondary font-sans font-medium">
          {project.subtitle}
        </p>
      </div>

      <p className="text-xs sm:text-sm text-on-surface-variant font-sans font-light leading-relaxed">
        {project.description}
      </p>

      <div className="space-y-4 pt-4">
        <h4 className="flex items-center gap-1.5 text-xs font-mono font-bold text-white uppercase">
          <Cpu className="w-4 h-4 text-secondary" />
          Core Design & Delivery Highlights
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {project.achievements.map((ach, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex items-start gap-3 hover:border-secondary/20 transition-colors"
            >
              <div className="w-6 h-6 rounded-lg bg-emerald-500/10 flex items-center justify-center shrink-0 mt-0.5 text-emerald-400 font-mono text-xs font-semibold select-none">
                {idx + 1}
              </div>
              <p className="text-xs text-on-surface-variant font-sans font-light leading-relaxed">
                {ach}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
