import React from 'react';
import type { HistoryEntry } from '../types';
import { HistoryItem } from './HistoryItem';
import { TrashIcon } from './icons/TrashIcon';

interface HistoryPanelProps {
  history: HistoryEntry[];
  onSelectHistory: (id: string) => void;
  onClearHistory: () => void;
}

export const HistoryPanel: React.FC<HistoryPanelProps> = ({ history, onSelectHistory, onClearHistory }) => {
  if (history.length === 0) {
    return null;
  }

  return (
    <div className="mt-12 bg-brand-surface p-6 sm:p-8 rounded-2xl shadow-2xl border border-brand-border">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-brand-text">
          Recommendation History
        </h2>
        <button
          onClick={onClearHistory}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-400 bg-red-900/20 border border-red-400/30 rounded-lg hover:bg-red-900/40 transition-colors"
          aria-label="Clear all history"
        >
          <TrashIcon className="w-4 h-4" />
          Clear History
        </button>
      </div>
      <div className="space-y-4">
        {history.map(entry => (
          <HistoryItem
            key={entry.id}
            entry={entry}
            onSelect={onSelectHistory}
          />
        ))}
      </div>
    </div>
  );
};
