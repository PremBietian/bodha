import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, ChevronDown, ChevronUp, SlidersHorizontal } from 'lucide-react';
import { DemoNoticeBanner } from '../../components/common/DemoNoticeBanner';
import { ScoreStatusIndicator } from '../../components/common/ScoreStatusIndicator';
import { useBodha } from '../../context/BodhaContext';
import type { ScoreValue } from '../../types/bodha';

export function Assessments() {
  const { assessments, applyTeacherOverride } = useBodha();
  const [expandedId, setExpandedId] = useState<string | null>(assessments[0]?.id ?? null);
  const [editingConceptKey, setEditingConceptKey] = useState<string | null>(null);
  const [overrideScore, setOverrideScore] = useState<ScoreValue>(2);
  const [overrideNote, setOverrideNote] = useState('');

  const handleApply = (assessmentId: string, conceptId: string) => {
    applyTeacherOverride({
      assessmentId,
      conceptId,
      overrideScore,
      overrideNote,
    });
    setEditingConceptKey(null);
    setOverrideNote('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-50">
          Assessment History &amp; Review
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Inspect AI-generated concept evaluations, review identified misconceptions, and
          override scores whenever needed.
        </p>
      </div>

      <DemoNoticeBanner message="Assessments below contain clearly marked demonstration reasoning placeholders. Teacher overrides update local preview state." />

      <div className="space-y-4">
        {assessments.map((report) => {
          const isOpen = expandedId === report.id;
          return (
            <article
              key={report.id}
              className="rounded-xl border border-slate-800/80 bg-[#0B1120]"
            >
              <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span className="font-medium text-indigo-300">{report.subject}</span>
                    <span aria-hidden="true">·</span>
                    <span>{report.topic}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-num">{report.completedAt}</span>
                  </div>
                  <h2 className="mt-1.5 font-display text-lg font-semibold text-slate-50">
                    {report.taskTitle}
                  </h2>
                  <p className="mt-1 text-xs text-slate-400">
                    Submitted by{' '}
                    <Link
                      to={`/teacher/students/${report.studentId}`}
                      className="font-medium text-slate-200 underline decoration-slate-700 underline-offset-4 hover:text-indigo-300"
                    >
                      {report.studentLabel}
                    </Link>
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-4">
                  <div className="text-right">
                    {report.needsSupport ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-300">
                        <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Needs support</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Understands</span>
                      </span>
                    )}
                    <p className="mt-0.5 font-mono-num text-lg font-semibold text-slate-100">
                      {report.overallMasteryPercent}%
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : report.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#060A14] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-indigo-500/60 whitespace-nowrap"
                  >
                    <span>{isOpen ? 'Hide Review' : 'Review Concepts'}</span>
                    {isOpen ? (
                      <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {isOpen && (
                <div className="space-y-3 border-t border-slate-800/80 p-6">
                  {report.conceptResults.map((concept) => {
                    const effectiveScore = concept.teacherOverrideScore ?? concept.score;
                    const editKey = `${report.id}:${concept.id}`;
                    const isEditing = editingConceptKey === editKey;

                    return (
                      <div
                        key={concept.id}
                        className="rounded-lg border border-slate-800 bg-[#060A14] p-4"
                      >
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <h3 className="text-sm font-semibold text-slate-100">
                              {concept.conceptName}
                            </h3>
                            <div className="mt-1 flex flex-wrap items-center gap-3">
                              <ScoreStatusIndicator score={effectiveScore} />
                              {concept.teacherOverrideScore !== undefined && (
                                <span className="text-xs text-indigo-300">
                                  Overridden from {concept.score}/3
                                </span>
                              )}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              if (isEditing) {
                                setEditingConceptKey(null);
                              } else {
                                setEditingConceptKey(editKey);
                                setOverrideScore(effectiveScore);
                                setOverrideNote(concept.teacherOverrideNote ?? '');
                              }
                            }}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0B1120] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-indigo-500/60 whitespace-nowrap shrink-0"
                          >
                            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{isEditing ? 'Cancel' : 'Teacher Override'}</span>
                          </button>
                        </div>

                        <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                          {concept.demoReasoning}
                        </p>

                        {concept.identifiedMisconception && (
                          <p className="mt-2 text-xs text-amber-300">
                            Misconception: {concept.identifiedMisconception}
                          </p>
                        )}

                        {concept.teacherOverrideNote && !isEditing && (
                          <p className="mt-2 text-xs text-indigo-300">
                            Teacher Note: {concept.teacherOverrideNote}
                          </p>
                        )}

                        {isEditing && (
                          <div className="mt-4 space-y-3 border-t border-slate-800 pt-3">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-xs text-slate-400">New Score:</span>
                              {([0, 1, 2, 3] as ScoreValue[]).map((val) => (
                                <button
                                  key={val}
                                  type="button"
                                  onClick={() => setOverrideScore(val)}
                                  className={`rounded-md border px-2.5 py-1 font-mono-num text-xs font-semibold ${
                                    overrideScore === val
                                      ? 'border-indigo-500 bg-indigo-600 text-white'
                                      : 'border-slate-700 bg-[#0B1120] text-slate-300'
                                  }`}
                                >
                                  {val}/3
                                </button>
                              ))}
                            </div>
                            <input
                              type="text"
                              value={overrideNote}
                              onChange={(e) => setOverrideNote(e.target.value)}
                              placeholder="Optional rationale for override..."
                              className="w-full rounded-lg border border-slate-800 bg-[#0B1120] px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => handleApply(report.id, concept.id)}
                              className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500"
                            >
                              Apply Override
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
