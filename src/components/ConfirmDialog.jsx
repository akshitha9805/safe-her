import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X } from 'lucide-react';

export const ConfirmDialog = ({ isOpen, onClose, onConfirm, title, message, confirmText = 'Confirm', cancelText = 'Cancel', type = 'danger' }) => {
  if (!isOpen) return null;

  const typeStyles = {
    danger: {
      btnClass: 'bg-rose-500 hover:bg-rose-600 focus:ring-rose-500 text-white',
      iconClass: 'text-rose-500 bg-rose-50 dark:bg-rose-950/30'
    },
    warning: {
      btnClass: 'bg-amber-500 hover:bg-amber-600 focus:ring-amber-500 text-white',
      iconClass: 'text-amber-500 bg-amber-50 dark:bg-amber-950/30'
    },
    info: {
      btnClass: 'bg-indigo-500 hover:bg-indigo-600 focus:ring-indigo-500 text-white',
      iconClass: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-950/30'
    }
  };

  const style = typeStyles[type] || typeStyles.danger;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-100 dark:border-slate-800 z-10 overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-dialog-title"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-450 hover:text-slate-600 dark:hover:text-slate-200 transition-colors rounded-full p-1 focus:ring-2 focus:ring-indigo-500 outline-none"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col items-center text-center mt-2">
            <div className={`p-4 rounded-full mb-4 ${style.iconClass}`}>
              <AlertTriangle className="w-8 h-8" />
            </div>
            
            <h3 id="confirm-dialog-title" className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              {title}
            </h3>
            
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
              {message}
            </p>

            <div className="flex gap-3 w-full">
              <button
                onClick={onClose}
                className="flex-1 py-3 px-4 rounded-2xl border border-slate-200 dark:border-slate-800 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-850/50 transition-colors focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                {cancelText}
              </button>
              <button
                onClick={() => {
                  onConfirm();
                  onClose();
                }}
                className={`flex-1 py-3 px-4 rounded-2xl text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-slate-900 ${style.btnClass}`}
              >
                {confirmText}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ConfirmDialog;
