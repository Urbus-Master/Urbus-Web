import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders, baseState } from '../testUtils';
import DeviceRow from './DeviceRow';

vi.mock('../map/core/MapView', () => ({ map: { coordinateSystem: null } }));

const device = {
  id: 1,
  name: 'Vehicle 204',
  uniqueId: 'M-204',
  status: 'online',
  category: 'default',
  lastUpdate: new Date().toISOString(),
  attributes: {},
};

describe('DeviceRow', () => {
  it('renders a device name in the list', async () => {
    await renderWithProviders(<DeviceRow devices={[device]} index={0} style={{}} />, {
      preloadedState: {
        ...baseState,
        devices: { items: { [device.id]: device } },
      },
    });
    expect(screen.getByText('Vehicle 204')).toBeInTheDocument();
  });
});
