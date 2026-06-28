import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import { WifiOff, ShieldAlert, Map } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DEMO_ZONES } from '../data/demoZones';
import 'leaflet/dist/leaflet.css';

// Inline CSS overrides for Leaflet popups
const popupStyles = `
  .leaflet-popup-content-wrapper {
    background: #FFFFFF !important;
    color: #1A1B25 !important;
    border-radius: 1rem !important;
    padding: 2px !important;
    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1) !important;
  }
  .dark .leaflet-popup-content-wrapper {
    background: #1e2130 !important;
    color: #FAF9F6 !important;
    border: 1px solid #2E2F3E !important;
  }
  .leaflet-popup-tip {
    background: #FFFFFF !important;
  }
  .dark .leaflet-popup-tip {
    background: #1e2130 !important;
  }
`;

// Helper custom icons
const createUserIcon = () => L.divIcon({
  html: `<div class="relative w-8 h-8 flex items-center justify-center">
           <div class="absolute w-8 h-8 bg-indigo-500/30 rounded-full animate-ping"></div>
           <div class="absolute w-4 h-4 bg-indigo-500 border-2 border-white rounded-full shadow-lg"></div>
         </div>`,
  className: '',
  iconSize: [32, 32],
  iconAnchor: [16, 16]
});

const createZoneMarkerIcon = (type) => {
  const color = type === 'safe' ? '#10B981' : '#EF4444';
  const bgColor = type === 'safe' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)';
  return L.divIcon({
    html: `<div class="w-6 h-6 rounded-full flex items-center justify-center border-2 shadow-md" style="background-color: ${bgColor}; border-color: ${color}">
             <div class="w-2.5 h-2.5 rounded-full" style="background-color: ${color}"></div>
           </div>`,
    className: '',
    iconSize: [24, 24],
    iconAnchor: [12, 12]
  });
};

// Component to dynamically recenter map when coordinates change
const RecenterMap = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    if (center && center[0] && center[1]) {
      map.setView(center, map.getZoom());
    }
  }, [center, map]);
  return null;
};

export const SafeMap = () => {
  const { coordinates, locationLoading, locationError } = useApp();
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [hasTileError, setHasTileError] = useState(false);

  // Monitor network status
  useEffect(() => {
    const goOnline = () => {
      setIsOnline(true);
      setHasTileError(false);
    };
    const goOffline = () => {
      setIsOnline(false);
    };
    
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  const center = [coordinates.latitude, coordinates.longitude];

  // If offline or map failed to load tiles, render the custom SVG fallback
  if (!isOnline || hasTileError) {
    return (
      <div className="relative w-full h-[380px] bg-slate-50 dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-100 dark:border-slate-800/80 flex flex-col items-center justify-center p-6 text-center">
        <img
          src="/offline-map-placeholder.svg"
          alt="Offline map fallback illustration"
          className="w-full max-w-[280px] h-auto mb-4"
        />
        <div className="absolute top-4 right-4 bg-rose-500/10 text-rose-500 text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-rose-500/20">
          <WifiOff className="w-3.5 h-3.5" />
          <span>Offline Mode</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[380px] bg-slate-50 dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-premium">
      <style>{popupStyles}</style>

      {/* Loading overlay */}
      {locationLoading && (
        <div className="absolute inset-0 bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm z-30 flex flex-col items-center justify-center text-slate-500 dark:text-slate-400 gap-3">
          <div className="w-8 h-8 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin"></div>
          <span className="text-xs font-semibold">Updating Safe Map...</span>
        </div>
      )}

      {/* Map Container */}
      <MapContainer
        center={center}
        zoom={14}
        className="w-full h-full z-10"
        zoomControl={false}
      >
        <RecenterMap center={center} />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          eventHandlers={{
            tileerror: (error) => {
              console.warn("Tile loading failed, switching to offline fallback", error);
              setHasTileError(true);
            }
          }}
        />

        {/* User Marker */}
        <Marker position={center} icon={createUserIcon()}>
          <Popup className="custom-popup">
            <div className="p-1 font-sans text-xs">
              <p className="font-bold text-slate-900 dark:text-white">Your Location</p>
              <p className="text-slate-500 dark:text-slate-450 mt-0.5">Accurate to {coordinates.accuracy.toFixed(0)}m.</p>
            </div>
          </Popup>
        </Marker>

        {/* Demo Safety/Caution Zones */}
        {DEMO_ZONES.map((zone) => (
          <React.Fragment key={zone.id}>
            <Circle
              center={[zone.latitude, zone.longitude]}
              radius={zone.radius}
              pathOptions={{
                color: zone.type === 'safe' ? '#10B981' : '#EF4444',
                fillColor: zone.type === 'safe' ? '#10B981' : '#EF4444',
                fillOpacity: 0.15,
                weight: 1.5
              }}
            />
            <Marker
              position={[zone.latitude, zone.longitude]}
              icon={createZoneMarkerIcon(zone.type)}
            >
              <Popup>
                <div className="p-1 font-sans text-xs max-w-[200px]">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className={`w-2.5 h-2.5 rounded-full ${zone.type === 'safe' ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
                    <p className="font-bold text-slate-900 dark:text-white capitalize">{zone.name}</p>
                  </div>
                  <p className="text-slate-500 dark:text-slate-400 text-[10px] leading-relaxed">{zone.description}</p>
                </div>
              </Popup>
            </Marker>
          </React.Fragment>
        ))}
      </MapContainer>

      {/* Floating map metadata tags */}
      <div className="absolute bottom-4 left-4 z-20 flex gap-2 pointer-events-none select-none">
        <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-2xl text-[10px] font-bold text-slate-700 dark:text-slate-300 shadow-md border border-slate-100 dark:border-slate-800 flex items-center gap-1">
          <Map className="w-3.5 h-3.5 text-secondary" />
          <span>2 Safe Zones</span>
        </div>
        <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-2xl text-[10px] font-bold text-slate-700 dark:text-slate-300 shadow-md border border-slate-100 dark:border-slate-800 flex items-center gap-1">
          <ShieldAlert className="w-3.5 h-3.5 text-rose-500" />
          <span>2 Caution Zones</span>
        </div>
      </div>
    </div>
  );
};

export default SafeMap;
