import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, ShieldCheck } from 'lucide-react';
import { useBodha } from '../../context/BodhaContext';
import { SCORE_LEGEND } from '../../utils/scoring';

export function TeacherSettings() {
  const { resetDemoState } = useBodha();
  const [allowAiPrepNotice, setAllowAiPrepNotice] = useState(true);
  const [requireTeacherPublish, setRequireTeacherPublish] = useState(true);
  const [resetMessage, setResetMessage] = useState<string | null>(null);

  const handleReset = () => {
    resetDemoState();
    setResetMessage('Demonstration tasks, submissions, and overrides restored to initial state.');
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-50">
          Workspace Settings
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Configure pedagogical guardrails, inspect the 0–3 rubric scale, and manage local
          demonstration state.
        </p>
      </div>

      {resetMessage && (
        <div
          className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-200"
          role="status"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
          <span>{resetMessage}</span>
        </div>
      )}

      {/* Responsible AI & Assessment Policies */}
      <section className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-6 space-y-5">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="h-5 w-5 text-indigo-400" aria-hidden="true" />
          <h2 className="font-display text-base font-semibold text-slate-100">
            Responsible AI Guardrails
          </h2>
        </div>

        <div className="flex items-start justify-between gap-4 border-t border-slate-800/80 pt-4">
          <div>
            <p className="text-sm font-medium text-slate-100">
              Show AI-Preparation Reassurance Banner on Homework Pages
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Reminds students that using AI tools to draft homework is welcomed and never
              flagged as cheating.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={allowAiPrepNotice}
            onClick={() => setAllowAiPrepNotice((v) => !v)}
            className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
              allowAiPrepNotice ? 'bg-indigo-600' : 'bg-slate-700'
            }`}
          >
            <span
              className={`block h-4 w-4 translate-y-1 rounded-full bg-white transition-transform ${
                allowAiPrepNotice ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <div className="flex items-start justify-between gap-4 border-t border-slate-800/80 pt-4">
          <div>
            <p className="text-sm font-medium text-slate-100">
              Enable Teacher Score Override Workflow
            </p>
            <p className="mt-1 text-xs text-slate-400">
              All AI rubric ratings remain provisional until reviewed or adjusted by an
              educator.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={requireTeacherPublish}
            onClick={() => setRequireTeacherPublish((v) => !v)}
            className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
              requireTeacherPublish ? 'bg-indigo-600' : 'bg-slate-700'
            }`}
          >
            <span
              className={`block h-4 w-4 translate-y-1 rounded-full bg-white transition-transform ${
                requireTeacherPublish ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </section>

      {/* Rubric Scale Reference */}
      <section className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-6">
        <h2 className="font-display text-base font-semibold text-slate-100">
          BODHA 0–3 Concept Mastery Scale
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {SCORE_LEGEND.map((item) => (
            <div
              key={item.score}
              className="rounded-lg border border-slate-800 bg-[#060A14] p-4"
            >
              <div className="flex items-center justify-between text-xs">
                <span className={`font-mono-num font-semibold ${item.colorClass}`}>
                  Score {item.score}
                </span>
                <span className={item.colorClass}>{item.statusLabel}</span>
              </div>
              <p className="mt-1.5 text-xs text-slate-300">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Backend Integration Readiness & Reset */}
      <section className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-6">
        <h2 className="font-display text-base font-semibold text-slate-100">
          Demonstration Data &amp; Future FastAPI Readiness
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
          This frontend separates data access in a dedicated service layer ready to connect
          to a Python FastAPI + SQLite backend. Reset below to restore initial sample
          tasks and assessment overrides.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-4 inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#060A14] px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-indigo-500/60"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset Demonstration Data</span>
        </button>
      </section>
    </div>
  );
}
