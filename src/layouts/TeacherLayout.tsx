import React, { useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  BookOpen,
  ClipboardCheck,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  Settings,
  Users,
  X,
} from 'lucide-react';
import { BodhaLogo } from '../components/common/BodhaLogo';
import { useBodha } from '../context/BodhaContext';

const TEACHER_NAV = [
  { to: '/teacher', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/teacher/tasks', label: 'Learning Tasks', icon: BookOpen, end: false },
  { to: '/teacher/students', label: 'Students', icon: Users, end: false },
  { to: '/teacher/assessments', label: 'Assessments', icon: ClipboardCheck, end: false },
  { to: '/teacher/analytics', label: 'Concept Analytics', icon: BarChart3, end: false },
  { to: '/teacher/settings', label: 'Settings', icon: Settings, end: false },
];

function resolveTeacherSectionTitle(pathname: string): string {
  if (pathname === '/teacher') return 'Overview';
  if (pathname.startsWith('/teacher/tasks/new')) return 'Create Learning Task';
  if (pathname.startsWith('/teacher/tasks')) return 'Learning Tasks';
  if (pathname.startsWith('/teacher/students/')) return 'Student Detail & Review';
  if (pathname.startsWith('/teacher/students')) return 'Students';
  if (pathname.startsWith('/teacher/assessments')) return 'Assessments';
  if (pathname.startsWith('/teacher/analytics')) return 'Concept Analytics';
  if (pathname.startsWith('/teacher/settings')) return 'Settings';
  return 'Teacher Workspace';
}

export function TeacherLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useBodha();
  const location = useLocation();
  const navigate = useNavigate();

  const sectionTitle = resolveTeacherSectionTitle(location.pathname);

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
          Teacher Workspace
        </p>

        <nav className="space-y-1" aria-label="Teacher sidebar navigation">
          {TEACHER_NAV.map((item) => {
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
            {user?.role === 'teacher' ? user.displayName : 'Instructor (Demo Session)'}
          </p>
          <p className="truncate text-xs text-slate-500">
            {user?.role === 'teacher' ? user.cohortOrDepartment : 'STEM Faculty · Demo Preview'}
          </p>
        </div>
        <div className="flex flex-col gap-1">
          <Link
            to="/student"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-slate-400 transition-colors hover:bg-slate-800/60 hover:text-slate-100"
          >
            <span>Switch to Student View</span>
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
              <span className="hidden text-slate-500 sm:inline">Teacher</span>
              <span className="hidden text-slate-600 sm:inline" aria-hidden="true">/</span>
              <span className="truncate font-display font-semibold text-slate-100">
                {sectionTitle}
              </span>
            </div>
          </div>

          <div className="shrink-0">
            <Link
              to="/teacher/tasks/new"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-500 whitespace-nowrap shrink-0"
            >
              <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Create Learning Task</span>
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
