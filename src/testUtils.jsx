import { act } from 'react';
import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { render } from '@testing-library/react';
import { errorsReducer as errors } from './store/errors';
import { sessionReducer as session } from './store/session';
import { devicesReducer as devices } from './store/devices';
import { eventsReducer as events } from './store/events';
import { motionReducer as motion } from './store/motion';
import { geofencesReducer as geofences } from './store/geofences';
import { groupsReducer as groups } from './store/groups';
import { driversReducer as drivers } from './store/drivers';
import { maintenancesReducer as maintenances } from './store/maintenances';
import { calendarsReducer as calendars } from './store/calendars';
import { LocalizationProvider } from './common/components/LocalizationProvider';
import AppThemeProvider from './app/AppThemeProvider';

const reducer = combineReducers({
  errors,
  session,
  devices,
  events,
  motion,
  geofences,
  groups,
  drivers,
  maintenances,
  calendars,
});

export const baseState = {
  session: {
    server: { attributes: {} },
    user: { id: 1, administrator: true, attributes: {} },
    socket: null,
    includeLogs: false,
    logs: [],
    positions: {},
    history: {},
  },
};

export async function renderWithProviders(ui, { preloadedState = baseState, route = '/' } = {}) {
  const store = configureStore({ reducer, preloadedState });
  let result;
  await act(async () => {
    result = render(
      <Provider store={store}>
        <LocalizationProvider>
          <AppThemeProvider>
            <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
          </AppThemeProvider>
        </LocalizationProvider>
      </Provider>,
    );
  });
  return { store, ...result };
}
