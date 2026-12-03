import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import { MasteryTrendChart } from '../../components/charts/MasteryTrendChart';
import { DemoNoticeBanner } from '../../components/common/DemoNoticeBanner';
import { useBodha } from '../../context/BodhaContext';
import type { ScoreValue } from '../../types/bodha';

function getHeatmapCellStyle(score: ScoreValue | undefined): {
  bg: string;
  text: string;
  label: string;
} {
  if (score === 3) {
    return {
      bg: 'bg-emerald-500/20 border-emerald-500/35',
      text: 'text-emerald-200',
      label: '3 · Applies',
    };
  }
  if (score === 2) {
    return {
      bg: 'bg-emerald-500/12 border-emerald-500/25',
      text: 'text-emerald-300',
      label: '2 · Explains',
    };
  }
  if (score === 1) {
    return {
      bg: 'bg-amber-500/15 border-amber-500/30',
      text: 'text-amber-200',
      label: '1 · Partial',
    };
  }
  return {
    bg: 'bg-rose-500/15 border-rose-500/30',
    text: 'text-rose-200',
    label: '0 · Support',
  };
}

export function Analytics() {
  const { learners, misconceptions, cohortTrend } = useBodha();

  const conceptColumns = useMemo(() => {
    const keys = new Set<string>();
    learners.forEach((l) => {
      Object.keys(l.conceptScores).forEach((k) => keys.add(k));
    });
    return Array.from(keys);
  }, [learners]);

  const supportStudents = useMemo(
    () => learners.filter((l) => l.supportNeeded),
    [learners],
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-50">
          Concept Analytics &amp; Mastery Heatmap
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Pinpoint concept-level learning gaps across the cohort and prioritize targeted
          classroom support.
        </p>
      </div>

      <DemoNoticeBanner />

      {/* Concept-wise Mastery Heatmap */}
      <section className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-base font-semibold text-slate-100">
              Concept-Wise Mastery Heatmap
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              Scores on BODHA&apos;s 0–3 understanding rubric (never interpreted as cheating)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
            <span className="text-emerald-300">2–3 Understands</span>
            <span className="text-amber-300">1 Partially understands</span>
            <span className="text-rose-300">0 Needs support</span>
          </div>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="py-3 pr-4 font-medium">Learner Profile</th>
                {conceptColumns.map((concept) => (
                  <th key={concept} className="px-2 py-3 font-medium min-w-[130px]">
                    {concept}
                  </th>
                ))}
                <th className="py-3 pl-4 text-right font-medium">Avg.</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {learners.map((learner) => (
                <tr key={learner.id}>
                  <td className="py-3 pr-4 font-medium text-slate-100 whitespace-nowrap">
                    <Link
                      to={`/teacher/students/${learner.id}`}
                      className="hover:text-indigo-300 transition-colors"
                    >
                      {learner.learnerLabel}
                    </Link>
                  </td>
                  {conceptColumns.map((concept) => {
                    const score = learner.conceptScores[concept];
                    const cell = getHeatmapCellStyle(score);
                    return (
                      <td key={concept} className="px-2 py-2.5">
                        <div
                          className={`rounded-lg border px-2.5 py-2 font-mono-num text-xs font-medium ${cell.bg} ${cell.text}`}
                        >
                          {cell.label}
                        </div>
                      </td>
                    );
                  })}
                  <td className="py-3 pl-4 text-right font-mono-num font-semibold text-slate-100">
                    {learner.averageMastery}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Students Requiring Support & Trend */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-6 lg:col-span-5">
          <h2 className="font-display text-base font-semibold text-slate-100">
            Students Requiring Additional Learning Support
          </h2>
          <p className="mt-0.5 text-xs text-slate-400">
            Learners showing 0–1 rubric gaps on core concepts
          </p>

          <div className="mt-4 space-y-3">
            {supportStudents.map((learner) => (
              <div
                key={learner.id}
                className="rounded-xl border border-amber-500/25 bg-[#060A14] p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-100">
                    <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />
                    <span>{learner.learnerLabel}</span>
                  </span>
                  <span className="font-mono-num text-xs font-semibold text-amber-300">
                    {learner.averageMastery}% mastery
                  </span>
                </div>
                {learner.supportFocus && (
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {learner.supportFocus}
                  </p>
                )}
                <Link
                  to={`/teacher/students/${learner.id}`}
                  className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-indigo-300 hover:text-indigo-200"
                >
                  <span>Review assessments &amp; override</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-6 lg:col-span-7">
          <h2 className="font-display text-base font-semibold text-slate-100">
            Cohort Mastery Trajectory
          </h2>
          <p className="mt-0.5 text-xs text-slate-400">
            Longitudinal progression across weekly concept check-ins
          </p>
          <div className="mt-5">
            <MasteryTrendChart data={cohortTrend} height={270} />
          </div>
        </section>
      </div>

      {/* Common Misconceptions Detail */}
      <section className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-6">
        <h2 className="font-display text-base font-semibold text-slate-100">
          Common Misconceptions &amp; Recommended Teaching Steps
        </h2>
        <div className="mt-4 divide-y divide-slate-800/80">
          {misconceptions.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 md:flex-row md:items-start md:justify-between"
            >
              <div className="max-w-2xl">
                <p className="text-xs text-slate-400">
                  <span>{item.subject}</span>
                  <span aria-hidden="true"> · </span>
                  <span className="font-medium text-indigo-300">{item.concept}</span>
                </p>
                <p className="mt-1 text-sm font-medium text-slate-100">
                  {item.misconception}
                </p>
                <p className="mt-1.5 text-xs text-slate-300">
                  Suggested intervention: {item.recommendedIntervention}
                </p>
              </div>
              <span className="shrink-0 font-mono-num text-xs font-medium text-amber-300">
                {item.affectedLearnersCount} learners affected
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
