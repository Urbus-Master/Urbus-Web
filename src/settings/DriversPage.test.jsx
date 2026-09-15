import { describe, expect, it, vi, beforeEach } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders } from '../testUtils';
import DriversPage from './DriversPage';

const driver = { id: 1, name: 'Jane Doe', uniqueId: 'D-100' };

beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn(() => Promise.resolve({ ok: true, json: () => Promise.resolve([driver]) })),
  );
});

describe('DriversPage', () => {
  it('lists drivers fetched from the API', async () => {
    await renderWithProviders(<DriversPage />);
    await waitFor(() => expect(screen.getByText('Jane Doe')).toBeInTheDocument());
    expect(screen.getByText('D-100')).toBeInTheDocument();
  });
});
