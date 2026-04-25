import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock } from 'lucide-react';
import Countdown from './components/Countdown';
import NotificationManager from './components/NotificationManager';
import ContextualMessages from './components/ContextualMessages';
import ShareButton from './components/ShareButton';
import { getDaysRemaining, formatHebrewDate, getIsraelTime } from './utils/time';

export default function App() {
  const [currentDate, setCurrentDate] = useState('');
  const [daysRemaining, setDaysRemaining] = useState(getDaysRemaining());

  useEffect(() => {
    const update = () => {
      setCurrentDate(formatHebrewDate(getIsraelTime()));
      setDaysRemaining(getDaysRemaining());
    };
    update();
    const interval = setInterval(update, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white" dir="rtl">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="border-b border-slate-800 bg-slate-950"
      >
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🇮🇱</span>
            <h1 className="text-lg font-bold text-white tracking-tight">
              ספירה לאחור
            </h1>
          </div>
          <div className="flex items-center gap-2 text-slate-500 text-xs">
            <Clock className="w-3.5 h-3.5" />
            <span>{currentDate}</span>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 py-8 space-y-8">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-6">
            <Calendar className="w-4 h-4 text-blue-400" />
            <span className="text-blue-300 text-sm font-medium">
              יום העצמאות תשפ״ח
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2 leading-tight">
            ספירה לאחור ליום העצמאות
          </h2>
          <p className="text-slate-400 text-base mb-1">
            11 במאי 2027 • יום ג׳
          </p>
          <p className="text-slate-600 text-sm">
            נותרו <span className="text-white font-bold text-lg">{daysRemaining}</span> ימים
          </p>
        </motion.section>

        {/* Countdown */}
        <Countdown />

        {/* Divider */}
        <div className="border-t border-slate-800" />

        {/* Contextual Messages */}
        <ContextualMessages />

        {/* Divider */}
        <div className="border-t border-slate-800" />

        {/* Notifications */}
        <NotificationManager />

        {/* Share */}
        <ShareButton />

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="text-center py-8 border-t border-slate-800"
        >
          <p className="text-slate-600 text-xs">
            הזמן מחושב לפי אזור הזמן של ישראל (UTC+2/3) • כל ההתראות מופעלות רק באישורכם
          </p>
          <p className="text-slate-700 text-xs mt-1">
            aplakat le-acheret 🇮🇱
          </p>
        </motion.footer>
      </main>
    </div>
  );
}