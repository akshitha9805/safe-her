import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SOSButton = () => {
  const { triggerSOS } = useApp();

  return (
    <div className="relative flex items-center justify-center py-10 select-none">
      {/* Staggered concentric pulsing background waves */}
      <motion.div
        animate={{
          scale: [1, 1.4, 1.8],
          opacity: [0.6, 0.3, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 2.5,
          ease: "easeOut"
        }}
        className="absolute w-56 h-56 rounded-full bg-rose-500/20 dark:bg-rose-500/10 pointer-events-none"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1.6],
          opacity: [0.8, 0.4, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 2.5,
          delay: 0.8,
          ease: "easeOut"
        }}
        className="absolute w-56 h-56 rounded-full bg-rose-500/20 dark:bg-rose-500/10 pointer-events-none"
      />
      <motion.div
        animate={{
          scale: [1, 1.2, 1.4],
          opacity: [0.9, 0.5, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 2.5,
          delay: 1.6,
          ease: "easeOut"
        }}
        className="absolute w-56 h-56 rounded-full bg-rose-500/25 dark:bg-rose-500/15 pointer-events-none"
      />

      {/* Main SOS button trigger */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={triggerSOS}
        className="relative w-48 h-48 rounded-full bg-gradient-to-tr from-rose-600 to-rose-450 dark:from-rose-700 dark:to-rose-500 text-white flex flex-col items-center justify-center shadow-sos-glow border-8 border-rose-100 dark:border-slate-800 outline-none focus:ring-4 focus:ring-rose-500/50 focus:ring-offset-4 dark:focus:ring-offset-slate-900 transition-shadow duration-300 z-10"
        aria-label="Activate Emergency SOS. Tapping starts a 3-second countdown to alert trusted contacts."
      >
        <ShieldAlert className="w-16 h-16 mb-2" />
        <span className="text-2xl font-black tracking-widest uppercase">
          SOS
        </span>
        <span className="text-[10px] font-bold tracking-wider opacity-90 uppercase mt-1">
          Tap to Trigger
        </span>
      </motion.button>
    </div>
  );
};

export default SOSButton;
