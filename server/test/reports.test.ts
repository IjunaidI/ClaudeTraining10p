import { beforeEach, describe, expect, it } from 'vitest';
import { categorySales, dailySales, lowStock, topProducts } from '../src/services/reports';
import { db, resetStore } from '../src/store';

beforeEach(() => resetStore());

describe('reports', () => {
  it('groups sales by day and skips cancelled orders', () => {
    db.orders = db.orders.filter((o) => [1001, 1002, 1005].includes(o.id));
    const days = dailySales();
    expect(days).toHaveLength(1);
    expect(days[0]).toMatchObject({ day: '2026-11-16', orders: 2 });
  });

  it('ranks categories by revenue', () => {
    const categories = categorySales();
    expect(categories.map((c) => c.category)).toContain('Stationery');
    expect(categories[0].revenueCents).toBeGreaterThanOrEqual(categories[1].revenueCents);
  });

  it('returns the top products', () => {
    expect(topProducts(3)).toHaveLength(3);
  });

  it('lists low stock products', () => {
    expect(lowStock().map((p) => p.id)).toEqual(['p8', 'p4']);
  });
});
