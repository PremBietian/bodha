import type {
  AssessmentReport,
  CohortTrendPoint,
  HomeworkSubmission,
  LearnerProgressRecord,
  LearningTask,
  MisconceptionSummary,
  TutorPromptItem,
} from '../types/bodha';

export const DEMO_TASKS: LearningTask[] = [
  {
    id: 'task-physics-thermo',
    subject: 'Physics',
    topic: 'Thermodynamics & Ideal Gas Law',
    title: 'Isothermal vs. Adiabatic Expansion Analysis',
    question:
      'A cylinder fitted with a frictionless piston contains 2 moles of an ideal monatomic gas at 300 K. Compare the final temperature and work done when the gas expands to twice its volume isothermally versus adiabatically.',
    instructions:
      'Write a clear derivation or structured explanation comparing both processes. You are welcome to consult AI tools while drafting your solution—during your BODHA session, the tutor will ask why each thermodynamic constraint behaves the way it does.',
    keyConcepts: [
      'First Law of Thermodynamics',
      'Heat Exchange vs. Internal Energy',
      'PV Work Area Interpretation',
    ],
    expectedOutcomes:
      'Distinguish between constant-temperature heat transfer and zero-heat-transfer energy conservation, and explain why adiabatic expansion cools the gas.',
    rubric:
      'Score 0: No conceptual link. Score 1: Recites PV=nRT or Q=0 without linking to internal energy. Score 2: Explains energy balance ΔU = Q - W clearly. Score 3: Predicts behavior under new constraints (e.g., diatomic gas or rapid compression).',
    status: 'published',
    dueDate: '2026-12-10',
    createdAt: '2026-11-28',
    isDemoData: true,
  },
  {
    id: 'task-cs-recursion',
    subject: 'Computer Science',
    topic: 'Algorithms & Dynamic Programming',
    title: 'Memoization vs. Tabulation Trade-offs',
    question:
      'Given the classic weighted interval scheduling problem, explain how overlapping subproblems allow memoization to reduce exponential recursion to polynomial time, and describe when bottom-up tabulation is preferable.',
    instructions:
      'Outline the recurrence relation and space-time trade-offs in your own words. Focus on why subproblems overlap rather than just pasting final code.',
    keyConcepts: [
      'Optimal Substructure',
      'Overlapping Subproblems',
      'Call Stack Overhead',
    ],
    expectedOutcomes:
      'Articulate why caching prevents redundant branches and identify stack overflow risks in deep recursive trees.',
    rubric:
      'Score 0: Unclear. Score 1: Defines memoization as caching without identifying overlapping states. Score 2: Traces state reuse accurately. Score 3: Evaluates memory/stack trade-offs for a modified constraint.',
    status: 'published',
    dueDate: '2026-12-12',
    createdAt: '2026-11-30',
    isDemoData: true,
  },
  {
    id: 'task-bio-osmosis',
    subject: 'Biology',
    topic: 'Cellular Transport',
    title: 'Tonicity & Plant Turgor Pressure',
    question:
      'Explain why an animal red blood cell lyses in distilled water whereas a plant root hair cell becomes turgid without bursting, referencing water potential.',
    instructions:
      'Include water potential components (solute potential and pressure potential) in your written explanation.',
    keyConcepts: [
      'Water Potential Gradient',
      'Cell Wall Pressure Potential',
      'Selectively Permeable Membrane',
    ],
    expectedOutcomes:
      'Connect structural cell wall resistance to equilibrium water potential rather than merely naming hypertonic/hypotonic terms.',
    rubric:
      'Score 0: Missing concept. Score 1: Labels hypotonic solution only. Score 2: Explains Ψ = Ψs + Ψp balance. Score 3: Applies model to wilted leaf recovery or salt-stressed soil.',
    status: 'published',
    dueDate: '2026-12-14',
    createdAt: '2026-12-01',
    isDemoData: true,
  },
  {
    id: 'task-calc-chain',
    subject: 'Mathematics',
    topic: 'Differential Calculus',
    title: 'Related Rates in Changing Conical Reservoirs',
    question:
      'Water drains from an inverted conical tank at 4 cubic meters per minute. Explain why the rate at which the water height drops increases as the water level gets lower.',
    instructions:
      'Show the geometric relationship between radius and height before differentiating with respect to time.',
    keyConcepts: [
      'Implicit Differentiation',
      'Similar Triangles Constraint',
      'Rate Sensitivity to Cross-Section',
    ],
    expectedOutcomes:
      'Explain geometrically and algebraically why a smaller surface area forces faster vertical drop for constant volume outflow.',
    rubric:
      'Score 0: No rate logic. Score 1: Applies derivative formula mechanically. Score 2: Connects dh/dt to shrinking circular area. Score 3: Compares cone vs. cylinder under same outflow.',
    status: 'draft',
    dueDate: '2026-12-18',
    createdAt: '2026-12-02',
    isDemoData: true,
  },
];

