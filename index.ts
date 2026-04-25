export interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
}

export interface ScheduledNotification {
  id: string;
  date: string; // YYYY-MM-DD
  hour: number;
  minute: number;
  message: string;
  description: string;
  icon: string;
  triggered: boolean;
}

export interface ContextualMessage {
  id: string;
  daysBefore: number;
  hour: number;
  minute: number;
  message: string;
  emoji: string;
  priority: 'low' | 'medium' | 'high';
}