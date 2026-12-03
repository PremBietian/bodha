import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search } from 'lucide-react';
import { DemoNoticeBanner } from '../../components/common/DemoNoticeBanner';
import { useBodha } from '../../context/BodhaContext';

export function TeacherTasks() {
  const { tasks, toggleTaskPublish } = useBodha();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesStatus = statusFilter === 'all' || task.status === statusFilter;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        task.title.toLowerCase().includes(q) ||
        task.subject.toLowerCase().includes(q) ||
        task.topic.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [tasks, query, statusFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-50">
            Learning Tasks
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Author, publish, and manage concept-based homework assignments.
          </p>
        </div>

        <Link
          to="/teacher/tasks/new"
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-500 whitespace-nowrap shrink-0"
        >
          <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>New Learning Task</span>
        </Link>
      </div>

      <DemoNoticeBanner message="Tasks created in this session are stored in local browser preview state and will connect to FastAPI endpoints in production." />

      {/* Search and Filter Controls */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, subject, or topic..."
            className="w-full rounded-lg border border-slate-800 bg-[#0B1120] py-2 pl-9 pr-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-[#0B1120] p-1">
          {(['all', 'published', 'draft'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium capitalize transition-colors whitespace-nowrap ${
                statusFilter === tab
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tasks List */}
      {filteredTasks.length === 0 ? (
        <div className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-10 text-center">
          <p className="text-sm font-medium text-slate-200">
            No learning tasks match your current filters.
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Clear your search query or create a new concept-based learning task.
          </p>
          <Link
            to="/teacher/tasks/new"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Create Learning Task</span>
          </Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredTasks.map((task) => (
            <article
              key={task.id}
              className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-6 transition-colors hover:border-slate-700/80"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span className="font-medium text-indigo-300">{task.subject}</span>
                    <span aria-hidden="true">·</span>
                    <span>{task.topic}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-num">Due {task.dueDate}</span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={
                        task.status === 'published' ? 'text-emerald-300' : 'text-amber-300'
                      }
                    >
                      {task.status === 'published' ? 'Published' : 'Draft'}
                    </span>
                  </div>

                  <h2 className="mt-2 font-display text-lg font-semibold text-slate-50">
                    {task.title}
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {task.question}
                  </p>

                  <div className="mt-4 text-xs text-slate-400">
                    <span className="font-medium text-slate-300">Key Concepts: </span>
                    {task.keyConcepts.join(' · ')}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <button
                    type="button"
                    onClick={() => toggleTaskPublish(task.id)}
                    className="rounded-lg border border-slate-700 bg-[#060A14] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-indigo-500/60 hover:text-white whitespace-nowrap"
                  >
                    {task.status === 'published' ? 'Move to Draft' : 'Publish Task'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
