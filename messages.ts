import { ScheduledNotification, ContextualMessage } from '../types';

export const SCHEDULED_NOTIFICATIONS: ScheduledNotification[] = [
  {
    id: 'april25',
    date: '2027-04-25',
    hour: 9,
    minute: 0,
    message: 'הגיע הזמן לקנות ציוד ליום העצמאות!',
    description: 'תחילת עונת קנייה',
    icon: '🛒',
    triggered: false,
  },
  {
    id: 'april28',
    date: '2027-04-28',
    hour: 18,
    minute: 0,
    message: 'הגיע הזמן להתחיל להתכונן להכנות!',
    description: 'סיום פסח – תחילת תקופת הכנות',
    icon: '🎉',
    triggered: false,
  },
  {
    id: 'fiveDays',
    date: '2027-05-06',
    hour: 8,
    minute: 0,
    message: 'נותרו רק 5 ימים – כבר שמתם לב?',
    description: 'תחושת דחיסה',
    icon: '⏰',
    triggered: false,
  },
  {
    id: 'threeDays',
    date: '2027-05-08',
    hour: 12,
    minute: 0,
    message: 'הגיע הזמן לשמור כסף בצד!',
    description: 'תזכורת פיננסית',
    icon: '💰',
    triggered: false,
  },
  {
    id: 'independenceEvening',
    date: '2027-05-11',
    hour: 18,
    minute: 0,
    message: 'מוכנים ליום העצמאות? נצלו את הרגע!',
    description: 'תזכורת אחרונה',
    icon: '🇮🇱',
    triggered: false,
  },
  {
    id: 'independenceNight',
    date: '2027-05-11',
    hour: 20,
    minute: 0,
    message: 'היום היה מושלם – איך חווית אותו?',
    description: 'שאלת סיום – מעורבות',
    icon: '✨',
    triggered: false,
  },
];

export const CONTEXTUAL_MESSAGES: ContextualMessage[] = [
  { id: 'c30', daysBefore: 30, hour: 9, minute: 0, message: 'חודש לפני יום העצמאות – התחילו לתכנן!', emoji: '📋', priority: 'low' },
  { id: 'c14', daysBefore: 14, hour: 10, minute: 0, message: 'שבועיים לפני! זמן להזמין מקומות ולסגור תוכניות', emoji: '📌', priority: 'medium' },
  { id: 'c7', daysBefore: 7, hour: 8, minute: 0, message: 'שבוע אחרון! האם אתם מוכנים?', emoji: '🔥', priority: 'high' },
  { id: 'c5', daysBefore: 5, hour: 8, minute: 0, message: 'נותרו רק 5 ימים – כבר שמתם לב?', emoji: '⏰', priority: 'high' },
  { id: 'c3', daysBefore: 3, hour: 12, minute: 0, message: '3 ימים! הגיע הזמן לשמור כסף בצד', emoji: '💰', priority: 'high' },
  { id: 'c1', daysBefore: 1, hour: 18, minute: 0, message: 'מחר יום העצמאות! מוכנים?', emoji: '🎆', priority: 'high' },
  { id: 'c0', daysBefore: 0, hour: 0, minute: 0, message: 'יום העצמאות הגיע! חג שמח לכל ישראל! 🇮🇱', emoji: '🎉', priority: 'high' },
];

export function getActiveContextualMessage(daysRemaining: number, currentHour: number): ContextualMessage | null {
  const matching = CONTEXTUAL_MESSAGES.filter(msg => {
    if (msg.daysBefore !== daysRemaining) return false;
    if (currentHour < msg.hour) return false;
    return true;
  });

  if (matching.length === 0) return null;
  return matching.reduce((prev, curr) => (curr.priority === 'high' ? curr : prev));
}

export function getDynamicMessage(daysRemaining: number): string {
  if (daysRemaining > 30) return 'הספירה לאחור התחילה!';
  if (daysRemaining > 14) return `${daysRemaining} ימים עד יום העצמאות`;
  if (daysRemaining > 7) return `נותרו ${daysRemaining} ימים – זמן לתכנן!`;
  if (daysRemaining > 3) return `רק ${daysRemaining} ימים נותרו!`;
  if (daysRemaining > 1) return `נותרו ${daysRemaining} ימים בלבד! 🔥`;
  if (daysRemaining === 1) return 'מחר יום העצמאות! 🎆';
  return 'יום העצמאות הגיע! 🇮🇱🎉';
}

export function getShareText(daysRemaining: number): string {
  return `🇮🇱 נותרו ${daysRemaining} ימים ליום העצמאות! 🎉\n\nספירה לאחור ל-11.05.2027`;
}