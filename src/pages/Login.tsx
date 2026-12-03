import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, GraduationCap, Info } from 'lucide-react';
import { BodhaLogo } from '../components/common/BodhaLogo';
import { useBodha } from '../context/BodhaContext';
import type { UserRole } from '../types/bodha';

export function Login() {
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role') === 'student' ? 'student' : 'teacher';

  const [selectedRole, setSelectedRole] = useState<UserRole>(initialRole);
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const { loginAsRole } = useBodha();
  const navigate = useNavigate();

  useEffect(() => {
    const paramRole = searchParams.get('role');
    if (paramRole === 'teacher' || paramRole === 'student') {
      setSelectedRole(paramRole);
    }
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid institutional email address for this preview session.');
      return;
    }

    if (password.trim().length < 4) {
      setError('Please enter at least 4 characters in the demonstration password field.');
      return;
    }

    loginAsRole(selectedRole, displayName, email);
    navigate(selectedRole === 'teacher' ? '/teacher' : '/student');
  };

  const handleQuickPreview = (role: UserRole) => {
    loginAsRole(
      role,
      role === 'teacher' ? 'Instructor (Demo Session)' : 'Learner 01 (Demo Session)',
      role === 'teacher' ? 'instructor@institution.edu' : 'learner-01@institution.edu',
    );
    navigate(role === 'teacher' ? '/teacher' : '/student');
  };

  return (
    <div className="min-h-screen bg-[#060A14] text-slate-100 flex flex-col">
      <header className="border-b border-slate-800/80 px-4 py-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <Link to="/">
            <BodhaLogo />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 transition-colors hover:text-slate-100 whitespace-nowrap"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 py-10 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
            Sign in to BODHA
          </h1>
          <p className="mt-2 text-sm text-slate-400 sm:text-base">
            Select your role to explore the Teacher analytics workspace or the Student
            homework and AI Tutor experience.
          </p>
        </div>

        {/* Frontend-only Demonstration Disclaimer */}
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-indigo-500/25 bg-[#0B1120] px-4 py-3 text-xs leading-relaxed text-slate-300">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" aria-hidden="true" />
          <span>
            Frontend-Only Demonstration: No real authentication server or database is
            active. Submitting this form starts a local browser preview session ready for
            future FastAPI authentication wiring.
          </span>
        </div>

        {/* Two Role Selection Cards */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => {
              setSelectedRole('teacher');
              setError(null);
            }}
            className={`flex flex-col items-start rounded-xl border p-6 text-left transition-colors ${
              selectedRole === 'teacher'
                ? 'border-indigo-500 bg-indigo-500/10'
                : 'border-slate-800/90 bg-[#0B1120] hover:border-slate-700'
            }`}
          >
            <div className="flex w-full items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-indigo-500/30 bg-indigo-500/15 text-indigo-300">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </div>
              <span className="text-xs font-medium text-indigo-300">
                {selectedRole === 'teacher' ? 'Selected' : 'Select role'}
              </span>
            </div>
            <h2 className="mt-4 font-display text-lg font-semibold text-slate-50">
              Continue as Teacher
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              Author concept-driven learning tasks, inspect cohort mastery heatmaps, and
              review or override concept assessments.
            </p>
          </button>

          <button
            type="button"
            onClick={() => {
              setSelectedRole('student');
              setError(null);
            }}
            className={`flex flex-col items-start rounded-xl border p-6 text-left transition-colors ${
              selectedRole === 'student'
                ? 'border-blue-500 bg-blue-500/10'
                : 'border-slate-800/90 bg-[#0B1120] hover:border-slate-700'
            }`}
          >
            <div className="flex w-full items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-500/15 text-blue-300">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </div>
              <span className="text-xs font-medium text-blue-300">
                {selectedRole === 'student' ? 'Selected' : 'Select role'}
              </span>
            </div>
            <h2 className="mt-4 font-display text-lg font-semibold text-slate-50">
              Continue as Student
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              Submit homework solutions, enter the Live AI Tutor Room, and examine your
              concept-by-concept mastery report.
            </p>
          </button>
        </div>

        {/* Complete Login Form + Instant Role Launch */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-slate-800/90 bg-[#0B1120] p-6 lg:col-span-7"
            noValidate
          >
            <h2 className="font-display text-lg font-semibold text-slate-50">
              {selectedRole === 'teacher'
                ? 'Teacher Preview Credentials'
                : 'Student Preview Credentials'}
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Enter any display details below to test form validation and enter the
              selected workspace.
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="bodha-display-name"
                  className="block text-xs font-medium text-slate-300"
                >
                  Display Name (Optional)
                </label>
                <input
                  id="bodha-display-name"
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder={
                    selectedRole === 'teacher'
                      ? 'e.g. Faculty Reviewer'
                      : 'e.g. Cohort Learner'
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#060A14] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="bodha-email"
                  className="block text-xs font-medium text-slate-300"
                >
                  Institutional Email
                </label>
                <input
                  id="bodha-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={
                    selectedRole === 'teacher'
                      ? 'instructor@institution.edu'
                      : 'learner@institution.edu'
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#060A14] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="bodha-password"
                  className="block text-xs font-medium text-slate-300"
                >
                  Passcode (Preview Field)
                </label>
                <input
                  id="bodha-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter at least 4 characters"
                  className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#060A14] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
                  required
                />
              </div>

              {error && (
                <p className="text-xs font-medium text-rose-400" role="alert">
                  {error}
                </p>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
                >
                  <span>
                    {selectedRole === 'teacher'
                      ? 'Continue as Teacher'
                      : 'Continue as Student'}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </form>

          <div className="flex flex-col justify-between rounded-xl border border-slate-800/90 bg-[#0B1120] p-6 lg:col-span-5">
            <div>
              <h3 className="font-display text-base font-semibold text-slate-100">
                Quick Hackathon Preview
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Evaluating BODHA during a live walkthrough? Jump straight into either
                role workspace with demonstration data preloaded.
              </p>

              <div className="mt-6 space-y-3">
                <button
                  type="button"
                  onClick={() => handleQuickPreview('teacher')}
                  className="flex w-full items-center justify-between rounded-lg border border-slate-700 bg-[#060A14] px-4 py-3 text-left text-xs font-semibold text-slate-100 transition-colors hover:border-indigo-500/70"
                >
                  <span>Launch Teacher Demo</span>
                  <ArrowRight className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickPreview('student')}
                  className="flex w-full items-center justify-between rounded-lg border border-slate-700 bg-[#060A14] px-4 py-3 text-left text-xs font-semibold text-slate-100 transition-colors hover:border-blue-500/70"
                >
                  <span>Launch Student Demo</span>
                  <ArrowRight className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                </button>
              </div>
            </div>

            <p className="mt-6 border-t border-slate-800/80 pt-4 text-xs text-slate-500">
              No personal accounts or backend tokens are created in this frontend-only
              build.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
