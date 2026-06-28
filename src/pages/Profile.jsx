import React, { useState, useRef } from 'react';
import { Moon, Sun, Download, Upload, Trash2, Shield, Info, MicOff, Lock, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ConfirmDialog from '../components/ConfirmDialog';
import { dataService } from '../services/storage';

export const Profile = () => {
  const { darkMode, setDarkMode, clearAppData, importAppData } = useApp();
  
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [purgeSuccess, setPurgeSuccess] = useState(false);
  const [importStatus, setImportStatus] = useState(null);

  const fileInputRef = useRef(null);

  const handleExport = () => {
    dataService.exportData();
  };

  const handleImportClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        const success = importAppData(parsed);
        if (success) {
          setImportStatus('Backup data successfully imported.');
          setTimeout(() => setImportStatus(null), 3000);
        } else {
          setImportStatus('Failed to import backup data. Format mismatch.');
          setTimeout(() => setImportStatus(null), 3000);
        }
      } catch (err) {
        setImportStatus('Error parsing JSON backup file.');
        setTimeout(() => setImportStatus(null), 3000);
      }
    };
    reader.readAsText(file);
  };

  const handleConfirmPurge = () => {
    clearAppData();
    setPurgeSuccess(true);
    setTimeout(() => setPurgeSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 pb-20 select-none">
      {/* Header */}
      <div className="flex flex-col gap-2 items-start">
        <span className="text-[10px] font-black uppercase tracking-wider text-secondary bg-secondary-soft dark:bg-secondary/15 dark:text-indigo-400 px-3 py-1 rounded-full">
          SafeHer Control Center
        </span>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white leading-tight">
          App Settings
        </h1>
      </div>

      {/* 1. Theme Preferences */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-100 dark:border-slate-800 shadow-premium">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-450 dark:text-slate-500 mb-4">
          Preferences
        </h3>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-855 flex items-center justify-center text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-slate-800">
              {darkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Dark Color Theme
              </h4>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">
                Default dark theme starts after 7:00 PM local time
              </p>
            </div>
          </div>

          {/* Toggle Switch */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`w-14 h-8 rounded-full p-1 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-secondary ${
              darkMode ? 'bg-secondary' : 'bg-slate-200 dark:bg-slate-800'
            }`}
            aria-label={`Toggle Dark Theme. Theme is currently ${darkMode ? 'On' : 'Off'}.`}
            aria-pressed={darkMode}
          >
            <div
              className={`w-6 h-6 rounded-full bg-white shadow-md transform transition-transform duration-300 ${
                darkMode ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>

      {/* 2. Voice SOS Activation (Locked) */}
      <div className="bg-slate-50 dark:bg-slate-950/20 rounded-3xl p-5 border border-slate-200/50 dark:border-slate-900/60 shadow-inner opacity-75 relative overflow-hidden">
        <div className="absolute top-4 right-4 bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-[8px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full flex items-center gap-1">
          <Lock className="w-3 h-3 text-slate-400" />
          <span>Locked</span>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-slate-200/60 dark:bg-slate-900/60 flex items-center justify-center text-slate-400 dark:text-slate-500 shrink-0">
            <MicOff className="w-6 h-6" />
          </div>

          <div className="pr-12">
            <h4 className="text-sm font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              Voice SOS Activation <span className="text-[9px] bg-secondary-soft text-secondary dark:bg-secondary/15 dark:text-indigo-400 font-bold px-2 py-0.5 rounded">v2.0</span>
            </h4>
            <p className="text-xs text-slate-450 dark:text-slate-500 leading-relaxed mt-1.5">
              Trigger emergency alerts hands-free via keyphrase recognition. Operates locally to protect audio privacy.
            </p>
            <span className="inline-block text-[9px] font-black uppercase tracking-wider text-secondary dark:text-indigo-400 mt-2">
              Feature Available in Next Version
            </span>
          </div>
        </div>
      </div>

      {/* 3. Local Storage, Backups & Imports */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-100 dark:border-slate-800 shadow-premium">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-450 dark:text-slate-550 mb-4">
          Data Integrity
        </h3>

        <div className="space-y-4">
          {/* Export */}
          <div className="flex items-center justify-between py-2 border-b border-slate-50 dark:border-slate-850">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-855 flex items-center justify-center text-slate-600 dark:text-slate-350 border border-slate-100 dark:border-slate-800">
                <Download className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  Export Local Backup
                </h4>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">
                  Download contacts and incident data as JSON
                </p>
              </div>
            </div>
            <button
              onClick={handleExport}
              className="p-3 rounded-2xl bg-secondary-soft hover:bg-secondary/20 text-secondary dark:bg-secondary/10 dark:text-indigo-400 shadow-sm active:scale-95 transition-all outline-none"
              title="Download JSON safety backup"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>

          {/* Import */}
          <div className="flex items-center justify-between py-2 border-b border-slate-50 dark:border-slate-850">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-855 flex items-center justify-center text-slate-600 dark:text-slate-350 border border-slate-100 dark:border-slate-800">
                <Upload className="w-5 h-5 text-ai" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  Import Local Backup
                </h4>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">
                  Restore contacts and settings from backup file
                </p>
              </div>
            </div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".json"
              className="hidden"
            />
            <button
              onClick={handleImportClick}
              className="p-3 rounded-2xl bg-ai-soft hover:bg-ai/20 text-ai dark:bg-ai/10 dark:text-ai shadow-sm active:scale-95 transition-all outline-none"
              title="Import JSON safety backup"
            >
              <Upload className="w-4 h-4" />
            </button>
          </div>

          {/* Reset App */}
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-500/5 dark:bg-rose-950/10 flex items-center justify-center text-rose-500 border border-rose-500/10">
                <Trash2 className="w-5 h-5 text-rose-500" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  Reset App & Purge Data
                </h4>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">
                  Erase local caching logs and reset settings
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsConfirmOpen(true)}
              className="p-3 rounded-2xl bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/20 dark:hover:bg-rose-950/45 text-rose-600 dark:text-rose-400 shadow-sm active:scale-95 transition-all outline-none"
              title="Purge localStorage data"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {importStatus && (
          <p className="text-[10px] font-bold text-slate-900 dark:text-white mt-3 text-center animate-fadeIn">
            {importStatus}
          </p>
        )}
        {purgeSuccess && (
          <p className="text-[10px] font-bold text-rose-500 mt-3 text-center animate-fadeIn">
            SafeHer data has been successfully reset.
          </p>
        )}
      </div>

      {/* 4. About SafeHer App (Startup Positioning) */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-105 dark:border-slate-800 shadow-premium">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-4 h-4 text-secondary" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-555">
            Startup Vision & Strategy
          </h3>
        </div>

        <div className="space-y-3.5 text-xs leading-relaxed text-slate-550 dark:text-slate-400">
          <p>
            <strong>SafeHer</strong> is a personal safety infrastructure platform that begins with women and expands to students, night-shift professionals, solo travelers, and families.
          </p>
          <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center gap-3">
            <Shield className="w-8 h-8 text-secondary shrink-0" />
            <div>
              <p className="text-[10px] font-bold text-slate-900 dark:text-white">
                India's Safety Infrastructure
              </p>
              <p className="text-[9px] text-slate-450 dark:text-slate-500 font-medium">
                PWA configuration: installable standalone app.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Confirm purge modal */}
      <ConfirmDialog
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirmPurge}
        title="Reset Application?"
        message="Are you absolutely sure you want to delete all SafeHer settings? This will delete all your trusted contacts, check-ins, media recordings, and safety reports. This cannot be undone."
        confirmText="Erase All Data"
        cancelText="Cancel"
        type="danger"
      />
    </div>
  );
};

export default Profile;
