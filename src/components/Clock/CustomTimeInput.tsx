import React, { useState } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  IconButton,
  Tooltip,
  Alert,
} from '@mui/material';
import { AccessTime, Refresh, Clear } from '@mui/icons-material';

interface CustomTimeInputProps {
  onCustomTimeSet: (time: Date | null) => void;
  isCustomTime: boolean;
  onReset: () => void;
}

export const CustomTimeInput: React.FC<CustomTimeInputProps> = ({
  onCustomTimeSet,
  isCustomTime,
  onReset,
}) => {
  const [timeInput, setTimeInput] = useState('');

  const handleTimeSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    
    if (!timeInput) {
      onCustomTimeSet(null);
      return;
    }

    try {
      // Parse the time input (HH:mm format)
      const [hours, minutes] = timeInput.split(':').map(Number);
      
      if (hours >= 0 && hours <= 23 && minutes >= 0 && minutes <= 59) {
        const customTime = new Date();
        customTime.setHours(hours, minutes, 0, 0);
        onCustomTimeSet(customTime);
      } else {
        alert('Please enter a valid time in HH:MM format (00:00 to 23:59)');
      }
    } catch (error) {
      alert('Please enter a valid time in HH:MM format');
    }
  };

  const handleReset = () => {
    setTimeInput('');
    onReset();
  };

  const handleClear = () => {
    setTimeInput('');
    onCustomTimeSet(null);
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
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 2,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <AccessTime color="primary" />
          <Typography variant="h6" component="div" color="text.primary">
            Custom Time
          </Typography>
        </Box>

        <Typography variant="body2" color="text.secondary" textAlign="center">
          Set a custom time for testing. The clock will continue counting from this time.
        </Typography>

        {isCustomTime && (
          <Alert severity="info" sx={{ width: '100%' }}>
            Custom time is active. The clock is now counting from your set time.
          </Alert>
        )}

        <Box
          component="form"
          onSubmit={handleTimeSubmit}
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 2,
            width: '100%',
          }}
        >
          <TextField
            type="time"
            value={timeInput}
            onChange={(e) => setTimeInput(e.target.value)}
            label="Time"
            variant="outlined"
            size="medium"
            sx={{
              width: '200px',
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
              },
            }}
            InputLabelProps={{
              shrink: true,
            }}
            inputProps={{
              step: 60, // 1 minute steps
            }}
          />

          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              startIcon={<AccessTime />}
              disabled={!timeInput}
              sx={{ borderRadius: 2 }}
            >
              Set Time
            </Button>

            {isCustomTime && (
              <>
                <Button
                  variant="outlined"
                  color="secondary"
                  startIcon={<Refresh />}
                  onClick={handleReset}
                  sx={{ borderRadius: 2 }}
                >
                  Reset
                </Button>

                <Tooltip title="Clear custom time">
                  <IconButton
                    color="error"
                    onClick={handleClear}
                    sx={{ borderRadius: 2 }}
                  >
                    <Clear />
                  </IconButton>
                </Tooltip>
              </>
            )}
          </Box>
        </Box>
      </Box>
    </Paper>
  );
};
