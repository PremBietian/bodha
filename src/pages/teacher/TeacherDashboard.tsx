import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  TrendingUp,
  Users,
} from 'lucide-react';
import { ConceptBarChart, type ConceptBarDatum } from '../../components/charts/ConceptBarChart';
import { MasteryTrendChart } from '../../components/charts/MasteryTrendChart';
import { DemoNoticeBanner } from '../../components/common/DemoNoticeBanner';
import { StatCard } from '../../components/dashboard/StatCard';
import { useBodha } from '../../context/BodhaContext';

export function TeacherDashboard() {
  const { tasks, learners, assessments, cohortTrend, misconceptions } = useBodha();

  const publishedCount = useMemo(
    () => tasks.filter((t) => t.status === 'published').length,
    [tasks],
  );

  const avgMastery = useMemo(() => {
    if (learners.length === 0) return 0;
    const sum = learners.reduce((acc, l) => acc + l.averageMastery, 0);
    return Math.round(sum / learners.length);
  }, [learners]);

  const conceptOverviewData = useMemo<ConceptBarDatum[]>(() => {
    const conceptMap = new Map<string, number[]>();
    learners.forEach((learner) => {
      Object.entries(learner.conceptScores).forEach(([concept, score]) => {
        const list = conceptMap.get(concept) ?? [];
        list.push(score);
        conceptMap.set(concept, list);
      });
    });

    return Array.from(conceptMap.entries()).map(([name, scores]) => {
      const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
      return {
        name,
        masteryPercent: Math.round((avg / 3) * 100),
      };
    });
  }, [learners]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            Teacher Overview
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Monitor concept mastery, recurring misconceptions, and recent student tutor
            assessments.
          </p>
        </div>
        <Link
          to="/teacher/analytics"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-300 transition-colors hover:text-indigo-200 whitespace-nowrap"
        >
          <span>Open Concept Heatmap</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <DemoNoticeBanner />

      {/* 4 Dashboard KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Students (Demo Cohort)"
          value={learners.length}
          detail={`${learners.filter((l) => l.supportNeeded).length} flagged for extra learning support`}
          icon={Users}
          tone="indigo"
        />
        <StatCard
          label="Active Learning Tasks"
          value={publishedCount}
          detail={`${tasks.length - publishedCount} saved as draft`}
          icon={BookOpen}
          tone="blue"
        />
        <StatCard
          label="Assessments Completed"
          value={assessments.length}
          detail="Concept-level 0–3 rubric evaluations"
          icon={ClipboardCheck}
          tone="emerald"
        />
        <StatCard
          label="Average Concept Mastery"
          value={`${avgMastery}%`}
          detail="Across evaluated core concepts"
          icon={TrendingUp}
          tone="amber"
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-6 lg:col-span-7">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-base font-semibold text-slate-100">
                Student Progress Over Time
              </h2>
              <p className="mt-0.5 text-xs text-slate-400">
                Weekly average concept mastery across demonstration cohorts
              </p>
            </div>
            <span className="font-mono-num text-xs text-slate-400">6-Week Window</span>
          </div>
          <div className="mt-5">
            <MasteryTrendChart data={cohortTrend} />
          </div>
        </section>

        <section className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-6 lg:col-span-5">
          <div>
            <h2 className="font-display text-base font-semibold text-slate-100">
              Concept Mastery Overview
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              Average class understanding per target concept
            </p>
          </div>
          <div className="mt-5">
            <ConceptBarChart data={conceptOverviewData} />
          </div>
        </section>
      </div>

      {/* Recent Learning Tasks & Recent Assessment Activity */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-6 lg:col-span-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-base font-semibold text-slate-100">
              Recent Learning Tasks
            </h2>
            <Link
              to="/teacher/tasks"
              className="text-xs font-medium text-indigo-300 hover:text-indigo-200 whitespace-nowrap"
            >
              Manage all
            </Link>
          </div>

          <div className="mt-4 divide-y divide-slate-800/80">
            {tasks.slice(0, 4).map((task) => (
              <div
                key={task.id}
                className="flex items-start justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-100">
                    {task.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    <span>{task.subject}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{task.keyConcepts.length} key concepts</span>
                    <span aria-hidden="true"> · </span>
                    <span className="font-mono-num">Due {task.dueDate}</span>
                  </p>
                </div>
                <span
                  className={`shrink-0 text-xs font-medium ${
                    task.status === 'published' ? 'text-emerald-300' : 'text-amber-300'
                  }`}
                >
                  {task.status === 'published' ? 'Published' : 'Draft'}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-6 lg:col-span-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-base font-semibold text-slate-100">
              Recent Assessment Activity
            </h2>
            <Link
              to="/teacher/assessments"
              className="text-xs font-medium text-indigo-300 hover:text-indigo-200 whitespace-nowrap"
            >
              Review &amp; override
            </Link>
          </div>

          <div className="mt-4 divide-y divide-slate-800/80">
            {assessments.map((report) => (
              <div
                key={report.id}
                className="flex items-start justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
              >
                <div className="min-w-0">
                  <Link
                    to={`/teacher/students/${report.studentId}`}
                    className="truncate text-sm font-medium text-slate-100 hover:text-indigo-300 transition-colors"
                  >
                    {report.studentLabel}
                  </Link>
                  <p className="mt-1 truncate text-xs text-slate-400">
                    <span>{report.taskTitle}</span>
                    <span aria-hidden="true"> · </span>
                    <span className="font-mono-num">{report.completedAt}</span>
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2 text-xs font-medium">
                  {report.needsSupport ? (
                    <span className="inline-flex items-center gap-1 text-amber-300">
                      <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Support</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>On Track</span>
                    </span>
                  )}
                  <span className="font-mono-num text-slate-200">
                    {report.overallMasteryPercent}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Common Misconceptions Section */}
      <section className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-base font-semibold text-slate-100">
              Common Misconceptions Detected Across Cohorts
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              Demonstration synthesis highlighting conceptual gaps to address in class
            </p>
          </div>
          <Link
            to="/teacher/analytics"
            className="text-xs font-medium text-indigo-300 hover:text-indigo-200 whitespace-nowrap"
          >
            View full analytics
          </Link>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {misconceptions.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-slate-800/90 bg-[#060A14] p-4"
            >
              <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                <span>{item.subject}</span>
                <span className="font-mono-num text-amber-300">
                  {item.affectedLearnersCount} learners
                </span>
              </div>
              <h3 className="mt-2 font-display text-sm font-semibold text-slate-100">
                {item.concept}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                {item.misconception}
              </p>
              <p className="mt-3 border-t border-slate-800/80 pt-2.5 text-xs leading-relaxed text-indigo-300">
                Suggested step: {item.recommendedIntervention}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
