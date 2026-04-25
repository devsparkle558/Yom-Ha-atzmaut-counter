import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, BellOff, Check, X } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { SCHEDULED_NOTIFICATIONS } from '../utils/messages';
import { getIsraelDateParts } from '../utils/time';

interface NotificationState {
  permission: NotificationPermission;
  enabled: boolean;
  lastTriggeredId: string | null;
}

export default function NotificationManager() {
  const [state, setState] = useState<NotificationState>({
    permission: 'default' as NotificationPermission,
    enabled: false,
    lastTriggeredId: null,
  });
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    if ('Notification' in window) {
      setState(prev => ({
        ...prev,
        permission: Notification.permission,
        enabled: Notification.permission === 'granted',
      }));
    }
  }, []);

  useEffect(() => {
    if (!state.enabled) return;

    const checkInterval = setInterval(() => {
      const parts = getIsraelDateParts();
      const currentDate = `${parts.year}-${String(parts.month).padStart(2, '0')}-${String(parts.day).padStart(2, '0')}`;

      for (const notif of SCHEDULED_NOTIFICATIONS) {
        if (notif.triggered) continue;
        if (notif.date !== currentDate) continue;
        if (parts.hour !== notif.hour || parts.minute !== notif.minute) continue;

        try {
          new Notification('יום העצמאות 🇮🇱', {
            body: notif.message,
            icon: '🇮🇱',
            tag: notif.id,
          });
          notif.triggered = true;
          setToastMessage(notif.message);
          setShowToast(true);
          setTimeout(() => setShowToast(false), 5000);
        } catch {
          // Notification failed silently
        }
      }
    }, 30000);

    return () => clearInterval(checkInterval);
  }, [state.enabled]);

  const requestPermission = useCallback(async () => {
    if (!('Notification' in window)) return;

    const permission = await Notification.requestPermission();
    setState(prev => ({
      ...prev,
      permission,
      enabled: permission === 'granted',
    }));
  }, []);

  const sendTestNotification = useCallback(() => {
    if (state.permission !== 'granted') return;

    new Notification('בדיקה – יום העצמאות 🇮🇱', {
      body: 'התראות פועלות! תקבלו תזכורות בזמן.',
      tag: 'test',
    });

    setToastMessage('התראת בדיקה נשלחה!');
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  }, [state.permission]);

  return (
    <>
      <Card className="bg-slate-900 border-slate-700 border overflow-hidden">
        <CardHeader className="pb-3">
          <CardTitle className="text-white flex items-center gap-2 text-lg">
            {state.enabled ? (
              <Bell className="w-5 h-5 text-blue-400" />
            ) : (
              <BellOff className="w-5 h-5 text-slate-500" />
            )}
            התראות מותאמות-זמן
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-slate-400 text-sm leading-relaxed">
            {state.enabled
              ? 'התראות פעילות! תקבלו תזכורות במועדים החשובים לפני יום העצמאות.'
              : 'אשרו התראות כדי לקבל תזכורות מותאמות-זמן לפני יום העצמאות.'}
          </p>

          {!state.enabled && (
            <Button
              onClick={requestPermission}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium"
            >
              <Bell className="w-4 h-4 ml-2" />
              אפשר התראות
            </Button>
          )}

          {state.enabled && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-emerald-400 text-sm">
                <Check className="w-4 h-4" />
                <span>התראות מאופשרות</span>
              </div>

              <Button
                onClick={sendTestNotification}
                variant="outline"
                className="w-full border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-white"
              >
                שלח התראת בדיקה
              </Button>

              <div className="bg-slate-800 rounded-lg p-3 mt-2">
                <p className="text-slate-500 text-xs mb-2 font-medium">התראות מתוזמנות:</p>
                <div className="space-y-1.5">
                  {SCHEDULED_NOTIFICATIONS.map((notif) => (
                    <div key={notif.id} className="flex items-center gap-2 text-xs">
                      <span>{notif.icon}</span>
                      <span className="text-slate-400">
                        {notif.date} • {String(notif.hour).padStart(2, '0')}:{String(notif.minute).padStart(2, '0')}
                      </span>
                      <span className="text-slate-500 truncate">{notif.message}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-md w-full px-4"
          >
            <div className="bg-slate-800 border border-blue-500/30 rounded-xl p-4 shadow-2xl flex items-center gap-3">
              <Bell className="w-5 h-5 text-blue-400 shrink-0" />
              <p className="text-white text-sm flex-1">{toastMessage}</p>
              <button
                onClick={() => setShowToast(false)}
                className="text-slate-500 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}