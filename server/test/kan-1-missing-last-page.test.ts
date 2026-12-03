import { beforeEach, describe, expect, it } from 'vitest';
import { paginate } from '../src/lib/pagination';
import { listOrders } from '../src/services/orders';
import { db, resetStore } from '../src/store';

beforeEach(() => resetStore());

describe('KAN-1 / PEARL-101: the orders list reaches every order', () => {
  it('paginate keeps a partial last page (23 items, 10 per page = 3 pages)', () => {
    const items = Array.from({ length: 23 }, (_, i) => i + 1);
    const last = paginate(items, 3, 10);
    expect(last.totalPages).toBe(3);
    expect(last.page).toBe(3);
    expect(last.items).toEqual([21, 22, 23]);
  });

  it('paging the seeded orders list reaches every order', () => {
    const total = db.orders.length;
    const first = listOrders({ pageSize: 10, page: 1 });
    expect(first.total).toBe(total);

    const seen = new Set<number>();
    for (let p = 1; p <= first.totalPages; p++) {
      for (const o of listOrders({ pageSize: 10, page: p }).items) seen.add(o.id);
    }
    expect(seen.size).toBe(total);
  });
});
