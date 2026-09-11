import { useMemo } from 'react';
import { createTheme } from '@mui/material/styles';
import palette from './palette';
import dimensions from './dimensions';
import components from './components';

export default (server, darkMode, direction) =>
  useMemo(
    () =>
      createTheme({
        typography: {
          fontFamily: '"Inter", system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif',
          h1: { fontFamily: '"Manrope", sans-serif', fontWeight: 800, letterSpacing: '-0.01em' },
          h2: { fontFamily: '"Manrope", sans-serif', fontWeight: 700 },
          h3: { fontFamily: '"Manrope", sans-serif', fontWeight: 700 },
          h4: { fontFamily: '"Manrope", sans-serif', fontWeight: 700 },
          h5: { fontFamily: '"Manrope", sans-serif', fontWeight: 700 },
          h6: { fontFamily: '"Manrope", sans-serif', fontWeight: 700 },
          body1: { fontFamily: '"Inter", sans-serif', fontWeight: 400, lineHeight: 1.55 },
          body2: { fontFamily: '"Inter", sans-serif', fontWeight: 400, lineHeight: 1.55 },
          button: {
            fontFamily: '"Manrope", sans-serif',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          },
          overline: {
            fontFamily: '"Manrope", sans-serif',
            fontWeight: 600,
            letterSpacing: '0.1em',
          },
        },
        palette: palette(server, darkMode),
        direction,
        dimensions,
        components,
      }),
    [server, darkMode, direction],
  );
