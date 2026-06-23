import { Project } from '../../types';
import {
  Smartphone, Cpu, Layers, FileCode, ArrowRight, Activity
} from 'lucide-react';

interface Props {
  project: Project;
}

export default function HihiAiDetail({ project: _project }: Props) {
  return (
    <div className="space-y-10 text-left">
      {/* Badge Tag */}
      <div className="flex flex-col gap-2 border-b border-white/5 pb-6">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-primary mb-2 text-xs font-mono w-max">
          <Smartphone className="w-3.5 h-3.5" />
          <span>ARCHITECTURAL CASE STUDY // MOBILE</span>
        </span>
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight leading-tight">
          Mobile Medical App: Cross-Platform Architecture Deep Dive
        </h2>
        <p className="text-xs sm:text-sm text-on-surface-variant max-w-3xl leading-relaxed">
          A cross-platform mobile application built with Taro 4.1.5 and React 18, providing medical appointment booking, patient management, course learning, and AI assistant features.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'PAGES BUILT', count: '35+', sub: 'Page Count' },
          { label: 'COMPONENTS', count: '18+', sub: 'Core Components' },
          { label: 'ITERATIVE CYCLE', count: '1yr+', sub: 'Deep Development' }
        ].map((c, idx) => (
          <div key={idx} className="p-4 bg-[#1e1e2d] border border-white/5 rounded-2xl flex flex-col items-center justify-center">
            <span className="text-2xl font-bold font-display text-primary">{c.count}</span>
            <span className="text-[10px] text-outline font-mono mt-1">{c.label} ({c.sub})</span>
          </div>
        ))}
      </div>

      {/* Tech Stack overview block */}
      <div className="space-y-4">
        <h3 className="text-sm font-mono tracking-wider text-secondary uppercase flex items-center gap-1.5">
          <Cpu className="w-4 h-4 text-secondary" />
          Multi-Platform Development Foundation
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs font-sans">
          {[
            { tag: 'FOUNDATION', title: 'Taro v4.1.5', d1: 'React 18 full ecosystem drive', d2: 'NutUI-React deep customization', d3: 'Smooth micro-interactions' },
            { tag: 'STATE MGMT', title: 'Zustand v5.0.6', d1: '8+ domain-specific Stores', d2: 'Seamless lightweight persistence', d3: 'Complex multi-page data flow' },
            { tag: 'ENGINEERING', title: 'Sass & Webpack 5', d1: 'Sass namespace design', d2: 'Package splitting optimization', d3: 'First-screen performance' },
            { tag: 'QUALITY', title: 'TypeScript Rules', d1: 'Strict type checking', d2: 'ESLint custom rules', d3: 'Husky auto-intercept' }
          ].map((inf, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-[#1d1d29] border border-white/5 flex flex-col justify-between hover:border-indigo-500/30 transition-all duration-300">
              <div>
                <span className="text-[9px] font-mono text-secondary tracking-widest block mb-2">{inf.tag}</span>
                <h4 className="text-sm font-bold text-white mb-3 leading-none">{inf.title}</h4>
              </div>
              <ul className="space-y-1.5 text-[11px] text-on-surface-variant">
                <li>• {inf.d1}</li>
                <li>• {inf.d2}</li>
                <li>• {inf.d3}</li>
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Custom layered list */}
      <div className="space-y-4">
        <h3 className="text-sm font-mono tracking-wider text-secondary uppercase flex items-center gap-1.5">
          <Layers className="w-4 h-4 text-secondary" />
          System Architecture Layers
        </h3>

        <div className="max-w-3xl mx-auto space-y-2 select-none text-[11px] sm:text-xs">
          {[
            { label: 'USER INTERACTION LAYER', desc: 'WeChat Mini Program / H5 (Taro cross-platform build)' },
            { label: 'FRAMEWORK COMPILATION LAYER', desc: 'Taro v4.1.5 + React 18 Virtual DOM streaming' },
            { label: 'COMPONENT & DATA LAYER', desc: 'Custom Business Components + Zustand Store' },
            { label: 'NETWORK SECURITY LAYER', desc: 'Custom HttpClient (silent token signing & retry)' },
            { label: 'AI INTEGRATION LAYER', desc: 'LLM API + multi-modal PDF rendering' }
          ].map((lay, idx) => (
            <div key={idx} className="space-y-2">
              <div className="p-3 bg-[#1d1d29] border border-white/5 rounded-xl flex items-center justify-between gap-4">
                <span className="text-secondary font-mono tracking-wider font-bold shrink-0">{lay.label}</span>
                <span className="text-on-surface-variant font-medium text-right">{lay.desc}</span>
              </div>
              {idx < 4 && (
                <div className="flex justify-center text-outline">
                  <ArrowRight className="w-4 h-4 rotate-90" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Complex client logics columns wrapper */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        <div className="p-6 bg-[#1d1d29] border border-white/5 rounded-2xl flex flex-col justify-between hover:border-indigo-500/30 transition-all duration-300">
          <div className="space-y-3">
            <h4 className="text-base font-bold text-white flex items-center gap-2">
              <FileCode className="w-5 h-5 text-indigo-400" />
              Visit Timeline State Machine
            </h4>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Based on real-time doctor/patient interactions and test results, recursively auto-composes structured visit timeline trees with concurrent multi-level dirty-write prevention.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 mt-4">
            <div className="p-3 rounded-lg border border-white/5 bg-black/30 font-mono text-[10px] text-white">Auth Store</div>
            <div className="p-3 rounded-lg border border-white/5 bg-black/30 font-mono text-[10px] text-white">Patient Store</div>
            <div className="p-3 rounded-lg border border-white/5 bg-black/30 font-mono text-[10px] text-white">Course Video Store</div>
            <div className="p-3 rounded-lg border border-white/5 bg-black/30 font-mono text-[10px] text-white">TabBar State</div>
          </div>
        </div>

        {/* Timeline JSON Code view */}
        <div className="p-5 rounded-2xl bg-black/70 border border-white/5 flex flex-col justify-between text-left">
          <span className="text-[10px] font-mono text-outline block mb-3 pb-2 border-b border-white/5">DATA STRUCTURE MOCKUP // TIMELINE</span>
          <pre className="font-mono text-[10px] text-[#4cd7f6] leading-relaxed overflow-x-auto">
{`{
  "patient_id": "P_0921",
  "timeline": [
    { "type": "visit", "date": "2026-03-12", "desc": "Initial visit - screening & referral" },
    { "type": "lab", "date": "2026-03-13", "desc": "Blood test auto-translation" },
    { "type": "med", "date": "2026-03-14", "desc": "Medication timing reminder" }
  ]
}`}
          </pre>
        </div>
      </div>

      {/* AI Pipeline progress bar components */}
      <div className="p-6 rounded-2xl bg-[#1d1d29] border border-white/5 space-y-6 hover:border-cyan-500/30 transition-all duration-300">
        <h4 className="text-base font-bold text-white text-center flex items-center justify-center gap-2">
          <Activity className="w-5 h-5 text-cyan-400 animate-pulse" />
          End-to-End AI Document Pipeline
        </h4>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          {[
            { num: '01', title: 'Document Upload', info: 'Progressive lossy dual-compression' },
            { num: '02', title: 'LLM Recognition', info: 'Multi-modal text parsing' },
            { num: '03', title: 'Temporal Alignment', info: 'Precise timeline alignment' },
            { num: '04', title: 'PDF Export', info: 'Structured report generation' }
          ].map((st, idx) => (
            <div key={idx} className={`p-4 rounded-xl border flex flex-col justify-between gap-2.5 ${
              idx === 3
                ? 'bg-primary/20 border-primary/40 text-white shadow-[0_0_15px_rgba(192,193,255,0.2)]'
                : 'bg-black/30 border-white/5'
            }`}>
              <div>
                <span className="text-[10px] font-mono text-outline block mb-1">STAGE {st.num}</span>
                <span className="text-xs font-bold block">{st.title}</span>
              </div>
              <span className="text-[10px] text-on-surface-variant leading-relaxed block">{st.info}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
