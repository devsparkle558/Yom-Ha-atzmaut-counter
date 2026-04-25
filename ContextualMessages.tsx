import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Star, Flame } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { getDaysRemaining, getIsraelDateParts, getProgressPercent } from '../utils/time';
import { getActiveContextualMessage, getDynamicMessage, CONTEXTUAL_MESSAGES } from '../utils/messages';

export default function ContextualMessages() {
  const [daysRemaining, setDaysRemaining] = useState(getDaysRemaining());
  const [activeMessage, setActiveMessage] = useState(getActiveContextualMessage(getDaysRemaining(), new Date().getHours()));
  const [dynamicMsg, setDynamicMsg] = useState(getDynamicMessage(getDaysRemaining()));
  const [progress, setProgress] = useState(getProgressPercent());

  useEffect(() => {
    const interval = setInterval(() => {
      const days = getDaysRemaining();
      const parts = getIsraelDateParts();
      setDaysRemaining(days);
      setActiveMessage(getActiveContextualMessage(days, parts.hour));
      setDynamicMsg(getDynamicMessage(days));
      setProgress(getProgressPercent());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const priorityIcon = activeMessage?.priority === 'high' ? Flame : activeMessage?.priority === 'medium' ? Star : Clock;
  const priorityColor = activeMessage?.priority === 'high' ? 'text-red-400' : activeMessage?.priority === 'medium' ? 'text-amber-400' : 'text-blue-400';

  return (
    <div className="space-y-4">
      {/* Dynamic Message Banner */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="bg-slate-900 border border-slate-700 overflow-hidden">
          <CardContent className="p-5">
            <div className="flex items-start gap-3">
              <div className="text-3xl mt-0.5">
                {daysRemaining <= 3 ? '🔥' : daysRemaining <= 7 ? '⏰' : daysRemaining <= 14 ? '📌' : '🇮🇱'}
              </div>
              <div className="flex-1">
                <p className="text-white text-lg font-semibold leading-snug">
                  {dynamicMsg}
                </p>
                <p className="text-slate-500 text-xs mt-2 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  הזמן מחושב לפי אזור הזמן שלך (ישראל)
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Active Contextual Message */}
      <AnimatePresence mode="wait">
        {activeMessage && (
          <motion.div
            key={activeMessage.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
          >
            <Card className="bg-slate-900 border border-blue-500/20 overflow-hidden">
              <CardContent className="p-5">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{activeMessage.emoji}</span>
                  <div className="flex-1">
                    <p className="text-blue-200 text-base font-medium">
                      {activeMessage.message}
                    </p>
                    <div className="flex items-center gap-1.5 mt-2">
                      {(() => {
                        const Icon = priorityIcon;
                        return <Icon className={`w-3.5 h-3.5 ${priorityColor}`} />;
                      })()}
                      <span className="text-slate-500 text-xs">
                        עדיפות {activeMessage.priority === 'high' ? 'גבוהה' : activeMessage.priority === 'medium' ? 'בינונית' : 'נמוכה'}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress Bar */}
      <Card className="bg-slate-900 border border-slate-700 overflow-hidden">
        <CardContent className="p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-sm">התקדמות לעבר יום העצמאות</span>
            <span className="text-blue-400 text-sm font-medium">{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
            <motion.div
              className="bg-gradient-to-r from-blue-600 to-cyan-400 h-full rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
            />
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-slate-600 text-xs">2025</span>
            <span className="text-slate-600 text-xs">11.05.2027</span>
          </div>
        </CardContent>
      </Card>

      {/* Upcoming Milestones */}
      <Card className="bg-slate-900 border border-slate-700 overflow-hidden">
        <CardContent className="p-5">
          <h3 className="text-white text-sm font-semibold mb-3 flex items-center gap-2">
            <Star className="w-4 h-4 text-amber-400" />
            אבני דרך קרובות
          </h3>
          <div className="space-y-2">
            {CONTEXTUAL_MESSAGES
              .filter(msg => msg.daysBefore <= daysRemaining + 30 && msg.daysBefore >= 0)
              .slice(0, 5)
              .map((msg, i) => {
                const isPast = daysRemaining < msg.daysBefore;
                const isCurrent = daysRemaining === msg.daysBefore;
                return (
                  <div
                    key={msg.id}
                    className={`flex items-center gap-2.5 py-1.5 px-2 rounded-lg text-sm ${
                      isCurrent
                        ? 'bg-blue-500/10 border border-blue-500/20'
                        : isPast
                        ? 'opacity-40'
                        : ''
                    }`}
                  >
                    <span className="text-base">{msg.emoji}</span>
                    <span className={`flex-1 ${isCurrent ? 'text-blue-300' : isPast ? 'text-slate-500 line-through' : 'text-slate-400'}`}>
                      {msg.message}
                    </span>
                    <span className="text-slate-600 text-xs">
                      {msg.daysBefore === 0 ? 'היום!' : `${msg.daysBefore} ימים`}
                    </span>
                  </div>
                );
              })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}