export interface UserAnswers {
  dataModel: string;
  priority: string;
  scale: string;
  queryPattern: string;
  consistency: string;
}

export interface Recommendation {
  name: string;
  category: string;
  reasoning: string;
  keyFeatures: string[];
  useCases: string[];
}

export interface GeminiResponse {
  recommendations: Recommendation[];
}

export interface Question {
  id: keyof UserAnswers;
  label: string;
  options: string[];
}

export interface HistoryEntry {
  id: string;
  timestamp: string;
  answers: UserAnswers;
  recommendations: Recommendation[];
}

// Extended type for the local database data, including matching criteria
export interface NoSqlDatabase extends Omit<Recommendation, 'reasoning'> {
  matchingCriteria: {
    dataModel: string[];
    priority: string[];
    scale: string[];
    queryPattern: string[];
    consistency: string[];
  };
}
