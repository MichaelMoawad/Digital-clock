import { format, isAfter, isBefore, addMinutes } from 'date-fns';
import { TimeDisplay, TimeFormat } from '../types/clock.types';

export const formatTime = (date: Date, formatType: TimeFormat): TimeDisplay => {
  if (formatType === '12h') {
    const hours = format(date, 'h');
    const minutes = format(date, 'mm');
    const seconds = format(date, 'ss');
    const period = format(date, 'a') as 'AM' | 'PM';
    
    return {
      hours: hours.padStart(2, '0'),
      minutes,
      seconds,
      period
    };
  } else {
    const hours = format(date, 'HH');
    const minutes = format(date, 'mm');
    const seconds = format(date, 'ss');
    
    return {
      hours,
      minutes,
      seconds
    };
  }
};

export const getCurrentTime = (): Date => new Date();

export const isTimeExpired = (time: Date): boolean => {
  return isBefore(time, new Date());
};

export const addMinutesToTime = (time: Date, minutes: number): Date => {
  return addMinutes(time, minutes);
};

export const formatTimeForDisplay = (time: TimeDisplay): string => {
  const { hours, minutes, seconds, period } = time;
  if (period) {
    return `${hours}:${minutes}:${seconds} ${period}`;
  }
  return `${hours}:${minutes}:${seconds}`;
};
