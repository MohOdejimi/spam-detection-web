export type Label = "spam" | "ham";

export interface PredictResponse {
  message: string;
  prediction: Label;
  confidence: number;
}

export interface HealthResponse {
  status: string;
  model_loaded: boolean;
  model_algorithm: string | null;
}

export interface ClassMetrics {
  precision: number;
  recall: number;
  "f1-score": number;
  support: number;
}

export interface ModelInfo {
  algorithm: string;
  vectorizer: string;
  vocabulary_size: number;
  accuracy: number;
  classification_report: Record<string, ClassMetrics | number>;
  train_samples: number;
  test_samples: number;
}

export interface HistoryEntry extends PredictResponse {
  id: string;
  checkedAt: number;
}
