import React from 'react';
import { Box, Typography, Chip } from '@mui/material';
import { TimeDisplay as TimeDisplayType } from '../../types/clock.types';

interface TimeDisplayProps {
  time: TimeDisplayType;
  isCustomTime?: boolean;
}

export const TimeDisplay: React.FC<TimeDisplayProps> = ({ time, isCustomTime = false }) => {
  const { hours, minutes, seconds, period } = time;

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 1,
        p: 3,
        borderRadius: 4,
        background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,255,255,0.1)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
        transition: 'all 0.3s ease-in-out',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
        },
      }}
    >
      {isCustomTime && (
        <Chip
          label="Custom Time Active"
          color="warning"
          size="small"
          sx={{
            mb: 1,
            fontWeight: 'medium',
            '& .MuiChip-label': {
              px: 1,
            },
          }}
        />
      )}
      
      <Typography
        variant="h1"
        component="div"
        sx={{
          fontFamily: 'monospace',
          fontWeight: 300,
          letterSpacing: '0.1em',
          textAlign: 'center',
          color: 'text.primary',
          textShadow: '0 2px 4px rgba(0,0,0,0.1)',
          transition: 'all 0.3s ease-in-out',
          '& .time-separator': {
            opacity: 0.7,
            animation: 'pulse 2s infinite',
          },
          '@keyframes pulse': {
            '0%, 100%': { opacity: 0.7 },
            '50%': { opacity: 1 },
          },
        }}
      >
        {hours}
        <span className="time-separator">:</span>
        {minutes}
        <span className="time-separator">:</span>
        {seconds}
      </Typography>
      
      {period && (
        <Typography
          variant="h3"
          component="div"
          sx={{
            fontFamily: 'monospace',
            fontWeight: 400,
            color: 'text.secondary',
            opacity: 0.8,
            letterSpacing: '0.05em',
          }}
        >
          {period}
        </Typography>
      )}
      
      {isCustomTime && (
        <Typography
          variant="body2"
          sx={{
            color: 'warning.main',
            fontStyle: 'italic',
            mt: 1,
            textAlign: 'center',
          }}
        >
          Clock is counting from custom time
        </Typography>
      )}
    </Box>
  );
};
