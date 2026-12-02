// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import * as api from '../src/api';
import { OrdersPage } from '../src/pages/OrdersPage';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const pageOf = (names: string[]): api.OrdersPageData => ({
  items: names.map((customerName, i) => ({ id: 1001 + i, customerName, status: 'paid', placedAt: '2026-11-16T15:10:00Z', itemCount: 1, totalCents: 1000 })),
  page: 1,
  pageSize: 10,
  total: names.length,
  totalPages: 1,
});

describe('OrdersPage', () => {
  it('shows the orders returned by the API', async () => {
    vi.spyOn(api, 'fetchOrders').mockResolvedValue(pageOf(['Anna Petrova', 'Ben Carter']));
    render(<OrdersPage />);
    expect(await screen.findByText('Anna Petrova')).toBeTruthy();
    expect(screen.getByText('Ben Carter')).toBeTruthy();
    expect(screen.getByText(/Page 1 of 1/)).toBeTruthy();
  });

  it('shows an empty state', async () => {
    vi.spyOn(api, 'fetchOrders').mockResolvedValue(pageOf([]));
    render(<OrdersPage />);
    expect(await screen.findByText('No orders match.')).toBeTruthy();
  });
});
