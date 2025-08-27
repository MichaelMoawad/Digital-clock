import React from 'react';
import { Box, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';
import { AccessTime, Schedule } from '@mui/icons-material';
import { TimeFormat } from '../../types/clock.types';

interface FormatToggleProps {
  currentFormat: TimeFormat;
  onFormatChange: (format: TimeFormat) => void;
}

export const FormatToggle: React.FC<FormatToggleProps> = ({
  currentFormat,
  onFormatChange,
}) => {
  const handleFormatChange = (
    _event: React.MouseEvent<HTMLElement>,
    newFormat: TimeFormat | null,
  ) => {
    if (newFormat !== null) {
      onFormatChange(newFormat);
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        
      }}
    >
      <ToggleButtonGroup
        value={currentFormat}
        exclusive
        onChange={handleFormatChange}
        aria-label="time format"
        size="small"
        sx={{
          '& .MuiToggleButton-root': {
            
            px: 1.5,
            py: 0.5,
            borderRadius: 1,
            border: '1px solid',
            borderColor: 'divider',
            fontSize: '0.75rem',
            minWidth: 'auto',
            '&.Mui-selected': {
              backgroundColor: 'primary.main',
              color: 'primary.contrastText',
              '&:hover': {
                backgroundColor: 'primary.dark',
              },
            },
            '&:hover': {
              backgroundColor: 'action.hover',
            },
          },
        }}
      >
        <ToggleButton value="12h" aria-label="12-hour format">
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <AccessTime sx={{ fontSize: '0.875rem' }} />
            <Typography variant="caption" sx={{ fontSize: '0.75rem' }}>12H</Typography>
          </Box>
        </ToggleButton>
        
        <ToggleButton value="24h" aria-label="24-hour format">
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Schedule sx={{ fontSize: '0.875rem' }} />
            <Typography variant="caption" sx={{ fontSize: '0.75rem' }}>24H</Typography>
          </Box>
        </ToggleButton>
      </ToggleButtonGroup>
    </Box>
  );
};