export const DEMO_SUBMISSIONS: HomeworkSubmission[] = [
  {
    id: 'sub-1',
    taskId: 'task-physics-thermo',
    studentId: 'demo-student-active',
    writtenAnswer:
      'In an isothermal expansion, temperature stays constant at 300 K, so internal energy change ΔU is zero. Because the gas does positive work W = nRT ln(2) expanding the piston, heat Q must enter from the reservoir to balance ΔU = Q - W. In an adiabatic expansion, Q = 0, so the work done by the gas comes directly from its internal energy, causing ΔU < 0 and lowering the final temperature.',
    status: 'assessed',
    savedAt: '2026-12-01T14:20:00Z',
    submittedAt: '2026-12-01T14:25:00Z',
  },
  {
    id: 'sub-2',
    taskId: 'task-cs-recursion',
    studentId: 'demo-student-active',
    writtenAnswer:
      'Memoization stores results of recursive calls in a lookup table keyed by index i so each subproblem is computed once rather than recomputed across branches. Bottom-up tabulation fills an array iteratively from base cases upward, avoiding call stack depth limits.',
    status: 'submitted',
    savedAt: '2026-12-02T10:15:00Z',
    submittedAt: '2026-12-02T10:18:00Z',
  },
  {
    id: 'sub-3',
    taskId: 'task-bio-osmosis',
    studentId: 'demo-student-active',
    writtenAnswer: '',
    status: 'not_started',
  },
];

export const DEMO_LEARNERS: LearnerProgressRecord[] = [
  {
    id: 'learner-01',
    learnerLabel: 'Learner 01 (Demo Profile)',
    cohort: 'Cohort A · Fall Term',
    averageMastery: 89,
    completedAssessments: 6,
    pendingTasks: 1,
    supportNeeded: false,
    conceptScores: {
      'First Law of Thermodynamics': 3,
      'Heat Exchange vs. Internal Energy': 3,
      'PV Work Area Interpretation': 2,
      'Optimal Substructure': 3,
      'Overlapping Subproblems': 2,
    },
    isDemoData: true,
  },
  {
    id: 'learner-02',
    learnerLabel: 'Learner 02 (Demo Profile)',
    cohort: 'Cohort A · Fall Term',
    averageMastery: 78,
    completedAssessments: 6,
    pendingTasks: 1,
    supportNeeded: false,
    conceptScores: {
      'First Law of Thermodynamics': 2,
      'Heat Exchange vs. Internal Energy': 2,
      'PV Work Area Interpretation': 3,
      'Optimal Substructure': 2,
      'Overlapping Subproblems': 2,
    },
    isDemoData: true,
  },
  {
    id: 'learner-03',
    learnerLabel: 'Learner 03 (Demo Profile)',
    cohort: 'Cohort A · Fall Term',
    averageMastery: 44,
    completedAssessments: 5,
    pendingTasks: 2,
    supportNeeded: true,
    supportFocus: 'Confuses isothermal constant temperature with zero heat flow (Q = 0).',
    conceptScores: {
      'First Law of Thermodynamics': 1,
      'Heat Exchange vs. Internal Energy': 0,
      'PV Work Area Interpretation': 2,
      'Optimal Substructure': 1,
      'Overlapping Subproblems': 2,
    },
    isDemoData: true,
  },
  {
    id: 'learner-04',
    learnerLabel: 'Learner 04 (Demo Profile)',
    cohort: 'Cohort A · Fall Term',
    averageMastery: 67,
    completedAssessments: 5,
    pendingTasks: 2,
    supportNeeded: false,
    conceptScores: {
      'First Law of Thermodynamics': 2,
      'Heat Exchange vs. Internal Energy': 2,
      'PV Work Area Interpretation': 1,
      'Optimal Substructure': 2,
      'Overlapping Subproblems': 3,
    },
    isDemoData: true,
  },
  {
    id: 'learner-05',
    learnerLabel: 'Learner 05 (Demo Profile)',
    cohort: 'Cohort B · Fall Term',
    averageMastery: 39,
    completedAssessments: 4,
    pendingTasks: 3,
    supportNeeded: true,
    supportFocus: 'Recites recursion definitions without identifying overlapping subproblem states.',
    conceptScores: {
      'First Law of Thermodynamics': 1,
      'Heat Exchange vs. Internal Energy': 1,
      'PV Work Area Interpretation': 1,
      'Optimal Substructure': 1,
      'Overlapping Subproblems': 0,
    },
    isDemoData: true,
  },
  {
    id: 'learner-06',
    learnerLabel: 'Learner 06 (Demo Profile)',
    cohort: 'Cohort B · Fall Term',
    averageMastery: 92,
    completedAssessments: 6,
    pendingTasks: 1,
    supportNeeded: false,
    conceptScores: {
      'First Law of Thermodynamics': 3,
      'Heat Exchange vs. Internal Energy': 3,
      'PV Work Area Interpretation': 3,
      'Optimal Substructure': 3,
      'Overlapping Subproblems': 2,
    },
    isDemoData: true,
  },
];

