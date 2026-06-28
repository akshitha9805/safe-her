import React from 'react';
import { Phone, Edit2, Trash2, User, MessageCircle, MessageSquare } from 'lucide-react';

export const ContactCard = ({ contact, onEdit, onDelete }) => {
  const { name, phone, relationship } = contact;

  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
  const smsHref = `sms:${phone}`;
  const whatsappHref = `https://wa.me/${phone}`;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-100 dark:border-slate-800/80 shadow-premium flex items-center justify-between transition-all duration-300 hover:shadow-premium-hover hover:border-slate-200 dark:hover:border-slate-700">
      <div className="flex items-center gap-4 min-w-0">
        {/* Avatar */}
        <div className="w-12 h-12 rounded-2xl bg-secondary-soft dark:bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
          <User className="w-6 h-6" />
        </div>
        
        {/* Details */}
        <div className="min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <h4 className="font-bold text-slate-900 dark:text-white text-sm leading-tight truncate max-w-[120px]">
              {name}
            </h4>
            <span className="text-[9px] bg-secondary-soft text-secondary dark:bg-secondary/15 dark:text-secondary font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shrink-0">
              {relationship}
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium font-mono select-all truncate">
            {phone}
          </p>
        </div>
      </div>

      {/* Quick Messaging & Call Links */}
      <div className="flex items-center gap-1.5 ml-2 shrink-0">
        {/* Call */}
        <a
          href={`tel:${phone}`}
          className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-850 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors focus:outline-none focus:ring-2 focus:ring-secondary"
          title={`Call ${name}`}
          aria-label={`Call ${name}`}
        >
          <Phone className="w-3.5 h-3.5" />
        </a>

        {/* SMS */}
        <a
          href={smsHref}
          className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-850 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors focus:outline-none focus:ring-2 focus:ring-secondary"
          title={`SMS ${name}`}
          aria-label={`SMS ${name}`}
        >
          <MessageSquare className="w-3.5 h-3.5" />
        </a>

        {/* WhatsApp */}
        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-850 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors focus:outline-none focus:ring-2 focus:ring-secondary"
          title={`WhatsApp ${name}`}
          aria-label={`WhatsApp ${name}`}
        >
          <MessageCircle className="w-3.5 h-3.5" />
        </a>

        {/* Edit */}
        <button
          onClick={() => onEdit(contact)}
          className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-850 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors focus:outline-none focus:ring-2 focus:ring-secondary"
          title={`Edit ${name}`}
          aria-label={`Edit ${name}`}
        >
          <Edit2 className="w-3.5 h-3.5" />
        </button>

        {/* Delete */}
        <button
          onClick={() => onDelete(contact.id)}
          className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/20 dark:hover:bg-rose-950/40 text-rose-650 dark:text-rose-400 transition-colors focus:outline-none focus:ring-2 focus:ring-rose-500"
          title={`Delete ${name}`}
          aria-label={`Delete ${name}`}
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

export default ContactCard;
