import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  Stack,
  Alert,
  Divider,
  Chip,
  IconButton,
  Tooltip,
} from '@mui/material';
import { Add, Alarm, AlarmOff, Notifications } from '@mui/icons-material';
import { useAlarmContext } from '../../contexts/AlarmContext';
import { AlarmItem } from './AlarmItem';
import { AlarmForm } from './AlarmForm';
import { NotificationPermission } from './NotificationPermission';

export const AlarmList: React.FC = () => {
  const { alarms, getActiveAlarms } = useAlarmContext();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [notificationStatus, setNotificationStatus] = useState<string>('');
  
  const addButtonRef = useRef<HTMLButtonElement>(null);
  const testButtonRef = useRef<HTMLButtonElement>(null);

  const activeAlarms = getActiveAlarms();
  const inactiveAlarms = alarms.filter(alarm => !alarm.isActive);

  const handleAddAlarm = () => {
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    // Focus back to add button when form closes
    setTimeout(() => addButtonRef.current?.focus(), 100);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    switch (event.key) {
      case 'n':
        if (event.ctrlKey || event.metaKey) {
          event.preventDefault();
          handleAddAlarm();
        }
        break;
      case 't':
        if (event.ctrlKey || event.metaKey) {
          event.preventDefault();
          testNotification();
        }
        break;
    }
  };

  const testNotification = () => {
    setNotificationStatus('Creating notification...');
    console.log('=== TEST NOTIFICATION DEBUG ===');
    console.log('Notification API supported:', 'Notification' in window);
    console.log('Current permission:', Notification.permission);
    console.log('Document visibility:', document.visibilityState);
    console.log('Window focus:', document.hasFocus());
    
    if ('Notification' in window && Notification.permission === 'granted') {
      try {
        console.log('Creating notification...');
        
        const notification = new Notification('🧪 Test Notification', {
          body: 'This is a test notification to verify that notifications are working!',
          requireInteraction: true,
          silent: false, // Ensure sound plays
        });
        
        console.log('Test notification created successfully');
        console.log('Notification object:', notification);
        console.log('Notification title:', notification.title);
        console.log('Notification body:', notification.body);
        
        setNotificationStatus('Notification created successfully! Check your system tray/notification area.');
        
        // Handle notification click
        notification.onclick = () => {
          console.log('Notification clicked!');
          window.focus();
          notification.close();
        };
        
        // Handle notification close
        notification.onclose = () => {
          console.log('Notification closed');
        };
        
        // Handle notification error
        notification.onerror = (error) => {
          console.error('Notification error:', error);
          setNotificationStatus('Notification error occurred. Check console for details.');
        };
        
        // Check if notification is visible
        setTimeout(() => {
          console.log('Notification still exists after 2s:', notification);
          console.log('Notification permission still granted:', Notification.permission);
          setNotificationStatus('Notification should be visible. Check system tray if not visible.');
        }, 2000);
        
        // Also try to play a sound to verify audio works
        try {
          const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUarm7blmGgU7k9n1unEiBC13yO/eizEIHWq+8+OWT');
          audio.volume = 0.7;
          audio.play().then(() => {
            console.log('Test audio played successfully');
            setNotificationStatus(prev => prev + ' Audio played successfully.');
          }).catch(error => {
            console.log('Test audio failed:', error);
            setNotificationStatus(prev => prev + ' Audio failed.');
          });
        } catch (error) {
          console.log('Test audio creation failed:', error);
          setNotificationStatus(prev => prev + ' Audio creation failed.');
        }
        
      } catch (error) {
        console.error('Error creating test notification:', error);
        setNotificationStatus('Failed to create notification. Check console for details.');
        // Fallback notification without icon
        try {
          new Notification('🧪 Test Notification (Fallback)', {
            body: 'This is a fallback test notification!',
            requireInteraction: true,
          });
        } catch (fallbackError) {
          console.error('Fallback notification also failed:', fallbackError);
        }
      }
    } else if ('Notification' in window && Notification.permission === 'default') {
      console.log('Requesting notification permission...');
      setNotificationStatus('Requesting notification permission...');
      Notification.requestPermission().then(permission => {
        console.log('Permission result:', permission);
        if (permission === 'granted') {
          try {
            new Notification('🧪 Test Notification', {
              body: 'This is a test notification to verify that notifications are working!',
              requireInteraction: true,
            });
            setNotificationStatus('Permission granted and notification created!');
          } catch (error) {
            console.error('Error creating test notification after permission grant:', error);
            setNotificationStatus('Permission granted but notification failed. Check console.');
            // Fallback notification without icon
            new Notification('🧪 Test Notification', {
              body: 'This is a test notification to verify that notifications are working!',
              requireInteraction: true,
            });
          }
        } else {
          setNotificationStatus('Permission denied. Cannot show notifications.');
        }
      });
    } else {
      console.log('Notification permission denied or not supported');
      setNotificationStatus('Notification permission denied or not supported.');
    }
    
    console.log('=== END TEST NOTIFICATION DEBUG ===');
    
    // Clear status after 10 seconds
    setTimeout(() => {
      setNotificationStatus('');
    }, 10000);
  };

  return (
    <Paper
      elevation={2}
      sx={{
        p: 3,
        borderRadius: 3,
        background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)',
        border: '1px solid rgba(255,255,255,0.1)',
      }}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-label="Alarm management section"
    >
      {/* Notification Permission */}
      <NotificationPermission />

      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Alarm color="primary" />
          <Typography variant="h5" component="h2">
            Alarms
          </Typography>
          <Chip
            label={`${activeAlarms.length} Active`}
            color="success"
            size="small"
            variant="outlined"
          />
        </Box>
        
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Tooltip title="Test Notifications (Ctrl+T)">
            <IconButton
              ref={testButtonRef}
              onClick={testNotification}
              color="primary"
              sx={{ borderRadius: 2 }}
              aria-label="Test notifications"
            >
              <Notifications />
            </IconButton>
          </Tooltip>
          
          <Button
            ref={addButtonRef}
            variant="contained"
            startIcon={<Add />}
            onClick={handleAddAlarm}
            sx={{ borderRadius: 2 }}
            aria-label="Add new alarm"
          >
            Add Alarm
          </Button>
        </Box>
      </Box>

      {/* Keyboard Shortcuts Info */}
      <Alert severity="info" sx={{ mb: 3, borderRadius: 2 }}>
        <Typography variant="body2">
          <strong>Keyboard Shortcuts:</strong> Ctrl+N to add alarm, Ctrl+T to test notifications, 
          Enter to edit alarm, Delete to remove alarm, Space to toggle alarm.
        </Typography>
      </Alert>

      {/* Notification Test Status */}
      {notificationStatus && (
        <Box sx={{ mb: 3 }}>
          <Alert 
            severity={notificationStatus.includes('successfully') ? 'success' : 
                     notificationStatus.includes('error') || notificationStatus.includes('failed') ? 'error' : 
                     notificationStatus.includes('Permission denied') ? 'warning' : 'info'}
            sx={{ borderRadius: 2 }}
          >
            <Typography variant="body2">
              <strong>Test Status:</strong> {notificationStatus}
            </Typography>
          </Alert>
        </Box>
      )}

      {/* Troubleshooting Tips */}
      {notificationStatus && notificationStatus.includes('successfully') && (
        <Box sx={{ mb: 3 }}>
          <Alert severity="info" sx={{ borderRadius: 2 }}>
            <Typography variant="body2" sx={{ mb: 1 }}>
              <strong>💡 Notification Troubleshooting:</strong>
            </Typography>
            <Typography variant="body2" component="div" sx={{ fontSize: '0.875rem' }}>
              • <strong>Check your system tray/notification area</strong> - notifications may appear there instead of as popups
              • <strong>Look for notification banners</strong> - some browsers show them at the top/bottom of the screen
              • <strong>Check browser settings</strong> - ensure "Show notifications" is enabled
              • <strong>Try minimizing the browser</strong> - some systems only show notifications when the app is in background
              • <strong>Check focus state</strong> - notifications may be less visible when the app window is focused
            </Typography>
          </Alert>
        </Box>
      )}

      {/* Active Alarms */}
      {activeAlarms.length > 0 && (
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" component="h3" sx={{ mb: 2, color: 'success.main' }}>
            Active Alarms
          </Typography>
          <Stack spacing={2}>
            {activeAlarms.map((alarm) => (
              <AlarmItem key={alarm.id} alarm={alarm} />
            ))}
          </Stack>
        </Box>
      )}

      {/* Divider */}
      {activeAlarms.length > 0 && inactiveAlarms.length > 0 && (
        <Divider sx={{ my: 3 }} />
      )}

      {/* Inactive Alarms */}
      {inactiveAlarms.length > 0 && (
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" component="h3" sx={{ mb: 2, color: 'text.secondary' }}>
            Inactive Alarms
          </Typography>
          <Stack spacing={2}>
            {inactiveAlarms.map((alarm) => (
              <AlarmItem key={alarm.id} alarm={alarm} />
            ))}
          </Stack>
        </Box>
      )}

      {/* Empty State */}
      {alarms.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <AlarmOff sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No Alarms Set
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Create your first alarm to get started. You can set one-time or repeating alarms.
          </Typography>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={handleAddAlarm}
            size="large"
            sx={{ borderRadius: 2 }}
            aria-label="Create your first alarm"
          >
            Create Your First Alarm
          </Button>
        </Box>
      )}

      {/* Info Alert */}
      <Alert severity="info" sx={{ mt: 3 }}>
        <Typography variant="body2">
          <strong>Tip:</strong> Use the notification test button (🔔) to verify that notifications are working. 
          Alarms will trigger browser notifications and audio alerts when they go off.
        </Typography>
      </Alert>

      {/* Alarm Form Dialog */}
      <AlarmForm open={isFormOpen} onClose={handleCloseForm} />
    </Paper>
  );
};
