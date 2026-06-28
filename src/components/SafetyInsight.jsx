import React from 'react';
import { Sparkles, Compass, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SafetyInsight = () => {
  const { riskAnalysis } = useApp();
  const { riskScore, riskLevel, recommendation, tips, lastAnalyzed } = riskAnalysis;

  const levelColors = {
    Low: 'text-emerald-500 dark:text-emerald-400',
    Moderate: 'text-indigo-500 dark:text-indigo-400',
    Elevated: 'text-amber-500 dark:text-amber-400',
    High: 'text-rose-500 dark:text-rose-455'
  };

  const currentLevelColor = levelColors[riskLevel] || 'text-slate-500';

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-105 dark:border-slate-800 shadow-premium">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-ai-soft dark:bg-ai/10 text-ai">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-1.5">
              Safety Engine <span className="text-[10px] bg-ai-soft text-ai dark:bg-ai/15 dark:text-ai font-semibold px-2 py-0.5 rounded-full">AI Demo</span>
            </h3>
            <p className="text-[10px] text-slate-400 dark:text-slate-500">
              Analyzed at {lastAnalyzed}
            </p>
          </div>
        </div>

        {/* Score Pill */}
        <div className="flex flex-col items-end">
          <span className={`text-2xl font-black ${currentLevelColor}`}>
            {riskScore}<span className="text-xs text-slate-400 dark:text-slate-500 font-normal">/100</span>
          </span>
          <span className={`text-[10px] font-black uppercase tracking-wider ${currentLevelColor}`}>
            {riskLevel} Risk
          </span>
        </div>
      </div>

      {/* Main recommendation */}
      <div className="mb-5 bg-slate-50 dark:bg-slate-850/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
        <p className="text-sm font-medium text-slate-600 dark:text-slate-300 leading-relaxed">
          {recommendation}
        </p>
      </div>

      {/* Actionable Tips */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3 flex items-center gap-1.5">
          <Compass className="w-3.5 h-3.5" />
          Recommended Safety Guidelines
        </h4>
        <ul className="space-y-2.5">
          {tips.map((tip, idx) => (
            <li key={idx} className="flex gap-2.5 items-start text-xs text-slate-600 dark:text-slate-400">
              <ShieldCheck className="w-4 h-4 text-ai shrink-0 mt-0.5" />
              <span className="leading-relaxed">{tip}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default SafetyInsight;
