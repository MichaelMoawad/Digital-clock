import React from 'react';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { ThemeProvider } from './contexts/ThemeContext';
import { AlarmProvider } from './contexts/AlarmContext';
import { MainLayout } from './components/Layout/MainLayout';
import { lightTheme, darkTheme } from './styles/theme';
import { useThemeContext } from './contexts/ThemeContext';

const AppContent: React.FC = () => {
  const { theme } = useThemeContext();
  const muiTheme = theme === 'light' ? lightTheme : darkTheme;

  return (
    <MuiThemeProvider theme={muiTheme}>
      <CssBaseline />
      <MainLayout />
    </MuiThemeProvider>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AlarmProvider>
        <AppContent />
      </AlarmProvider>
    </ThemeProvider>
  );
}

export default App;
