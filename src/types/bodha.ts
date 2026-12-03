export type UserRole = 'teacher' | 'student';

export type ScoreValue = 0 | 1 | 2 | 3;

export type TutorQuestionCategory = 'WHY' | 'WHAT-IF' | 'EXPLAIN';

export interface DemoUser {
  role: UserRole;
  displayName: string;
  identifier: string;
  cohortOrDepartment: string;
}

export interface LearningTask {
  id: string;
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
  createdAt: string;
  isDemoData: boolean;
}

export interface HomeworkSubmission {
  id: string;
  taskId: string;
  studentId: string;
  writtenAnswer: string;
  status: 'not_started' | 'draft' | 'submitted' | 'assessed';
  savedAt?: string;
  submittedAt?: string;
}

export interface ConceptAssessment {
  id: string;
  conceptName: string;
  score: ScoreValue;
  demoReasoning: string;
  identifiedMisconception: string | null;
  gentleHint: string;
  teacherOverrideScore?: ScoreValue;
  teacherOverrideNote?: string;
  overriddenAt?: string;
}

export interface AssessmentReport {
  id: string;
  taskId: string;
  taskTitle: string;
  subject: string;
  topic: string;
  studentId: string;
  studentLabel: string;
  completedAt: string;
  overallMasteryPercent: number;
  needsSupport: boolean;
  conceptResults: ConceptAssessment[];
  isDemoData: boolean;
}

export interface LearnerProgressRecord {
  id: string;
  learnerLabel: string;
  cohort: string;
  averageMastery: number;
  completedAssessments: number;
  pendingTasks: number;
  supportNeeded: boolean;
  supportFocus?: string;
  conceptScores: Record<string, ScoreValue>;
  isDemoData: boolean;
}

export interface MisconceptionSummary {
  id: string;
  concept: string;
  subject: string;
  misconception: string;
  affectedLearnersCount: number;
  recommendedIntervention: string;
}

export interface TutorPromptItem {
  id: string;
  category: TutorQuestionCategory;
  categoryLabel: string;
  prompt: string;
  targetConcept: string;
}

export interface CohortTrendPoint {
  week: string;
  averageMastery: number;
  assessmentsCompleted: number;
}
