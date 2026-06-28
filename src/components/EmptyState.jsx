import React from 'react';
import { UserCheck, ShieldAlert, Plus } from 'lucide-react';

export const EmptyState = ({ type = 'contacts', title, description, actionText, onAction }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-105 dark:border-slate-800 shadow-premium py-12">
      {/* Icon Area */}
      <div className="w-20 h-20 rounded-full bg-slate-50 dark:bg-slate-850/50 flex items-center justify-center mb-5 border border-slate-100 dark:border-slate-800">
        {type === 'contacts' ? (
          <UserCheck className="w-10 h-10 text-secondary" />
        ) : (
          <ShieldAlert className="w-10 h-10 text-rose-500" />
        )}
      </div>

      {/* Text Area */}
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
        {title || (type === 'contacts' ? 'No Trusted Contacts' : 'No Incident Reports')}
      </h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mb-6 leading-relaxed">
        {description || (type === 'contacts' 
          ? 'Add close friends, family members, or emergency responders who should be alerted when you trigger SOS.'
          : 'You haven\'t filed any safety reports. Reported locations help calculate regional risk maps.')}
      </p>

      {/* Optional action button */}
      {actionText && onAction && (
        <button
          onClick={onAction}
          className="inline-flex items-center gap-2 py-3 px-5 rounded-2xl bg-secondary hover:bg-secondary-hover text-white text-sm font-semibold shadow-xl transition-all hover:shadow-secondary/25 active:scale-95 focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2 dark:focus:ring-offset-slate-900"
        >
          <Plus className="w-4 h-4" />
          <span>{actionText}</span>
        </button>
      )}
    </div>
  );
};

export default EmptyState;
