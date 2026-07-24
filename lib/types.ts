export interface Feedback {
  accuracy_score: number;
  accuracy_note: string;
  clarity_score: number;
  clarity_note: string;
  simplicity_score: number;
  simplicity_note: string;
  missing_points: string[];
  audience_suitability: number;
  try_instead: string;
}

export interface Attempt {
  text: string;
  overall: number | null;
  timestamp: number;
}

export type HistoryMap = Record<string, Attempt[]>;
