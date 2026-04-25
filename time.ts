import { TimeRemaining } from '../types';

const TARGET_DATE = new Date('2027-05-11T00:00:00+03:00');

export function getTargetDate(): Date {
  return TARGET_DATE;
}

export function getTimeRemaining(): TimeRemaining {
  const now = new Date();
  const israelNow = getIsraelTime(now);
  const diff = TARGET_DATE.getTime() - israelNow.getTime();

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, totalMs: 0 };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  return { days, hours, minutes, seconds, totalMs: diff };
}

export function getIsraelTime(date: Date = new Date()): Date {
  const str = date.toLocaleString('en-US', { timeZone: 'Asia/Jerusalem' });
  return new Date(str);
}

export function getIsraelDateParts(date: Date = new Date()): { year: number; month: number; day: number; hour: number; minute: number } {
  const israelTime = getIsraelTime(date);
  return {
    year: israelTime.getFullYear(),
    month: israelTime.getMonth() + 1,
    day: israelTime.getDate(),
    hour: israelTime.getHours(),
    minute: israelTime.getMinutes(),
  };
}

export function getDaysRemaining(): number {
  const remaining = getTimeRemaining();
  return remaining.days;
}

export function formatHebrewDate(date: Date): string {
  return date.toLocaleDateString('he-IL', {
    timeZone: 'Asia/Jerusalem',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function isIndependenceDay(): boolean {
  const parts = getIsraelDateParts();
  return parts.year === 2027 && parts.month === 5 && parts.day === 11;
}

export function getProgressPercent(): number {
  const startDate = new Date('2025-01-01T00:00:00+02:00');
  const now = getIsraelTime();
  const total = TARGET_DATE.getTime() - startDate.getTime();
  const elapsed = now.getTime() - startDate.getTime();
  return Math.min(100, Math.max(0, (elapsed / total) * 100));
}