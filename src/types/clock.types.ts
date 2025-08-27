export type TimeFormat = '12h' | '24h';

export interface TimeDisplay {
  hours: string;
  minutes: string;
  seconds: string;
  period?: 'AM' | 'PM';
}

export interface ClockSettings {
  timeFormat: TimeFormat;
  customTime?: Date | null;
}

export interface ClockContextType {
  currentTime: TimeDisplay;
  settings: ClockSettings;
  setTimeFormat: (format: TimeFormat) => void;
  setCustomTime: (time: Date | null) => void;
}
