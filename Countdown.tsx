import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { TimeRemaining } from '../types';
import { getTimeRemaining } from '../utils/time';

interface CountdownUnitProps {
  value: number;
  label: string;
  color: string;
  delay: number;
}

function CountdownUnit({ value, label, color, delay }: CountdownUnitProps) {
  const padded = String(value).padStart(2, '0');

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6, ease: 'easeOut' }}
      className="flex flex-col items-center"
    >
      <div className="relative">
        <div className={`text-5xl sm:text-7xl md:text-8xl font-bold tabular-nums tracking-tight ${color}`}>
          {padded}
        </div>
        <div className="absolute inset-0 bg-white opacity-0 hover:opacity-5 rounded-lg transition-opacity" />
      </div>
      <div className="text-slate-400 text-sm sm:text-base mt-2 font-medium tracking-wide">
        {label}
      </div>
    </motion.div>
  );
}

function Separator({ delay }: { delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay, duration: 0.4 }}
      className="text-4xl sm:text-6xl md:text-7xl font-light text-slate-600 self-start mt-2 sm:mt-4"
    >
      :
    </motion.div>
  );
}

export default function Countdown() {
  const [time, setTime] = useState<TimeRemaining>(getTimeRemaining());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getTimeRemaining());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const isComplete = time.totalMs <= 0;

  if (isComplete) {
    return (
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="text-center py-8"
      >
        <div className="text-6xl sm:text-8xl mb-4">🇮🇱</div>
        <h2 className="text-3xl sm:text-5xl font-bold text-white mb-2">
          יום העצמאות הגיע!
        </h2>
        <p className="text-xl text-blue-300">חג שמח לכל ישראל! 🎉</p>
      </motion.div>
    );
  }

  return (
    <div className="flex items-start justify-center gap-2 sm:gap-4 md:gap-6 py-8" dir="ltr">
      <CountdownUnit value={time.days} label="ימים" color="text-white" delay={0} />
      <Separator delay={0.2} />
      <CountdownUnit value={time.hours} label="שעות" color="text-blue-400" delay={0.3} />
      <Separator delay={0.5} />
      <CountdownUnit value={time.minutes} label="דקות" color="text-sky-300" delay={0.6} />
      <Separator delay={0.8} />
      <CountdownUnit value={time.seconds} label="שניות" color="text-cyan-400" delay={0.9} />
    </div>
  );
}