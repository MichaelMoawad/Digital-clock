import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Stack,
  Chip,
  Alert,
} from '@mui/material';
import { Alarm, Snooze, Close, Schedule } from '@mui/icons-material';
import { AlarmNotificationProps } from '../../types/alarm.types';

export const AlarmNotification: React.FC<AlarmNotificationProps> = ({
  alarm,
  onSnooze,
  onDismiss,
}) => {
  return (
    <Card
      elevation={8}
      sx={{
        position: 'fixed',
        top: '20px',
        right: '20px',
        zIndex: 9999,
        minWidth: 320,
        maxWidth: 400,
        background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)',
        color: 'white',
        border: '2px solid #ff4757',
        animation: 'slideInRight 0.5s ease-out, pulse 2s infinite',
        '@keyframes slideInRight': {
          from: { transform: 'translateX(100%)', opacity: 0 },
          to: { transform: 'translateX(0)', opacity: 1 },
        },
        '@keyframes pulse': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.02)' },
        },
      }}
    >
      <CardContent>
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <Alarm sx={{ fontSize: 24, color: 'white' }} />
          <Typography variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
            ALARM!
          </Typography>
        </Box>

        {/* Time */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <Schedule sx={{ color: 'rgba(255,255,255,0.8)' }} />
          <Typography variant="h4" component="div" sx={{ fontFamily: 'monospace', fontWeight: 'bold' }}>
            {alarm.time}
          </Typography>
        </Box>

        {/* Label */}
        <Typography variant="body1" sx={{ mb: 2, opacity: 0.9 }}>
          {alarm.label}
        </Typography>

        {/* Repeat Info */}
        {alarm.isRepeating && alarm.repeatDays.length > 0 && (
          <Chip
            label="Repeating"
            size="small"
            sx={{
              mb: 2,
              backgroundColor: 'rgba(255,255,255,0.2)',
              color: 'white',
              border: '1px solid rgba(255,255,255,0.3)',
            }}
          />
        )}

        {/* Snooze Count */}
        {alarm.snoozeCount > 0 && (
          <Alert severity="warning" sx={{ mb: 2, backgroundColor: 'rgba(255,193,7,0.2)' }}>
            Snoozed {alarm.snoozeCount} time{alarm.snoozeCount > 1 ? 's' : ''}
          </Alert>
        )}

        {/* Actions */}
        <Stack direction="row" spacing={2}>
          <Button
            variant="contained"
            startIcon={<Snooze />}
            onClick={onSnooze}
            sx={{
              backgroundColor: 'rgba(255,255,255,0.2)',
              color: 'white',
              border: '1px solid rgba(255,255,255,0.3)',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.3)',
              },
            }}
            fullWidth
          >
            Snooze (5min)
          </Button>
          
          <Button
            variant="outlined"
            startIcon={<Close />}
            onClick={onDismiss}
            sx={{
              color: 'white',
              borderColor: 'rgba(255,255,255,0.5)',
              '&:hover': {
                borderColor: 'white',
                backgroundColor: 'rgba(255,255,255,0.1)',
              },
            }}
            fullWidth
          >
            Dismiss
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
};
