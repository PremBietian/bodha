import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Save, Send, ShieldCheck, Video } from 'lucide-react';
import { useBodha } from '../../context/BodhaContext';

export function HomeworkSubmission() {
  const { assignmentId } = useParams<{ assignmentId: string }>();
  const { tasks, submissions, saveHomeworkDraft, submitHomework } = useBodha();

  const task = useMemo(
    () => tasks.find((t) => t.id === assignmentId) ?? tasks[0],
    [tasks, assignmentId],
  );

  const existingSubmission = useMemo(
    () => submissions.find((s) => s.taskId === task?.id),
    [submissions, task],
  );

  const [answer, setAnswer] = useState(existingSubmission?.writtenAnswer ?? '');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setAnswer(existingSubmission?.writtenAnswer ?? '');
  }, [existingSubmission]);

  if (!task) {
    return (
      <div className="rounded-xl border border-slate-800 bg-[#0B1120] p-8 text-center">
        <p className="text-sm text-slate-300">Assignment not found.</p>
        <Link to="/student/assignments" className="mt-3 inline-block text-xs text-indigo-300">
          Return to My Assignments
        </Link>
      </div>
    );
  }

  const wordCount = answer.trim() ? answer.trim().split(/\s+/).length : 0;

  const handleSaveDraft = () => {
    setError(null);
    saveHomeworkDraft(task.id, answer);
    setFeedback('Work saved locally in your browser preview session.');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (answer.trim().length < 20) {
      setError(
        'Please write at least a brief explanation (20+ characters) before submitting your homework.',
      );
      return;
    }
    submitHomework(task.id, answer);
    setFeedback(
      'Homework submitted. You are ready to explain your understanding in the Live AI Tutor Room.',
    );
  };

  const isSubmitted =
    existingSubmission?.status === 'submitted' ||
    existingSubmission?.status === 'assessed';

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <Link
          to="/student/assignments"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-slate-100"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to My Assignments</span>
        </Link>

        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <span className="font-medium text-indigo-300">{task.subject}</span>
          <span aria-hidden="true">·</span>
          <span>{task.topic}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-num">Due {task.dueDate}</span>
        </div>

        <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
          {task.title}
        </h1>
      </div>

      {/* Required Responsible AI Notice */}
      <div className="flex items-start gap-3 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-5 py-4">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-indigo-300" aria-hidden="true" />
        <p className="text-sm font-medium leading-relaxed text-indigo-100">
          Your submitted answer is a starting point for understanding your learning. BODHA
          does not judge you for using AI tools.
        </p>
      </div>

      {/* Teacher Question & Assignment Instructions */}
      <section className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-6 space-y-4">
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Teacher&apos;s Question
          </h2>
          <p className="mt-2 text-base leading-relaxed text-slate-100">
            {task.question}
          </p>
        </div>

        <div className="border-t border-slate-800/80 pt-4">
          <h3 className="text-xs font-semibold text-slate-300">Assignment Instructions</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
            {task.instructions}
          </p>
        </div>

        <div className="border-t border-slate-800/80 pt-4">
          <h3 className="text-xs font-semibold text-slate-300">
            Concepts Explored in Follow-up Dialogue
          </h3>
          <p className="mt-1.5 text-xs text-indigo-300">
            {task.keyConcepts.join(' · ')}
          </p>
        </div>
      </section>

      {/* Written Answer Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-6 space-y-4"
        noValidate
      >
        <div className="flex items-center justify-between gap-4">
          <label
            htmlFor="homework-answer"
            className="text-sm font-semibold text-slate-100"
          >
            Your Written Answer
          </label>
          <span className="font-mono-num text-xs text-slate-400">
            {wordCount} words
          </span>
        </div>

        <textarea
          id="homework-answer"
          rows={9}
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Write your derivation, reasoning, or structured answer here..."
          className="w-full rounded-xl border border-slate-800 bg-[#060A14] p-4 text-sm leading-relaxed text-slate-100 placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
        />

        {error && (
          <p className="text-xs font-medium text-rose-400" role="alert">
            {error}
          </p>
        )}

        {feedback && (
          <div
            className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs font-medium text-emerald-200"
            role="status"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
            <span>{feedback}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
          <button
            type="button"
            onClick={handleSaveDraft}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#060A14] px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-500"
          >
            <Save className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Save Work</span>
          </button>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-500"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isSubmitted ? 'Update Submission' : 'Submit Homework'}</span>
            </button>

            <Link
              to={`/student/tutor/${task.id}`}
              className="inline-flex items-center gap-2 rounded-lg border border-blue-500/40 bg-blue-500/10 px-4 py-2.5 text-xs font-semibold text-blue-200 transition-colors hover:bg-blue-500/20"
            >
              <Video className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Enter AI Tutor Room</span>
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
}
