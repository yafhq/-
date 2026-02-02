export enum Gender {
  MALE = 'male',
  FEMALE = 'female'
}

export interface Criterion {
  name: string;
  score: number;
}

export interface AnalysisResult {
  score: number;
  verdict: string;
  roast: string;
  criteria: Criterion[];
}

export enum AppState {
  IDLE = 'idle',
  ANALYZING = 'analyzing',
  RESULT = 'result',
  ERROR = 'error'
}