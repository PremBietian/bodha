import React, { createContext, useContext, useMemo, useState } from 'react';
import {
  bodhaService,
  type CreateTaskPayload,
  type TeacherOverridePayload,
} from '../services/bodhaService';
import type {
  AssessmentReport,
  CohortTrendPoint,
  DemoUser,
  HomeworkSubmission,
  LearnerProgressRecord,
  LearningTask,
  MisconceptionSummary,
  UserRole,
} from '../types/bodha';
import { computeMasteryPercent } from '../utils/scoring';

interface BodhaContextValue {
  user: DemoUser | null;
  loginAsRole: (role: UserRole, displayName?: string, identifier?: string) => void;
  logout: () => void;
  tasks: LearningTask[];
  createTask: (payload: CreateTaskPayload) => LearningTask;
  toggleTaskPublish: (taskId: string) => void;
  submissions: HomeworkSubmission[];
  saveHomeworkDraft: (taskId: string, writtenAnswer: string) => void;
  submitHomework: (taskId: string, writtenAnswer: string) => void;
  learners: LearnerProgressRecord[];
  assessments: AssessmentReport[];
  applyTeacherOverride: (payload: TeacherOverridePayload) => void;
  cohortTrend: CohortTrendPoint[];
  misconceptions: MisconceptionSummary[];
  resetDemoState: () => void;
}

const BodhaContext = createContext<BodhaContextValue | undefined>(undefined);

export function BodhaProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(null);
  const [tasks, setTasks] = useState<LearningTask[]>(() => bodhaService.getInitialTasks());
  const [submissions, setSubmissions] = useState<HomeworkSubmission[]>(() =>
    bodhaService.getInitialSubmissions(),
  );
  const [learners, setLearners] = useState<LearnerProgressRecord[]>(() =>
    bodhaService.getInitialLearners(),
  );
  const [assessments, setAssessments] = useState<AssessmentReport[]>(() =>
    bodhaService.getInitialAssessments(),
  );

  const cohortTrend = useMemo(() => bodhaService.getCohortTrend(), []);
  const misconceptions = useMemo(() => bodhaService.getMisconceptions(), []);

  const loginAsRole = (role: UserRole, displayName?: string, identifier?: string) => {
    const cleanName = displayName?.trim();
    const cleanId = identifier?.trim();
    if (role === 'teacher') {
      setUser({
        role: 'teacher',
        displayName: cleanName || 'Instructor (Demo Session)',
        identifier: cleanId || 'instructor@institution.edu',
        cohortOrDepartment: 'STEM Faculty · Cohort A & B',
      });
    } else {
      setUser({
        role: 'student',
        displayName: cleanName || 'Learner 01 (Demo Session)',
        identifier: cleanId || 'learner-01@institution.edu',
        cohortOrDepartment: 'Cohort A · Fall Term',
      });
    }
  };

  const logout = () => {
    setUser(null);
  };

  const createTask = (payload: CreateTaskPayload): LearningTask => {
    const created = bodhaService.createLocalTask(payload);
    setTasks((prev) => [created, ...prev]);
    return created;
  };

  const toggleTaskPublish = (taskId: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? { ...task, status: task.status === 'published' ? 'draft' : 'published' }
          : task,
      ),
    );
  };

  const saveHomeworkDraft = (taskId: string, writtenAnswer: string) => {
    const now = new Date().toISOString();
    setSubmissions((prev) => {
      const exists = prev.find((s) => s.taskId === taskId);
      if (exists) {
        return prev.map((s) =>
          s.taskId === taskId
            ? {
                ...s,
                writtenAnswer,
                status: s.status === 'assessed' ? 'assessed' : 'draft',
                savedAt: now,
              }
            : s,
        );
      }
      return [
        ...prev,
        {
          id: `sub-${Date.now()}`,
          taskId,
          studentId: 'demo-student-active',
          writtenAnswer,
          status: 'draft',
          savedAt: now,
        },
      ];
    });
  };

  const submitHomework = (taskId: string, writtenAnswer: string) => {
    const now = new Date().toISOString();
    setSubmissions((prev) => {
      const exists = prev.find((s) => s.taskId === taskId);
      if (exists) {
        return prev.map((s) =>
          s.taskId === taskId
            ? { ...s, writtenAnswer, status: 'submitted', savedAt: now, submittedAt: now }
            : s,
        );
      }
      return [
        ...prev,
        {
          id: `sub-${Date.now()}`,
          taskId,
          studentId: 'demo-student-active',
          writtenAnswer,
          status: 'submitted',
          savedAt: now,
          submittedAt: now,
        },
      ];
    });
  };

  const applyTeacherOverride = ({
    assessmentId,
    conceptId,
    overrideScore,
    overrideNote,
  }: TeacherOverridePayload) => {
    const now = new Date().toISOString().slice(0, 10);
    setAssessments((prev) =>
      prev.map((report) => {
        if (report.id !== assessmentId) return report;
        const updatedConcepts = report.conceptResults.map((concept) =>
          concept.id === conceptId
            ? {
                ...concept,
                teacherOverrideScore: overrideScore,
                teacherOverrideNote: overrideNote.trim() || undefined,
                overriddenAt: now,
              }
            : concept,
        );
        const effectiveScores = updatedConcepts.map(
          (c) => c.teacherOverrideScore ?? c.score,
        );
        const newMastery = computeMasteryPercent(effectiveScores);
        return {
          ...report,
          conceptResults: updatedConcepts,
          overallMasteryPercent: newMastery,
          needsSupport: effectiveScores.some((s) => s === 0) || newMastery < 50,
        };
      }),
    );
  };

  const resetDemoState = () => {
    setTasks(bodhaService.getInitialTasks());
    setSubmissions(bodhaService.getInitialSubmissions());
    setLearners(bodhaService.getInitialLearners());
    setAssessments(bodhaService.getInitialAssessments());
  };

  const value: BodhaContextValue = {
    user,
    loginAsRole,
    logout,
    tasks,
    createTask,
    toggleTaskPublish,
    submissions,
    saveHomeworkDraft,
    submitHomework,
    learners,
    assessments,
    applyTeacherOverride,
    cohortTrend,
    misconceptions,
    resetDemoState,
  };

  return <BodhaContext.Provider value={value}>{children}</BodhaContext.Provider>;
}

export function useBodha() {
  const ctx = useContext(BodhaContext);
  if (!ctx) {
    throw new Error('useBodha must be used within a BodhaProvider');
  }
  return ctx;
}