export const DEMO_ASSESSMENTS: AssessmentReport[] = [
  {
    id: 'assess-01',
    taskId: 'task-physics-thermo',
    taskTitle: 'Isothermal vs. Adiabatic Expansion Analysis',
    subject: 'Physics',
    topic: 'Thermodynamics & Ideal Gas Law',
    studentId: 'learner-01',
    studentLabel: 'Learner 01 (Demo Profile)',
    completedAt: '2026-12-01',
    overallMasteryPercent: 78,
    needsSupport: false,
    isDemoData: true,
    conceptResults: [
      {
        id: 'cr-1',
        conceptName: 'First Law of Thermodynamics',
        score: 3,
        demoReasoning:
          'Demonstration Placeholder: Student clearly connected ΔU = Q - W to microscopic kinetic energy and applied the conservation principle to predict behavior under a rapid compression scenario.',
        identifiedMisconception: null,
        gentleHint:
          'Try extending your reasoning to a polyatomic gas where rotational degrees of freedom alter the heat capacity ratio γ.',
      },
      {
        id: 'cr-2',
        conceptName: 'Heat Exchange vs. Internal Energy',
        score: 1,
        demoReasoning:
          'Demonstration Placeholder: Student correctly stated that Q = 0 during adiabatic expansion, but initially equated constant temperature in isothermal processes with zero heat transfer.',
        identifiedMisconception:
          'Assumed ΔT = 0 implies Q = 0, overlooking that work leaving the gas must be replenished by thermal energy.',
        gentleHint:
          'Think about what happens to molecular speed when a gas pushes a piston outward if no heat enters from outside.',
      },
      {
        id: 'cr-3',
        conceptName: 'PV Work Area Interpretation',
        score: 2,
        demoReasoning:
          'Demonstration Placeholder: Student accurately explained why the steeper adiabatic curve encloses less area under the P-V diagram than the isothermal curve between the same volumes.',
        identifiedMisconception: null,
        gentleHint:
          'Consider sketching how the pressure difference grows larger when V doubles versus quadruples.',
      },
    ],
  },
  {
    id: 'assess-02',
    taskId: 'task-physics-thermo',
    taskTitle: 'Isothermal vs. Adiabatic Expansion Analysis',
    subject: 'Physics',
    topic: 'Thermodynamics & Ideal Gas Law',
    studentId: 'learner-03',
    studentLabel: 'Learner 03 (Demo Profile)',
    completedAt: '2026-12-02',
    overallMasteryPercent: 33,
    needsSupport: true,
    isDemoData: true,
    conceptResults: [
      {
        id: 'cr-4',
        conceptName: 'First Law of Thermodynamics',
        score: 1,
        demoReasoning:
          'Demonstration Placeholder: Recalled the formula ΔU = Q - W accurately from submitted homework, but hesitated when explaining what each variable represents physically during expansion.',
        identifiedMisconception:
          'Treats sign conventions for work as arbitrary symbols rather than energy entering or leaving the system.',
        gentleHint:
          'Picture the gas inside the cylinder as a bank account of energy: pushing the piston spends energy outward.',
      },
      {
        id: 'cr-5',
        conceptName: 'Heat Exchange vs. Internal Energy',
        score: 0,
        demoReasoning:
          'Demonstration Placeholder: Could not distinguish isothermal heat flow from adiabatic insulation during follow-up questioning.',
        identifiedMisconception:
          'Conflates "constant temperature" with "thermally isolated system".',
        gentleHint:
          'To keep temperature steady while the gas pushes a piston, a warm water bath must keep supplying heat.',
      },
      {
        id: 'cr-6',
        conceptName: 'PV Work Area Interpretation',
        score: 2,
        demoReasoning:
          'Demonstration Placeholder: Correctly explained that area under the P-V graph equals work done by the expanding gas.',
        identifiedMisconception: null,
        gentleHint:
          'Good graphical intuition—use that area comparison to double-check your algebraic work formula.',
      },
    ],
  },
  {
    id: 'assess-03',
    taskId: 'task-cs-recursion',
    taskTitle: 'Memoization vs. Tabulation Trade-offs',
    subject: 'Computer Science',
    topic: 'Algorithms & Dynamic Programming',
    studentId: 'learner-05',
    studentLabel: 'Learner 05 (Demo Profile)',
    completedAt: '2026-12-02',
    overallMasteryPercent: 44,
    needsSupport: true,
    isDemoData: true,
    conceptResults: [
      {
        id: 'cr-7',
        conceptName: 'Optimal Substructure',
        score: 1,
        demoReasoning:
          'Demonstration Placeholder: Stated that big problems break into smaller problems, without explaining how optimal choices combine.',
        identifiedMisconception:
          'Confuses divide-and-conquer independence with dynamic programming overlapping dependency.',
        gentleHint:
          'Ask yourself whether solving interval k requires reusing the exact same earlier sub-intervals across multiple choices.',
      },
      {
        id: 'cr-8',
        conceptName: 'Overlapping Subproblems',
        score: 0,
        demoReasoning:
          'Demonstration Placeholder: Could not trace repeated function calls in a recursion tree when asked a "What-If" variation.',
        identifiedMisconception:
          'Believes memoization speeds up every recursive algorithm equally, including merge sort.',
        gentleHint:
          'Draw the first 4 levels of a binary recursion tree and circle any nodes with identical arguments.',
      },
      {
        id: 'cr-9',
        conceptName: 'Call Stack Overhead',
        score: 3,
        demoReasoning:
          'Demonstration Placeholder: Clearly contrasted heap table allocation in bottom-up iteration against stack frame limits in deep top-down recursion.',
        identifiedMisconception: null,
        gentleHint:
          'Explore rolling-array space optimization next to reduce O(n) table space down to O(1).',
      },
    ],
  },
];

