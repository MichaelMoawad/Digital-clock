import React from 'react';
import { Box, Container, Grid, Paper, Typography, Alert } from '@mui/material';
import { Info } from '@mui/icons-material';
import { TimeDisplay } from './TimeDisplay';
import { FormatToggle } from './FormatToggle';
import { CustomTimeInput } from './CustomTimeInput';
import { AlarmList } from '../Alarm/AlarmList';
import { useClock } from '../../hooks/useClock';

export const DigitalClock: React.FC = () => {
  const {
    currentTime,
    settings,
    isCustomTime,
    setTimeFormat,
    setCustomTime,
    resetToCurrentTime,
  } = useClock();

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Grid container spacing={4} justifyContent="center">
        {/* Main Clock Display */}
        <Grid item xs={12} md={8}>
          <Paper
            elevation={3}
            sx={{
              p: 4,
              borderRadius: 4,
              background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.1)',
              flexDirection: 'row',
            }}
          >
            <TimeDisplay time={currentTime} isCustomTime={isCustomTime} />
            
            {/* Format Toggle - Subtle toggle below the clock */}
            <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
              <FormatToggle
                currentFormat={settings.timeFormat}
                onFormatChange={setTimeFormat}
              />
            </Box>
            
            {/* Help text */}
            <Box sx={{ mt: 3, textAlign: 'center' }}>
              <Alert 
                icon={<Info />} 
                severity="info" 
                sx={{ 
                  justifyContent: 'center',
                  '& .MuiAlert-message': {
                    textAlign: 'center',
                  }
                }}
              >
                <Typography variant="body2" color="text.secondary">
                  {isCustomTime 
                    ? "The clock is now running from your custom time and will continue counting normally."
                    : "The clock displays the current time and updates every second. Use the controls to customize your experience."
                  }
                </Typography>
              </Alert>
            </Box>
          </Paper>
        </Grid>

        {/* Controls Panel */}
        <Grid item xs={12} md={4}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {/* Custom Time Input */}
            <CustomTimeInput
              onCustomTimeSet={setCustomTime}
              isCustomTime={isCustomTime}
              onReset={resetToCurrentTime}
            />
          </Box>
        </Grid>
      </Grid>

      {/* Alarm Section */}
      <Box sx={{ mt: 6 }}>
        <AlarmList />
      </Box>
    </Container>
  );
};
