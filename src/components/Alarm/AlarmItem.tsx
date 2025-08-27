import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  IconButton,
  Switch,
  Chip,
  Stack,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  FormControlLabel,
  Checkbox,
} from '@mui/material';
import {
  Schedule,
  Label,
  Edit,
  Delete,
  Repeat,
  Alarm,
  AlarmOff,
} from '@mui/icons-material';
import type { Alarm as AlarmType } from '../../types/alarm.types';
import { useAlarmContext } from '../../contexts/AlarmContext';
import { getDayNames, getNextAlarmTime } from '../../utils/alarmUtils';

interface AlarmItemProps {
  alarm: AlarmType;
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

export const AlarmItem: React.FC<AlarmItemProps> = ({ alarm }) => {
  const { updateAlarm, deleteAlarm, toggleAlarm } = useAlarmContext();
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editData, setEditData] = useState({
    time: alarm.time,
    label: alarm.label,
    isRepeating: alarm.isRepeating,
    repeatDays: [...alarm.repeatDays],
  });
  
  const cardRef = useRef<HTMLDivElement>(null);
  const editButtonRef = useRef<HTMLButtonElement>(null);
  const deleteButtonRef = useRef<HTMLButtonElement>(null);

  const handleToggle = () => {
    toggleAlarm(alarm.id);
  };

