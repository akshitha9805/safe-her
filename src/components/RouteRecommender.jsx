import React, { useState } from 'react';
import { Shield, Route, ShieldAlert, CheckCircle2, ChevronRight, HelpCircle, Eye, Sun, MapPin, Sparkles, Navigation } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { evaluateRouteSafety } from '../services/safetyEngine';

const MOCK_ROUTES = [
  {
    id: 'route-1',
    name: 'Route A: Main Highway (Glow Boulevard)',
    distance: '4.2 km',
    duration: 12,
    params: {
      timeOfDay: 'night',
      lighting: 90,
      crowdDensity: 'high',
      roadType: 'main',
      safeZonesCount: 3,
      userReportsCount: 0
    }
  },
  {
    id: 'route-2',
    name: 'Route B: Transit Shortcut (Shadow Lane)',
    distance: '2.8 km',
    duration: 8,
    params: {
      timeOfDay: 'night',
      lighting: 25,
      crowdDensity: 'low',
      roadType: 'shortcut',
      safeZonesCount: 0,
      userReportsCount: 3
    }
  }
];

export const RouteRecommender = () => {
  const { activeRide, startRide, stopRide, updateRideAnomaly } = useApp();

  const [destination, setDestination] = useState('Central Hostel');
  const [selectedRouteId, setSelectedRouteId] = useState(MOCK_ROUTES[0].id);

  const activeRoute = MOCK_ROUTES.find(r => r.id === selectedRouteId) || MOCK_ROUTES[0];
  const safetyDetails = evaluateRouteSafety(activeRoute.params);

  const handleStartJourney = () => {
    startRide(activeRoute.id, destination, activeRoute.duration, activeRoute.params);
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-emerald-500 border-emerald-500/25 bg-emerald-500/5';
    if (score >= 60) return 'text-indigo-500 border-indigo-500/25 bg-indigo-500/5';
    if (score >= 40) return 'text-amber-500 border-amber-500/25 bg-amber-500/5';
    return 'text-rose-500 border-rose-500/25 bg-rose-500/5';
  };

  const getScoreBarColor = (score) => {
    if (score >= 80) return 'bg-emerald-500';
    if (score >= 60) return 'bg-indigo-500';
    if (score >= 40) return 'bg-amber-500';
    return 'bg-rose-500';
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-100 dark:border-slate-800 shadow-premium space-y-4">
      {/* Header */}
      <div className="flex items-center gap-2">
        <div className="p-1.5 rounded-lg bg-secondary-soft dark:bg-secondary/10 text-secondary">
          <Route className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-bold text-slate-900 dark:text-white text-sm">
            Ride Guardian Safety Layer
          </h3>
          <p className="text-[10px] text-slate-400 dark:text-slate-500">
            Proactive route safety scoring
          </p>
        </div>
      </div>

      {/* RIDE ACTIVE STATUS SCREEN */}
      {activeRide ? (
        <div className="space-y-4">
          <div className="bg-slate-50 dark:bg-slate-850/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-450 dark:text-slate-555">
                Active Transit Protection
              </span>
              <span className="text-[9px] bg-secondary/10 text-secondary dark:bg-secondary/20 dark:text-indigo-400 px-2 py-0.5 rounded-full font-bold">
                Monitoring Live
              </span>
            </div>

            <div>
              <h4 className="font-black text-slate-900 dark:text-white text-base truncate">
                To: {activeRide.destination}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {activeRide.routeId === 'route-1' ? 'Highway Route' : 'Shortcut Route'} • {activeRide.durationMinutes} mins expected
              </p>
            </div>

            {/* Safety Score Meter */}
            <div className="pt-2">
              <div className="flex justify-between items-end mb-1">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-400">Route Safety Score</span>
                <span className="text-sm font-black text-slate-900 dark:text-white">{activeRide.safetyScore}/100</span>
              </div>
              <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${getScoreBarColor(activeRide.safetyScore)}`}
                  style={{ width: `${activeRide.safetyScore}%` }}
                ></div>
              </div>
            </div>

            {/* Ride anomaly triggers (for demo / startup weekend testing) */}
            <div className="pt-2">
              <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block mb-2">
                Simulate Ride Anomalies (Demo Controls)
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => updateRideAnomaly(!activeRide.deviationDetected, activeRide.unexpectedStop)}
                  className={`flex-1 py-2 px-2.5 rounded-xl border text-[10px] font-bold transition-all ${
                    activeRide.deviationDetected
                      ? 'bg-rose-500 border-rose-500 text-white shadow-md'
                      : 'border-slate-200 dark:border-slate-850 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                  }`}
                >
                  Deviation {activeRide.deviationDetected ? 'ON' : 'OFF'}
                </button>
                <button
                  onClick={() => updateRideAnomaly(activeRide.deviationDetected, !activeRide.unexpectedStop)}
                  className={`flex-1 py-2 px-2.5 rounded-xl border text-[10px] font-bold transition-all ${
                    activeRide.unexpectedStop
                      ? 'bg-rose-500 border-rose-500 text-white shadow-md'
                      : 'border-slate-200 dark:border-slate-850 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                  }`}
                >
                  Unplanned Stop {activeRide.unexpectedStop ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>
          </div>

          <button
            onClick={stopRide}
            className="w-full py-3 px-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-black shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>End Journey - I've Reached Safely</span>
          </button>
        </div>
      ) : (
        /* RIDE CONFIGURATION & ROUTE SELECTION SCREEN */
        <div className="space-y-4 animate-fadeIn">
          {/* Destination input */}
          <div>
            <label className="block text-[10px] font-black uppercase tracking-wider text-slate-450 dark:text-slate-500 mb-1">
              Enter Destination
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full py-3 pl-9 pr-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850/50 text-slate-900 dark:text-white text-xs outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                placeholder="e.g. Central Station, Corporate Hub..."
              />
            </div>
          </div>

          {/* Route selectors */}
          <div className="space-y-2">
            <label className="block text-[10px] font-black uppercase tracking-wider text-slate-450 dark:text-slate-500">
              Select Safety Route Option
            </label>
            <div className="grid gap-2.5">
              {MOCK_ROUTES.map((route) => {
                const isSelected = selectedRouteId === route.id;
                const evaluated = evaluateRouteSafety(route.params);
                
                return (
                  <button
                    key={route.id}
                    onClick={() => setSelectedRouteId(route.id)}
                    className={`text-left p-3.5 rounded-2xl border transition-all flex items-start justify-between gap-4 outline-none ${
                      isSelected
                        ? 'border-secondary bg-secondary-soft/20 dark:border-secondary dark:bg-secondary/10 shadow-sm'
                        : 'border-slate-150 dark:border-slate-850 hover:bg-slate-50/50 dark:hover:bg-slate-850/20'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-bold text-xs text-slate-900 dark:text-white truncate">
                          {route.name}
                        </span>
                        {route.id === 'route-1' && (
                          <span className="text-[8px] bg-emerald-100 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5">
                            <Sparkles className="w-2 h-2" /> Recommended
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-slate-450 dark:text-slate-500 mt-1">
                        {route.distance} • approx. {route.duration} mins
                      </p>
                    </div>

                    <div className={`px-2.5 py-1 rounded-xl border font-black text-xs shrink-0 ${getScoreColor(evaluated.safetyScore)}`}>
                      {evaluated.safetyScore}%
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* AI Score breakdown parameters panel */}
          <div className="bg-slate-50 dark:bg-slate-850/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-ai animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-900 dark:text-white">
                AI Parameter Recommendation Analysis
              </span>
            </div>

            {/* Explanation lines */}
            <div className="space-y-2">
              {safetyDetails.explanations.map((exp, idx) => (
                <div key={idx} className="flex gap-2 items-start text-[10px] text-slate-655 dark:text-slate-400">
                  <span className="w-1 h-1 rounded-full bg-ai mt-1.5 shrink-0"></span>
                  <p className="leading-relaxed">{exp}</p>
                </div>
              ))}
            </div>

            {/* Alternative path suggest warning */}
            {safetyDetails.safetyScore < 60 && (
              <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 rounded-xl p-3 flex items-start gap-2 text-[10px] text-rose-650 dark:text-rose-400 font-medium leading-relaxed">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  <strong>Caution</strong>: Selected route has low safety rating. We strongly recommend switching to **Route A (Highway)** which has 90% lighting and 3 active safety hubs.
                </span>
              </div>
            )}
          </div>

          <button
            onClick={handleStartJourney}
            className="w-full py-3.5 px-4 rounded-2xl bg-secondary hover:bg-secondary-hover text-white text-xs font-black shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <Shield className="w-4 h-4" />
            <span>Activate Ride Guardian Protection</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default RouteRecommender;
