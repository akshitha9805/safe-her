import React, { useState } from 'react';
import { ShieldAlert, Plus, X, AlertTriangle, Calendar, MapPin, Trash2, Info, Eye, Lightbulb, ShieldCheck, Skull } from 'lucide-react';
import { useApp } from '../context/AppContext';
import EmptyState from '../components/EmptyState';
import ConfirmDialog from '../components/ConfirmDialog';
import { INCIDENT_CATEGORIES } from '../services/mockIncidentData';

export const Reports = () => {
  const { reports, addReport, deleteReport, coordinates, locationLoading } = useApp();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  // Form Fields
  const [category, setCategory] = useState(INCIDENT_CATEGORIES[0].id);
  const [locationName, setLocationName] = useState('');
  const [description, setDescription] = useState('');
  const [customCoordinates, setCustomCoordinates] = useState(false);
  const [latVal, setLatVal] = useState(coordinates.latitude);
  const [lngVal, setLngVal] = useState(coordinates.longitude);
  
  // Validation Errors
  const [errors, setErrors] = useState({});

  // Helper icons selector
  const getCategoryIcon = (catId) => {
    switch (catId) {
      case 'harassment': return AlertTriangle;
      case 'suspicious': return Eye;
      case 'lighting': return Lightbulb;
      case 'theft': return ShieldCheck;
      case 'danger': return Skull;
      default: return Info;
    }
  };

  const validateForm = () => {
    const tempErrors = {};
    if (!locationName.trim()) {
      tempErrors.locationName = 'General location/street name is required.';
    } else if (locationName.length < 3) {
      tempErrors.locationName = 'Location name should be at least 3 characters.';
    }

    if (!description.trim()) {
      tempErrors.description = 'A brief description of the incident is required.';
    } else if (description.length < 10) {
      tempErrors.description = 'Please describe the incident in at least 10 characters.';
    }

    if (customCoordinates) {
      const lat = parseFloat(latVal);
      const lng = parseFloat(lngVal);
      if (isNaN(lat) || lat < -90 || lat > 90) {
        tempErrors.latVal = 'Latitude must be between -90 and 90.';
      }
      if (isNaN(lng) || lng < -180 || lng > 180) {
        tempErrors.lngVal = 'Longitude must be between -180 and 180.';
      }
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleOpenForm = () => {
    setCategory(INCIDENT_CATEGORIES[0].id);
    setLocationName('');
    setDescription('');
    setCustomCoordinates(false);
    setLatVal(coordinates.latitude);
    setLngVal(coordinates.longitude);
    setErrors({});
    setIsFormOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const matchedCat = INCIDENT_CATEGORIES.find(c => c.id === category);

    const reportData = {
      category,
      categoryLabel: matchedCat ? matchedCat.label : 'Other Safety Concern',
      locationName: locationName.trim(),
      description: description.trim(),
      severity: matchedCat ? matchedCat.severity : 'medium',
      latitude: customCoordinates ? parseFloat(latVal) : coordinates.latitude,
      longitude: customCoordinates ? parseFloat(lngVal) : coordinates.longitude
    };

    addReport(reportData);
    setIsFormOpen(false);
  };

  const handleOpenDeleteDialog = (id) => {
    setDeleteId(id);
  };

  const handleConfirmDelete = () => {
    if (deleteId) {
      deleteReport(deleteId);
      setDeleteId(null);
    }
  };

  const formatTimestamp = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString() + ' @ ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="flex flex-col gap-2 items-start">
        <span className="text-[10px] font-black uppercase tracking-wider text-secondary bg-secondary-soft dark:bg-secondary/15 dark:text-indigo-400 px-3 py-1 rounded-full">
          SafeHer Community Ledger
        </span>
        <div className="flex justify-between items-center w-full">
          <h1 className="text-3xl font-black text-slate-900 dark:text-white leading-tight">
            Incident Reports
          </h1>
          {!isFormOpen && (
            <button
              onClick={handleOpenForm}
              className="py-3 px-4 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold shadow-lg transition-all active:scale-95 flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
              aria-label="File a new safety report"
            >
              <Plus className="w-4 h-4" />
              <span>Report Issue</span>
            </button>
          )}
        </div>
      </div>

      {/* Slide down form */}
      {isFormOpen && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-premium relative animate-fadeIn">
          <button
            onClick={() => setIsFormOpen(false)}
            className="absolute top-4 right-4 text-slate-400 hover:text-slate-650 dark:hover:text-slate-200 transition-colors rounded-full p-1"
            aria-label="Close report entry form"
          >
            <X className="w-5 h-5" />
          </button>
          
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
            File Safety Incidents
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Category Select */}
            <div>
              <label htmlFor="category-select" className="block text-xs font-bold uppercase tracking-wider text-slate-450 dark:text-slate-500 mb-1.5">
                Incident Category
              </label>
              <select
                id="category-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full py-3 px-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850/50 text-slate-900 dark:text-white text-sm outline-none focus:border-rose-550 focus:ring-2 focus:ring-rose-500"
              >
                {INCIDENT_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id} className="dark:bg-slate-900">
                    {cat.label} ({cat.severity})
                  </option>
                ))}
              </select>
            </div>

            {/* Location Name */}
            <div>
              <label htmlFor="location-name-input" className="block text-xs font-bold uppercase tracking-wider text-slate-450 dark:text-slate-500 mb-1.5">
                Location Area / Intersection
              </label>
              <input
                id="location-name-input"
                type="text"
                value={locationName}
                onChange={(e) => setLocationName(e.target.value)}
                placeholder="e.g. Broadway Ave near the Subway exit"
                className={`w-full py-3 px-4 rounded-2xl border bg-slate-50 dark:bg-slate-850/50 text-slate-900 dark:text-white text-sm outline-none transition-all focus:ring-2 focus:ring-rose-500 ${
                  errors.locationName ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-200 dark:border-slate-800 focus:border-rose-550'
                }`}
              />
              {errors.locationName && (
                <p className="text-[10px] font-bold text-rose-500 mt-1 flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" /> {errors.locationName}
                </p>
              )}
            </div>

            {/* Coordinate Autofill Indicator */}
            <div className="bg-slate-50 dark:bg-slate-850/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-450 dark:text-slate-500">
                  Coordinates Logging
                </span>
                <button
                  type="button"
                  onClick={() => setCustomCoordinates(!customCoordinates)}
                  className="text-[10px] font-bold text-secondary dark:text-indigo-400 hover:underline outline-none"
                >
                  {customCoordinates ? 'Use Auto GPS' : 'Edit Manually'}
                </button>
              </div>

              {!customCoordinates ? (
                <p className="text-xs text-slate-500 dark:text-slate-450 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-rose-500" />
                  Auto-logged: {coordinates.latitude.toFixed(5)}, {coordinates.longitude.toFixed(5)}
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-3 mt-2 animate-fadeIn">
                  <div>
                    <input
                      type="text"
                      value={latVal}
                      onChange={(e) => setLatVal(e.target.value)}
                      placeholder="Latitude"
                      className={`w-full py-2 px-3 rounded-xl border bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs outline-none focus:ring-1 focus:ring-rose-500 ${
                        errors.latVal ? 'border-rose-500' : 'border-slate-200 dark:border-slate-800'
                      }`}
                    />
                    {errors.latVal && <p className="text-[9px] font-bold text-rose-500 mt-1">{errors.latVal}</p>}
                  </div>
                  <div>
                    <input
                      type="text"
                      value={lngVal}
                      onChange={(e) => setLngVal(e.target.value)}
                      placeholder="Longitude"
                      className={`w-full py-2 px-3 rounded-xl border bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs outline-none focus:ring-1 focus:ring-rose-500 ${
                        errors.lngVal ? 'border-rose-500' : 'border-slate-200 dark:border-slate-800'
                      }`}
                    />
                    {errors.lngVal && <p className="text-[9px] font-bold text-rose-500 mt-1">{errors.lngVal}</p>}
                  </div>
                </div>
              )}
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description-input" className="block text-xs font-bold uppercase tracking-wider text-slate-450 dark:text-slate-500 mb-1.5">
                Description of Danger/Activity
              </label>
              <textarea
                id="description-input"
                rows="3"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what occurred, lighting conditions, or individuals involved..."
                className={`w-full py-3 px-4 rounded-2xl border bg-slate-50 dark:bg-slate-850/50 text-slate-900 dark:text-white text-sm outline-none transition-all focus:ring-2 focus:ring-rose-500 resize-none ${
                  errors.description ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-200 dark:border-slate-800 focus:border-rose-550'
                }`}
              ></textarea>
              {errors.description && (
                <p className="text-[10px] font-bold text-rose-500 mt-1 flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" /> {errors.description}
                </p>
              )}
            </div>

            {/* Submit buttons */}
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="flex-1 py-3 px-4 rounded-2xl border border-slate-200 dark:border-slate-800 text-sm font-semibold text-slate-650 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-850/50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-3 px-4 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white text-sm font-semibold shadow-md active:scale-95 transition-all"
              >
                Submit Report
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Main Body - List of Reports */}
      {reports.length === 0 ? (
        <EmptyState
          type="reports"
          title="No Incident Logs"
          description="Your local area list is currently clear. Keeping incidents updated helps refine localized risk metrics."
          actionText="File Initial Report"
          onAction={handleOpenForm}
        />
      ) : (
        <div className="space-y-4">
          <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 select-none">
            <span>Safety Incident Ledger</span>
            <span>Total: {reports.length}</span>
          </div>

          <div className="grid gap-4">
            {reports.map((report) => {
              const CategoryIcon = getCategoryIcon(report.category);
              
              // Mapping severity color classes
              const severityColorMap = {
                critical: 'bg-red-500/10 text-red-650 border-red-550/20 dark:bg-red-950/20 dark:text-red-400',
                high: 'bg-rose-500/10 text-rose-650 border-rose-550/20 dark:bg-rose-950/20 dark:text-rose-400',
                medium: 'bg-amber-500/10 text-amber-650 border-amber-550/20 dark:bg-amber-950/20 dark:text-amber-400',
                low: 'bg-indigo-500/10 text-indigo-650 border-indigo-550/20 dark:bg-indigo-950/20 dark:text-indigo-400'
              };

              const colorClass = severityColorMap[report.severity] || 'bg-slate-500/10 text-slate-650';

              return (
                <div
                  key={report.id}
                  className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-100 dark:border-slate-800 shadow-premium transition-all duration-300 hover:shadow-premium-hover relative group"
                >
                  {/* Delete past report trigger */}
                  <button
                    onClick={() => handleOpenDeleteDialog(report.id)}
                    className="absolute top-4 right-4 text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 transition-colors p-1"
                    title="Delete safety report"
                    aria-label={`Delete report filed at ${report.locationName}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div className="flex items-start gap-3.5">
                    {/* Category Icon */}
                    <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-850 flex items-center justify-center text-slate-600 dark:text-slate-300 shrink-0 mt-0.5 border border-slate-100 dark:border-slate-800">
                      <CategoryIcon className="w-5 h-5 text-rose-500" />
                    </div>

                    <div className="flex-1 min-w-0 pr-6">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="text-xs font-black text-slate-900 dark:text-white">
                          {report.categoryLabel}
                        </span>
                        <span className={`text-[8px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full border ${colorClass}`}>
                          {report.severity}
                        </span>
                      </div>

                      {/* Location text details */}
                      <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1 mt-1.5">
                        <MapPin className="w-3.5 h-3.5 text-secondary shrink-0" />
                        <span className="truncate">{report.locationName}</span>
                      </p>
                      
                      {/* Lat/Lng details */}
                      <p className="text-[9px] font-mono text-slate-450 dark:text-slate-500 mt-0.5">
                        Lat: {report.latitude.toFixed(5)}, Lng: {report.longitude.toFixed(5)}
                      </p>

                      {/* Description body */}
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-2.5 leading-relaxed bg-slate-50 dark:bg-slate-850/30 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                        {report.description}
                      </p>

                      {/* Calendar details */}
                      <p className="text-[9px] font-bold text-slate-400 dark:text-slate-500 flex items-center gap-1 mt-3 uppercase tracking-wider">
                        <Calendar className="w-3.5 h-3.5 shrink-0" />
                        {formatTimestamp(report.timestamp)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Confirm Deletion overlay */}
      <ConfirmDialog
        isOpen={deleteId !== null}
        onClose={() => setDeleteId(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Report?"
        message="Are you sure you want to delete this safety report? This action is permanent and will remove it from safety calculation caches."
        confirmText="Delete Report"
        cancelText="Cancel"
        type="danger"
      />
    </div>
  );
};

export default Reports;
