import React from 'react';
import { MapPin, RefreshCw, AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const LocationChip = () => {
  const { coordinates, locationLoading, locationError, accuracyStatus, refreshLocation } = useApp();

  const getStatusDetails = () => {
    if (locationError) {
      return {
        label: 'GPS Denied',
        colorClass: 'bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400 border border-rose-200 dark:border-rose-900/30',
        icon: AlertTriangle
      };
    }
    if (coordinates.isMock) {
      return {
        label: 'Default Location',
        colorClass: 'bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border border-amber-200 dark:border-amber-900/30',
        icon: AlertTriangle
      };
    }
    switch (accuracyStatus) {
      case 'high':
        return {
          label: 'High Accuracy GPS',
          colorClass: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/30',
          icon: MapPin
        };
      case 'medium':
        return {
          label: 'Standard GPS',
          colorClass: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-900/30',
          icon: MapPin
        };
      default:
        return {
          label: 'Low Signal GPS',
          colorClass: 'bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border border-amber-200 dark:border-amber-900/30',
          icon: MapPin
        };
    }
  };

  const status = getStatusDetails();
  const StatusIcon = status.icon;

  return (
    <button
      onClick={refreshLocation}
      disabled={locationLoading}
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold shadow-premium transition-all duration-300 hover:scale-105 active:scale-95 ${status.colorClass}`}
      title="Click to refresh coordinates"
      aria-label={`GPS coordinates state is ${status.label}. Latitude is ${coordinates.latitude.toFixed(4)}, Longitude is ${coordinates.longitude.toFixed(4)}. Click to refresh location.`}
    >
      <StatusIcon className={`w-3.5 h-3.5 ${locationLoading ? 'animate-spin' : ''}`} />
      <span>
        {locationLoading ? 'Locating...' : `${status.label}: ${coordinates.latitude.toFixed(4)}, ${coordinates.longitude.toFixed(4)}`}
      </span>
      {!locationLoading && (
        <RefreshCw className="w-3 h-3 opacity-60 ml-0.5 hover:opacity-100 transition-opacity" />
      )}
    </button>
  );
};

export default LocationChip;
