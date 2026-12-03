import type { ScoreValue } from '../types/bodha';

export interface ScoreDescriptor {
  score: ScoreValue;
  title: string;
  description: string;
  statusLabel: 'Understands' | 'Partially understands' | 'Needs support';
  colorClass: string;
  bgClass: string;
  borderClass: string;
}

export const SCORE_LEGEND: ScoreDescriptor[] = [
  {
    score: 0,
    title: 'Level 0',
    description: 'No understanding shown.',
    statusLabel: 'Needs support',
    colorClass: 'text-rose-300',
    bgClass: 'bg-rose-500/12',
    borderClass: 'border-rose-500/30',
  },
  {
    score: 1,
    title: 'Level 1',
    description: 'Repeats a rule without explaining it.',
    statusLabel: 'Partially understands',
    colorClass: 'text-amber-300',
    bgClass: 'bg-amber-500/12',
    borderClass: 'border-amber-500/30',
  },
  {
    score: 2,
    title: 'Level 2',
    description: 'Correctly explains the reasoning.',
    statusLabel: 'Understands',
    colorClass: 'text-emerald-300',
    bgClass: 'bg-emerald-500/12',
    borderClass: 'border-emerald-500/30',
  },
  {
    score: 3,
    title: 'Level 3',
    description: 'Applies the concept to a new situation and explains it.',
    statusLabel: 'Understands',
    colorClass: 'text-emerald-300',
    bgClass: 'bg-emerald-500/12',
    borderClass: 'border-emerald-500/30',
  },
];

export function getScoreDescriptor(score: ScoreValue): ScoreDescriptor {
  return SCORE_LEGEND[score];
}

export function getMasteryTier(score: ScoreValue): {
  label: 'Understands' | 'Partially understands' | 'Needs support';
  tone: 'green' | 'yellow' | 'red';
} {
  if (score >= 2) {
    return { label: 'Understands', tone: 'green' };
  }
  if (score === 1) {
    return { label: 'Partially understands', tone: 'yellow' };
  }
  return { label: 'Needs support', tone: 'red' };
}

export function computeMasteryPercent(scores: ScoreValue[]): number {
  if (scores.length === 0) return 0;
  const total = scores.reduce<number>((sum, val) => sum + val, 0);
  return Math.round((total / (scores.length * 3)) * 100);
}
