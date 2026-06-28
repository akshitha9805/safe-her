import { useState, useEffect, useRef } from 'react';

const DEFAULT_COORDS = {
  latitude: 40.7128,
  longitude: -74.0060,
  accuracy: 100,
  isMock: true
};

export const useGeolocation = (options = {}) => {
  const [state, setState] = useState({
    loading: true,
    coordinates: DEFAULT_COORDS,
    error: null,
    accuracyStatus: 'unknown', // 'high', 'medium', 'low', 'mock'
  });

  const watchId = useRef(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      setState({
        loading: false,
        coordinates: DEFAULT_COORDS,
        error: 'Geolocation is not supported by this browser.',
        accuracyStatus: 'mock'
      });
      return;
    }

    const handleSuccess = (position) => {
      const { latitude, longitude, accuracy } = position.coords;
      let accuracyStatus = 'low';
      if (accuracy <= 20) {
        accuracyStatus = 'high';
      } else if (accuracy <= 80) {
        accuracyStatus = 'medium';
      }

      setState({
        loading: false,
        coordinates: {
          latitude,
          longitude,
          accuracy,
          isMock: false
        },
        error: null,
        accuracyStatus
      });
    };

    const handleError = (error) => {
      let errorMessage = 'An unknown location error occurred.';
      switch (error.code) {
        case error.PERMISSION_DENIED:
          errorMessage = 'Location access denied. Check site permissions.';
          break;
        case error.POSITION_UNAVAILABLE:
          errorMessage = 'Location details unavailable from device GPS.';
          break;
        case error.TIMEOUT:
          errorMessage = 'Location request timed out. Weak GPS signal.';
          break;
      }
      
      setState(prev => ({
        ...prev,
        loading: false,
        error: errorMessage,
        accuracyStatus: 'mock'
        // We preserve our DEFAULT_COORDS initialized in state
      }));
    };

    const geoOptions = {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 5000,
      ...options
    };

    try {
      watchId.current = navigator.geolocation.watchPosition(handleSuccess, handleError, geoOptions);
    } catch (err) {
      setState({
        loading: false,
        coordinates: DEFAULT_COORDS,
        error: 'Unable to start geolocation watching: ' + err.message,
        accuracyStatus: 'mock'
      });
    }

    return () => {
      if (watchId.current !== null) {
        navigator.geolocation.clearWatch(watchId.current);
      }
    };
  }, []);

  const refreshLocation = () => {
    if (!navigator.geolocation) return;
    setState(prev => ({ ...prev, loading: true }));
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        let accuracyStatus = 'low';
        if (accuracy <= 20) {
          accuracyStatus = 'high';
        } else if (accuracy <= 80) {
          accuracyStatus = 'medium';
        }
        setState({
          loading: false,
          coordinates: { latitude, longitude, accuracy, isMock: false },
          error: null,
          accuracyStatus
        });
      },
      (error) => {
        console.warn("Manual location refresh failed, keeping last coordinates.", error);
        setState(prev => ({ ...prev, loading: false }));
      },
      { enableHighAccuracy: true, timeout: 5000 }
    );
  };

  return { ...state, refreshLocation };
};