export const DEMO_COHORT_TREND: CohortTrendPoint[] = [
  { week: 'Week 1', averageMastery: 58, assessmentsCompleted: 18 },
  { week: 'Week 2', averageMastery: 63, assessmentsCompleted: 24 },
  { week: 'Week 3', averageMastery: 67, assessmentsCompleted: 29 },
  { week: 'Week 4', averageMastery: 72, assessmentsCompleted: 34 },
  { week: 'Week 5', averageMastery: 75, assessmentsCompleted: 38 },
  { week: 'Week 6', averageMastery: 79, assessmentsCompleted: 42 },
];

export const DEMO_MISCONCEPTIONS: MisconceptionSummary[] = [
  {
    id: 'mis-1',
    concept: 'Heat Exchange vs. Internal Energy',
    subject: 'Physics',
    misconception: 'Equating constant temperature (ΔT = 0) with zero heat transfer (Q = 0).',
    affectedLearnersCount: 9,
    recommendedIntervention:
      'Run a 5-minute P-V work demonstration contrasting a copper reservoir vs. an insulated flask.',
  },
  {
    id: 'mis-2',
    concept: 'Overlapping Subproblems',
    subject: 'Computer Science',
    misconception: 'Assuming memoization accelerates non-overlapping divide-and-conquer algorithms.',
    affectedLearnersCount: 7,
    recommendedIntervention:
      'Compare call-tree diagrams of Merge Sort (disjoint subarrays) vs. Fibonacci / Interval Scheduling.',
  },
  {
    id: 'mis-3',
    concept: 'Water Potential Gradient',
    subject: 'Biology',
    misconception: 'Thinking plant cells stop absorbing water because their membrane becomes impermeable.',
    affectedLearnersCount: 6,
    recommendedIntervention:
      'Clarify that positive pressure potential (Ψp) balances negative solute potential (Ψs) at dynamic equilibrium.',
  },
];

export function buildTutorPromptsForTask(task: LearningTask): TutorPromptItem[] {
  const c1 = task.keyConcepts[0] ?? task.topic;
  const c2 = task.keyConcepts[1] ?? task.topic;
  const c3 = task.keyConcepts[2] ?? task.keyConcepts[0] ?? task.topic;

  return [
    {
      id: 'prompt-why',
      category: 'WHY',
      categoryLabel: 'Why did you choose this method?',
      targetConcept: c1,
      prompt: `In your submitted work for "${task.title}", you referenced ${c1}. Why did you choose that specific relationship as your starting point instead of another approach?`,
    },
    {
      id: 'prompt-what-if',
      category: 'WHAT-IF',
      categoryLabel: 'What happens if the situation changes?',
      targetConcept: c2,
      prompt: `Suppose one core boundary condition in this problem shifts unexpectedly while keeping ${c2} intact. How would your conclusion change, and which term adjusts first?`,
    },
    {
      id: 'prompt-explain',
      category: 'EXPLAIN',
      categoryLabel: 'Explain this concept in your own words.',
      targetConcept: c3,
      prompt: `Setting aside formulas and textbook phrasing, how would you explain ${c3} to a classmate who is seeing ${task.topic} for the first time?`,
    },
  ];
}
