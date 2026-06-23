import { useState, useEffect } from 'react';
import { Project } from '../../types';
import {
  Network, Award, TrendingUp, Monitor, RefreshCcw, Shield, Activity
} from 'lucide-react';

interface Props {
  project: Project;
}

export default function DiamondErpDetail({ project: _project }: Props) {
  const [fsmActiveNode, setFsmActiveNode] = useState(1);

  useEffect(() => {
    const fsmInterval = setInterval(() => {
      setFsmActiveNode((prev) => (prev % 4) + 1);
    }, 2500);

    return () => {
      clearInterval(fsmInterval);
    };
  }, []);

  return (
    <div className="space-y-10 text-left">
      {/* Header Tag */}
      <div className="flex flex-col gap-2 border-b border-white/5 pb-6">
        <span className="text-[10px] font-mono text-secondary tracking-widest uppercase">
          PROJECT CASE STUDY
        </span>
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
          Deep Dive — <span className="text-secondary drop-shadow-[0_0_15px_rgba(76,215,246,0.3)]">Enterprise ERP System</span>
        </h2>
        <p className="text-xs sm:text-sm text-on-surface-variant max-w-3xl leading-relaxed">
          A full-process closed-loop solution for high-end jewelry custom manufacturing. Through strict multi-process state machines, gram/kilogram-level material locking engines, and OKLCH color systems, achieves 100% industrial-grade digital precision from raw material input to finished product warehousing.
        </p>
      </div>

      {/* Stats Counter Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { num: '14,000', label: 'Lines of Code' },
          { num: '126', label: 'REST API Endpoints' },
          { num: '45', label: 'Database Tables' },
          { num: '245', label: 'Automated Tests' },
          { num: '140K', label: 'Words of Documentation' }
        ].map((item, idx) => (
          <div key={idx} className="p-4 bg-[#1e1e2c] border border-white/5 rounded-xl text-center flex flex-col justify-center">
            <span className="text-xl sm:text-2xl font-bold font-display text-secondary tracking-tight drop-shadow-[0_0_10px_rgba(76,215,246,0.2)]">
              {item.num}
            </span>
            <span className="text-[10px] text-outline mt-1 font-sans">{item.label}</span>
          </div>
        ))}
      </div>

      {/* Core Bento Grid highlights */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* FSM Grid element */}
        <div className="md:col-span-7 p-6 rounded-2xl bg-[#1d1d29] border border-white/5 flex flex-col justify-between space-y-6 relative overflow-hidden group hover:border-[#4cd7f6]/30 transition-all duration-300">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#4cd7f6]">
                <Network className="w-5 h-5" />
                <h4 className="text-base font-bold text-white">Complex Business State Machine</h4>
              </div>
              <span className="px-2 py-0.5 rounded bg-cyan-500/15 border border-cyan-500/30 text-[9px] font-mono text-[#4cd7f6]">
                BACKEND-CORE
              </span>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Strictly defined 8-state production order auto-flow process with built-in boundary exclusivity preventing concurrency and retrospective interference, ensuring material data security and consistency.
            </p>
          </div>

          {/* Interactive node visual */}
          <div className="py-4 flex items-center justify-between gap-1 select-none">
            {[
              { id: 1, label: 'Pending' },
              { id: 2, label: 'Processing' },
              { id: 3, label: 'QC' },
              { id: 4, label: 'Shipped' }
            ].map((node) => (
              <div key={node.id} className="flex-1 flex items-center">
                <div className={`p-2.5 sm:p-3.5 rounded-xl border text-center transition-all duration-500 text-[10px] font-mono flex-1 font-semibold ${
                  fsmActiveNode === node.id
                    ? 'border-secondary bg-secondary/10 text-white shadow-[0_0_15px_rgba(76,215,246,0.3)] scale-105'
                    : 'border-white/5 bg-black/30 text-outline'
                }`}>
                  {node.label}
                </div>
                {node.id < 4 && (
                  <div className="h-[1px] flex-grow mx-1 sm:mx-2 bg-gradient-to-r from-white/10 to-[#4cd7f6]/40 relative font-mono text-[8px] flex items-center justify-center">
                    <div className={`absolute h-1.5 w-1.5 rounded-full bg-secondary ${
                      fsmActiveNode === node.id ? 'animate-ping' : ''
                    }`} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Precious elements tracking */}
        <div className="md:col-span-5 p-6 rounded-2xl bg-[#1d1d29] border border-white/5 flex flex-col justify-between space-y-4 hover:border-[#ffb783]/30 transition-all duration-300">
          <div className="flex items-center gap-2 text-[#ffb783]">
            <Award className="w-5 h-5" />
            <h4 className="text-base font-bold text-white">Precise Material Tracking</h4>
          </div>
          <div className="space-y-2.5">
            <div className="flex justify-between items-center border-b border-white/5 pb-2 text-xs">
              <span className="text-on-surface-variant">Gold/Platinum (24K / PT950)</span>
              <span className="text-secondary font-mono">0.001g Precision</span>
            </div>
            <div className="flex justify-between items-center border-b border-white/5 pb-2 text-xs">
              <span className="text-on-surface-variant">Raw Diamonds (GIA-numbered)</span>
              <span className="text-secondary font-mono">0.01ct Precision</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-on-surface-variant">Processing Loss Rate</span>
              <span className="text-secondary font-mono">Multi-stage Dynamic</span>
            </div>
          </div>
          <p className="text-[11px] text-outline leading-relaxed italic">
            Deep implementation of gold/diamond dual-unit multi-level conversion balance auditing across full production cycle.
          </p>
        </div>

        {/* Cost calculate lines visuals */}
        <div className="md:col-span-5 p-6 rounded-2xl bg-[#1d1d29] border border-white/5 space-y-4 hover:border-indigo-500/30 transition-all duration-300">
          <div className="flex items-center gap-2 text-indigo-400">
            <TrendingUp className="w-5 h-5 animate-pulse" />
            <h4 className="text-base font-bold text-white">Automated Cost Engine</h4>
          </div>
          <div className="aspect-video bg-black/40 rounded-xl overflow-hidden border border-white/5 relative p-4 flex flex-col justify-between">
            <svg className="w-full h-24 stroke-sky-400 fill-none" viewBox="0 0 100 30" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4cd7f6" stopOpacity="0.2"/>
                  <stop offset="100%" stopColor="#4cd7f6" stopOpacity="0"/>
                </linearGradient>
              </defs>
              <path d="M0 25 C10 20, 20 28, 30 15 C40 5, 50 22, 60 12 C70 5, 80 18, 90 8 C95 5, 100 12, 100 12 L100 30 L0 30 Z" fill="url(#chartGlow)" stroke="none"/>
              <path d="M0 25 C10 20, 20 28, 30 15 C40 5, 50 22, 60 12 C70 5, 80 18, 90 8 C95 5, 100 12, 100 12" stroke="#4cd7f6" strokeWidth="1.2" className="drop-shadow-[0_0_5px_#4cd7f6]"/>
              <circle cx="60" cy="12" r="1.5" fill="#ffffff" className="animate-ping" stroke="#4cd7f6" strokeWidth="0.5" />
            </svg>
            <div className="flex items-center justify-between text-[9px] font-mono text-outline">
              <span>REAL-TIME ENGINE ACTIVE</span>
              <span className="text-secondary">ESTIMATION ERROR &lt; 0.02%</span>
            </div>
          </div>
        </div>

        {/* OKLCH Design System pallet block */}
        <div className="md:col-span-7 p-6 rounded-2xl bg-[#1d1d29] border border-white/5 space-y-4 hover:border-cyan-500/30 transition-all duration-300">
          <div className="flex items-center gap-2 text-cyan-400">
            <Monitor className="w-5 h-5" />
            <h4 className="text-base font-bold text-white">OKLCH Design System Color Mapping</h4>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {[
              { val: '#c0c1ff', title: 'Primary', label: '8%-Chrome' },
              { val: '#4cd7f6', title: 'Secondary', label: '12%-Luminance' },
              { val: '#ffb783', title: 'Accent', label: '18%-Chroma' },
              { val: '#34343d', title: 'Surface', label: 'Contrast.C' }
            ].map((col, idx) => (
              <div key={idx} className="p-2 bg-black/40 border border-white/5 rounded-xl flex flex-col gap-3">
                <div className="h-10 rounded-lg shadow-inner" style={{ backgroundColor: col.val }} />
                <div className="space-y-0.5 text-left">
                  <div className="text-[10px] font-bold text-white leading-none">{col.title}</div>
                  <div className="text-[8px] text-outline font-mono">{col.label}</div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            Based on OKLCH scientific color specification, simulates precious gold polishing refraction, significantly improving visual comfort for craftsmen and schedulers in complex B-end manufacturing environments.
          </p>
        </div>
      </div>

      {/* Process Monitor */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Monitor className="w-4 h-4 text-secondary" />
          <h3 className="text-sm font-mono tracking-wider text-white uppercase">
            Material Tracking Dashboard (Live Monitor)
          </h3>
        </div>

        <div className="rounded-2xl border border-white/5 bg-black/20 overflow-hidden">
          {/* Header Panel */}
          <div className="p-3 bg-[#1e1e2d] border-b border-white/5 flex gap-2 items-center justify-between">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400/50" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/50" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
            </div>
            <span className="font-mono text-[10px] text-outline tracking-wider lowercase">erp-monitor-v2.exe</span>
            <div className="w-8" />
          </div>

          <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="p-4 bg-[#14141e] border border-white/5 rounded-xl flex flex-col justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 font-mono text-cyan-400">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                <span>Order Entry</span>
              </div>
              <div className="space-y-1 bg-black/30 p-2.5 rounded-lg">
                <div className="text-[10px] text-outline font-mono">ID: #ORD-7721</div>
                <div className="text-white font-medium">18K Rose Gold Ring Set</div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="p-4 bg-[#14141e] border border-white/5 rounded-xl flex flex-col justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 font-mono text-[#ffb783]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ffb783] animate-pulse" />
                <span>Material Allocation</span>
              </div>
              <div className="space-y-1.5 bg-black/30 p-2.5 rounded-lg">
                <div className="flex justify-between items-center text-[10px] font-mono">
                  <span className="text-outline">Au750 (Gold)</span>
                  <span className="text-[#ffb783]">8.245g</span>
                </div>
                <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-secondary w-3/4 animate-pulse" />
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="p-4 bg-indigo-500/10 border border-indigo-500/30 rounded-xl flex flex-col justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 font-mono text-indigo-400">
                <RefreshCcw className="w-3.5 h-3.5 text-indigo-400 animate-spin" />
                <span>Polishing In Progress</span>
              </div>
              <div className="space-y-1 font-mono">
                <div className="text-[9px] text-[#c0c1ff]">ACTIVE COMPLIANCE STAGE</div>
                <div className="text-white">Craftsman: Zhang (LV4)</div>
              </div>
            </div>

            {/* Card 4 */}
            <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl flex flex-col justify-between gap-3 text-xs opacity-45 select-none">
              <div className="flex items-center gap-2 font-mono text-outline">
                <span className="w-1.5 h-1.5 rounded-full bg-outline" />
                <span>Pending QC</span>
              </div>
              <div className="p-2.5 text-center text-[10px] italic">
                Awaiting QC Signature...
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Technical decision detail block */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        <div className="flex flex-col justify-between gap-6">
          <h3 className="text-base font-bold text-white font-display">
            Material Management Architecture
          </h3>
          <div className="space-y-4">
            <div className="flex gap-3">
              <span className="p-2 bg-secondary/10 text-secondary rounded-lg self-start shrink-0">
                <Shield className="w-4 h-4" />
              </span>
              <div>
                <h4 className="text-sm font-bold text-white">Optimistic Lock + Redis Atomic Distribution</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  For precious gold and diamond allocation, employs optimistic exclusive locks with Redis single-command token distribution, preventing duplicate material draws caused by network jitter across multiple workstations.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="p-2 bg-secondary/10 text-secondary rounded-lg self-start shrink-0">
                <Activity className="w-4 h-4" />
              </span>
              <div>
                <h4 className="text-sm font-bold text-white">WebSocket Real-Time Loss Dashboard</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Millisecond-level WebSocket push aggregation, dynamically clustering physical loss analysis across operators/tools. Alerts and locks equipment when loss fluctuation exceeds 0.5% threshold.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Command lines style windows logs */}
        <div className="p-5 rounded-2xl bg-black/60 border border-white/5 font-mono text-xs text-green-400 space-y-1.5 select-none text-left">
          <div className="text-outline text-[10px] font-bold pb-2 border-b border-white/5 mb-2">BUILD VALIDATION STATUS CHECK</div>
          <div>&gt; Loading Maven dependencies: Spring Boot 3 + Sa-Token (Success)</div>
          <div>&gt; FSM Validation engine initialized: 100% states linked</div>
          <div>&gt; Gold material density tracker: calibrated in 0.001g range</div>
          <div>&gt; Connection pools validation: HikariCP 4.5.2 (Ping SQL in 1.1ms)</div>
          <div>&gt; Precision accounting checks: 0 deviation out of 500 orders</div>
          <div className="text-white font-bold">&gt; PRODUCTION SYSTEM CHECKS: PASS // CALIBRATED OK</div>
        </div>
      </div>
    </div>
  );
}
