import type { Alarm, AlarmFormData } from '../types/alarm.types';

export const generateAlarmId = (): string => {
  return `alarm_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export const parseTimeString = (timeString: string): { hours: number; minutes: number } => {
  console.log('parseTimeString called with:', timeString, typeof timeString);
  
  if (!timeString || typeof timeString !== 'string') {
    console.error('Invalid time string:', timeString);
    return { hours: 0, minutes: 0 };
  }
  
  const parts = timeString.split(':');
  console.log('Time parts:', parts);
  
  if (parts.length !== 2) {
    console.error('Invalid time format:', timeString);
    return { hours: 0, minutes: 0 };
  }
  
  const hours = parseInt(parts[0], 10);
  const minutes = parseInt(parts[1], 10);
  
  console.log('Parsed hours:', hours, 'minutes:', minutes);
  
  if (isNaN(hours) || isNaN(minutes)) {
    console.error('Invalid time values:', timeString);
    return { hours: 0, minutes: 0 };
  }
  
  return { hours, minutes };
};

export const formatTimeString = (hours: number, minutes: number): string => {
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
};

export const isAlarmTime = (alarm: Alarm): boolean => {
  const now = new Date();
  const currentTime = formatTimeString(now.getHours(), now.getMinutes());
  
  if (alarm.time !== currentTime) {
    return false;
  }

  // Check if alarm should repeat today
  if (alarm.isRepeating) {
    const currentDay = now.getDay();
    return alarm.repeatDays.includes(currentDay);
  }

  // For non-repeating alarms, check if it hasn't been triggered today
  if (alarm.lastTriggered) {
    const lastTriggered = new Date(alarm.lastTriggered);
    const today = new Date();
    return !isSameDay(lastTriggered, today);
  }

  return true;
};

export const isSameDay = (date1: Date, date2: Date): boolean => {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
};

export const getNextAlarmTime = (alarm: Alarm): Date => {
  console.log('getNextAlarmTime called with alarm:', alarm);
  const now = new Date();
  const timeParts = parseTimeString(alarm.time);
  console.log('Time parts from parseTimeString:', timeParts);
  
  const nextAlarm = new Date(now);
  nextAlarm.setHours(timeParts.hours, timeParts.minutes, 0, 0);
  
  // If the time has passed today, set it for tomorrow
  if (nextAlarm <= now) {
    nextAlarm.setDate(nextAlarm.getDate() + 1);
  }
  
  console.log('Next alarm time:', nextAlarm);
  return nextAlarm;
};

export const getDayName = (dayIndex: number): string => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return days[dayIndex];
};

export const getDayNames = (dayIndices: number[]): string => {
  return dayIndices.map(getDayName).join(', ');
};

export const createAlarmFromForm = (formData: AlarmFormData): Alarm => {
  return {
    id: generateAlarmId(),
    time: formData.time,
    label: formData.label,
    isActive: true,
    isRepeating: formData.isRepeating,
    repeatDays: formData.repeatDays,
    snoozeCount: 0,
    createdAt: new Date(),
  };
};

export const snoozeAlarm = (alarm: Alarm): Alarm => {
  const now = new Date();
  const snoozeTime = new Date(now.getTime() + 5 * 60 * 1000); // 5 minutes
  
  return {
    ...alarm,
    time: formatTimeString(snoozeTime.getHours(), snoozeTime.getMinutes()),
    snoozeCount: alarm.snoozeCount + 1,
    lastTriggered: now,
  };
};
