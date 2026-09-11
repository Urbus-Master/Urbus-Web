const validatedColor = (color) => (/^#([0-9A-Fa-f]{3}){1,2}$/.test(color) ? color : null);

// URBUS brand manual v1.0
const brand = {
  urbusBlue: '#051450',
  signalBlue: '#2F6BFF',
  white: '#FFFFFF',
  ice: '#F2F4F8',
  fogGrey: '#8A93A8',
  routeGreen: '#12B76A',
  alertAmber: '#F79009',
  criticalRed: '#F04438',
};

export default (server, darkMode) => ({
  mode: darkMode ? 'dark' : 'light',
  background: {
    default: darkMode ? brand.urbusBlue : brand.white,
    paper: darkMode ? '#0A1F6B' : brand.ice,
  },
  primary: {
    main: validatedColor(server?.attributes?.colorPrimary) || brand.urbusBlue,
    contrastText: brand.white,
  },
  secondary: {
    main: validatedColor(server?.attributes?.colorSecondary) || brand.signalBlue,
    contrastText: brand.white,
  },
  accent: {
    main: brand.signalBlue,
  },
  error: { main: brand.criticalRed },
  warning: { main: brand.alertAmber },
  success: { main: brand.routeGreen },
  info: { main: brand.signalBlue },
  neutral: {
    main: brand.fogGrey,
  },
  geometry: {
    main: brand.signalBlue,
  },
  alwaysDark: {
    main: brand.urbusBlue,
  },
  text: darkMode
    ? { primary: brand.white, secondary: brand.fogGrey }
    : { primary: brand.urbusBlue, secondary: brand.fogGrey },
});
