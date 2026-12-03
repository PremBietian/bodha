import React from 'react';
import { Info } from 'lucide-react';

interface DemoNoticeBannerProps {
  message?: string;
  className?: string;
}

export function DemoNoticeBanner({
  message = 'Demonstration Preview: Displaying sample cohort records locally. Connect a Python FastAPI backend to load live institutional data.',
  className = '',
}: DemoNoticeBannerProps) {
  return (
    <div
      className={`flex items-start gap-3 rounded-xl border border-indigo-500/20 bg-[#0B1120] px-4 py-3 text-xs leading-relaxed text-slate-300 ${className}`}
      role="status"
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
