'use client';

import { useMemo, useState, createContext, useContext, useEffect } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';

const ColorModeContext = createContext({ toggleColorMode: () => {} });

export const useColorMode = () => useContext(ColorModeContext);

export default function ThemeRegistry({ children, direction = 'ltr', language = 'en' }) {
  const [mode, setMode] = useState('light');

  // Load theme from localStorage
  useEffect(() => {
    const savedMode = localStorage.getItem('themeMode');
    if (savedMode) {
      setMode(savedMode);
    }
  }, []);

  const colorMode = useMemo(
    () => ({
      toggleColorMode: () => {
        setMode((prevMode) => {
          const newMode = prevMode === 'light' ? 'dark' : 'light';
          localStorage.setItem('themeMode', newMode);
          return newMode;
        });
      },
      mode,
    }),
    [mode]
  );

  const theme = useMemo(
    () =>
      createTheme({
        direction: direction,
        palette: {
          mode,
          primary: {
            main: mode === 'light' ? '#6366F1' : '#818CF8',
            light: mode === 'light' ? '#818CF8' : '#A5B4FC',
            dark: mode === 'light' ? '#4F46E5' : '#6366F1',
            contrastText: '#fff',
          },
          secondary: {
            main: mode === 'light' ? '#EC4899' : '#F472B6',
            light: mode === 'light' ? '#F472B6' : '#F9A8D4',
            dark: mode === 'light' ? '#DB2777' : '#EC4899',
            contrastText: '#fff',
          },
          error: {
            main: mode === 'light' ? '#EF4444' : '#F87171',
          },
          warning: {
            main: mode === 'light' ? '#F59E0B' : '#FBBF24',
          },
          info: {
            main: mode === 'light' ? '#3B82F6' : '#60A5FA',
          },
          success: {
            main: mode === 'light' ? '#10B981' : '#34D399',
          },
          background: {
            default: mode === 'light' ? '#F8FAFC' : '#0F172A',
            paper: mode === 'light' ? '#FFFFFF' : '#1E293B',
          },
          text: {
            primary: mode === 'light' ? '#1E293B' : '#F1F5F9',
            secondary: mode === 'light' ? '#64748B' : '#94A3B8',
          },
          divider: mode === 'light' ? 'rgba(148, 163, 184, 0.12)' : 'rgba(148, 163, 184, 0.2)',
        },
        typography: {
          fontFamily: language === 'ar'
            ? '"Cairo", "Inter", "SF Pro Display", "Segoe UI", "Roboto", sans-serif'
            : '"Inter", "Cairo", "SF Pro Display", "Segoe UI", "Roboto", sans-serif',
          h1: {
            fontSize: '3.5rem',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            lineHeight: 1.2,
          },
          h2: {
            fontSize: '2.75rem',
            fontWeight: 700,
            letterSpacing: '-0.01em',
            lineHeight: 1.3,
          },
          h3: {
            fontSize: '2.25rem',
            fontWeight: 700,
            letterSpacing: '-0.01em',
            lineHeight: 1.3,
          },
          h4: {
            fontSize: '1.875rem',
            fontWeight: 600,
            lineHeight: 1.4,
          },
          h5: {
            fontSize: '1.5rem',
            fontWeight: 600,
            lineHeight: 1.4,
          },
          h6: {
            fontSize: '1.25rem',
            fontWeight: 600,
            lineHeight: 1.5,
          },
          button: {
            textTransform: 'none',
            fontWeight: 600,
            letterSpacing: '0.01em',
          },
          body1: {
            fontSize: '1rem',
            lineHeight: 1.7,
          },
        },
        shape: {
          borderRadius: 16,
        },
        shadows: [
          'none',
          mode === 'light'
            ? '0px 2px 4px rgba(0, 0, 0, 0.04)'
            : '0px 2px 4px rgba(0, 0, 0, 0.4)',
          mode === 'light'
            ? '0px 4px 8px rgba(0, 0, 0, 0.04)'
            : '0px 4px 8px rgba(0, 0, 0, 0.4)',
          mode === 'light'
            ? '0px 8px 16px rgba(0, 0, 0, 0.04)'
            : '0px 8px 16px rgba(0, 0, 0, 0.4)',
          mode === 'light'
            ? '0px 12px 24px rgba(0, 0, 0, 0.06)'
            : '0px 12px 24px rgba(0, 0, 0, 0.6)',
          mode === 'light'
            ? '0px 16px 32px rgba(0, 0, 0, 0.08)'
            : '0px 16px 32px rgba(0, 0, 0, 0.8)',
          mode === 'light'
            ? '0px 20px 40px rgba(0, 0, 0, 0.08)'
            : '0px 20px 40px rgba(0, 0, 0, 0.8)',
          mode === 'light'
            ? '0px 24px 48px rgba(0, 0, 0, 0.10)'
            : '0px 24px 48px rgba(0, 0, 0, 1.0)',
          mode === 'light'
            ? '0px 32px 64px rgba(0, 0, 0, 0.12)'
            : '0px 32px 64px rgba(0, 0, 0, 1.2)',
          ...Array(16).fill(
            mode === 'light'
              ? '0px 32px 64px rgba(0, 0, 0, 0.12)'
              : '0px 32px 64px rgba(0, 0, 0, 1.2)'
          ),
        ],
        components: {
          MuiButton: {
            styleOverrides: {
              root: {
                borderRadius: 12,
                padding: '12px 28px',
                fontSize: '0.95rem',
                fontWeight: 600,
                textTransform: 'none',
                boxShadow: 'none',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': {
                  boxShadow: mode === 'light'
                    ? '0 8px 24px rgba(99, 102, 241, 0.25)'
                    : '0 8px 24px rgba(129, 140, 248, 0.35)',
                  transform: 'translateY(-2px)',
                },
              },
              contained: {
                background: mode === 'light'
                  ? 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)'
                  : 'linear-gradient(135deg, #818CF8 0%, #A78BFA 100%)',
                '&:hover': {
                  background: mode === 'light'
                    ? 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)'
                    : 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                },
              },
              outlined: {
                borderWidth: 2,
                '&:hover': {
                  borderWidth: 2,
                  backgroundColor: mode === 'light' ? 'rgba(99, 102, 241, 0.04)' : 'rgba(129, 140, 248, 0.08)',
                },
              },
            },
          },
          MuiCard: {
            styleOverrides: {
              root: {
                borderRadius: 20,
                boxShadow: mode === 'light'
                  ? '0 4px 20px rgba(0, 0, 0, 0.05)'
                  : '0 4px 20px rgba(0, 0, 0, 0.3)',
                border: mode === 'light'
                  ? '1px solid rgba(148, 163, 184, 0.1)'
                  : '1px solid rgba(148, 163, 184, 0.15)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                backgroundColor: mode === 'light' ? '#FFFFFF' : '#1E293B',
                '&:hover': {
                  boxShadow: mode === 'light'
                    ? '0 12px 40px rgba(0, 0, 0, 0.12)'
                    : '0 12px 40px rgba(0, 0, 0, 0.5)',
                  transform: 'translateY(-4px)',
                },
              },
            },
          },
          MuiChip: {
            styleOverrides: {
              root: {
                borderRadius: 8,
                fontWeight: 600,
                fontSize: '0.75rem',
              },
            },
          },
          MuiTextField: {
            styleOverrides: {
              root: {
                '& .MuiOutlinedInput-root': {
                  borderRadius: 12,
                  transition: 'all 0.3s ease',
                  backgroundColor: mode === 'light' ? '#FFFFFF' : '#0F172A',
                  '&:hover': {
                    boxShadow: mode === 'light'
                      ? '0 4px 12px rgba(99, 102, 241, 0.1)'
                      : '0 4px 12px rgba(129, 140, 248, 0.15)',
                  },
                  '&.Mui-focused': {
                    boxShadow: mode === 'light'
                      ? '0 4px 16px rgba(99, 102, 241, 0.2)'
                      : '0 4px 16px rgba(129, 140, 248, 0.3)',
                  },
                },
              },
            },
          },
          MuiPaper: {
            styleOverrides: {
              root: {
                backgroundImage: 'none',
              },
            },
          },
        },
      }),
    [mode, direction, language]
  );

  return (
    <ColorModeContext.Provider value={colorMode}>
      <AppRouterCacheProvider>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {children}
        </ThemeProvider>
      </AppRouterCacheProvider>
    </ColorModeContext.Provider>
  );
}
