import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ConceptBarChart, type ConceptBarDatum } from '../../components/charts/ConceptBarChart';
import { MasteryTrendChart } from '../../components/charts/MasteryTrendChart';
import { DemoNoticeBanner } from '../../components/common/DemoNoticeBanner';
import { ScoreStatusIndicator } from '../../components/common/ScoreStatusIndicator';
import { useBodha } from '../../context/BodhaContext';

export function StudentProgress() {
  const { assessments, cohortTrend } = useBodha();
  const primaryReport = assessments[0];

  const barData = useMemo<ConceptBarDatum[]>(() => {
    if (!primaryReport) return [];
    return primaryReport.conceptResults.map((c) => {
      const score = c.teacherOverrideScore ?? c.score;
      return {
        name: c.conceptName,
        masteryPercent: Math.round((score / 3) * 100),
      };
    });
  }, [primaryReport]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-50">
            My Learning Progress
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Track how your conceptual understanding grows over successive tutoring
            conversations.
          </p>
        </div>
        <Link
          to="/student/results"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-300 hover:text-indigo-200 whitespace-nowrap"
        >
          <span>Full Assessment Report</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <DemoNoticeBanner message="Displaying sample personal mastery trend and concept breakdown for demonstration." />

      <div className="grid gap-6 lg:grid-cols-12">
        <section className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-6 lg:col-span-7">
          <h2 className="font-display text-base font-semibold text-slate-100">
            Mastery Progression Over Time
          </h2>
          <p className="mt-0.5 text-xs text-slate-400">
            Weekly concept clarity index across recent assignments
          </p>
          <div className="mt-4">
            <MasteryTrendChart data={cohortTrend} height={250} />
          </div>
        </section>

        <section className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-6 lg:col-span-5">
          <h2 className="font-display text-base font-semibold text-slate-100">
            Current Concept Breakdown
          </h2>
          <p className="mt-0.5 text-xs text-slate-400">
            Latest evaluated learning task
          </p>
          <div className="mt-4">
            <ConceptBarChart data={barData} height={250} />
          </div>
        </section>
      </div>

      {primaryReport && (
        <section className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-6">
          <h2 className="font-display text-base font-semibold text-slate-100">
            Recommended Next Concepts to Revisit
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {primaryReport.conceptResults.map((c) => {
              const score = c.teacherOverrideScore ?? c.score;
              return (
                <div
                  key={c.id}
                  className="rounded-xl border border-slate-800 bg-[#060A14] p-4"
                >
                  <p className="text-sm font-semibold text-slate-100">{c.conceptName}</p>
                  <div className="mt-2">
                    <ScoreStatusIndicator score={score} />
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-400">
                    {c.gentleHint}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
