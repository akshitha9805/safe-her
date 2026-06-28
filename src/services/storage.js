// Local Storage utility wrapper with fallbacks for safety in sandboxed or private browser environments
const isLocalStorageAvailable = () => {
  try {
    const testKey = '__storage_test__';
    localStorage.setItem(testKey, testKey);
    localStorage.removeItem(testKey);
    return true;
  } catch (e) {
    return false;
  }
};

const storageAvailable = isLocalStorageAvailable();

// Fallback in-memory store if localStorage is unavailable
const memoryStore = {};

export const storage = {
  get: (key, defaultValue = null) => {
    if (storageAvailable) {
      try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
      } catch (error) {
        console.error(`Error reading key "${key}" from localStorage:`, error);
        return defaultValue;
      }
    }
    return key in memoryStore ? memoryStore[key] : defaultValue;
  },

  set: (key, value) => {
    if (storageAvailable) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch (error) {
        console.error(`Error writing key "${key}" to localStorage:`, error);
        return false;
      }
    }
    memoryStore[key] = value;
    return true;
  },

  remove: (key) => {
    if (storageAvailable) {
      try {
        localStorage.removeItem(key);
        return true;
      } catch (error) {
        console.error(`Error removing key "${key}" from localStorage:`, error);
        return false;
      }
    }
    delete memoryStore[key];
    return true;
  },

  clear: () => {
    if (storageAvailable) {
      try {
        localStorage.clear();
        return true;
      } catch (error) {
        console.error('Error clearing localStorage:', error);
        return false;
      }
    }
    for (const key in memoryStore) {
      delete memoryStore[key];
    }
    return true;
  }
};

const CONTACTS_KEY = 'safeher_contacts';
const REPORTS_KEY = 'safeher_reports';
const SETTINGS_KEY = 'safeher_settings';
const CHECKIN_KEY = 'safeher_last_checkin';
const CACHED_GPS_KEY = 'safeher_last_known_location';
const MEDIA_KEY = 'safeher_media_logs';

export const locationCacheService = {
  getCachedLocation: () => {
    return storage.get(CACHED_GPS_KEY, {
      latitude: 40.7128,
      longitude: -74.0060,
      accuracy: 100,
      timestamp: new Date().toISOString(),
      isCached: true
    });
  },

  saveLocation: (coordinates) => {
    if (!coordinates || coordinates.isMock) return;
    const cachePayload = {
      latitude: coordinates.latitude,
      longitude: coordinates.longitude,
      accuracy: coordinates.accuracy,
      timestamp: new Date().toISOString(),
      isCached: true
    };
    storage.set(CACHED_GPS_KEY, cachePayload);
  }
};

export const contactService = {
  getContacts: () => {
    return storage.get(CONTACTS_KEY, []);
  },
  
  saveContacts: (contacts) => {
    return storage.set(CONTACTS_KEY, contacts);
  },

  addContact: (contact) => {
    const contacts = contactService.getContacts();
    const newContact = {
      id: Date.now().toString(),
      ...contact
    };
    contacts.push(newContact);
    contactService.saveContacts(contacts);
    return newContact;
  },

  updateContact: (id, updatedContact) => {
    const contacts = contactService.getContacts();
    const index = contacts.findIndex(c => c.id === id);
    if (index !== -1) {
      contacts[index] = { ...contacts[index], ...updatedContact };
      contactService.saveContacts(contacts);
      return contacts[index];
    }
    return null;
  },

  deleteContact: (id) => {
    const contacts = contactService.getContacts();
    const filtered = contacts.filter(c => c.id !== id);
    return contactService.saveContacts(filtered);
  }
};

export const reportService = {
  getReports: () => {
    return storage.get(REPORTS_KEY, []);
  },

  saveReports: (reports) => {
    return storage.set(REPORTS_KEY, reports);
  },

  addReport: (report) => {
    const reports = reportService.getReports();
    const newReport = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      ...report
    };
    reports.unshift(newReport); // newest first
    reportService.saveReports(reports);
    return newReport;
  },

  deleteReport: (id) => {
    const reports = reportService.getReports();
    const filtered = reports.filter(r => r.id !== id);
    return reportService.saveReports(filtered);
  }
};

export const mediaService = {
  getMediaLogs: () => {
    return storage.get(MEDIA_KEY, []);
  },

  saveMediaLogs: (logs) => {
    return storage.set(MEDIA_KEY, logs);
  },

  addMediaLog: (type, dataUrl) => {
    const logs = mediaService.getMediaLogs();
    const newLog = {
      id: Date.now().toString(),
      type, // 'audio' | 'video'
      dataUrl, // base64 payload
      timestamp: new Date().toISOString()
    };
    logs.unshift(newLog);
    mediaService.saveMediaLogs(logs);
    return newLog;
  },

  deleteMediaLog: (id) => {
    const logs = mediaService.getMediaLogs();
    const filtered = logs.filter(l => l.id !== id);
    return mediaService.saveMediaLogs(filtered);
  }
};

export const checkinService = {
  getLastCheckin: () => {
    return storage.get(CHECKIN_KEY, null);
  },

  saveCheckin: (status) => {
    const checkin = {
      timestamp: new Date().toISOString(),
      status
    };
    storage.set(CHECKIN_KEY, checkin);
    return checkin;
  }
};

export const dataService = {
  exportData: () => {
    try {
      const data = {
        contacts: contactService.getContacts(),
        reports: reportService.getReports(),
        lastCheckin: checkinService.getLastCheckin(),
        media: mediaService.getMediaLogs(),
        settings: storage.get(SETTINGS_KEY, {}),
        exportedAt: new Date().toISOString()
      };
      const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(data, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute('href', dataStr);
      downloadAnchor.setAttribute('download', `safeher_backup_${new Date().toISOString().split('T')[0]}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      return true;
    } catch (err) {
      console.error('Failed to export data', err);
      return false;
    }
  },

  importData: (jsonData) => {
    try {
      if (jsonData.contacts) contactService.saveContacts(jsonData.contacts);
      if (jsonData.reports) reportService.saveReports(jsonData.reports);
      if (jsonData.media) mediaService.saveMediaLogs(jsonData.media);
      if (jsonData.lastCheckin) storage.set(CHECKIN_KEY, jsonData.lastCheckin);
      if (jsonData.settings) storage.set(SETTINGS_KEY, jsonData.settings);
      return true;
    } catch (err) {
      console.error('Failed to import data', err);
      return false;
    }
  },

  clearAllData: () => {
    storage.clear();
  }
};
