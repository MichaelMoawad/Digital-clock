export interface Alarm {
  id: string;
  time: string; // HH:mm format
  label: string;
  isActive: boolean;
  isRepeating: boolean;
  repeatDays: number[]; // 0-6 for Sunday-Saturday
  snoozeCount: number;
  lastTriggered?: Date;
  createdAt: Date;
}

export interface AlarmFormData {
  time: string;
  label: string;
  isRepeating: boolean;
  repeatDays: number[];
}

export interface AlarmContextType {
  alarms: Alarm[];
  addAlarm: (alarmData: AlarmFormData) => void;
  updateAlarm: (id: string, updates: Partial<Alarm>) => void;
  deleteAlarm: (id: string) => void;
  toggleAlarm: (id: string) => void;
  snoozeAlarm: (id: string) => void;
  clearAlarm: (id: string) => void;
  getActiveAlarms: () => Alarm[];
}

export interface AlarmNotificationProps {
  alarm: Alarm;
  onSnooze: () => void;
  onDismiss: () => void;
}
