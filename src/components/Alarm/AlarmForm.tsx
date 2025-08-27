import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  FormControlLabel,
  Checkbox,
  Chip,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Tooltip,
} from '@mui/material';
import { Add, Schedule, Label, Repeat } from '@mui/icons-material';
import { AlarmFormData } from '../../types/alarm.types';
import { useAlarmContext } from '../../contexts/AlarmContext';

interface AlarmFormProps {
  open: boolean;
  onClose: () => void;
}

const DAYS = [
  { value: 0, label: 'Sun' },
  { value: 1, label: 'Mon' },
  { value: 2, label: 'Tue' },
  { value: 3, label: 'Wed' },
  { value: 4, label: 'Thu' },
  { value: 5, label: 'Fri' },
  { value: 6, label: 'Sat' },
];

export const AlarmForm: React.FC<AlarmFormProps> = ({ open, onClose }) => {
  const { addAlarm } = useAlarmContext();
  const [formData, setFormData] = useState<AlarmFormData>({
    time: '08:00',
    label: '',
    isRepeating: false,
    repeatDays: [],
  });
  
  const labelInputRef = useRef<HTMLInputElement>(null);
  const timeInputRef = useRef<HTMLInputElement>(null);

  // Focus label input when dialog opens
  useEffect(() => {
    if (open && labelInputRef.current) {
      setTimeout(() => labelInputRef.current?.focus(), 100);
    }
  }, [open]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    
    if (!formData.time || !formData.label.trim()) {
      return;
    }

    addAlarm(formData);
    
    // Reset form
    setFormData({
      time: '08:00',
      label: '',
      isRepeating: false,
      repeatDays: [],
    });
    
    onClose();
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    // Enter key submits the form
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      if (formData.time && formData.label.trim()) {
        handleSubmit(event as any);
      }
    }
    
    // Escape key closes the dialog
    if (event.key === 'Escape') {
      onClose();
    }
  };

  const handleDayToggle = (dayValue: number) => {
    setFormData(prev => ({
      ...prev,
      repeatDays: prev.repeatDays.includes(dayValue)
        ? prev.repeatDays.filter(d => d !== dayValue)
        : [...prev.repeatDays, dayValue].sort(),
    }));
  };

  const handleDayKeyDown = (event: React.KeyboardEvent, dayValue: number) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleDayToggle(dayValue);
    }
  };

  const handleRepeatToggle = () => {
    setFormData(prev => ({
      ...prev,
      isRepeating: !prev.isRepeating,
      repeatDays: !prev.isRepeating ? [1, 2, 3, 4, 5] : [], // Default to weekdays
    }));
  };

  const handleRepeatKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleRepeatToggle();
    }
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="sm" 
      fullWidth
      onKeyDown={handleKeyDown}
      aria-labelledby="alarm-form-title"
      aria-describedby="alarm-form-description"
    >
      <DialogTitle id="alarm-form-title">
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Schedule color="primary" />
          Create New Alarm
        </Box>
      </DialogTitle>
      
      <form onSubmit={handleSubmit}>
        <DialogContent id="alarm-form-description">
          <Stack spacing={3}>
            {/* Time Input */}
            <Box>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Time
              </Typography>
              <TextField
                ref={timeInputRef}
                type="time"
                value={formData.time}
                onChange={(e) => setFormData(prev => ({ ...prev, time: e.target.value }))}
                fullWidth
                required
                InputProps={{
                  startAdornment: <Schedule sx={{ mr: 1, color: 'text.secondary' }} />,
                }}
                inputProps={{
                  'aria-label': 'Alarm time',
                  'aria-required': 'true',
                }}
              />
            </Box>

            {/* Label Input */}
            <Box>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Label
              </Typography>
              <TextField
                ref={labelInputRef}
                value={formData.label}
                onChange={(e) => setFormData(prev => ({ ...prev, label: e.target.value }))}
                placeholder="Wake up, Meeting, etc."
                fullWidth
                required
                InputProps={{
                  startAdornment: <Label sx={{ mr: 1, color: 'text.secondary' }} />,
                }}
                inputProps={{
                  'aria-label': 'Alarm label',
                  'aria-required': 'true',
                }}
              />
            </Box>

            {/* Repeat Options */}
            <Box>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData.isRepeating}
                    onChange={handleRepeatToggle}
                    onKeyDown={handleRepeatKeyDown}
                    icon={<Repeat />}
                    checkedIcon={<Repeat color="primary" />}
                    inputProps={{
                      'aria-label': 'Enable repeating alarm',
                    }}
                  />
                }
                label="Repeat"
              />
              
              {formData.isRepeating && (
                <Box sx={{ mt: 2 }}>
                  <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                    Repeat on:
                  </Typography>
                  <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                    {DAYS.map((day) => (
                      <Chip
                        key={day.value}
                        label={day.label}
                        onClick={() => handleDayToggle(day.value)}
                        onKeyDown={(e) => handleDayKeyDown(e, day.value)}
                        color={formData.repeatDays.includes(day.value) ? 'primary' : 'default'}
                        variant={formData.repeatDays.includes(day.value) ? 'filled' : 'outlined'}
                        size="small"
                        sx={{ mb: 1 }}
                        tabIndex={0}
                        role="button"
                        aria-pressed={formData.repeatDays.includes(day.value)}
                        aria-label={`${day.label} ${formData.repeatDays.includes(day.value) ? 'selected' : 'not selected'}`}
                      />
                    ))}
                  </Stack>
                </Box>
              )}
            </Box>
          </Stack>
        </DialogContent>

        <DialogActions sx={{ p: 3, pt: 1 }}>
          <Button onClick={onClose} color="inherit">
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            startIcon={<Add />}
            disabled={!formData.time || !formData.label.trim()}
            aria-describedby={!formData.time || !formData.label.trim() ? 'form-validation-error' : undefined}
          >
            Create Alarm
          </Button>
        </DialogActions>
        
        {/* Hidden validation message for screen readers */}
        {(!formData.time || !formData.label.trim()) && (
          <div id="form-validation-error" style={{ display: 'none' }}>
            Please fill in both time and label fields to create an alarm.
          </div>
        )}
      </form>
    </Dialog>
  );
};
