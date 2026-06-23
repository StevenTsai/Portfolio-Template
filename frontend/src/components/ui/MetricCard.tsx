import React from 'react';

interface MetricCardProps {
  icon: React.ReactNode;
  value: string;
  label: string;
  color?: string;
}

const colorMap: Record<string, string> = {
  secondary: 'bg-secondary/10 text-secondary',
  primary: 'bg-primary/10 text-primary-400',
  emerald: 'bg-emerald-500/10 text-emerald-400',
  amber: 'bg-amber-500/10 text-amber-400',
};

export default function MetricCard({ icon, value, label, color = 'secondary' }: MetricCardProps) {
  return (
    <div className="flex items-center gap-3 bg-[#1e1e2d] p-4 rounded-xl border border-white/5">
      <span className={`p-2.5 ${colorMap[color] || colorMap.secondary} rounded-lg`}>
        {icon}
      </span>
      <div>
        <div className="text-xl sm:text-2xl font-bold font-display text-white">{value}</div>
        <div className="text-[10px] font-mono text-outline">{label}</div>
      </div>
    </div>
  );
}
