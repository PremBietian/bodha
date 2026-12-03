import React from 'react';
import { Link } from 'react-router-dom';
import { EyeOff, ShieldCheck } from 'lucide-react';
import { useBodha } from '../../context/BodhaContext';

export function StudentProfile() {
  const { user, logout } = useBodha();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-50">
          Student Profile &amp; Privacy
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Review your demonstration session identity and BODHA&apos;s learner-first data
          commitments.
        </p>
      </div>

      <section className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs text-slate-400">Session Display Name</p>
            <p className="mt-1 text-sm font-semibold text-slate-100">
              {user?.role === 'student' ? user.displayName : 'Learner 01 (Demo Session)'}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Cohort Assignment</p>
            <p className="mt-1 text-sm font-semibold text-slate-100">
              {user?.role === 'student' ? user.cohortOrDepartment : 'Cohort A · Fall Term'}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Session Identifier</p>
            <p className="mt-1 font-mono-num text-sm text-slate-200">
              {user?.role === 'student' ? user.identifier : 'learner-01@institution.edu'}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Mode</p>
            <p className="mt-1 text-sm text-indigo-300">Frontend Preview Session</p>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-6 space-y-4">
        <h2 className="font-display text-base font-semibold text-slate-100">
          Your Privacy Inside BODHA
        </h2>

        <div className="flex items-start gap-3">
          <EyeOff className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" aria-hidden="true" />
          <p className="text-xs leading-relaxed text-slate-300">
            Camera and microphone permissions in the AI Tutor Room are used strictly for
            your own live session controls. BODHA never runs facial recognition, eye
            tracking, or emotion inference.
          </p>
        </div>

        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
          <p className="text-xs leading-relaxed text-slate-300">
            Your written homework is treated as an open starting point—never screened for
            cheating accusations.
          </p>
        </div>

        <div className="border-t border-slate-800/80 pt-4">
          <Link
            to="/login"
            onClick={() => logout()}
            className="inline-flex items-center rounded-lg border border-slate-700 bg-[#060A14] px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-indigo-500/60"
          >
            Switch Role or Sign Out
          </Link>
        </div>
      </section>
    </div>
  );
}
