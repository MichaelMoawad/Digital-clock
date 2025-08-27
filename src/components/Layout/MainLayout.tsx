import React from 'react';
import { Box, CssBaseline } from '@mui/material';
import { Header } from './Header';
import { DigitalClock } from '../Clock/DigitalClock';
import { useThemeContext } from '../../contexts/ThemeContext';

export const MainLayout: React.FC = () => {
  const { theme } = useThemeContext();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: theme === 'light' 
          ? 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)'
          : 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)',
        transition: 'background 0.3s ease-in-out',
      }}
    >
      <CssBaseline />
      <Header />
      <Box component="main" sx={{ pt: 2 }}>
        <DigitalClock />
      </Box>
    </Box>
  );
};
