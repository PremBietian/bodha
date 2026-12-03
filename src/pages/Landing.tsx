import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Compass,
  EyeOff,
  GraduationCap,
  Layers,
  MessageSquare,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { BodhaLogo } from '../components/common/BodhaLogo';
import { SafeImage } from '../components/common/SafeImage';

export function Landing() {
  return (
    <div className="min-h-screen bg-[#060A14] text-slate-100">
      {/* Top Navigation Bar — strict 3-zone contract */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#060A14]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="shrink-0">
            <BodhaLogo />
          </Link>

          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
            aria-label="Primary navigation"
          >
            <a
              href="#how-it-works"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-white"
            >
              How It Works
            </a>
            <a
              href="#capabilities"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-white"
            >
              Capabilities
            </a>
            <a
              href="#rubric"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-white"
            >
              Mastery Rubric
            </a>
            <a
              href="#responsible-ai"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-white"
            >
              Responsible AI
            </a>
          </nav>

          <div className="shrink-0">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-500 whitespace-nowrap shrink-0"
            >
              <span>Get Started</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-800/80">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(79,70,229,0.16),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(59,130,246,0.1),_transparent_50%)]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-medium text-indigo-300">
                BODHA · The Proof-of-Learning Engine
              </p>

              <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                Answers are easy. Understanding is everything.
              </h1>

              <p className="mt-4 text-base font-medium text-blue-200/90 sm:text-lg">
                We don&apos;t catch cheaters. We find out what students know.
              </p>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
                BODHA helps educators discover what students truly understand through
                personalized AI conversations and concept-based assessments. Students
                can prepare homework with modern AI tools—then prove genuine mastery in
                a calm, Socratic dialogue.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 whitespace-nowrap shrink-0"
                >
                  <span>Get Started</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>

                <Link
                  to="/login?role=teacher"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0B1120] px-4 py-3 text-sm font-medium text-slate-100 transition-colors hover:border-indigo-500/60 hover:bg-slate-900 whitespace-nowrap shrink-0"
                >
                  <BookOpen className="h-4 w-4 text-indigo-400 shrink-0" aria-hidden="true" />
                  <span>Teacher Login</span>
                </Link>

                <Link
                  to="/login?role=student"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-transparent px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-slate-700 hover:bg-[#0B1120] whitespace-nowrap shrink-0"
                >
                  <GraduationCap className="h-4 w-4 text-blue-400 shrink-0" aria-hidden="true" />
                  <span>Student Login</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-slate-800/90 bg-[#0B1120]">
                <SafeImage
                  src="/src/assets/images/hero_bodha_learning_1796288643511.jpg"
                  alt="Quiet modern university study hall at twilight showing focused academic learning"
                  fallbackTitle="BODHA Study Environment"
                  className="h-full w-full object-cover lg:min-h-[420px]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060A14]/90 via-[#060A14]/25 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-xs font-medium text-indigo-300">
                    Concept-First Evaluation
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-200">
                    Built around Why, What-If, and Explain-in-Your-Own-Words dialogues
                    that reveal conceptual clarity instead of flagging writing style.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4-column quantitative proof strip below hero split */}
          <div className="mt-12 grid gap-4 border-t border-slate-800/80 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="font-mono-num text-2xl font-semibold text-slate-50">0 – 3</p>
              <p className="mt-1 text-xs text-slate-400">
                Transparent concept mastery rubric per learning objective
              </p>
            </div>
            <div>
              <p className="font-mono-num text-2xl font-semibold text-slate-50">3 Modes</p>
              <p className="mt-1 text-xs text-slate-400">
                Why, What-If, and Explain questioning sequence
              </p>
            </div>
            <div>
              <p className="font-mono-num text-2xl font-semibold text-slate-50">100%</p>
              <p className="mt-1 text-xs text-slate-400">
                Human-in-the-loop teacher review and score override control
              </p>
            </div>
            <div>
              <p className="font-mono-num text-2xl font-semibold text-slate-50">Zero</p>
              <p className="mt-1 text-xs text-slate-400">
                Surveillance, eye-tracking, or AI-detection accusation flags
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works — 3 Steps */}
      <section id="how-it-works" className="border-b border-slate-800/80 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-indigo-400">How It Works</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              From completed homework to verified understanding
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Instead of banning AI tools during study, BODHA uses submitted work as the
              starting point for a focused conceptual conversation.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <div className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-6">
              <p className="font-mono-num text-xs font-semibold text-indigo-400">Step 01</p>
              <h3 className="mt-3 font-display text-xl font-semibold text-slate-50">
                01. Submit homework.
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                Students read the teacher&apos;s prompt, draft their solution, and submit
                openly—with explicit reassurance that using AI to explore or polish work
                is never penalized.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-6">
              <p className="font-mono-num text-xs font-semibold text-blue-400">Step 02</p>
              <h3 className="mt-3 font-display text-xl font-semibold text-slate-50">
                02. Explain your understanding to an AI tutor.
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                Inside the Live AI Tutor Room, the tutor guides a three-part dialogue—asking
                why a method was chosen, what changes under new constraints, and how the
                core idea works in plain language.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-6">
              <p className="font-mono-num text-xs font-semibold text-violet-400">Step 03</p>
              <h3 className="mt-3 font-display text-xl font-semibold text-slate-50">
                03. Discover your concept mastery.
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                Both learner and educator see a concept-by-concept breakdown on a 0–3
                scale, pinpointing specific misconceptions, gentle study hints, and cohort
                learning gaps.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Asymmetric Grid */}
      <section id="capabilities" className="border-b border-slate-800/80 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-indigo-400">Platform Capabilities</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              Designed for teachers and students working in partnership
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-7 lg:col-span-7">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-indigo-500/25 bg-indigo-500/10 text-indigo-400">
                <MessageSquare className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-slate-50">
                Three-Dimension Socratic Probing
              </h3>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-300">
                Memorized steps break down when conditions shift. BODHA structures each
                tutor session around three pedagogical lenses tailored to the teacher&apos;s
                key concepts:
              </p>
              <div className="mt-6 grid gap-4 border-t border-slate-800/80 pt-5 sm:grid-cols-3">
                <div>
                  <p className="font-mono-num text-xs font-semibold text-indigo-300">WHY</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    Why did you choose this method over an alternative?
                  </p>
                </div>
                <div>
                  <p className="font-mono-num text-xs font-semibold text-blue-300">WHAT-IF</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    What happens if a key variable or boundary changes?
                  </p>
                </div>
                <div>
                  <p className="font-mono-num text-xs font-semibold text-violet-300">EXPLAIN</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    Explain this concept clearly in your own words.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-7 lg:col-span-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-500/10 text-blue-400">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-slate-50">
                Concept Mastery Heatmaps
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                Spot exactly which concepts a class grasps and which misconceptions recur
                across cohorts—without reading hundreds of identical paragraphs.
              </p>
              <p className="mt-4 text-xs text-slate-400">
                Includes cohort trend curves, misconception clusters, and priority learner
                support lists.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-7 lg:col-span-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-violet-500/25 bg-violet-500/10 text-violet-400">
                <SlidersHorizontal className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-slate-50">
                Teacher Review & Override
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                AI assessments remain transparent drafts. Teachers inspect concept scores,
                review reasoning notes, and override any rubric level with personal feedback.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-7 lg:col-span-7">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-slate-50">
                Gentle Hints & Retry Pathways
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                When a student scores 0 or 1 on a concept, BODHA translates the gap into an
                actionable hint and invites a retry conversation rather than a punitive grade.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Concept Mastery Rubric 0-3 */}
      <section id="rubric" className="border-b border-slate-800/80 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-indigo-400">Assessment Rubric</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              Clear 0 to 3 concept mastery scale
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Every learning task defines two or three core concepts evaluated on how
              deeply a student reasons—not whether text resembles AI phrasing.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-rose-500/25 bg-[#0B1120] p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono-num text-sm font-semibold text-rose-300">Score 0</span>
                <span className="text-xs font-medium text-rose-300">Needs support</span>
              </div>
              <p className="mt-3 text-sm font-medium text-slate-100">
                No understanding shown.
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Triggers a supportive hint and teacher support recommendation—never flagged as
                misconduct.
              </p>
            </div>

            <div className="rounded-xl border border-amber-500/25 bg-[#0B1120] p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono-num text-sm font-semibold text-amber-300">Score 1</span>
                <span className="text-xs font-medium text-amber-300">Partially understands</span>
              </div>
              <p className="mt-3 text-sm font-medium text-slate-100">
                Repeats a rule without explaining it.
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Student recalls terminology or formulas from homework, ready for guided
                why-reasoning practice.
              </p>
            </div>

            <div className="rounded-xl border border-emerald-500/25 bg-[#0B1120] p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono-num text-sm font-semibold text-emerald-300">Score 2</span>
                <span className="text-xs font-medium text-emerald-300">Understands</span>
              </div>
              <p className="mt-3 text-sm font-medium text-slate-100">
                Correctly explains the reasoning.
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Demonstrates clear cause-and-effect understanding behind the chosen method.
              </p>
            </div>

            <div className="rounded-xl border border-emerald-500/25 bg-[#0B1120] p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono-num text-sm font-semibold text-emerald-300">Score 3</span>
                <span className="text-xs font-medium text-emerald-300">Understands</span>
              </div>
              <p className="mt-3 text-sm font-medium text-slate-100">
                Applies the concept to a new situation and explains it.
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Successfully transfers reasoning to unfamiliar What-If boundary conditions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy & Responsible AI */}
      <section id="responsible-ai" className="border-b border-slate-800/80 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="h-full overflow-hidden rounded-xl border border-slate-800/80 bg-[#0B1120]">
                <SafeImage
                  src="/src/assets/images/concept_graph_visual_1796288644150.jpg"
                  alt="Isometric concept map representing structured conceptual understanding"
                  fallbackTitle="Concept Mastery Architecture"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-sm font-medium text-indigo-400">Privacy & Responsible AI</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50">
                Built on trust, not classroom surveillance
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                Traditional AI detectors produce false accusations and incentivize fear.
                BODHA shifts assessment back to pedagogy: open preparation paired with
                transparent conceptual dialogue.
              </p>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <EyeOff className="mt-0.5 h-5 w-5 shrink-0 text-indigo-400" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-slate-100">
                      No Biometric Proctoring
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      Zero facial recognition, eye tracking, emotion inference, or tab
                      lockdown surveillance. Camera and microphone are strictly user-controlled.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-slate-100">
                      Learning-First Diagnostics
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      Low concept scores trigger targeted hints and retry loops—never
                      automated cheating flags or punitive labels.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 whitespace-nowrap shrink-0"
                >
                  <span>Explore Interactive Demo</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="bg-[#060A14] py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>
            <BodhaLogo />
            <p className="mt-2 text-xs text-slate-400">
              The Proof-of-Learning Engine · &ldquo;We don&apos;t catch cheaters. We find out what students know.&rdquo;
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400">
            <Link to="/login?role=teacher" className="hover:text-slate-100 transition-colors">
              Teacher Portal
            </Link>
            <Link to="/login?role=student" className="hover:text-slate-100 transition-colors">
              Student Portal
            </Link>
            <a href="#how-it-works" className="hover:text-slate-100 transition-colors">
              How It Works
            </a>
            <a href="#responsible-ai" className="hover:text-slate-100 transition-colors">
              Responsible AI
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
