import React, { useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  BookCheck,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Menu,
  TrendingUp,
  UserCircle,
  Video,
  X,
} from 'lucide-react';
import { BodhaLogo } from '../components/common/BodhaLogo';
import { useBodha } from '../context/BodhaContext';

const STUDENT_NAV = [
  { to: '/student', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/student/assignments', label: 'My Assignments', icon: ClipboardList, end: false },
  { to: '/student/progress', label: 'My Learning Progress', icon: TrendingUp, end: false },
  { to: '/student/results', label: 'Assessment History', icon: BookCheck, end: false },
  { to: '/student/profile', label: 'Profile', icon: UserCircle, end: false },
];

function resolveStudentSectionTitle(pathname: string): string {
  if (pathname === '/student') return 'Overview';
  if (pathname.includes('/submit')) return 'Homework Submission';
  if (pathname.startsWith('/student/assignments')) return 'My Assignments';
  if (pathname.startsWith('/student/progress')) return 'My Learning Progress';
  if (pathname.startsWith('/student/results')) return 'Assessment Report';
  if (pathname.startsWith('/student/profile')) return 'Profile';
  return 'Student Workspace';
}

export function StudentLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useBodha();
  const location = useLocation();
  const navigate = useNavigate();

  const sectionTitle = resolveStudentSectionTitle(location.pathname);

  const handleSignOut = () => {
    logout();
    navigate('/login');
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#080D1A] px-4 py-5">
      <div>
        <div className="flex items-center justify-between px-2 pb-6">
          <Link to="/" className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-md">
            <BodhaLogo />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-slate-100 lg:hidden"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="px-2 pb-2 text-xs font-medium text-slate-500">
          Student Workspace
        </p>

        <nav className="space-y-1" aria-label="Student sidebar navigation">
          {STUDENT_NAV.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/25'
                      : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-100 border border-transparent'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-slate-800/80 pt-4">
        <div className="px-2 pb-3">
          <p className="truncate text-sm font-medium text-slate-200">
            {user?.role === 'student' ? user.displayName : 'Learner 01 (Demo Session)'}
          </p>
          <p className="truncate text-xs text-slate-500">
            {user?.role === 'student' ? user.cohortOrDepartment : 'Cohort A · Demo Preview'}
          </p>
        </div>
        <div className="flex flex-col gap-1">
          <Link
            to="/teacher"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-slate-400 transition-colors hover:bg-slate-800/60 hover:text-slate-100"
          >
            <span>Switch to Teacher View</span>
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-400 transition-colors hover:bg-slate-800/60 hover:text-slate-100"
          >
            <LogOut className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Exit Demo Session</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#060A14] text-slate-100 lg:flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block lg:w-64 lg:shrink-0 lg:border-r lg:border-slate-800/80">
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-64 border-r border-slate-800 bg-[#080D1A]">
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-slate-800/80 bg-[#060A14]/90 px-4 py-3.5 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-lg border border-slate-800 bg-[#0B1120] p-2 text-slate-300 hover:bg-slate-800 lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="flex min-w-0 items-center gap-2 text-sm">
              <span className="hidden text-slate-500 sm:inline">Student</span>
              <span className="hidden text-slate-600 sm:inline" aria-hidden="true">/</span>
              <span className="truncate font-display font-semibold text-slate-100">
                {sectionTitle}
              </span>
            </div>
          </div>

          <div className="shrink-0">
            <Link
              to="/student/tutor"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-500 whitespace-nowrap shrink-0"
            >
              <Video className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>AI Tutor Room</span>
            </Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
