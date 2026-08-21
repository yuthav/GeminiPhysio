export interface ExercisePreset {
  id: string;
  name: string;
  category: string;
  defaultPrescription: string;
  targetReps: number;
  frequency: string;
  focusPoints: string[];
  description: string;
  iconName: string;
  simulatedPose: 'wall-slides' | 'sit-to-stand' | 'bicep-curl';
}

export interface ExerciseGuide {
  exercise: string;
  goal: string;
  steps: string[];
  prescription: string;
  targetReps: number;
  setsFrequency?: string;
  safety: string;
  spokenGuidance: string;
  criteria: string[];
}

export type FormStatus = 'good' | 'correction' | 'stop' | 'uncertain';

export interface CriteriaStatus {
  criterion: string;
  status: 'pass' | 'warning' | 'fail' | 'unclear';
}

export interface CoachingFeedback {
  exercise: string;
  repCount: number;
  movementPhase?: string;
  formStatus: FormStatus;
  confidence: number;
  feedback: string;
  observations: string[];
  corrections: string[];
  encouragement?: string;
  criteriaStatus?: CriteriaStatus[];
  timestamp?: number;
}

export interface TherapistClinicalReview {
  summary: string;
  formQuality: string;
  recommendations: string;
  complianceGrade: string;
}

export interface SessionSummary {
  id?: string;
  date?: string;
  exercise: string;
  completed: string;
  completedReps: number;
  targetReps: number;
  overallForm: string;
  completionRate: number;
  durationSeconds: number;
  coachingObservations: string[];
  patientTakeaway: string;
  therapistReview: TherapistClinicalReview;
}

export type AppTab = 'prescribe' | 'coach' | 'history';
