import React, { useState, useEffect } from 'react';
import { Box, Alert, Button, Typography, Chip, Stack } from '@mui/material';
import { Notifications, NotificationsOff, NotificationsActive, Info } from '@mui/icons-material';

export const NotificationPermission: React.FC = () => {
  const [permission, setPermission] = useState<NotificationPermission>('default');
  const [showPrompt, setShowPrompt] = useState(false);
  const [notificationSupported, setNotificationSupported] = useState(false);

  useEffect(() => {
    if ('Notification' in window) {
      setNotificationSupported(true);
      setPermission(Notification.permission);
      setShowPrompt(Notification.permission === 'default');
      
      console.log('Notification API supported:', true);
      console.log('Current permission status:', Notification.permission);
    } else {
      setNotificationSupported(false);
      console.log('Notification API not supported in this browser');
    }
  }, []);

  const requestPermission = async () => {
    if ('Notification' in window) {
      try {
        const result = await Notification.requestPermission();
        setPermission(result);
        setShowPrompt(false);
        
        if (result === 'granted') {
          console.log('Notification permission granted!');
        } else {
          console.log('Notification permission denied');
        }
      } catch (error) {
        console.error('Error requesting notification permission:', error);
      }
    }
  };

  if (!notificationSupported) {
    return (
      <Box sx={{ mb: 3 }}>
        <Alert severity="warning" icon={<Info />}>
          <Typography variant="body2">
            <strong>Notifications not supported:</strong> Your browser doesn't support the Notification API. 
            You'll still get audio alerts when alarms trigger.
          </Typography>
        </Alert>
      </Box>
    );
  }

  if (!showPrompt && permission === 'granted') {
    return (
      <Box sx={{ mb: 3 }}>
        <Alert severity="success" icon={<NotificationsActive />}>
          <Box>
            <Typography variant="body2" sx={{ mb: 1 }}>
              <strong>Notifications enabled!</strong> You'll receive alarm alerts even when the app is in the background.
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              <Chip label="Browser notifications" size="small" color="success" variant="outlined" />
              <Chip label="Audio alerts" size="small" color="success" variant="outlined" />
              <Chip label="Background alerts" size="small" color="success" variant="outlined" />
            </Stack>
          </Box>
        </Alert>
      </Box>
    );
  }

  if (permission === 'denied') {
    return (
      <Box sx={{ mb: 3 }}>
        <Alert severity="warning" icon={<NotificationsOff />}>
          <Box>
            <Typography variant="body2" sx={{ mb: 1 }}>
              <strong>Notifications blocked.</strong> Please enable notifications in your browser settings to receive alarm alerts.
            </Typography>
            <Typography variant="body2" color="text.secondary">
              You can still use the app with audio alerts, but browser notifications won't work.
            </Typography>
          </Box>
        </Alert>
      </Box>
    );
  }

  if (!showPrompt) {
    return null;
  }

  return (
    <Box sx={{ mb: 3 }}>
      <Alert
        severity="info"
        action={
          <Button
            color="inherit"
            size="small"
            onClick={requestPermission}
            startIcon={<Notifications />}
            variant="outlined"
            sx={{ borderColor: 'currentColor' }}
          >
            Enable
          </Button>
        }
        icon={<NotificationsOff />}
      >
        <Box>
          <Typography variant="body2" sx={{ mb: 1 }}>
            <strong>Enable notifications</strong> to receive alarm alerts even when the app is in the background.
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            <Chip label="Browser notifications" size="small" color="primary" variant="outlined" />
            <Chip label="Audio alerts" size="small" color="primary" variant="outlined" />
            <Chip label="Background alerts" size="small" color="primary" variant="outlined" />
          </Stack>
        </Box>
      </Alert>
    </Box>
  );
};
