import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Copy, Check, Users, AlertTriangle, X, ShieldAlert, MessageCircle, MessageSquare, PhoneCall, Clock, Compass, Shield } from 'lucide-react';
import { useApp } from '../context/AppContext';
import SOSButton from '../components/SOSButton';
import CountdownRing from '../components/CountdownRing';
import SafetyInsight from '../components/SafetyInsight';
import LocationChip from '../components/LocationChip';
import MediaRecorderComponent from '../components/MediaRecorder';

export const Home = () => {
  const {
    coordinates,
    contacts,
    sosState,
    countdown,
    cancelSOS,
    deactivateSOS,
    lastCheckin,
    checkinUser,
    activeRide,
    activeCheckin,
    startCheckin,
    stopCheckin,
    checkinPromptOpen,
    resolveCheckinPrompt
  } = useApp();

  const [copied, setCopied] = useState(false);
  const [checkinMessage, setCheckinMessage] = useState(null);
  
  // Custom checkin form states
  const [showCheckinForm, setShowCheckinForm] = useState(false);
  const [checkinDest, setCheckinDest] = useState('Hostel');
  const [checkinMins, setCheckinMins] = useState(10);

  // Generate emergency text message
  const getEmergencyMessage = () => {
    const mapsLink = `https://www.google.com/maps?q=${coordinates.latitude},${coordinates.longitude}`;
    const timestampStr = coordinates.timestamp
      ? new Date(coordinates.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      : new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      
    const cacheNotice = coordinates.isCached ? ` (Last tracked at ${timestampStr} due to weak GPS)` : '';
    return `EMERGENCY ALERT from SafeHer! I feel unsafe. My coordinates: Lat ${coordinates.latitude.toFixed(6)}, Lng ${coordinates.longitude.toFixed(6)}${cacheNotice}. Google Maps: ${mapsLink}`;
  };

  // Copy message
  const handleCopyMessage = () => {
    const text = getEmergencyMessage();
    if (!navigator.clipboard) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error('Fallback clipboard copy failed:', err);
        alert(`Fallback Copy:\n\n${text}`);
      }
      return;
    }

    navigator.clipboard.writeText(text)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {
        alert(`Copy failed. Manual text:\n\n${text}`);
      });
  };

  const handleStartCheckinSubmit = (e) => {
    e.preventDefault();
    if (!checkinDest.trim() || checkinMins <= 0) return;
    startCheckin(checkinDest.trim(), parseInt(checkinMins));
    setShowCheckinForm(false);
  };

  const handleQuickCheckin = (status) => {
    checkinUser(status);
    setCheckinMessage(`Saved status: "${status}"`);
    setTimeout(() => setCheckinMessage(null), 3000);
  };

  const formatSeconds = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getSMSHref = (phone) => {
    const encodedMsg = encodeURIComponent(getEmergencyMessage());
    // iOS uses &body= whereas Android/standard uses ?body=
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    return `sms:${phone}${isIOS ? '&' : '?'}body=${encodedMsg}`;
  };

  const getWAHref = (phone) => {
    const encodedMsg = encodeURIComponent(getEmergencyMessage());
    return `https://wa.me/${phone}?text=${encodedMsg}`;
  };

  // 1. SAFETY CHECK-IN PROMPT SCREEN (OVERLAY IF TIMER EXPIRES)
  if (checkinPromptOpen) {
    return (
      <div className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center px-6 bg-amber-50 dark:bg-amber-950/20 text-center transition-colors duration-500">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-amber-200 dark:border-amber-900 max-w-md w-full shadow-2xl space-y-6"
        >
          <div className="text-center">
            <div className="w-16 h-16 bg-amber-500/10 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
              <Clock className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">
              Safety Check-In Prompt
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
              Your journey timer to <strong>{activeCheckin?.destination}</strong> has expired. Please verify your safety.
            </p>
          </div>

          <div className="flex flex-col gap-3 pt-2">
            <button
              onClick={() => resolveCheckinPrompt(true)}
              className="w-full py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-5 h-5" />
              <span>Yes, I am Safe</span>
            </button>
            <button
              onClick={() => resolveCheckinPrompt(false)}
              className="w-full py-4 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white font-extrabold shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              <ShieldAlert className="w-5 h-5 animate-pulse" />
              <span>No, Trigger SOS Alert</span>
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // 2. COUNTDOWN VIEW
  if (sosState === 'countdown') {
    return (
      <div className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center px-6 bg-rose-50 dark:bg-rose-950/20 text-center transition-colors duration-500">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center max-w-md w-full"
        >
          <div className="mb-8">
            <ShieldAlert className="w-16 h-16 text-rose-500 animate-bounce mx-auto" />
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-4">
              Starting SOS Alert
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
              Opening SMS or WhatsApp triggers for saved contacts.
            </p>
          </div>

          <CountdownRing countdown={countdown} maxDuration={3} />

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={cancelSOS}
            className="mt-12 w-full py-4 px-6 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold shadow-lg flex items-center justify-center gap-2 border border-slate-800 dark:border-white focus:outline-none focus:ring-4 focus:ring-slate-500"
          >
            <X className="w-5 h-5" />
            <span>Cancel Alert</span>
          </motion.button>
        </motion.div>
      </div>
    );
  }

  // 3. ACTIVE SOS EMERGENCY MODE
  if (sosState === 'active') {
    return (
      <div className="min-h-[calc(100vh-80px)] flex flex-col justify-between p-6 bg-rose-600 text-white transition-colors duration-500 overflow-y-auto">
        {/* Urgent header */}
        <div className="text-center py-4 shrink-0">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-16 h-16 bg-white/20 border-4 border-white rounded-full flex items-center justify-center mx-auto mb-3"
          >
            <ShieldAlert className="w-8 h-8 text-white" />
          </motion.div>
          <h2 className="text-2xl font-black tracking-wide uppercase">
            SOS Active
          </h2>
          <p className="text-xs text-red-100 mt-1 font-medium">
            Tap a button below to transmit your coordinates directly.
          </p>
        </div>

        {/* Notified contacts box */}
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-4 border border-white/10 my-3 w-full">
          <h3 className="text-[10px] font-black uppercase tracking-wider text-red-200 flex items-center gap-2 mb-3">
            <Users className="w-4 h-4" />
            Select Contact to Send Alert
          </h3>
          {contacts.length === 0 ? (
            <p className="text-xs text-red-150 py-2">
              No contacts registered. Please copy the message below to send manually.
            </p>
          ) : (
            <div className="space-y-2.5 max-h-40 overflow-y-auto pr-1">
              {contacts.map((c) => (
                <div key={c.id} className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white/5 border border-white/5">
                  <div className="min-w-0">
                    <p className="font-bold text-xs truncate">{c.name} ({c.relationship})</p>
                    <p className="text-[9px] opacity-80 font-mono mt-0.5">{c.phone}</p>
                  </div>
                  <div className="flex gap-1.5 shrink-0">
                    <a
                      href={getSMSHref(c.phone)}
                      className="p-2 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white transition-colors"
                      title="Send SMS"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={getWAHref(c.phone)}
                      className="p-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white transition-colors"
                      title="Send WhatsApp"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={`tel:${c.phone}`}
                      className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white transition-colors"
                      title="Phone Dial"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Audio/Video Recorder Evidence Panel */}
        <div className="text-slate-900 my-3">
          <MediaRecorderComponent />
        </div>

        {/* Emergency message helper block */}
        <div className="bg-black/20 rounded-3xl p-4 my-2 w-full border border-white/5">
          <h4 className="text-[10px] font-black uppercase tracking-wider text-red-200 mb-1.5">
            Emergency Text Payload
          </h4>
          <p className="text-[10px] font-mono bg-black/30 p-2.5 rounded-xl select-all break-words border border-white/5 leading-relaxed text-red-100">
            {getEmergencyMessage()}
          </p>
          <button
            onClick={handleCopyMessage}
            className="mt-2.5 inline-flex items-center justify-center gap-2 text-xs font-bold bg-white text-red-700 py-2 px-4 rounded-xl hover:bg-red-55 active:scale-95 transition-all shadow-md w-full"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied!' : 'Copy Safety Message'}</span>
          </button>
        </div>

        {/* Resolve Emergency */}
        <div className="w-full pt-3 shrink-0">
          <button
            onClick={deactivateSOS}
            className="w-full py-3.5 px-6 rounded-2xl bg-white text-red-650 hover:bg-red-50 text-sm font-extrabold shadow-2xl transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-5 h-5 text-emerald-500" />
            <span>I'm Safe Now</span>
          </button>
        </div>
      </div>
    );
  }

  // 4. IDLE DASHBOARD VIEW
  return (
    <div className="space-y-6 pb-20">
      {/* Upper Navigation */}
      <div className="flex flex-col gap-2 items-start">
        <span className="text-[10px] font-black uppercase tracking-wider text-secondary bg-secondary-soft dark:bg-secondary/15 dark:text-indigo-400 px-3 py-1 rounded-full">
          SafeHer Safety Infrastructure
        </span>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white leading-tight">
          Protection Dashboard
        </h1>
        <LocationChip />
      </div>

      {/* Main SOS button */}
      <div className="flex justify-center">
        <SOSButton />
      </div>

      {/* Active Check-in status banner */}
      {activeCheckin && (
        <div className="bg-amber-500/10 border border-amber-550/20 dark:bg-amber-950/15 dark:border-amber-900/40 rounded-3xl p-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-450 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-white">
                Transit: {activeCheckin.destination}
              </p>
              <p className="text-[9px] text-slate-450 dark:text-slate-500 font-semibold">
                ETA Prompt in {formatSeconds(activeCheckin.timeLeft)}
              </p>
            </div>
          </div>
          <button
            onClick={stopCheckin}
            className="text-[10px] bg-white dark:bg-slate-800 text-slate-650 dark:text-slate-300 py-1.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 font-bold hover:bg-slate-100"
          >
            End Timer
          </button>
        </div>
      )}

      {/* Ride Guardian status banner */}
      {activeRide && (
        <div className="bg-secondary-soft/20 border border-secondary/20 dark:bg-secondary/10 dark:border-secondary/30 rounded-3xl p-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-secondary/20 text-secondary dark:text-indigo-400 flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5 animate-spin" style={{ animationDuration: '6s' }} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-white">
                Ride Guardian Active
              </p>
              <p className="text-[9px] text-slate-450 dark:text-slate-500 font-semibold">
                Safety score: {activeRide.safetyScore}% • {activeRide.status}
              </p>
            </div>
          </div>
          <button
            onClick={stopRide}
            className="text-[10px] bg-white dark:bg-slate-855 text-slate-650 dark:text-slate-300 py-1.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 font-bold hover:bg-slate-100"
          >
            Stop Guardian
          </button>
        </div>
      )}

      {/* Core Stats Cards */}
      <div className="grid grid-cols-2 gap-4">
        {/* Contacts Count */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-4 border border-slate-100 dark:border-slate-800 shadow-premium flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[9px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-550">
              Emergency Network
            </span>
            <Users className="w-4 h-4 text-secondary" />
          </div>
          <div>
            <span className="text-2xl font-black text-slate-900 dark:text-white">
              {contacts.length}
            </span>
            <p className="text-[9px] text-slate-450 dark:text-slate-500 mt-0.5">
              Contacts registered
            </p>
          </div>
        </div>

        {/* Last Check-in status */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-4 border border-slate-100 dark:border-slate-800 shadow-premium flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[9px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-550">
              Last Check-In
            </span>
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
          </div>
          <div>
            <span className="text-sm font-extrabold text-slate-900 dark:text-white block truncate">
              {lastCheckin ? lastCheckin.status : 'No check-ins'}
            </span>
            <p className="text-[8px] text-slate-450 dark:text-slate-500 mt-0.5 truncate">
              {lastCheckin ? new Date(lastCheckin.timestamp).toLocaleTimeString() : 'Log safety status'}
            </p>
          </div>
        </div>
      </div>

      {/* Safety Check-in trigger card */}
      {!activeCheckin && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-105 dark:border-slate-800 shadow-premium">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
            Safety Check-In Timer
          </h3>
          
          {!showCheckinForm ? (
            <button
              onClick={() => setShowCheckinForm(true)}
              className="w-full py-3 px-4 rounded-2xl bg-secondary-soft hover:bg-secondary/15 text-secondary dark:bg-secondary/10 dark:text-indigo-400 text-xs font-black transition-all flex items-center justify-center gap-1.5"
            >
              <Clock className="w-4 h-4" />
              <span>Configure Journey Timer</span>
            </button>
          ) : (
            <form onSubmit={handleStartCheckinSubmit} className="space-y-3.5 animate-fadeIn">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[9px] font-bold uppercase text-slate-450 dark:text-slate-500 mb-1">
                    Destination
                  </label>
                  <input
                    type="text"
                    value={checkinDest}
                    onChange={(e) => setCheckinDest(e.target.value)}
                    className="w-full py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 text-xs outline-none"
                    placeholder="Hostel, Office..."
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-bold uppercase text-slate-450 dark:text-slate-500 mb-1">
                    Duration (Minutes)
                  </label>
                  <input
                    type="number"
                    value={checkinMins}
                    onChange={(e) => setCheckinMins(e.target.value)}
                    className="w-full py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 text-xs outline-none"
                    min="1"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowCheckinForm(false)}
                  className="flex-1 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-350"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-xl bg-secondary text-white text-xs font-black"
                >
                  Start Timer
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* Quick Check-in shortcuts widget */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-100 dark:border-slate-800 shadow-premium">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
          Quick Safety Check-In
        </h3>
        <div className="flex gap-2">
          {['Safe', 'At Home', 'Traveling'].map((status) => (
            <button
              key={status}
              onClick={() => handleQuickCheckin(status)}
              className="flex-1 py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-850/50 hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300 outline-none focus:ring-2 focus:ring-secondary active:scale-95"
            >
              {status}
            </button>
          ))}
        </div>
        {checkinMessage && (
          <p className="text-[10px] font-bold text-emerald-500 dark:text-emerald-450 mt-2 text-center">
            {checkinMessage}
          </p>
        )}
      </div>

      {/* AI Insight Card widget */}
      <SafetyInsight />
    </div>
  );
};

export default Home;
