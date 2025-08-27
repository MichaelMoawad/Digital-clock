import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { Alarm, AlarmFormData, AlarmContextType } from '../types/alarm.types';
import { createAlarmFromForm, isAlarmTime, snoozeAlarm as snoozeAlarmUtil } from '../utils/alarmUtils';
import { saveToLocalStorage, getFromLocalStorage } from '../utils/storageUtils';

const ALARMS_STORAGE_KEY = 'digital-clock-alarms';

const AlarmContext = createContext<AlarmContextType | undefined>(undefined);

export const AlarmProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [alarms, setAlarms] = useState<Alarm[]>(() => {
    return getFromLocalStorage<Alarm[]>(ALARMS_STORAGE_KEY, []);
  });

  const [triggeredAlarms, setTriggeredAlarms] = useState<Alarm[]>([]);

  // Save alarms to localStorage whenever they change
  useEffect(() => {
    saveToLocalStorage(ALARMS_STORAGE_KEY, alarms);
  }, [alarms]);

  // Request notification permission on mount
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      console.log('Requesting notification permission...');
      Notification.requestPermission().then(permission => {
        console.log('Notification permission:', permission);
      });
    }
  }, []);

  // Check for alarms every second
  useEffect(() => {
    const interval = setInterval(() => {
      const activeAlarms = alarms.filter(alarm => alarm.isActive);
      const newTriggeredAlarms = activeAlarms.filter(alarm => isAlarmTime(alarm));

      if (newTriggeredAlarms.length > 0) {
        console.log('Alarms triggered:', newTriggeredAlarms);
        setTriggeredAlarms(prev => [...prev, ...newTriggeredAlarms]);
        
        // Mark alarms as triggered
        setAlarms(prev => prev.map(alarm => 
          newTriggeredAlarms.some(triggered => triggered.id === alarm.id)
            ? { ...alarm, lastTriggered: new Date() }
            : alarm
        ));

        // Show notifications and play sound
        newTriggeredAlarms.forEach(alarm => {
          console.log('Processing triggered alarm:', alarm);
          
          // Show browser notification
          if ('Notification' in window) {
            console.log('Notification permission status:', Notification.permission);
            
            if (Notification.permission === 'granted') {
              try {
                const notification = new Notification('⏰ ALARM!', {
                  body: `${alarm.label || 'Alarm'} at ${alarm.time}`,
                  tag: alarm.id,
                  requireInteraction: true, // Keep notification until user interacts
                });
                
                console.log('Browser notification created:', notification);
                
                // Handle notification click
                notification.onclick = () => {
                  window.focus();
                  notification.close();
                };
              } catch (error) {
                console.error('Error creating notification:', error);
              }
            } else if (Notification.permission === 'default') {
              console.log('Requesting notification permission...');
              Notification.requestPermission().then(permission => {
                console.log('Permission result:', permission);
                if (permission === 'granted') {
                  // Retry notification
                  new Notification('⏰ ALARM!', {
                    body: `${alarm.label || 'Alarm'} at ${alarm.time}`,
                    tag: alarm.id,
                    requireInteraction: true,
                  });
                }
              });
            } else {
              console.log('Notification permission denied');
            }
          }
          
          // Play audio alert
          try {
            const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUarm7blmGgU7k9n1unEiBC13yO/eizEIHWq+8+OWT');
            audio.volume = 0.7;
            audio.play().catch(error => {
              console.log('Audio play failed:', error);
            });
          } catch (error) {
            console.log('Audio creation failed:', error);
          }
        });
      }
    }, 1000); // Check every second

    return () => clearInterval(interval);
  }, [alarms]);

  const addAlarm = useCallback((alarmData: AlarmFormData) => {
    const newAlarm = createAlarmFromForm(alarmData);
    setAlarms(prev => [...prev, newAlarm]);
  }, []);

  const updateAlarm = useCallback((id: string, updates: Partial<Alarm>) => {
    setAlarms(prev => prev.map(alarm => 
      alarm.id === id ? { ...alarm, ...updates } : alarm
    ));
  }, []);

  const deleteAlarm = useCallback((id: string) => {
    setAlarms(prev => prev.filter(alarm => alarm.id !== id));
    setTriggeredAlarms(prev => prev.filter(alarm => alarm.id !== id));
  }, []);

  const toggleAlarm = useCallback((id: string) => {
    setAlarms(prev => prev.map(alarm => 
      alarm.id === id ? { ...alarm, isActive: !alarm.isActive } : alarm
    ));
  }, []);

  const snoozeAlarm = useCallback((id: string) => {
    setAlarms(prev => prev.map(alarm => 
      alarm.id === id ? snoozeAlarmUtil(alarm) : alarm
    ));
    setTriggeredAlarms(prev => prev.filter(alarm => alarm.id !== id));
  }, []);

  const clearAlarm = useCallback((id: string) => {
    setTriggeredAlarms(prev => prev.filter(alarm => alarm.id !== id));
  }, []);

  const getActiveAlarms = useCallback(() => {
    return alarms.filter(alarm => alarm.isActive);
  }, [alarms]);

  const value: AlarmContextType = {
    alarms,
    addAlarm,
    updateAlarm,
    deleteAlarm,
    toggleAlarm,
    snoozeAlarm,
    clearAlarm,
    getActiveAlarms,
  };

  return (
    <AlarmContext.Provider value={value}>
      {children}
    </AlarmContext.Provider>
  );
};

export const useAlarmContext = (): AlarmContextType => {
  const context = useContext(AlarmContext);
  if (context === undefined) {
    throw new Error('useAlarmContext must be used within an AlarmProvider');
  }
  return context;
};
