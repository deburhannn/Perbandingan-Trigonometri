export type SectionId =
  | 'beranda'
  | 'tujuan'
  | 'apersepsi'
  | 'materi'
  | 'contoh'
  | 'latihan'
  | 'kuis'
  | 'refleksi'
  | 'glosarium'
  | 'profil';

export type LearningObjectiveId = 'tp1' | 'tp2' | 'tp3' | 'tp4';

export type SideRole = 'depan' | 'samping' | 'miring';

export type VertexRef = 'A' | 'B';

export interface TriangleDiagramSpec {
  vertexA: string;
  vertexB: string;
  vertexC: string; // right angle
  refAngleVertex: 'A' | 'B';
  thetaLabel?: string;
  sideABLabel?: string;
  sideBCLabel?: string;
  sideACLabel?: string;
  angleA?: number; // degrees for proportional drawing (default 35)
}

export interface PracticeQuestionBase {
  id: string;
  number: number;
  objectiveId: LearningObjectiveId;
  prompt: string;
  formulaLatex?: string;
  diagram?: TriangleDiagramSpec;
  hint: string;
  reinforcement: string;
}

export interface MultipleChoicePractice extends PracticeQuestionBase {
  type: 'mc';
  options: { id: string; text: string; latex?: string }[];
  correctOptionId: string;
}

export interface FillInPractice extends PracticeQuestionBase {
  type: 'fill';
  placeholder: string;
  unitLabel?: string;
  acceptedNumericValue: number;
  tolerance?: number;
  displayExactAnswer: string;
}

export interface MatchingSidePractice extends PracticeQuestionBase {
  type: 'match';
  sides: {
    id: string; // e.g., 'AB', 'BC', 'AC'
    label: string; // e.g., 'Sisi BC (vertikal)'
  }[];
  correctMapping: Record<string, SideRole>; // sideId -> SideRole
}

export type PracticeQuestion =
  | MultipleChoicePractice
  | FillInPractice
  | MatchingSidePractice;

export interface QuizQuestion {
  id: string;
  objectiveId: LearningObjectiveId;
  subtopicLabel: string;
  remedialSection: SectionId;
  prompt: string;
  formulaLatex?: string;
  diagram?: TriangleDiagramSpec;
  options: { id: string; text: string; latex?: string }[];
  correctOptionId: string;
  explanation: string;
}

export interface WorkedExampleStep {
  title: string;
  description: string;
  latex?: string;
}

export interface WorkedExample {
  id: string;
  number: number;
  category: string;
  title: string;
  problem: string;
  contextNote?: string;
  diagram: TriangleDiagramSpec;
  steps: WorkedExampleStep[];
  finalAnswer: string;
}

export interface ApersepsiCase {
  id: string;
  title: string;
  field: string;
  summary: string;
  question: string;
  imagePath?: string;
  imageAlt?: string;
  svgType?: 'atap';
  highlightAngle: string;
}

export interface ReflectionState {
  ratings: Record<LearningObjectiveId, number>; // 1-4, 0 = belum diisi
  hardestPart: string;
  nextActionPlan: string;
  updatedAt?: string;
}

export interface MpiProgressState {
  currentSection: SectionId;
  visitedSections: SectionId[];
  completedSections: SectionId[];
  selectedTargets: string[];
  customTarget: string;
  apersepsiNotes: Record<string, string>;
  practiceAnswers: Record<
    string,
    {
      isCorrect: boolean;
      attempts: number;
      userAnswer: string | Record<string, SideRole>;
    }
  >;
  quizHistory: {
    score: number;
    total: number;
    percentage: number;
    passed: boolean;
    dateIso: string;
  }[];
  reflection: ReflectionState;
}
