import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Plus, Trash2 } from 'lucide-react';
import { useBodha } from '../../context/BodhaContext';

export function CreateTask() {
  const { createTask } = useBodha();
  const navigate = useNavigate();

  const [subject, setSubject] = useState('');
  const [topic, setTopic] = useState('');
  const [title, setTitle] = useState('');
  const [question, setQuestion] = useState('');
  const [instructions, setInstructions] = useState(
    'Explain your reasoning clearly. You may use external study aids or AI tools while preparing your draft—your follow-up conversation will explore the concepts behind your answer.',
  );
  const [keyConcepts, setKeyConcepts] = useState<string[]>(['', '']);
  const [expectedOutcomes, setExpectedOutcomes] = useState('');
  const [rubric, setRubric] = useState(
    '0: No understanding shown · 1: Repeats rule without explaining · 2: Correctly explains reasoning · 3: Applies concept to a new situation and explains it',
  );
  const [dueDate, setDueDate] = useState('2026-12-20');
  const [errors, setErrors] = useState<string[]>([]);
  const [savedFeedback, setSavedFeedback] = useState<string | null>(null);

  const handleConceptChange = (index: number, value: string) => {
    setKeyConcepts((prev) => prev.map((c, idx) => (idx === index ? value : c)));
  };

  const handleAddConcept = () => {
    if (keyConcepts.length >= 6) return;
    setKeyConcepts((prev) => [...prev, '']);
  };

  const handleRemoveConcept = (index: number) => {
    if (keyConcepts.length <= 2) return;
    setKeyConcepts((prev) => prev.filter((_, idx) => idx !== index));
  };

  const validateForm = (): string[] => {
    const issues: string[] = [];
    if (!subject.trim()) issues.push('Subject is required.');
    if (!topic.trim()) issues.push('Topic is required.');
    if (!title.trim()) issues.push('Assignment title is required.');
    if (!question.trim()) issues.push('Assignment question is required.');
    const nonEmptyConcepts = keyConcepts.map((c) => c.trim()).filter(Boolean);
    if (nonEmptyConcepts.length < 2) {
      issues.push('Please provide at least two key concepts to assess.');
    }
    if (!expectedOutcomes.trim()) {
      issues.push('Expected learning outcomes are required.');
    }
    if (!rubric.trim()) {
      issues.push('Assessment rubric is required.');
    }
    return issues;
  };

  const handleSubmit = (status: 'draft' | 'published') => {
    const validationErrors = validateForm();
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors([]);
    createTask({
      subject,
      topic,
      title,
      question,
      instructions,
      keyConcepts,
      expectedOutcomes,
      rubric,
      status,
      dueDate,
    });

    setSavedFeedback(
      status === 'published'
        ? 'Learning task published to demonstration cohort.'
        : 'Learning task saved as draft.',
    );

    setTimeout(() => {
      navigate('/teacher/tasks');
    }, 650);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            to="/teacher/tasks"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-slate-100"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Learning Tasks</span>
          </Link>
          <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-50">
            Create Learning Task
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Define the core concepts and rubric criteria BODHA will use to guide student
            tutor conversations.
          </p>
        </div>
      </div>

      {errors.length > 0 && (
        <div
          className="rounded-xl border border-rose-500/35 bg-rose-500/10 p-4 text-xs text-rose-200"
          role="alert"
        >
          <p className="font-semibold">Please resolve the following before continuing:</p>
          <ul className="mt-1.5 list-disc space-y-1 pl-4">
            {errors.map((err) => (
              <li key={err}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      {savedFeedback && (
        <div
          className="flex items-center gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-sm font-medium text-emerald-200"
          role="status"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
          <span>{savedFeedback}</span>
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit('published');
        }}
        className="space-y-6 rounded-xl border border-slate-800/80 bg-[#0B1120] p-6 sm:p-8"
        noValidate
      >
        <div className="grid gap-5 sm:grid-cols-3">
          <div>
            <label htmlFor="task-subject" className="block text-xs font-medium text-slate-300">
              Subject
            </label>
            <input
              id="task-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Physics, Computer Science"
              className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#060A14] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="task-topic" className="block text-xs font-medium text-slate-300">
              Topic
            </label>
            <input
              id="task-topic"
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Electromagnetic Induction"
              className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#060A14] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="task-due" className="block text-xs font-medium text-slate-300">
              Target Due Date
            </label>
            <input
              id="task-due"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#060A14] px-3.5 py-2.5 text-sm text-slate-100 focus:border-indigo-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="task-title" className="block text-xs font-medium text-slate-300">
            Assignment Title
          </label>
          <input
            id="task-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Lenz's Law & Energy Conservation in Moving Loops"
            className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#060A14] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="task-question" className="block text-xs font-medium text-slate-300">
            Homework Question
          </label>
          <textarea
            id="task-question"
            rows={4}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Write the problem prompt students will solve before entering the AI Tutor Room..."
            className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#060A14] px-3.5 py-2.5 text-sm leading-relaxed text-slate-100 placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="task-instructions" className="block text-xs font-medium text-slate-300">
            Student Instructions
          </label>
          <textarea
            id="task-instructions"
            rows={2}
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#060A14] px-3.5 py-2.5 text-sm leading-relaxed text-slate-100 placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        {/* Dynamic Key Concepts */}
        <div className="border-t border-slate-800/80 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-slate-100">
                Key Concepts (2 to 6 concepts)
              </h2>
              <p className="text-xs text-slate-400">
                Each concept receives an independent 0–3 mastery score after the tutor
                dialogue.
              </p>
            </div>
            <button
              type="button"
              onClick={handleAddConcept}
              disabled={keyConcepts.length >= 6}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#060A14] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-indigo-500/60 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add Concept</span>
            </button>
          </div>

          <div className="mt-4 space-y-3">
            {keyConcepts.map((concept, idx) => (
              <div key={idx} className="flex items-center gap-2.5">
                <span className="font-mono-num w-6 text-xs text-slate-500">
                  0{idx + 1}
                </span>
                <input
                  type="text"
                  value={concept}
                  onChange={(e) => handleConceptChange(idx, e.target.value)}
                  placeholder={`Key Concept ${idx + 1} (e.g. Magnetic Flux Change)`}
                  aria-label={`Key Concept ${idx + 1}`}
                  className="flex-1 rounded-lg border border-slate-800 bg-[#060A14] px-3.5 py-2 text-sm text-slate-100 placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleRemoveConcept(idx)}
                  disabled={keyConcepts.length <= 2}
                  className="rounded-lg border border-slate-800 bg-[#060A14] p-2 text-slate-400 transition-colors hover:border-rose-500/50 hover:text-rose-300 disabled:cursor-not-allowed disabled:opacity-35"
                  aria-label={`Remove concept ${idx + 1}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="task-outcomes" className="block text-xs font-medium text-slate-300">
            Expected Learning Outcomes
          </label>
          <textarea
            id="task-outcomes"
            rows={3}
            value={expectedOutcomes}
            onChange={(e) => setExpectedOutcomes(e.target.value)}
            placeholder="Describe what genuine understanding looks like when a student explains this task..."
            className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#060A14] px-3.5 py-2.5 text-sm leading-relaxed text-slate-100 placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="task-rubric" className="block text-xs font-medium text-slate-300">
            Assessment Rubric (0–3 Scale Guidance)
          </label>
          <textarea
            id="task-rubric"
            rows={3}
            value={rubric}
            onChange={(e) => setRubric(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#060A14] px-3.5 py-2.5 text-sm leading-relaxed text-slate-100 placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-800/80 pt-5">
          <button
            type="button"
            onClick={() => handleSubmit('draft')}
            className="rounded-lg border border-slate-700 bg-[#060A14] px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-500"
          >
            Save as Draft
          </button>
          <button
            type="submit"
            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-500"
          >
            Publish Task
          </button>
        </div>
      </form>
    </div>
  );
}
