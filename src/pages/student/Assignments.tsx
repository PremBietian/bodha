import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Video } from 'lucide-react';
import { DemoNoticeBanner } from '../../components/common/DemoNoticeBanner';
import { useBodha } from '../../context/BodhaContext';

export function Assignments() {
  const { tasks, submissions } = useBodha();
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');

  const published = useMemo(
    () => tasks.filter((t) => t.status === 'published'),
    [tasks],
  );

  const items = useMemo(() => {
    return published
      .map((task) => {
        const sub = submissions.find((s) => s.taskId === task.id);
        const isCompleted = sub?.status === 'submitted' || sub?.status === 'assessed';
        return { task, sub, isCompleted };
      })
      .filter((item) => {
        if (filter === 'pending') return !item.isCompleted;
        if (filter === 'completed') return item.isCompleted;
        return true;
      });
  }, [published, submissions, filter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-50">
            My Assignments
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Submit written homework drafts and continue into your AI Tutor check-in.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-[#0B1120] p-1">
          {(['all', 'pending', 'completed'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                filter === tab
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <DemoNoticeBanner message="Showing published learning tasks from local demonstration state." />

      <div className="grid gap-4">
        {items.map(({ task, sub, isCompleted }) => (
          <article
            key={task.id}
            className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-6"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs text-slate-400">
                  <span className="font-medium text-indigo-300">{task.subject}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{task.topic}</span>
                  <span aria-hidden="true"> · </span>
                  <span className="font-mono-num">Due {task.dueDate}</span>
                  <span aria-hidden="true"> · </span>
                  <span className={isCompleted ? 'text-emerald-300' : 'text-amber-300'}>
                    {sub?.status === 'assessed'
                      ? 'Assessed'
                      : sub?.status === 'submitted'
                        ? 'Homework Submitted'
                        : sub?.status === 'draft'
                          ? 'Draft Saved'
                          : 'Pending'}
                  </span>
                </p>

                <h2 className="mt-2 font-display text-lg font-semibold text-slate-50">
                  {task.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {task.question}
                </p>
                <p className="mt-3 text-xs text-slate-400">
                  Target Concepts: {task.keyConcepts.join(' · ')}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                <Link
                  to={`/student/assignments/${task.id}/submit`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#060A14] px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-indigo-500/60 whitespace-nowrap"
                >
                  <span>{isCompleted ? 'Review Submission' : 'Write Answer'}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to={`/student/tutor/${task.id}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-500 whitespace-nowrap"
                >
                  <Video className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>AI Tutor Room</span>
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
