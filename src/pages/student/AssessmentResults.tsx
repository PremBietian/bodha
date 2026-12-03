import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Lightbulb, RotateCcw, ShieldCheck } from 'lucide-react';
import { DemoNoticeBanner } from '../../components/common/DemoNoticeBanner';
import { ScoreStatusIndicator } from '../../components/common/ScoreStatusIndicator';
import { useBodha } from '../../context/BodhaContext';
import { SCORE_LEGEND } from '../../utils/scoring';

export function AssessmentResults() {
  const { assessmentId } = useParams<{ assessmentId?: string }>();
  const { assessments } = useBodha();

  const [selectedId, setSelectedId] = useState<string>(
    assessmentId ?? assessments[0]?.id ?? '',
  );

  const activeReport = useMemo(
    () => assessments.find((a) => a.id === selectedId) ?? assessments[0],
    [assessments, selectedId],
  );

  if (!activeReport) {
    return (
      <div className="rounded-xl border border-slate-800 bg-[#0B1120] p-8 text-center">
        <p className="text-sm text-slate-300">No assessment reports available yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-50">
            Concept Assessment Report
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Detailed concept-by-concept feedback designed to strengthen understanding—never
            to accuse or penalize.
          </p>
        </div>

        {/* Assessment Switcher */}
        <div className="flex items-center gap-2">
          <label htmlFor="report-select" className="text-xs text-slate-400 whitespace-nowrap">
            Report:
          </label>
          <select
            id="report-select"
            value={activeReport.id}
            onChange={(e) => setSelectedId(e.target.value)}
            className="rounded-lg border border-slate-800 bg-[#0B1120] px-3 py-2 text-xs text-slate-100 focus:border-indigo-500 focus:outline-none"
          >
            {assessments.map((r) => (
              <option key={r.id} value={r.id}>
                {r.taskTitle} ({r.overallMasteryPercent}%)
              </option>
            ))}
          </select>
        </div>
      </div>

      <DemoNoticeBanner message="Demonstration Content: The concept evaluations, reasoning notes, and hints below are sample demonstration outputs awaiting FastAPI + LLM assessment integration." />

      {/* Summary & Reassurance Header */}
      <section className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs text-slate-400">
              <span className="font-medium text-indigo-300">{activeReport.subject}</span>
              <span aria-hidden="true"> · </span>
              <span>{activeReport.topic}</span>
              <span aria-hidden="true"> · </span>
              <span className="font-mono-num">Evaluated {activeReport.completedAt}</span>
            </p>
            <h2 className="mt-1.5 font-display text-xl font-semibold text-slate-50">
              {activeReport.taskTitle}
            </h2>
          </div>

          <div className="text-left sm:text-right">
            <p className="text-xs text-slate-400">Concept Mastery Score</p>
            <p className="font-mono-num text-3xl font-bold text-slate-50">
              {activeReport.overallMasteryPercent}%
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-start gap-2.5 border-t border-slate-800/80 pt-4 text-xs text-slate-300">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" aria-hidden="true" />
          <span>
            Low concept scores indicate concepts to explore next with a hint or follow-up
            session—BODHA never interprets a score of 0 or 1 as cheating.
          </span>
        </div>
      </section>

      {/* Scoring Legend 0–3 */}
      <section className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-5">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Scoring Legend (0–3 Scale)
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SCORE_LEGEND.map((item) => (
            <div
              key={item.score}
              className="rounded-lg border border-slate-800 bg-[#060A14] p-3.5"
            >
              <div className="flex items-center justify-between text-xs">
                <span className={`font-mono-num font-semibold ${item.colorClass}`}>
                  {item.score}
                </span>
                <span className={`font-medium ${item.colorClass}`}>
                  {item.statusLabel}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Concept-by-Concept Breakdown */}
      <section className="space-y-4">
        <h2 className="font-display text-lg font-semibold text-slate-100">
          Concept Breakdown
        </h2>

        {activeReport.conceptResults.map((concept) => {
          const score = concept.teacherOverrideScore ?? concept.score;
          const borderAccent =
            score >= 2
              ? 'border-emerald-500/25'
              : score === 1
                ? 'border-amber-500/30'
                : 'border-rose-500/30';

          return (
            <article
              key={concept.id}
              className={`rounded-xl border ${borderAccent} bg-[#0B1120] p-6 space-y-4`}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-50">
                    {concept.conceptName}
                  </h3>
                  <div className="mt-1.5 flex flex-wrap items-center gap-3">
                    <ScoreStatusIndicator score={score} />
                    {concept.teacherOverrideScore !== undefined && (
                      <span className="text-xs text-indigo-300">
                        Verified by instructor override
                      </span>
                    )}
                  </div>
                </div>

                <Link
                  to={`/student/tutor/${activeReport.taskId}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#060A14] px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-indigo-500/60 whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Retry Concept in Tutor</span>
                </Link>
              </div>

              <div className="rounded-lg border border-slate-800 bg-[#060A14] p-4">
                <p className="text-xs font-medium text-slate-400">
                  AI-Generated Reasoning Summary (Demonstration Content)
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {concept.demoReasoning}
                </p>
              </div>

              {concept.identifiedMisconception && (
                <div className="rounded-lg border border-amber-500/25 bg-amber-500/8 p-4">
                  <p className="text-xs font-semibold text-amber-300">
                    Identified Misconception
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-amber-100/90">
                    {concept.identifiedMisconception}
                  </p>
                </div>
              )}

              <div className="flex items-start gap-3 rounded-lg border border-indigo-500/20 bg-indigo-500/8 p-4">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-indigo-300" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-indigo-200">Gentle Hint</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-200">
                    {concept.gentleHint}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
