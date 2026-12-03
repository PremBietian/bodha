import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, CheckCircle2, SlidersHorizontal } from 'lucide-react';
import { DemoNoticeBanner } from '../../components/common/DemoNoticeBanner';
import { ScoreStatusIndicator } from '../../components/common/ScoreStatusIndicator';
import { useBodha } from '../../context/BodhaContext';
import type { ScoreValue } from '../../types/bodha';

export function StudentDetail() {
  const { studentId } = useParams<{ studentId: string }>();
  const { learners, assessments, applyTeacherOverride } = useBodha();

  const learner = useMemo(
    () => learners.find((l) => l.id === studentId) ?? learners[0],
    [learners, studentId],
  );

  const studentAssessments = useMemo(() => {
    const direct = assessments.filter((a) => a.studentId === learner?.id);
    return direct.length > 0 ? direct : assessments.slice(0, 1);
  }, [assessments, learner]);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [overrideScore, setOverrideScore] = useState<ScoreValue>(2);
  const [overrideNote, setOverrideNote] = useState('');
  const [savedBanner, setSavedBanner] = useState<string | null>(null);

  if (!learner) {
    return (
      <div className="rounded-xl border border-slate-800 bg-[#0B1120] p-8 text-center">
        <p className="text-sm text-slate-300">Learner record not found.</p>
        <Link to="/teacher/students" className="mt-3 inline-block text-xs text-indigo-300">
          Return to Students
        </Link>
      </div>
    );
  }

  const startEditing = (
    assessmentId: string,
    conceptId: string,
    currentScore: ScoreValue,
    existingNote?: string,
  ) => {
    setEditingKey(`${assessmentId}:${conceptId}`);
    setOverrideScore(currentScore);
    setOverrideNote(existingNote ?? '');
    setSavedBanner(null);
  };

  const handleSaveOverride = (assessmentId: string, conceptId: string, conceptName: string) => {
    applyTeacherOverride({
      assessmentId,
      conceptId,
      overrideScore,
      overrideNote,
    });
    setEditingKey(null);
    setSavedBanner(`Saved teacher override for "${conceptName}" in local preview state.`);
  };

  return (
    <div className="space-y-6">
      <div>
        <Link
          to="/teacher/students"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-slate-100"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Students</span>
        </Link>

        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-50">
              {learner.learnerLabel}
            </h1>
            <p className="mt-1 text-xs text-slate-400">
              <span>{learner.cohort}</span>
              <span aria-hidden="true"> · </span>
              <span className="font-mono-num">{learner.completedAssessments} completed</span>
              <span aria-hidden="true"> · </span>
              <span className="font-mono-num">{learner.averageMastery}% avg. mastery</span>
            </p>
          </div>

          {learner.supportNeeded ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300">
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Recommended for concept support</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Progressing steadily</span>
            </span>
          )}
        </div>
      </div>

      <DemoNoticeBanner message="Viewing individual demonstration learner profile. Teacher score overrides update local preview state immediately." />

      {savedBanner && (
        <div
          className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-200"
          role="status"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
          <span>{savedBanner}</span>
        </div>
      )}

      {/* Concept Summary Matrix */}
      <section className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-6">
        <h2 className="font-display text-base font-semibold text-slate-100">
          Concept Mastery Snapshot
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(learner.conceptScores).map(([concept, score]) => (
            <div
              key={concept}
              className="rounded-lg border border-slate-800 bg-[#060A14] p-4"
            >
              <p className="text-sm font-medium text-slate-100">{concept}</p>
              <div className="mt-2">
                <ScoreStatusIndicator score={score} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Assessment Review & Teacher Override Interface */}
      <section className="space-y-4">
        <h2 className="font-display text-lg font-semibold text-slate-100">
          Assessment Review &amp; Teacher Override
        </h2>

        {studentAssessments.map((report) => (
          <div
            key={report.id}
            className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-6 space-y-5"
          >
            <div className="flex flex-col gap-2 border-b border-slate-800/80 pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs text-slate-400">
                  <span>{report.subject}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{report.topic}</span>
                  <span aria-hidden="true"> · </span>
                  <span className="font-mono-num">{report.completedAt}</span>
                </p>
                <h3 className="mt-1 font-display text-base font-semibold text-slate-50">
                  {report.taskTitle}
                </h3>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-xs text-slate-400">Overall Mastery</p>
                <p className="font-mono-num text-xl font-semibold text-slate-50">
                  {report.overallMasteryPercent}%
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {report.conceptResults.map((concept) => {
                const effectiveScore = concept.teacherOverrideScore ?? concept.score;
                const isEditing = editingKey === `${report.id}:${concept.id}`;

                return (
                  <div
                    key={concept.id}
                    className="rounded-xl border border-slate-800/90 bg-[#060A14] p-5"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h4 className="font-display text-sm font-semibold text-slate-100">
                          {concept.conceptName}
                        </h4>
                        <div className="mt-1.5 flex flex-wrap items-center gap-3">
                          <ScoreStatusIndicator score={effectiveScore} />
                          {concept.teacherOverrideScore !== undefined && (
                            <span className="text-xs font-medium text-indigo-300">
                              Teacher override applied (was {concept.score}/3)
                            </span>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          isEditing
                            ? setEditingKey(null)
                            : startEditing(
                                report.id,
                                concept.id,
                                effectiveScore,
                                concept.teacherOverrideNote,
                              )
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0B1120] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-indigo-500/60 whitespace-nowrap shrink-0"
                      >
                        <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{isEditing ? 'Cancel Override' : 'Override Score'}</span>
                      </button>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-slate-300">
                      {concept.demoReasoning}
                    </p>

                    {concept.identifiedMisconception && (
                      <p className="mt-2 text-xs leading-relaxed text-amber-300">
                        Identified misconception: {concept.identifiedMisconception}
                      </p>
                    )}

                    {concept.teacherOverrideNote && !isEditing && (
                      <p className="mt-2 border-t border-slate-800 pt-2 text-xs text-indigo-300">
                        Instructor note: {concept.teacherOverrideNote}
                      </p>
                    )}

                    {isEditing && (
                      <div className="mt-4 space-y-3 border-t border-slate-800 pt-4">
                        <div>
                          <p className="text-xs font-medium text-slate-300">
                            Select Verified Score (0–3)
                          </p>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {([0, 1, 2, 3] as ScoreValue[]).map((val) => (
                              <button
                                key={val}
                                type="button"
                                onClick={() => setOverrideScore(val)}
                                className={`rounded-lg border px-3 py-1.5 font-mono-num text-xs font-semibold transition-colors ${
                                  overrideScore === val
                                    ? 'border-indigo-500 bg-indigo-600 text-white'
                                    : 'border-slate-700 bg-[#0B1120] text-slate-300 hover:border-slate-600'
                                }`}
                              >
                                {val} / 3
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor={`note-${concept.id}`}
                            className="block text-xs font-medium text-slate-300"
                          >
                            Teacher Review Note
                          </label>
                          <textarea
                            id={`note-${concept.id}`}
                            rows={2}
                            value={overrideNote}
                            onChange={(e) => setOverrideNote(e.target.value)}
                            placeholder="Explain why you adjusted or confirmed this concept score..."
                            className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#0B1120] px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                          />
                        </div>

                        <div className="flex justify-end">
                          <button
                            type="button"
                            onClick={() =>
                              handleSaveOverride(
                                report.id,
                                concept.id,
                                concept.conceptName,
                              )
                            }
                            className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-500"
                          >
                            Save Override
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
