import React, { useState, useCallback, useEffect } from 'react';
import { getDbRecommendations } from './services/geminiService';
import { getHistory, saveHistoryEntry, clearHistory } from './services/historyService';
import type { UserAnswers, Recommendation, HistoryEntry } from './types';
import { questions } from './constants';
import { Questionnaire } from './components/Questionnaire';
import { RecommendationCard } from './components/RecommendationCard';
import { HistoryPanel } from './components/HistoryPanel';
import { Loader } from './components/Loader';
import { DatabaseIcon } from './components/icons/DatabaseIcon';

const App: React.FC = () => {
  const [answers, setAnswers] = useState<UserAnswers>({
    dataModel: '',
    priority: '',
    scale: '',
    queryPattern: '',
    consistency: '',
  });
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const historyData = await getHistory();
        setHistory(historyData);
      } catch (err) {
        console.error("Failed to load history:", err);
        setError("Could not load recommendation history from the database.");
      }
    };
    loadHistory();
  }, []);

  const handleAnswerChange = useCallback((questionId: keyof UserAnswers, value: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (Object.values(answers).some(a => a === '')) {
      setError('Please answer all questions before submitting.');
      return;
    }
    setError(null);
    setIsLoading(true);
    setIsSubmitted(true);
    setRecommendations([]);

    try {
      const result = await getDbRecommendations(answers);
      setRecommendations(result.recommendations);
      const newEntry: HistoryEntry = {
        id: new Date().toISOString(),
        timestamp: new Date().toLocaleString(),
        answers,
        recommendations: result.recommendations,
      };
      await saveHistoryEntry(newEntry);
      setHistory(prev => [newEntry, ...prev]);
    } catch (err) {
      setError('Failed to get recommendations. Please check your API key and try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleSelectHistory = (id: string) => {
    const selectedEntry = history.find(entry => entry.id === id);
    if (selectedEntry) {
      setAnswers(selectedEntry.answers);
      setRecommendations(selectedEntry.recommendations);
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleClearHistory = async () => {
    try {
      await clearHistory();
      setHistory([]);
    } catch (err) {
      console.error("Failed to clear history:", err);
      setError("Could not clear recommendation history.");
    }
  };

  const isFormComplete = Object.values(answers).every(a => a !== '');

  return (
    <div className="min-h-screen bg-brand-bg font-sans p-4 sm:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-10">
          <div className="flex items-center justify-center gap-4 mb-4">
            <DatabaseIcon className="w-12 h-12 text-blue-400" />
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              NoSQL Database Advisor
            </h1>
          </div>
          <p className="text-lg text-brand-text-secondary max-w-2xl mx-auto">
            Answer a few questions about your project, and our AI-powered advisor will recommend the best NoSQL database for your needs.
          </p>
        </header>

        <main>
          <div className="bg-brand-surface p-6 sm:p-8 rounded-2xl shadow-2xl border border-brand-border">
            <Questionnaire
              questions={questions}
              answers={answers}
              onAnswerChange={handleAnswerChange}
              onSubmit={handleSubmit}
              isFormComplete={isFormComplete}
              isLoading={isLoading}
            />
          </div>

          {isSubmitted && (
            <div className="mt-12">
              <h2 className="text-3xl font-bold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                Recommendations
              </h2>
              {isLoading && <Loader />}
              {error && <p className="text-center text-red-400 bg-red-900/20 p-4 rounded-lg">{error}</p>}
              {!isLoading && !error && recommendations.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {recommendations.map((rec, index) => (
                    <RecommendationCard key={index} recommendation={rec} />
                  ))}
                </div>
              )}
              {!isLoading && !error && recommendations.length === 0 && (
                <p className="text-center text-brand-text-secondary">No recommendations available at the moment.</p>
              )}
            </div>
          )}

          <HistoryPanel
            history={history}
            onSelectHistory={handleSelectHistory}
            onClearHistory={handleClearHistory}
          />
        </main>
      </div>
    </div>
  );
};

export default App;