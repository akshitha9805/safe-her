import React from 'react';
import { motion } from 'framer-motion';

export const CountdownRing = ({ countdown, maxDuration = 3 }) => {
  const size = 160;
  const stroke = 8;
  const center = size / 2;
  const radius = center - stroke * 2;
  const circumference = radius * 2 * Math.PI;
  
  // Calculate offset based on countdown remaining
  const strokeDashoffset = circumference - (countdown / maxDuration) * circumference;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg className="w-full h-full transform -rotate-90">
        {/* Background circle */}
        <circle
          stroke="rgba(255, 77, 109, 0.15)"
          fill="transparent"
          strokeWidth={stroke}
          r={radius}
          cx={center}
          cy={center}
          className="dark:stroke-rose-950/20"
        />
        {/* Animated ring */}
        <motion.circle
          stroke="#FF4D6D"
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={`${circumference} ${circumference}`}
          style={{ strokeDashoffset }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1, ease: 'linear' }}
          strokeLinecap="round"
          r={radius}
          cx={center}
          cy={center}
        />
      </svg>
      
      {/* Central countdown text with pulse animation */}
      <div className="absolute flex flex-col items-center justify-center">
        <motion.span
          key={countdown}
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="text-5xl font-black text-rose-500 dark:text-rose-400 select-none"
        >
          {countdown}
        </motion.span>
        <span className="text-[10px] uppercase font-bold tracking-wider text-slate-450 dark:text-slate-500 mt-1 select-none">
          Seconds
        </span>
      </div>
    </div>
  );
};

export default CountdownRing;
