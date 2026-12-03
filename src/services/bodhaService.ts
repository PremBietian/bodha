import type {
  AssessmentReport,
  CohortTrendPoint,
  HomeworkSubmission,
  LearnerProgressRecord,
  LearningTask,
  MisconceptionSummary,
  ScoreValue,
} from '../types/bodha';
import {
  DEMO_ASSESSMENTS,
  DEMO_COHORT_TREND,
  DEMO_LEARNERS,
  DEMO_MISCONCEPTIONS,
  DEMO_SUBMISSIONS,
  DEMO_TASKS,
} from '../data/demoData';

/**
 * BODHA Service Layer
 *
 * Architectural boundary prepared for future Python FastAPI + SQLite integration.
 * Currently operates strictly on local demonstration preview state.
 * No live network calls, fake endpoints, or external backend dependencies are invoked.
 */
export interface CreateTaskPayload {
  subject: string;
  topic: string;
  title: string;
  question: string;
  instructions: string;
  keyConcepts: string[];
  expectedOutcomes: string;
  rubric: string;
  status: 'published' | 'draft';
  dueDate: string;
}

export interface TeacherOverridePayload {
  assessmentId: string;
  conceptId: string;
  overrideScore: ScoreValue;
  overrideNote: string;
}

export const bodhaService = {
  /**
   * Future FastAPI integration point: GET tasks for instructor or student cohort.
   */
  getInitialTasks(): LearningTask[] {
    return DEMO_TASKS;
  },

  /**
   * Future FastAPI integration point: GET submissions for current student session.
   */
  getInitialSubmissions(): HomeworkSubmission[] {
    return DEMO_SUBMISSIONS;
  },

  /**
   * Future FastAPI integration point: GET learner cohort summaries.
   */
  getInitialLearners(): LearnerProgressRecord[] {
    return DEMO_LEARNERS;
  },

  /**
   * Future FastAPI integration point: GET concept-level assessment reports.
   */
  getInitialAssessments(): AssessmentReport[] {
    return DEMO_ASSESSMENTS;
  },

  /**
   * Future FastAPI integration point: GET cohort mastery trend series.
   */
  getCohortTrend(): CohortTrendPoint[] {
    return DEMO_COHORT_TREND;
  },

  /**
   * Future FastAPI integration point: GET aggregated common misconceptions.
   */
  getMisconceptions(): MisconceptionSummary[] {
    return DEMO_MISCONCEPTIONS;
  },

  /**
   * Local demonstration builder for creating a LearningTask prior to FastAPI POST wiring.
   */
  createLocalTask(payload: CreateTaskPayload): LearningTask {
    return {
      id: `task-${Date.now()}`,
      subject: payload.subject.trim(),
      topic: payload.topic.trim(),
      title: payload.title.trim(),
      question: payload.question.trim(),
      instructions: payload.instructions.trim(),
      keyConcepts: payload.keyConcepts.map((c) => c.trim()).filter(Boolean),
      expectedOutcomes: payload.expectedOutcomes.trim(),
      rubric: payload.rubric.trim(),
      status: payload.status,
      dueDate: payload.dueDate || '2026-12-20',
      createdAt: new Date().toISOString().slice(0, 10),
      isDemoData: true,
    };
  },
};
