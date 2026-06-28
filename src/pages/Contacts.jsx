import React, { useState } from 'react';
import { Plus, X, Users, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ContactCard from '../components/ContactCard';
import EmptyState from '../components/EmptyState';
import ConfirmDialog from '../components/ConfirmDialog';

export const Contacts = () => {
  const { contacts, addContact, updateContact, deleteContact } = useApp();

  // Form visibility & edit states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  
  // Dialog state for deletion confirmation
  const [deleteId, setDeleteId] = useState(null);

  // Form Fields
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [relationship, setRelationship] = useState('Friend');
  
  // Validation Errors
  const [errors, setErrors] = useState({});

  const relationships = ['Family', 'Friend', 'Partner', 'Responder', 'Other'];

  const validateForm = () => {
    const tempErrors = {};
    if (!name.trim()) {
      tempErrors.name = 'Contact name is required.';
    } else if (name.length < 2) {
      tempErrors.name = 'Name should be at least 2 characters.';
    }

    // Phone validation: basic format check (digits, optional +, space, dashes)
    const phoneRegex = /^\+?[0-9\s-]{7,15}$/;
    if (!phone.trim()) {
      tempErrors.phone = 'Phone number is required.';
    } else if (!phoneRegex.test(phone)) {
      tempErrors.phone = 'Please enter a valid phone number (7-15 digits).';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleOpenAddForm = () => {
    setEditingContact(null);
    setName('');
    setPhone('');
    setRelationship('Friend');
    setErrors({});
    setIsFormOpen(true);
  };

  const handleOpenEditForm = (contact) => {
    setEditingContact(contact);
    setName(contact.name);
    setPhone(contact.phone);
    setRelationship(contact.relationship);
    setErrors({});
    setIsFormOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const contactData = { name: name.trim(), phone: phone.trim(), relationship };

    if (editingContact) {
      updateContact(editingContact.id, contactData);
    } else {
      addContact(contactData);
    }

    setIsFormOpen(false);
    setEditingContact(null);
  };

  const handleOpenDeleteDialog = (id) => {
    setDeleteId(id);
  };

  const handleConfirmDelete = () => {
    if (deleteId) {
      deleteContact(deleteId);
      setDeleteId(null);
    }
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Page Header */}
      <div className="flex flex-col gap-2 items-start">
        <span className="text-[10px] font-black uppercase tracking-wider text-secondary bg-secondary-soft dark:bg-secondary/15 dark:text-indigo-400 px-3 py-1 rounded-full">
          SafeHer Circles
        </span>
        <div className="flex justify-between items-center w-full">
          <h1 className="text-3xl font-black text-slate-900 dark:text-white leading-tight">
            Trusted Network
          </h1>
          {!isFormOpen && (
            <button
              onClick={handleOpenAddForm}
              className="py-3 px-4 rounded-2xl bg-secondary hover:bg-secondary-hover text-white text-xs font-bold shadow-lg transition-all active:scale-95 flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2 dark:focus:ring-offset-slate-900"
              aria-label="Add a new trusted contact"
            >
              <Plus className="w-4 h-4" />
              <span>Add Contact</span>
            </button>
          )}
        </div>
      </div>

      {/* Slide down / Inline entry Form */}
      {isFormOpen && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-premium relative animate-fadeIn">
          <button
            onClick={() => setIsFormOpen(false)}
            className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors rounded-full p-1"
            aria-label="Close contact entry form"
          >
            <X className="w-5 h-5" />
          </button>
          
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
            {editingContact ? 'Modify Trusted Contact' : 'Register Safety Contact'}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name Input */}
            <div>
              <label htmlFor="name-input" className="block text-xs font-bold uppercase tracking-wider text-slate-450 dark:text-slate-500 mb-1.5">
                Full Name
              </label>
              <input
                id="name-input"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Jane Doe"
                className={`w-full py-3 px-4 rounded-2xl border bg-slate-50 dark:bg-slate-850/50 text-slate-900 dark:text-white text-sm outline-none transition-all focus:ring-2 focus:ring-secondary ${
                  errors.name ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-200 dark:border-slate-800 focus:border-secondary'
                }`}
              />
              {errors.name && (
                <p className="text-[10px] font-bold text-rose-500 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
                </p>
              )}
            </div>

            {/* Phone Input */}
            <div>
              <label htmlFor="phone-input" className="block text-xs font-bold uppercase tracking-wider text-slate-450 dark:text-slate-500 mb-1.5">
                Phone Number
              </label>
              <input
                id="phone-input"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. +1 555 123 4567"
                className={`w-full py-3 px-4 rounded-2xl border bg-slate-50 dark:bg-slate-850/50 text-slate-900 dark:text-white text-sm outline-none transition-all focus:ring-2 focus:ring-secondary ${
                  errors.phone ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-200 dark:border-slate-800 focus:border-secondary'
                }`}
              />
              {errors.phone && (
                <p className="text-[10px] font-bold text-rose-500 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.phone}
                </p>
              )}
            </div>

            {/* Relationship Select */}
            <div>
              <label htmlFor="relationship-select" className="block text-xs font-bold uppercase tracking-wider text-slate-450 dark:text-slate-500 mb-1.5">
                Relationship
              </label>
              <select
                id="relationship-select"
                value={relationship}
                onChange={(e) => setRelationship(e.target.value)}
                className="w-full py-3 px-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850/50 text-slate-900 dark:text-white text-sm outline-none focus:border-secondary focus:ring-2 focus:ring-secondary"
              >
                {relationships.map((rel) => (
                  <option key={rel} value={rel} className="dark:bg-slate-900">
                    {rel}
                  </option>
                ))}
              </select>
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
                className="flex-1 py-3 px-4 rounded-2xl bg-secondary hover:bg-secondary-hover text-white text-sm font-semibold shadow-md active:scale-95 transition-all"
              >
                {editingContact ? 'Save Changes' : 'Register Contact'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Main Body - List of Cards */}
      {contacts.length === 0 ? (
        <EmptyState
          type="contacts"
          title="No Trusted Contacts"
          description="Build your safety circle. Registered contacts will immediately receive coordinates when the SOS button is triggered."
          actionText="Add Trusted Contact"
          onAction={handleOpenAddForm}
        />
      ) : (
        <div className="space-y-3">
          <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 select-none">
            <span>Safety Network Members</span>
            <span>Total: {contacts.length}</span>
          </div>
          <div className="grid gap-3">
            {contacts.map((contact) => (
              <ContactCard
                key={contact.id}
                contact={contact}
                onEdit={handleOpenEditForm}
                onDelete={handleOpenDeleteDialog}
              />
            ))}
          </div>
        </div>
      )}

      {/* Reusable Confirm Dialog for Deleting Contacts */}
      <ConfirmDialog
        isOpen={deleteId !== null}
        onClose={() => setDeleteId(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Contact?"
        message="Are you sure you want to remove this contact? They will no longer be notified during an active SOS event."
        confirmText="Remove Member"
        cancelText="Keep Member"
        type="danger"
      />
    </div>
  );
};

export default Contacts;
