import React from 'react';
import { AlertCircle, CheckCircle2, HelpCircle } from 'lucide-react';
import type { ScoreValue } from '../../types/bodha';
import { getScoreDescriptor } from '../../utils/scoring';

interface ScoreStatusIndicatorProps {
  score: ScoreValue;
  showNumeric?: boolean;
}

export function ScoreStatusIndicator({
  score,
  showNumeric = true,
}: ScoreStatusIndicatorProps) {
  const descriptor = getScoreDescriptor(score);

  const Icon =
    score >= 2 ? CheckCircle2 : score === 1 ? HelpCircle : AlertCircle;

  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${descriptor.colorClass}`}>
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{descriptor.statusLabel}</span>
      {showNumeric && (
        <span className="font-mono-num text-slate-400">
          · {score}/3
        </span>
      )}
    </span>
  );
}
