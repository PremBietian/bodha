import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  detail: string;
  icon: LucideIcon;
  tone?: 'indigo' | 'blue' | 'emerald' | 'amber';
}

export function StatCard({
  label,
  value,
  detail,
  icon: Icon,
  tone = 'indigo',
}: StatCardProps) {
  const iconColors: Record<NonNullable<StatCardProps['tone']>, string> = {
    indigo: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
    blue: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
    emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    amber: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  };

  return (
    <div className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-5 transition-colors hover:border-slate-700/80">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-medium text-slate-400">{label}</p>
          <p className="mt-2 font-mono-num text-2xl font-semibold tracking-tight text-slate-50">
            {value}
          </p>
        </div>
        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${iconColors[tone]}`}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-400">{detail}</p>
    </div>
  );
}
