import React from 'react';
import { AppBar, Toolbar, Typography, Box } from '@mui/material';
import { AccessTime } from '@mui/icons-material';
import { ThemeToggle } from '../Theme/ThemeToggle';

export const Header: React.FC = () => {
  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <AccessTime sx={{ fontSize: 32, color: 'primary.main' }} />
          <Typography
            variant="h4"
            component="h1"
            sx={{
              fontWeight: 300,
              letterSpacing: '0.05em',
              background: 'linear-gradient(45deg, #1976d2, #42a5f5)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Digital Clock
          </Typography>
        </Box>
        
        <ThemeToggle />
      </Toolbar>
    </AppBar>
  );
};
