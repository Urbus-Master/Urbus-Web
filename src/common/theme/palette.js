import { grey } from '@mui/material/colors';

const validatedColor = (color) => (/^#([0-9A-Fa-f]{3}){1,2}$/.test(color) ? color : null);

export default (server, darkMode) => ({
  mode: darkMode ? 'dark' : 'light',
  background: {
    default: darkMode ? grey[900] : '#F2F4F8',
  },
  primary: {
    main:
      validatedColor(server?.attributes?.colorPrimary) || (darkMode ? '#2F6BFF' : '#051450'),
  },
  secondary: {
    main:
      validatedColor(server?.attributes?.colorSecondary) || '#2F6BFF',
  },
  neutral: {
    main: '#8A93A8',
  },
  success: {
    main: '#12B76A',
  },
  warning: {
    main: '#F79009',
  },
  error: {
    main: '#F04438',
  },
  geometry: {
    main: '#3bb2d0',
  },
  alwaysDark: {
    main: grey[900],
  },
});
