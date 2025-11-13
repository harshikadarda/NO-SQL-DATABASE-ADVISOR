
import React from 'react';
import type { Recommendation } from '../types';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { LightBulbIcon } from './icons/LightBulbIcon';
import { DatabaseIcon } from './icons/DatabaseIcon';

interface RecommendationCardProps {
  recommendation: Recommendation;
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({ recommendation }) => {
  return (
    <div className="bg-brand-surface border border-brand-border rounded-xl shadow-lg flex flex-col p-6 transition-all duration-300 hover:shadow-2xl hover:border-blue-500/50 hover:-translate-y-1">
      <div className="flex items-center gap-4 mb-4">
        <div className="bg-blue-500/10 p-2 rounded-lg">
           <DatabaseIcon className="w-8 h-8 text-blue-400" />
        </div>
        <div>
            <h3 className="text-xl font-bold text-brand-text">{recommendation.name}</h3>
            <p className="text-sm text-blue-400 font-medium">{recommendation.category}</p>
        </div>
      </div>

      <div className="mb-5">
        <h4 className="font-semibold text-brand-text mb-2 flex items-center gap-2">
            <LightBulbIcon className="w-5 h-5 text-yellow-400" />
            Why it's a good fit:
        </h4>
        <p className="text-brand-text-secondary text-sm leading-relaxed">{recommendation.reasoning}</p>
      </div>
      
      <div className="space-y-5 mt-auto">
        <div>
          <h4 className="font-semibold text-brand-text mb-2 flex items-center gap-2">
            <CheckCircleIcon className="w-5 h-5 text-green-400" />
            Key Features
          </h4>
          <ul className="space-y-1.5 pl-2">
            {recommendation.keyFeatures.map((feature, i) => (
              <li key={i} className="text-sm text-brand-text-secondary list-disc list-inside marker:text-green-400">{feature}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-brand-text mb-2 flex items-center gap-2">
            <CheckCircleIcon className="w-5 h-5 text-green-400" />
            Common Use Cases
          </h4>
          <ul className="space-y-1.5 pl-2">
            {recommendation.useCases.map((useCase, i) => (
              <li key={i} className="text-sm text-brand-text-secondary list-disc list-inside marker:text-green-400">{useCase}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
