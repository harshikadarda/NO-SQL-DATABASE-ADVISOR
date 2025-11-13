
import React from 'react';
import type { Question, UserAnswers } from '../types';

interface QuestionnaireProps {
  questions: Question[];
  answers: UserAnswers;
  onAnswerChange: (questionId: keyof UserAnswers, value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  isFormComplete: boolean;
  isLoading: boolean;
}

export const Questionnaire: React.FC<QuestionnaireProps> = ({
  questions,
  answers,
  onAnswerChange,
  onSubmit,
  isFormComplete,
  isLoading,
}) => {
  return (
    <form onSubmit={onSubmit} className="space-y-8">
      {questions.map((q) => (
        <div key={q.id}>
          <label className="block text-lg font-semibold mb-3 text-brand-text">{q.label}</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {q.options.map((option) => (
              <div key={option}>
                <input
                  type="radio"
                  id={`${q.id}-${option}`}
                  name={q.id}
                  value={option}
                  checked={answers[q.id] === option}
                  onChange={(e) => onAnswerChange(q.id, e.target.value)}
                  className="hidden peer"
                />
                <label
                  htmlFor={`${q.id}-${option}`}
                  className="block text-center w-full p-3 text-sm font-medium text-brand-text-secondary bg-brand-bg border border-brand-border rounded-lg cursor-pointer transition-all duration-300 peer-checked:bg-blue-600 peer-checked:text-white peer-checked:border-blue-600 hover:bg-brand-border hover:text-brand-text"
                >
                  {option}
                </label>
              </div>
            ))}
          </div>
        </div>
      ))}
      <div className="pt-4 flex justify-center">
        <button
          type="submit"
          disabled={!isFormComplete || isLoading}
          className="px-8 py-3 text-lg font-semibold text-white bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
        >
          {isLoading ? 'Analyzing...' : 'Get Recommendation'}
        </button>
      </div>
    </form>
  );
};
