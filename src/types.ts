export interface AchievementStandard {
  id: string;
  code: string; // e.g. [10공수1-01-01]
  title: string;
  description: string;
}

export interface UnitCategory {
  id: string;
  name: string; // e.g. I. 다항식
  description: string;
  standards: AchievementStandard[];
}

export interface MisconceptTemplate {
  id: string;
  unitId: string;
  title: string;
  exampleError: string;
  correctConcept: string;
}

export interface SampleProblem {
  id: string;
  title: string;
  unitId: string;
  standardCode: string;
  problemText: string;
  problemImageUrl?: string;
  standardSolution: string;
  studentName: string;
  studentSolutionText: string;
  studentSolutionImageUrl?: string;
  misconceptTemplateId?: string;
  summaryNote: string;
}

export interface StepAnalysis {
  stepNumber: number;
  stepTitle: string;
  standardStep: string;
  studentStep: string;
  status: 'correct' | 'error' | 'warning';
  analysisNote: string;
}

export interface MisconceptDetails {
  title: string;
  unitName: string;
  curriculumStandard: string;
  coreCause: string;
  preventionTip: string;
}

export interface EmpathicFeedback {
  encouragement: string;
  gentleCorrection: string;
  mindsetTag: string;
}

export interface ThreeStepQuestioning {
  step1_conditionCheck: string;
  step2_misconceptSpot: string;
  step3_applicationTransfer: string;
}

export interface DiagnosticResult {
  summary: string;
  errorType: '개념 결손' | '조건 해석 오류' | '계산/부호 실수' | '문제 이해 부족' | string;
  stepAnalysis: StepAnalysis[];
  misconceptDetails: MisconceptDetails;
  empathicFeedback: EmpathicFeedback;
  threeStepQuestioning: ThreeStepQuestioning;
  recommendedActionPlan: string[];
}

export interface HistoryItem {
  id: string;
  createdAt: string;
  unit: string;
  studentName: string;
  problemSummary: string;
  result: DiagnosticResult;
}
