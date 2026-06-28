import React from 'react';
import { Navigation } from 'lucide-react';
import { useApp } from '../context/AppContext';
import SafeMap from '../components/SafeMap';
import RouteRecommender from '../components/RouteRecommender';

export const MapPage = () => {
  const { refreshLocation, locationLoading } = useApp();

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="flex flex-col gap-2 items-start">
        <span className="text-[10px] font-black uppercase tracking-wider text-secondary bg-secondary-soft dark:bg-secondary/15 dark:text-indigo-400 px-3 py-1 rounded-full">
          SafeHer Global Tracker
        </span>
        <div className="flex justify-between items-center w-full">
          <h1 className="text-3xl font-black text-slate-900 dark:text-white leading-tight">
            Safety Compass
          </h1>
          <button
            onClick={refreshLocation}
            disabled={locationLoading}
            className="p-3 rounded-2xl bg-secondary hover:bg-secondary-hover text-white shadow-lg active:scale-95 transition-all flex items-center justify-center disabled:opacity-50"
            title="Refresh GPS Signal"
            aria-label="Refresh GPS Signal Coordinates"
          >
            <Navigation className={`w-4 h-4 ${locationLoading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Embedded Leaflet Map with Fallbacks */}
      <SafeMap />

      {/* Ride Guardian Route Recommender */}
      <RouteRecommender />
    </div>
  );
};

export default MapPage;
