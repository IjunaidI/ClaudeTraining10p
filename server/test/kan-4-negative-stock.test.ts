import { beforeEach, describe, expect, it } from 'vitest';
import { createOrder } from '../src/services/orders';
import { db, resetStore } from '../src/store';

beforeEach(() => resetStore());

const stockOf = (id: string) => db.products.find((p) => p.id === id)!.stock;

describe('KAN-4: stock is checked across every line of an order', () => {
  it('refuses repeated lines that together exceed stock, and changes nothing', () => {
    const stockBefore = stockOf('p8');
    const ordersBefore = db.orders.length;
    const qty = stockBefore - 1; // each line fits on its own, the two together do not

    expect(() =>
      createOrder({ customerId: 'c1', lines: [{ productId: 'p8', qty }, { productId: 'p8', qty }] }),
    ).toThrow(/Not enough stock/);
    expect(stockOf('p8')).toBe(stockBefore);
    expect(db.orders).toHaveLength(ordersBefore);
  });

  it('accepts repeated lines that together use exactly the stock', () => {
    const stockBefore = stockOf('p8');

    createOrder({ customerId: 'c1', lines: [{ productId: 'p8', qty: stockBefore - 1 }, { productId: 'p8', qty: 1 }] });

    expect(stockOf('p8')).toBe(0);
  });
});
