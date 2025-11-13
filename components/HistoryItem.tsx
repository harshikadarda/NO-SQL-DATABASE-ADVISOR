import React from 'react';
import type { HistoryEntry } from '../types';
import { DatabaseIcon } from './icons/DatabaseIcon';

interface HistoryItemProps {
  entry: HistoryEntry;
  onSelect: (id: string) => void;
}

export const HistoryItem: React.FC<HistoryItemProps> = ({ entry, onSelect }) => {
  return (
    <button
      onClick={() => onSelect(entry.id)}
      className="w-full text-left p-4 bg-brand-bg rounded-lg border border-brand-border hover:bg-brand-border hover:border-blue-500/50 transition-all duration-200 flex items-center gap-4"
    >
      <DatabaseIcon className="w-6 h-6 text-blue-400 flex-shrink-0" />
      <div className="flex-grow">
        <p className="font-semibold text-brand-text">{entry.timestamp}</p>
        <p className="text-sm text-brand-text-secondary truncate">
          Model: {entry.answers.dataModel} • Priority: {entry.answers.priority} • Scale: {entry.answers.scale}
        </p>
      </div>
    </button>
  );
};
