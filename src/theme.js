import { createTheme } from '@mui/material/styles';

const typography = {
  fontFamily: '"Playfair Display", "Georgia", serif',
  h4: {
    fontWeight: 700,
  },
  body1: {
    fontFamily: '"Source Sans Pro", sans-serif',
  },
  body2: {
    fontFamily: '"Source Sans Pro", sans-serif',
  },
  button: {
    fontFamily: '"Source Sans Pro", sans-serif',
    fontWeight: 600,
  }
};

export const lightAcademiaTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#D4A574', 
    },
    background: {
      default: '#FAF9F6', 
      paper: '#FFFFFF',   
    },
    text: {
      primary: '#3E2723', 
      secondary: '#5D4037',
    },
  },
  typography: typography,
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#FFFEF7',
          border: '1px solid #E0E0E0', 
          transition: 'border-color 0.3s',
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
          '&:hover': {
            borderColor: '#D4A574', 
          },
        },
      },
    },
  },
});

export const darkAcademiaTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#D4A574', 
    },
    background: {
      default: '#1A1A1A',
      paper: '#2D2D2D',
    },
    text: {
      primary: '#F5F5DC', 
      secondary: '#D3D3D3',
    },
  },
  typography: typography,
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#2D2D2D',
          border: '1px solid #404040',
          transition: 'border-color 0.3s',
          '&:hover': {
            borderColor: '#D4A574',
          },
        },
      },
    },
  },
});