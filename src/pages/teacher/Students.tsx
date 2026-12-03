import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight, CheckCircle2, Search } from 'lucide-react';
import { DemoNoticeBanner } from '../../components/common/DemoNoticeBanner';
import { useBodha } from '../../context/BodhaContext';

export function Students() {
  const { learners } = useBodha();
  const [query, setQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'support' | 'on_track'>('all');

  const filteredLearners = useMemo(() => {
    return learners.filter((learner) => {
      const matchesMode =
        filterMode === 'all' ||
        (filterMode === 'support' && learner.supportNeeded) ||
        (filterMode === 'on_track' && !learner.supportNeeded);
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        learner.learnerLabel.toLowerCase().includes(q) ||
        learner.cohort.toLowerCase().includes(q);
      return matchesMode && matchesQuery;
    });
  }, [learners, query, filterMode]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-50">
          Student Progress Directory
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Review cohort mastery levels and identify students who benefit from additional
          conceptual support.
        </p>
      </div>

      <DemoNoticeBanner message="Student rows use anonymized demonstration cohort identifiers until connected to institutional roster records via FastAPI." />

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
            placeholder="Filter by learner profile or cohort..."
            className="w-full rounded-lg border border-slate-800 bg-[#0B1120] py-2 pl-9 pr-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-[#0B1120] p-1">
          {[
            { id: 'all', label: 'All Learners' },
            { id: 'support', label: 'Needs Support' },
            { id: 'on_track', label: 'On Track' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterMode(tab.id as typeof filterMode)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                filterMode === tab.id
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Student-wise progress table */}
      <div className="overflow-hidden rounded-xl border border-slate-800/80 bg-[#0B1120]">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-800/80 text-xs text-slate-400">
                <th className="px-5 py-3.5 font-medium">Learner Profile</th>
                <th className="px-5 py-3.5 font-medium">Cohort</th>
                <th className="px-5 py-3.5 font-medium text-right">Completed</th>
                <th className="px-5 py-3.5 font-medium text-right">Pending</th>
                <th className="px-5 py-3.5 font-medium">Avg. Mastery</th>
                <th className="px-5 py-3.5 font-medium">Learning Status</th>
                <th className="px-5 py-3.5 font-medium text-right">Detail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {filteredLearners.map((learner) => (
                <tr
                  key={learner.id}
                  className="transition-colors hover:bg-slate-900/50"
                >
                  <td className="px-5 py-3.5 font-medium text-slate-100">
                    {learner.learnerLabel}
                  </td>
                  <td className="px-5 py-3.5 text-xs text-slate-400">
                    {learner.cohort}
                  </td>
                  <td className="px-5 py-3.5 text-right font-mono-num text-slate-200">
                    {learner.completedAssessments}
                  </td>
                  <td className="px-5 py-3.5 text-right font-mono-num text-slate-400">
                    {learner.pendingTasks}
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-800">
                        <div
                          className={`h-full rounded-full ${
                            learner.averageMastery >= 70
                              ? 'bg-emerald-500'
                              : learner.averageMastery >= 50
                                ? 'bg-amber-500'
                                : 'bg-rose-500'
                          }`}
                          style={{ width: `${learner.averageMastery}%` }}
                        />
                      </div>
                      <span className="font-mono-num text-xs font-medium text-slate-200">
                        {learner.averageMastery}%
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    {learner.supportNeeded ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300">
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Additional support</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Understands</span>
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <Link
                      to={`/teacher/students/${learner.id}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-indigo-300 hover:text-indigo-200 whitespace-nowrap"
                    >
                      <span>Inspect</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
