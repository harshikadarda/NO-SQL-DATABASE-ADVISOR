import type { UserAnswers, Recommendation, GeminiResponse, NoSqlDatabase } from '../types';
import { nosqlDatabases } from '../data/nosqlData';

// This function calculates a score for a database based on user answers.
const calculateScore = (db: NoSqlDatabase, userAnswers: UserAnswers): number => {
  let score = 0;
  const weights = {
    dataModel: 5,
    priority: 3,
    queryPattern: 3,
    scale: 2,
    consistency: 1,
  };

  if (db.matchingCriteria.dataModel.includes(userAnswers.dataModel)) {
    score += weights.dataModel;
  }
  if (db.matchingCriteria.priority.includes(userAnswers.priority)) {
    score += weights.priority;
  }
  if (db.matchingCriteria.queryPattern.includes(userAnswers.queryPattern)) {
    score += weights.queryPattern;
  }
  if (db.matchingCriteria.scale.includes(userAnswers.scale)) {
    score += weights.scale;
  }
  if (db.matchingCriteria.consistency.includes(userAnswers.consistency)) {
    score += weights.consistency;
  }

  return score;
};

// This function generates a human-readable reason for the recommendation.
const generateReasoning = (db: NoSqlDatabase, userAnswers: UserAnswers): string => {
  const reasons: string[] = [];
  if (db.matchingCriteria.dataModel.includes(userAnswers.dataModel)) {
    reasons.push(`its **${db.category}** model is a perfect match for your needs`);
  }
  if (db.matchingCriteria.priority.includes(userAnswers.priority)) {
    reasons.push(`it is optimized for **${userAnswers.priority}**`);
  }
  if (db.matchingCriteria.queryPattern.includes(userAnswers.queryPattern)) {
    reasons.push(`it handles **${userAnswers.queryPattern}** efficiently`);
  }
  if (db.matchingCriteria.scale.includes(userAnswers.scale)) {
    reasons.push(`and it scales well for **${userAnswers.scale}** projects`);
  }
  
  if (reasons.length === 0) {
    return `While not a perfect match, ${db.name} is a versatile option to consider for your project.`;
  }
  
  const reasoning = `${db.name} is a strong candidate because ${reasons.join(', ')}.`;
  return reasoning.charAt(0).toUpperCase() + reasoning.slice(1);
};


// This function replaces the original Gemini API call.
// It uses a local, rule-based engine to generate recommendations.
export const getDbRecommendations = async (answers: UserAnswers): Promise<GeminiResponse> => {
  
  const scoredDbs = nosqlDatabases.map(db => ({
    ...db,
    score: calculateScore(db, answers),
  }));

  const sortedDbs = scoredDbs.sort((a, b) => b.score - a.score);
  
  const topRecommendations: Recommendation[] = sortedDbs.slice(0, 3).map(db => ({
    name: db.name,
    category: db.category,
    reasoning: generateReasoning(db, answers),
    keyFeatures: db.keyFeatures,
    useCases: db.useCases,
  }));
  
  // Wrap in a promise to maintain the async signature and simulate network delay
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ recommendations: topRecommendations });
    }, 500); // 500ms delay to make the loading spinner visible
  });
};