  const handleEdit = () => {
    setEditDialogOpen(true);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this alarm?')) {
      deleteAlarm(alarm.id);
    }
  };

  const handleEditSubmit = () => {
    updateAlarm(alarm.id, editData);
    setEditDialogOpen(false);
  };

  const handleDayToggle = (dayValue: number) => {
    setEditData(prev => ({
      ...prev,
      repeatDays: prev.repeatDays.includes(dayValue)
        ? prev.repeatDays.filter(d => d !== dayValue)
        : [...prev.repeatDays, dayValue].sort(),
    }));
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    switch (event.key) {
      case 'Enter':
        event.preventDefault();
        handleEdit();
        break;
      case 'Delete':
      case 'Backspace':
        event.preventDefault();
        handleDelete();
        break;
      case ' ':
        event.preventDefault();
        handleToggle();
        break;
      case 'e':
        if (event.ctrlKey || event.metaKey) {
          event.preventDefault();
          handleEdit();
        }
        break;
      case 'd':
        if (event.ctrlKey || event.metaKey) {
          event.preventDefault();
          handleDelete();
        }
        break;
    }
  };

  const handleEditKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      if (editData.time && editData.label.trim()) {
        handleEditSubmit();
      }
    }
    
    if (event.key === 'Escape') {
      setEditDialogOpen(false);
    }
  };

  const handleDayKeyDown = (event: React.KeyboardEvent, dayValue: number) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleDayToggle(dayValue);
    }
  };

  const nextAlarmTime = getNextAlarmTime(alarm);
  const isToday = nextAlarmTime.toDateString() === new Date().toDateString();

  return (
    <>
      <Card
        ref={cardRef}
        elevation={2}
        tabIndex={0}
        role="article"
        aria-label={`Alarm for ${alarm.time} - ${alarm.label}`}
        onKeyDown={handleKeyDown}
        sx={{
          mb: 2,
          border: alarm.isActive ? '2px solid' : '1px solid',
          borderColor: alarm.isActive ? 'primary.main' : 'divider',
          transition: 'all 0.3s ease-in-out',
          cursor: 'pointer',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: 4,
          },
          '&:focus': {
            outline: '2px solid',
            outlineColor: 'primary.main',
            outlineOffset: '2px',
          },
        }}
      >
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            {/* Alarm Info */}
            <Box sx={{ flex: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <Schedule color="primary" />
                <Typography variant="h6" component="div" sx={{ fontFamily: 'monospace' }}>
                  {alarm.time}
                </Typography>
                {alarm.isActive ? (
                  <Alarm color="success" />
                ) : (
                  <AlarmOff color="disabled" />
                )}
              </Box>

              <Typography variant="body1" component="div" sx={{ mb: 1 }}>
                {alarm.label}
              </Typography>

              {/* Repeat Info */}
              {alarm.isRepeating && alarm.repeatDays.length > 0 && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <Repeat fontSize="small" color="action" />
                  <Typography variant="body2" color="text.secondary">
                    {getDayNames(alarm.repeatDays)}
                  </Typography>
                </Box>
              )}

              {/* Next Alarm Time */}
              <Typography variant="body2" color="text.secondary">
                Next: {isToday ? 'Today' : 'Tomorrow'} at {alarm.time}
              </Typography>

              {/* Snooze Info */}
              {alarm.snoozeCount > 0 && (
                <Chip
                  label={`Snoozed ${alarm.snoozeCount}x`}
                  size="small"
                  color="warning"
                  variant="outlined"
                  sx={{ mt: 1 }}
                />
              )}
            </Box>

            {/* Controls */}
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
              <Switch
                checked={alarm.isActive}
                onChange={handleToggle}
                color="primary"
                inputProps={{
                  'aria-label': `${alarm.isActive ? 'Disable' : 'Enable'} alarm`,
                }}
              />
              
              <Stack direction="row" spacing={1}>
                <Tooltip title="Edit Alarm (Enter)">
                  <IconButton 
                    ref={editButtonRef}
                    size="small" 
                    onClick={handleEdit} 
                    color="primary"
                    aria-label={`Edit alarm for ${alarm.time}`}
                  >
                    <Edit />
                  </IconButton>
                </Tooltip>
                
                <Tooltip title="Delete Alarm (Delete)">
                  <IconButton 
                    ref={deleteButtonRef}
                    size="small" 
                    onClick={handleDelete} 
                    color="error"
                    aria-label={`Delete alarm for ${alarm.time}`}
                  >
                    <Delete />
                  </IconButton>
                </Tooltip>
              </Stack>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog 
        open={editDialogOpen} 
        onClose={() => setEditDialogOpen(false)} 
        maxWidth="sm" 
        fullWidth
        onKeyDown={handleEditKeyDown}
        aria-labelledby="edit-alarm-title"
        aria-describedby="edit-alarm-description"
      >
        <DialogTitle id="edit-alarm-title">Edit Alarm</DialogTitle>
        <DialogContent id="edit-alarm-description">
          <Stack spacing={3} sx={{ mt: 1 }}>
            <TextField
              type="time"
              label="Time"
              value={editData.time}
              onChange={(e) => setEditData(prev => ({ ...prev, time: e.target.value }))}
              fullWidth
              required
              inputProps={{
                'aria-label': 'Alarm time',
                'aria-required': 'true',
              }}
            />
            
            <TextField
              label="Label"
              value={editData.label}
              onChange={(e) => setEditData(prev => ({ ...prev, label: e.target.value }))}
              fullWidth
              required
              inputProps={{
                'aria-label': 'Alarm label',
                'aria-required': 'true',
              }}
            />
            
            <FormControlLabel
              control={
                <Checkbox
                  checked={editData.isRepeating}
                  onChange={(e) => setEditData(prev => ({ 
                    ...prev, 
                    isRepeating: e.target.checked,
                    repeatDays: e.target.checked ? [1, 2, 3, 4, 5] : []
                  }))}
                  inputProps={{
                    'aria-label': 'Enable repeating alarm',
                  }}
                />
              }
              label="Repeat"
            />
            
            {editData.isRepeating && (
              <Box>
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
                      color={editData.repeatDays.includes(day.value) ? 'primary' : 'default'}
                      variant={editData.repeatDays.includes(day.value) ? 'filled' : 'outlined'}
                      size="small"
                      tabIndex={0}
                      role="button"
                      aria-pressed={editData.repeatDays.includes(day.value)}
                      aria-label={`${day.label} ${editData.repeatDays.includes(day.value) ? 'selected' : 'not selected'}`}
                    />
                  ))}
                </Stack>
              </Box>
            )}
          </Stack>
        </DialogContent>
        
        <DialogActions>
          <Button onClick={() => setEditDialogOpen(false)}>Cancel</Button>
          <Button 
            onClick={handleEditSubmit} 
            variant="contained"
            disabled={!editData.time || !editData.label.trim()}
          >
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};
