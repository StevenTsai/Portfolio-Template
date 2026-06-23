import { Project } from '../../types';
import {
  Network, FileText, Cpu
} from 'lucide-react';

interface Props {
  project: Project;
}

export default function OncohubDetail({ project: _project }: Props) {
  return (
    <div className="space-y-10 text-left">
      <div className="flex flex-col gap-2 border-b border-white/5 pb-6">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-primary mb-2 text-xs font-mono w-max">
          <Network className="w-3.5 h-3.5" />
          <span>HEALTHCARE BIG DATA / RAG CASE</span>
        </span>
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight leading-tight">
          Precision Oncology Data Platform
        </h2>
        <p className="text-xs sm:text-sm text-on-surface-variant max-w-3xl leading-relaxed">
          Integrates multi-dimensional data including drugs, genes, clinical trials, and guidelines. Combined with AI-powered Q&A and knowledge graph visualization, delivers one-stop decision support for precision oncology diagnosis and treatment.
        </p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {[
          { num: '3 Weeks', label: 'Solo Delivery' },
          { num: '61', label: 'API Endpoints' },
          { num: '650+', label: 'Automated Tests' }
        ].map((met, idx) => (
          <div key={idx} className="p-4 bg-[#1e1e2d] border border-white/5 rounded-2xl text-center flex flex-col justify-center">
            <span className="text-xl sm:text-2xl font-bold font-display text-primary tracking-tight">
              {met.num}
            </span>
            <span className="text-[10px] text-outline mt-1 font-mono uppercase tracking-wider">{met.label}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Detail Card 1: BM25 Search */}
        <div className="p-6 rounded-2xl bg-[#1d1d29] border border-white/5 space-y-4 hover:border-[#4cd7f6]/30 transition-all duration-300">
          <div className="flex items-center gap-2.5">
            <span className="p-2 bg-indigo-500/10 text-[#c0c1ff] rounded-lg">
              <FileText className="w-5 h-5" />
            </span>
            <h4 className="text-sm sm:text-base font-bold text-white">Custom BM25 Search Engine</h4>
          </div>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            No complex vector database or hardware overhead required. Through bigram-based inverted index and fine-tuned BM25 parameter weight model, achieves sub-millisecond precise text filtering and score normalization for unstructured medical reports.
          </p>
        </div>

        {/* Detail Card 2: Knowledge Graph */}
        <div className="p-6 rounded-2xl bg-[#1d1d29] border border-white/5 space-y-4 hover:border-cyan-500/30 transition-all duration-300">
          <div className="flex items-center gap-2.5">
            <span className="p-2 bg-cyan-500/10 text-secondary rounded-lg">
              <Network className="w-5 h-5" />
            </span>
            <h4 className="text-sm sm:text-base font-bold text-white">NetworkX & D3 Topology</h4>
          </div>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            Built with NetworkX algorithm library containing 5 core feature nodes and 7 high-dimensional association relationships including diseases, genes, targeted drugs, clinical indications, and treatment mutation sites. D3.js physical layout makes complex oncology relationships visible in seconds.
          </p>
        </div>

        {/* Detail Card 3: LLM Provider backups */}
        <div className="p-6 rounded-2xl bg-[#1d1d29] border border-white/5 space-y-4 hover:border-cyan-500/30 transition-all duration-300">
          <div className="flex items-center gap-2.5">
            <span className="p-2 bg-cyan-500/10 text-[#ffb783] rounded-lg">
              <Cpu className="w-5 h-5" />
            </span>
            <h4 className="text-sm sm:text-base font-bold text-white">LLM Circuit Breaker Protection</h4>
          </div>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            Built-in circuit breaker isolation manager supporting 3 major providers. Automatically switches to backup models within 1.5 seconds when third-party interfaces experience severe latency or packet errors, ensuring zero crashes in pathology report parsing.
          </p>
        </div>
      </div>
    </div>
  );
}
