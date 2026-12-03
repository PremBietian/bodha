import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookCheck,
  ClipboardList,
  Play,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { ConceptBarChart, type ConceptBarDatum } from '../../components/charts/ConceptBarChart';
import { DemoNoticeBanner } from '../../components/common/DemoNoticeBanner';
import { ScoreStatusIndicator } from '../../components/common/ScoreStatusIndicator';
import { StatCard } from '../../components/dashboard/StatCard';
import { useBodha } from '../../context/BodhaContext';

export function StudentDashboard() {
  const { user, tasks, submissions, assessments } = useBodha();

  const publishedTasks = useMemo(
    () => tasks.filter((t) => t.status === 'published'),
    [tasks],
  );

  const { pendingTasks, completedTasks } = useMemo(() => {
    const pending: typeof publishedTasks = [];
    const completed: typeof publishedTasks = [];

    publishedTasks.forEach((task) => {
      const sub = submissions.find((s) => s.taskId === task.id);
      if (sub && (sub.status === 'assessed' || sub.status === 'submitted')) {
        completed.push(task);
      } else {
        pending.push(task);
      }
    });

    return { pendingTasks: pending, completedTasks: completed };
  }, [publishedTasks, submissions]);

  const primaryNextTask = pendingTasks[0] ?? publishedTasks[0];
  const latestReport = assessments[0];

  const conceptProgressData = useMemo<ConceptBarDatum[]>(() => {
    if (!latestReport) return [];
    return latestReport.conceptResults.map((c) => {
      const score = c.teacherOverrideScore ?? c.score;
      return {
        name: c.conceptName,
        masteryPercent: Math.round((score / 3) * 100),
      };
    });
  }, [latestReport]);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <section className="rounded-xl border border-slate-800/80 bg-gradient-to-br from-[#0D1528] via-[#0B1120] to-[#080E1D] p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-indigo-300">
              {user?.role === 'student' ? user.cohortOrDepartment : 'Student Preview Workspace'}
            </p>
            <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Welcome back, {user?.role === 'student' ? user.displayName : 'Learner 01'}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Submit your homework openly and use the AI Tutor Room to verify how well you
              can explain the ideas behind your answers.
            </p>
          </div>

          {primaryNextTask && (
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to={`/student/assignments/${primaryNextTask.id}/submit`}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#060A14] px-4 py-2.5 text-xs font-semibold text-slate-100 transition-colors hover:border-indigo-500/60 whitespace-nowrap"
              >
                <span>Open Next Assignment</span>
              </Link>
              <Link
                to={`/student/tutor/${primaryNextTask.id}`}
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-500 whitespace-nowrap"
              >
                <Play className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Start Learning</span>
              </Link>
            </div>
          )}
        </div>
      </section>

      <DemoNoticeBanner message="Student workspace displays demonstration assignments and sample concept feedback. Connect FastAPI to persist live submissions across sessions." />

      {/* Student KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          label="Pending Assignments"
          value={pendingTasks.length}
          detail="Ready for written draft or tutor check-in"
          icon={ClipboardList}
          tone="blue"
        />
        <StatCard
          label="Completed Assignments"
          value={completedTasks.length}
          detail="Submitted and logged for concept review"
          icon={BookCheck}
          tone="emerald"
        />
        <StatCard
          label="Latest Concept Mastery"
          value={latestReport ? `${latestReport.overallMasteryPercent}%` : '—'}
          detail="Based on 0–3 conceptual rubric"
          icon={TrendingUp}
          tone="indigo"
        />
      </div>

      {/* Pending & Completed Assignments */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-6 lg:col-span-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-base font-semibold text-slate-100">
              Pending Assignments
            </h2>
            <Link
              to="/student/assignments"
              className="text-xs font-medium text-indigo-300 hover:text-indigo-200 whitespace-nowrap"
            >
              View all
            </Link>
          </div>

          {pendingTasks.length === 0 ? (
            <p className="mt-4 text-xs text-slate-400">
              You have completed all published assignments in this preview.
            </p>
          ) : (
            <div className="mt-4 divide-y divide-slate-800/80">
              {pendingTasks.map((task) => {
                const sub = submissions.find((s) => s.taskId === task.id);
                return (
                  <div key={task.id} className="py-4 first:pt-0 last:pb-0">
                    <p className="text-xs text-slate-400">
                      <span className="text-indigo-300">{task.subject}</span>
                      <span aria-hidden="true"> · </span>
                      <span className="font-mono-num">Due {task.dueDate}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{sub?.status === 'draft' ? 'Draft saved' : 'Not started'}</span>
                    </p>
                    <h3 className="mt-1 font-display text-sm font-semibold text-slate-100">
                      {task.title}
                    </h3>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <Link
                        to={`/student/assignments/${task.id}/submit`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-500"
                      >
                        <span>{sub?.status === 'draft' ? 'Continue Draft' : 'Submit Homework'}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-6 lg:col-span-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-base font-semibold text-slate-100">
              Completed Assignments
            </h2>
            <Link
              to="/student/results"
              className="text-xs font-medium text-indigo-300 hover:text-indigo-200 whitespace-nowrap"
            >
              Assessment reports
            </Link>
          </div>

          <div className="mt-4 divide-y divide-slate-800/80">
            {completedTasks.map((task) => {
              const sub = submissions.find((s) => s.taskId === task.id);
              return (
                <div key={task.id} className="py-4 first:pt-0 last:pb-0">
                  <p className="text-xs text-slate-400">
                    <span className="text-emerald-300">{task.subject}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{sub?.status === 'assessed' ? 'Assessed' : 'Submitted · Ready for Tutor'}</span>
                  </p>
                  <h3 className="mt-1 font-display text-sm font-semibold text-slate-100">
                    {task.title}
                  </h3>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <Link
                      to={`/student/tutor/${task.id}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#060A14] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-indigo-500/60"
                    >
                      <span>Open AI Tutor Room</span>
                    </Link>
                    <Link
                      to="/student/results"
                      className="text-xs font-medium text-indigo-300 hover:text-indigo-200"
                    >
                      View Concept Report
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Learning Progress & Recent Feedback */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-6 lg:col-span-6">
          <h2 className="font-display text-base font-semibold text-slate-100">
            Learning Progress by Concept
          </h2>
          <p className="mt-0.5 text-xs text-slate-400">
            Latest concept rubric breakdown (demonstration preview)
          </p>
          <div className="mt-4">
            <ConceptBarChart data={conceptProgressData} height={220} />
          </div>
        </section>

        <section className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-6 lg:col-span-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-base font-semibold text-slate-100">
              Recent Feedback &amp; Gentle Hints
            </h2>
            <Sparkles className="h-4 w-4 text-indigo-400" aria-hidden="true" />
          </div>

          {latestReport && (
            <div className="mt-4 space-y-3">
              {latestReport.conceptResults.map((c) => (
                <div
                  key={c.id}
                  className="rounded-lg border border-slate-800 bg-[#060A14] p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-slate-100">
                      {c.conceptName}
                    </p>
                    <ScoreStatusIndicator score={c.teacherOverrideScore ?? c.score} />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    Hint: {c.gentleHint}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
