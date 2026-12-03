import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  EyeOff,
  Mic,
  MicOff,
  PhoneOff,
  Send,
  Video,
  VideoOff,
  WifiOff,
} from 'lucide-react';
import { BodhaLogo } from '../../components/common/BodhaLogo';
import { SafeImage } from '../../components/common/SafeImage';
import { useBodha } from '../../context/BodhaContext';
import { buildTutorPromptsForTask } from '../../data/demoData';
import { useMediaDevices } from '../../hooks/useMediaDevices';

interface TranscriptNote {
  id: string;
  speaker: 'Tutor Prompt' | 'Student Practice Note';
  categoryTag: string;
  text: string;
}

export function LiveTutor() {
  const { assignmentId } = useParams<{ assignmentId?: string }>();
  const navigate = useNavigate();
  const { tasks, user } = useBodha();

  const activeTask = useMemo(() => {
    const published = tasks.filter((t) => t.status === 'published');
    return (
      published.find((t) => t.id === assignmentId) ??
      published[0] ??
      tasks[0]
    );
  }, [tasks, assignmentId]);

  const tutorPrompts = useMemo(
    () => (activeTask ? buildTutorPromptsForTask(activeTask) : []),
    [activeTask],
  );

  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [practiceInput, setPracticeInput] = useState('');
  const [studentNotes, setStudentNotes] = useState<TranscriptNote[]>([]);

  const {
    videoRef,
    permissionState,
    errorMessage,
    cameraEnabled,
    micEnabled,
    hasStream,
    requestMediaAccess,
    toggleCamera,
    toggleMic,
    stopAllTracks,
  } = useMediaDevices();

  const currentPrompt = tutorPrompts[activeStepIndex];

  const handleEndSession = () => {
    stopAllTracks();
    navigate('/student/results');
  };

  const handleAddPracticeNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!practiceInput.trim() || !currentPrompt) return;
    setStudentNotes((prev) => [
      ...prev,
      {
        id: `note-${Date.now()}`,
        speaker: 'Student Practice Note',
        categoryTag: currentPrompt.category,
        text: practiceInput.trim(),
      },
    ]);
    setPracticeInput('');
  };

  const categoryColor = (cat: 'WHY' | 'WHAT-IF' | 'EXPLAIN') => {
    if (cat === 'WHY') return 'text-indigo-300 border-indigo-500/35 bg-indigo-500/12';
    if (cat === 'WHAT-IF') return 'text-blue-300 border-blue-500/35 bg-blue-500/12';
    return 'text-violet-300 border-violet-500/35 bg-violet-500/12';
  };

  return (
    <div className="min-h-screen bg-[#060A14] text-slate-100 flex flex-col">
      {/* Top Bar */}
      <header className="border-b border-slate-800/80 bg-[#080D1A]/95 px-4 py-3 sm:px-6">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <Link
              to="/student"
              onClick={() => stopAllTracks()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0B1120] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-white whitespace-nowrap"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Workspace</span>
            </Link>
            <BodhaLogo />
            <span className="hidden text-xs text-slate-400 md:inline truncate">
              {activeTask?.subject} · {activeTask?.title}
            </span>
          </div>

          {/* Connection Status & Session Progress */}
          <div className="flex flex-wrap items-center gap-4">
            {/* Honest Backend/Voice Status — Never fakes live AI */}
            <div className="inline-flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-200">
              <WifiOff className="h-3.5 w-3.5 shrink-0 text-amber-300" aria-hidden="true" />
              <span className="whitespace-nowrap">
                Voice AI Engine Offline (UI Preview · FastAPI Pending)
              </span>
            </div>

            {/* Session Progress Indicator */}
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <span className="font-mono-num font-semibold text-indigo-300">
                Stage {activeStepIndex + 1} / {tutorPrompts.length}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Laptop-Optimized Room Grid */}
      <main className="mx-auto grid w-full max-w-[1440px] flex-1 gap-5 p-4 sm:p-6 lg:grid-cols-12">
        {/* Left Zone (7 cols): Large Student Camera + AI Tutor Panel + Media Controls */}
        <section className="flex flex-col gap-4 lg:col-span-7">
          {/* Primary Video Stage */}
          <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-slate-800 bg-[#0B1120]">
            {/* Student Local Camera Video Element */}
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className={`h-full w-full object-cover ${
                hasStream && cameraEnabled ? 'block' : 'hidden'
              }`}
            />

            {/* Camera Off / Permission Request / Permission Denied Overlay */}
            {(!hasStream || !cameraEnabled) && (
              <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-700 bg-[#060A14] text-slate-300">
                  <VideoOff className="h-6 w-6" aria-hidden="true" />
                </div>

                {permissionState === 'denied' || permissionState === 'unsupported' ? (
                  <div className="mt-4 max-w-md space-y-3">
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-300">
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Camera / Microphone Unavailable</span>
                    </div>
                    <p className="text-xs leading-relaxed text-slate-300">
                      {errorMessage}
                    </p>
                    <button
                      type="button"
                      onClick={() => void requestMediaAccess()}
                      className="rounded-lg border border-slate-700 bg-[#060A14] px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-indigo-500"
                    >
                      Retry Media Permission
                    </button>
                  </div>
                ) : hasStream && !cameraEnabled ? (
                  <div className="mt-4 space-y-2">
                    <p className="text-sm font-medium text-slate-200">
                      Camera is paused
                    </p>
                    <p className="text-xs text-slate-400">
                      Use the camera control below whenever you want to turn video back
                      on.
                    </p>
                  </div>
                ) : (
                  <div className="mt-4 max-w-md space-y-3">
                    <p className="font-display text-base font-semibold text-slate-100">
                      Student Camera Preview
                    </p>
                    <p className="text-xs leading-relaxed text-slate-400">
                      Grant browser camera and microphone access to preview your local
                      hardware controls. No video or audio is recorded or analyzed in this
                      frontend preview.
                    </p>
                    <button
                      type="button"
                      onClick={() => void requestMediaAccess()}
                      disabled={permissionState === 'requesting'}
                      className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-500 disabled:opacity-60"
                    >
                      <Video className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>
                        {permissionState === 'requesting'
                          ? 'Requesting Browser Access...'
                          : 'Enable Camera & Microphone'}
                      </span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Local Speaker Label (bottom-left) */}
            <div className="pointer-events-none absolute bottom-3 left-3 rounded-lg border border-slate-700/80 bg-[#060A14]/85 px-3 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-sm">
              <span>
                {user?.role === 'student' ? user.displayName : 'Learner 01 (Local Preview)'}
              </span>
              <span className="text-slate-500" aria-hidden="true"> · </span>
              <span className={micEnabled ? 'text-emerald-300' : 'text-slate-400'}>
                {micEnabled ? 'Mic On' : 'Mic Muted'}
              </span>
            </div>

            {/* AI Tutor Picture-in-Picture Panel (top-right) */}
            <div className="absolute right-3 top-3 flex items-center gap-3 rounded-xl border border-slate-700/80 bg-[#060A14]/90 p-2.5 backdrop-blur-md">
              <div className="h-12 w-12 overflow-hidden rounded-lg border border-indigo-500/30 bg-[#0B1120] shrink-0">
                <SafeImage
                  src="/src/assets/images/tutor_avatar_bodha_1796288642907.jpg"
                  alt="BODHA AI Tutor emblem"
                  fallbackTitle="AI Tutor"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="pr-1">
                <p className="font-display text-xs font-semibold text-slate-100">
                  BODHA Tutor
                </p>
                <p className="text-[11px] text-slate-400">
                  Preview Avatar · Audio Offline
                </p>
              </div>
            </div>
          </div>

          {/* Media & Session Control Dock + Privacy Note */}
          <div className="flex flex-col gap-3 rounded-xl border border-slate-800/80 bg-[#0B1120] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={toggleMic}
                className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-semibold transition-colors ${
                  micEnabled
                    ? 'border-slate-700 bg-[#060A14] text-slate-100 hover:border-indigo-500/60'
                    : 'border-rose-500/40 bg-rose-500/12 text-rose-200 hover:bg-rose-500/20'
                }`}
              >
                {micEnabled ? (
                  <Mic className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                ) : (
                  <MicOff className="h-4 w-4 text-rose-300" aria-hidden="true" />
                )}
                <span>{micEnabled ? 'Mute Mic' : 'Enable Mic'}</span>
              </button>

              <button
                type="button"
                onClick={toggleCamera}
                className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-semibold transition-colors ${
                  cameraEnabled
                    ? 'border-slate-700 bg-[#060A14] text-slate-100 hover:border-indigo-500/60'
                    : 'border-rose-500/40 bg-rose-500/12 text-rose-200 hover:bg-rose-500/20'
                }`}
              >
                {cameraEnabled ? (
                  <Video className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                ) : (
                  <VideoOff className="h-4 w-4 text-rose-300" aria-hidden="true" />
                )}
                <span>{cameraEnabled ? 'Stop Camera' : 'Enable Camera'}</span>
              </button>

              <span className="inline-flex items-center gap-1.5 px-2 text-xs text-slate-400">
                {permissionState === 'granted' ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    <span>Browser media ready</span>
                  </>
                ) : (
                  <>
                    <EyeOff className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                    <span>Zero surveillance or tracking</span>
                  </>
                )}
              </span>
            </div>

            <button
              type="button"
              onClick={handleEndSession}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-rose-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-rose-500 whitespace-nowrap shrink-0"
            >
              <PhoneOff className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>End Session</span>
            </button>
          </div>
        </section>

        {/* Right Zone (5 cols): Question Category Stepper, Active Prompt & Transcript Preview */}
        <section className="flex flex-col gap-4 lg:col-span-5">
          {/* 3 Question Category Selector + Progress Bar */}
          <div className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-5">
            <div className="flex items-center justify-between gap-2">
              <h1 className="font-display text-sm font-semibold text-slate-100">
                Concept Assessment Sequence
              </h1>
              <span className="font-mono-num text-xs text-slate-400">
                {activeStepIndex + 1} of {tutorPrompts.length}
              </span>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2">
              {tutorPrompts.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveStepIndex(idx)}
                  className={`rounded-lg border px-3 py-2 text-left transition-colors ${
                    activeStepIndex === idx
                      ? 'border-indigo-500 bg-indigo-500/15 text-slate-50'
                      : 'border-slate-800 bg-[#060A14] text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  <p className="font-mono-num text-[11px] font-semibold">
                    0{idx + 1} · {item.category}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] opacity-85">
                    {item.targetConcept}
                  </p>
                </button>
              ))}
            </div>

            {/* Active Assessment Question Card */}
            {currentPrompt && (
              <div className="mt-4 rounded-xl border border-slate-800 bg-[#060A14] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`rounded-md border px-2 py-0.5 font-mono-num text-[11px] font-semibold ${categoryColor(
                      currentPrompt.category,
                    )}`}
                  >
                    {currentPrompt.category}
                  </span>
                  <span className="text-xs text-slate-400">
                    Concept: {currentPrompt.targetConcept}
                  </span>
                </div>

                <p className="mt-2.5 text-xs font-medium text-indigo-300">
                  {currentPrompt.categoryLabel}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-100">
                  {currentPrompt.prompt}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3">
                  <button
                    type="button"
                    disabled={activeStepIndex === 0}
                    onClick={() => setActiveStepIndex((i) => Math.max(0, i - 1))}
                    className="text-xs font-medium text-slate-400 hover:text-slate-100 disabled:opacity-40"
                  >
                    Previous Prompt
                  </button>
                  <button
                    type="button"
                    disabled={activeStepIndex >= tutorPrompts.length - 1}
                    onClick={() =>
                      setActiveStepIndex((i) =>
                        Math.min(tutorPrompts.length - 1, i + 1),
                      )
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-300 hover:text-indigo-200 disabled:opacity-40"
                  >
                    <span>Next Prompt</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Conversation Transcript Area (Honest Frontend Preview) */}
          <div className="flex flex-1 flex-col justify-between rounded-xl border border-slate-800/80 bg-[#0B1120] p-5">
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                <h2 className="font-display text-sm font-semibold text-slate-100">
                  Live Conversation Transcript
                </h2>
                <span className="text-[11px] text-slate-400">
                  Awaiting FastAPI Voice Stream
                </span>
              </div>

              <div className="mt-4 max-h-[240px] space-y-3 overflow-y-auto pr-1">
                {currentPrompt && (
                  <div className="rounded-lg border border-indigo-500/20 bg-[#060A14] p-3">
                    <p className="text-[11px] font-semibold text-indigo-300">
                      Tutor Prompt · {currentPrompt.category}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-200">
                      {currentPrompt.prompt}
                    </p>
                  </div>
                )}

                {studentNotes.length === 0 ? (
                  <p className="rounded-lg border border-dashed border-slate-800 p-3 text-xs leading-relaxed text-slate-400">
                    Real-time speech transcription and AI voice responses will appear here
                    once connected to the Python FastAPI backend. You can optionally jot
                    a practice explanation below to preview transcript layout.
                  </p>
                ) : (
                  studentNotes.map((note) => (
                    <div
                      key={note.id}
                      className="rounded-lg border border-slate-800 bg-slate-900/60 p-3"
                    >
                      <p className="text-[11px] font-semibold text-blue-300">
                        {note.speaker} · {note.categoryTag}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-200">
                        {note.text}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>

            <form
              onSubmit={handleAddPracticeNote}
              className="mt-4 flex items-center gap-2 border-t border-slate-800/80 pt-3"
            >
              <input
                type="text"
                value={practiceInput}
                onChange={(e) => setPracticeInput(e.target.value)}
                placeholder="Draft a practice explanation note..."
                aria-label="Draft a practice explanation note"
                className="flex-1 rounded-lg border border-slate-800 bg-[#060A14] px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-500 shrink-0"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Log Note</span>
              </button>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}
