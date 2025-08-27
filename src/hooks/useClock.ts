import { useState, useEffect, useCallback, useRef } from 'react';
import { TimeDisplay, TimeFormat, ClockSettings } from '../types/clock.types';
import { formatTime, getCurrentTime } from '../utils/timeUtils';
import { saveToLocalStorage, getFromLocalStorage } from '../utils/storageUtils';

const CLOCK_SETTINGS_STORAGE_KEY = 'digital-clock-settings';

const defaultSettings: ClockSettings = {
  timeFormat: '24h',
  customTime: null
};

export const useClock = () => {
  const [currentTime, setCurrentTime] = useState<TimeDisplay>(() => {
    const now = getCurrentTime();
    return formatTime(now, defaultSettings.timeFormat);
  });

  const [settings, setSettings] = useState<ClockSettings>(() => {
    return getFromLocalStorage<ClockSettings>(CLOCK_SETTINGS_STORAGE_KEY, defaultSettings);
  });

  const [isCustomTime, setIsCustomTime] = useState(false);
  const customTimeStartRef = useRef<Date | null>(null);
  const realTimeStartRef = useRef<Date>(new Date());

  // Update time every second
  useEffect(() => {
    const interval = setInterval(() => {
      if (isCustomTime && customTimeStartRef.current) {
        // Calculate elapsed time since custom time was set
        const now = getCurrentTime();
        const elapsedMs = now.getTime() - realTimeStartRef.current.getTime();
        const customTimeWithElapsed = new Date(customTimeStartRef.current.getTime() + elapsedMs);
        setCurrentTime(formatTime(customTimeWithElapsed, settings.timeFormat));
      } else {
        // Normal real-time clock
        const now = getCurrentTime();
        setCurrentTime(formatTime(now, settings.timeFormat));
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [settings.timeFormat, isCustomTime]);

  // Save settings to localStorage
  useEffect(() => {
    saveToLocalStorage(CLOCK_SETTINGS_STORAGE_KEY, settings);
  }, [settings]);

  const setTimeFormat = useCallback((format: TimeFormat) => {
    setSettings(prev => ({ ...prev, timeFormat: format }));
    
    // Update current time display with new format
    if (isCustomTime && customTimeStartRef.current) {
      const now = getCurrentTime();
      const elapsedMs = now.getTime() - realTimeStartRef.current.getTime();
      const customTimeWithElapsed = new Date(customTimeStartRef.current.getTime() + elapsedMs);
      setCurrentTime(formatTime(customTimeWithElapsed, format));
    } else {
      const now = getCurrentTime();
      setCurrentTime(formatTime(now, format));
    }
  }, [isCustomTime]);

  const setCustomTime = useCallback((time: Date | null) => {
    setSettings(prev => ({ ...prev, customTime: time }));
    
    if (time) {
      // Store the reference time when custom time is set
      customTimeStartRef.current = new Date(time);
      realTimeStartRef.current = new Date(); // Store when we started the custom time
      setIsCustomTime(true);
      setCurrentTime(formatTime(time, settings.timeFormat));
    } else {
      setIsCustomTime(false);
      customTimeStartRef.current = null;
      const now = getCurrentTime();
      setCurrentTime(formatTime(now, settings.timeFormat));
    }
  }, [settings.timeFormat]);

  const resetToCurrentTime = useCallback(() => {
    setCustomTime(null);
  }, [setCustomTime]);

  return {
    currentTime,
    settings,
    isCustomTime,
    setTimeFormat,
    setCustomTime,
    resetToCurrentTime
  };
};
