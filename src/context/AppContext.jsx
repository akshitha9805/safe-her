import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { useGeolocation } from '../hooks/useGeolocation';
import { useDarkMode } from '../hooks/useDarkMode';
import { contactService, reportService, checkinService, mediaService, locationCacheService, storage } from '../services/storage';
import { calculateSafetyRisk, evaluateRouteSafety } from '../services/safetyEngine';
import { MOCK_INCIDENTS } from '../services/mockIncidentData';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [activePage, setActivePage] = useState('home');
  const { coordinates: rawCoords, loading: locationLoading, error: locationError, accuracyStatus, refreshLocation } = useGeolocation();
  const [darkMode, setDarkMode] = useDarkMode();

  // Coordinates with last-known-location caching fallback
  const [coordinates, setCoordinates] = useState(() => locationCacheService.getCachedLocation());

  // Cache location when fresh coordinates arrive
  useEffect(() => {
    if (rawCoords && !rawCoords.isMock) {
      setCoordinates(rawCoords);
      locationCacheService.saveLocation(rawCoords);
    }
  }, [rawCoords]);

  // Load lists
  const [contacts, setContacts] = useState(() => contactService.getContacts());
  const [reports, setReports] = useState(() => {
    const storedReports = reportService.getReports();
    if (storedReports.length === 0) {
      reportService.saveReports(MOCK_INCIDENTS);
      return MOCK_INCIDENTS;
    }
    return storedReports;
  });

  const [mediaLogs, setMediaLogs] = useState(() => mediaService.getMediaLogs());

  // SOS state
  const [sosState, setSosState] = useState('idle'); // 'idle' | 'countdown' | 'active'
  const [countdown, setCountdown] = useState(3);
  const [lastCheckin, setLastCheckin] = useState(() => checkinService.getLastCheckin());

  // Ride Guardian state
  const [activeRide, setActiveRide] = useState(null);
  const rideTimerRef = useRef(null);

  // Safety Check-in state
  const [activeCheckin, setActiveCheckin] = useState(null);
  const checkinTimerRef = useRef(null);
  const [checkinPromptOpen, setCheckinPromptOpen] = useState(false);

  // Safety risk analysis
  const [riskAnalysis, setRiskAnalysis] = useState(() => calculateSafetyRisk(new Date(), reports.length));

  // Recalculate risk when reports change
  useEffect(() => {
    const updateRisk = () => {
      setRiskAnalysis(calculateSafetyRisk(new Date(), reports.length));
    };
    updateRisk();
    const interval = setInterval(updateRisk, 60000);
    return () => clearInterval(interval);
  }, [reports]);

  // SOS countdown timer
  useEffect(() => {
    let timer;
    if (sosState === 'countdown') {
      if (countdown > 0) {
        timer = setTimeout(() => setCountdown(c => c - 1), 1000);
      } else {
        setSosState('active');
      }
    } else {
      setCountdown(3);
    }
    return () => clearTimeout(timer);
  }, [sosState, countdown]);

  const triggerSOS = () => {
    setCountdown(3);
    setSosState('countdown');
  };

  const cancelSOS = () => {
    setSosState('idle');
    setCountdown(3);
  };

  const deactivateSOS = () => {
    setSosState('idle');
    const checkin = checkinService.saveCheckin('Safe');
    setLastCheckin(checkin);
  };

  // Contacts CRUD
  const addContact = (contact) => {
    const newContact = contactService.addContact(contact);
    setContacts(contactService.getContacts());
    return newContact;
  };

  const updateContact = (id, updated) => {
    contactService.updateContact(id, updated);
    setContacts(contactService.getContacts());
  };

  const deleteContact = (id) => {
    contactService.deleteContact(id);
    setContacts(contactService.getContacts());
  };

  // Reports CRUD
  const addReport = (report) => {
    const newReport = reportService.addReport({
      ...report,
      latitude: report.latitude || coordinates.latitude,
      longitude: report.longitude || coordinates.longitude
    });
    setReports(reportService.getReports());
    return newReport;
  };

  const deleteReport = (id) => {
    reportService.deleteReport(id);
    setReports(reportService.getReports());
  };

  // Media logs
  const addMediaLog = (type, dataUrl) => {
    const newLog = mediaService.addMediaLog(type, dataUrl);
    setMediaLogs(mediaService.getMediaLogs());
    return newLog;
  };

  const deleteMediaLog = (id) => {
    mediaService.deleteMediaLog(id);
    setMediaLogs(mediaService.getMediaLogs());
  };

  // Ride Guardian actions
  const startRide = (routeId, destination, durationMinutes, initialParams) => {
    const evaluated = evaluateRouteSafety(initialParams);
    const ride = {
      routeId,
      destination,
      durationMinutes,
      elapsedMinutes: 0,
      safetyScore: evaluated.safetyScore,
      riskLevel: evaluated.riskLevel,
      status: evaluated.status,
      deviationDetected: false,
      unexpectedStop: false,
      routeParams: initialParams,
      startTime: new Date().toISOString()
    };
    setActiveRide(ride);

    // Periodic progress tracking simulation
    if (rideTimerRef.current) clearInterval(rideTimerRef.current);
    rideTimerRef.current = setInterval(() => {
      setActiveRide(prev => {
        if (!prev) return null;
        const nextElapsed = prev.elapsedMinutes + 1;
        if (nextElapsed >= prev.durationMinutes) {
          clearInterval(rideTimerRef.current);
          return { ...prev, elapsedMinutes: prev.durationMinutes, progress: 100 };
        }
        return {
          ...prev,
          elapsedMinutes: nextElapsed
        };
      });
    }, 10000); // 10s simulates 1 minute
  };

  const updateRideAnomaly = (deviation, stop) => {
    setActiveRide(prev => {
      if (!prev) return null;
      const updatedParams = {
        ...prev.routeParams,
        deviationDetected: deviation,
        unexpectedStop: stop
      };
      const evaluated = evaluateRouteSafety(updatedParams);
      return {
        ...prev,
        deviationDetected: deviation,
        unexpectedStop: stop,
        routeParams: updatedParams,
        safetyScore: evaluated.safetyScore,
        riskLevel: evaluated.riskLevel,
        status: evaluated.status
      };
    });
  };

  const stopRide = () => {
    if (rideTimerRef.current) {
      clearInterval(rideTimerRef.current);
      rideTimerRef.current = null;
    }
    setActiveRide(null);
    const checkin = checkinService.saveCheckin('Reached Destination Safely');
    setLastCheckin(checkin);
  };

  // Safety Check-in actions
  const startCheckin = (destination, durationMinutes) => {
    const etaTime = new Date(Date.now() + durationMinutes * 60000);
    setActiveCheckin({
      destination,
      durationMinutes,
      etaTime: etaTime.toISOString(),
      timeLeft: durationMinutes * 60 // seconds
    });

    if (checkinTimerRef.current) clearInterval(checkinTimerRef.current);
    checkinTimerRef.current = setInterval(() => {
      setActiveCheckin(prev => {
        if (!prev) return null;
        const nextTimeLeft = prev.timeLeft - 1;
        if (nextTimeLeft <= 0) {
          clearInterval(checkinTimerRef.current);
          // Auto trigger prompt or SOS alert
          setCheckinPromptOpen(true);
          return { ...prev, timeLeft: 0 };
        }
        return { ...prev, timeLeft: nextTimeLeft };
      });
    }, 1000); // counts down seconds
  };

  const resolveCheckinPrompt = (isSafe) => {
    setCheckinPromptOpen(false);
    if (isSafe) {
      // User is safe, reset or extend
      setActiveCheckin(null);
      const checkin = checkinService.saveCheckin('Safe Check-In Verified');
      setLastCheckin(checkin);
    } else {
      // User says they are NOT safe or ignores, trigger SOS!
      triggerSOS();
    }
  };

  const stopCheckin = () => {
    if (checkinTimerRef.current) {
      clearInterval(checkinTimerRef.current);
      checkinTimerRef.current = null;
    }
    setActiveCheckin(null);
    setCheckinPromptOpen(false);
  };

  const checkinUser = (status) => {
    const checkin = checkinService.saveCheckin(status);
    setLastCheckin(checkin);
  };

  const clearAppData = () => {
    storage.clear();
    setContacts([]);
    setReports([]);
    setMediaLogs([]);
    setLastCheckin(null);
    setActiveRide(null);
    setActiveCheckin(null);
    setCheckinPromptOpen(false);
    setSosState('idle');
    setRiskAnalysis(calculateSafetyRisk(new Date(), 0));
  };

  const importAppData = (jsonData) => {
    const success = dataService.importData(jsonData);
    if (success) {
      setContacts(contactService.getContacts());
      setReports(reportService.getReports());
      setMediaLogs(mediaService.getMediaLogs());
      setLastCheckin(checkinService.getLastCheckin());
    }
    return success;
  };

  return (
    <AppContext.Provider value={{
      activePage,
      setActivePage,
      coordinates,
      locationLoading,
      locationError,
      accuracyStatus,
      refreshLocation,
      darkMode,
      setDarkMode,
      contacts,
      addContact,
      updateContact,
      deleteContact,
      reports,
      addReport,
      deleteReport,
      mediaLogs,
      addMediaLog,
      deleteMediaLog,
      sosState,
      countdown,
      triggerSOS,
      cancelSOS,
      deactivateSOS,
      lastCheckin,
      checkinUser,
      riskAnalysis,
      clearAppData,
      importAppData,
      
      // Ride Guardian
      activeRide,
      startRide,
      updateRideAnomaly,
      stopRide,

      // Safety Check-in
      activeCheckin,
      startCheckin,
      stopCheckin,
      checkinPromptOpen,
      resolveCheckinPrompt
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
export default AppContext;
