import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../src/app';
import { priceOrder } from '../src/lib/pricing';
import { buildInvoice } from '../src/services/invoice';
import { listOrders } from '../src/services/orders';
import { db, resetStore } from '../src/store';

beforeEach(() => resetStore());

describe('KAN-6: reading an order never changes its total', () => {
  const line = () => ({ productId: 'x', name: 'Item', unitPriceCents: 1000, qty: 10 });

  it('prices a volume line without changing the stored unit price', () => {
    const order = { lines: [line()], discountCode: null };
    const first = priceOrder(order);
    expect(priceOrder(order)).toEqual(first);
    expect(first.subtotalCents).toBe(9500);
    expect(order.lines).toEqual([line()]);
  });

  it('returns the same invoice on every read, including after listing orders', async () => {
    const app = createApp();
    const volumeOrders = db.orders.filter((o) => o.lines.some((l) => l.qty >= 10));
    expect(volumeOrders.length).toBeGreaterThan(0);
    const stored = structuredClone(db.orders);

    for (const { id } of volumeOrders) {
      const first = (await request(app).get(`/api/orders/${id}/invoice`)).body;
      expect((await request(app).get(`/api/orders/${id}/invoice`)).body).toEqual(first);
      await request(app).get('/api/orders?pageSize=100');
      await request(app).get('/api/reports/summary');
      expect((await request(app).get(`/api/orders/${id}/invoice`)).body).toEqual(first);
    }
    expect(db.orders).toEqual(stored);
  });

  it('shows volume prices on invoice lines that add up to the subtotal, even after listing', () => {
    listOrders({ pageSize: 100 });
    const order = db.orders.find((o) => o.lines.length === 1 && o.lines[0].qty >= 10)!;
    const listPrice = order.lines[0].unitPriceCents;
    const volumePrice = listPrice - Math.round(listPrice * 0.05);
    const invoice = buildInvoice(order.id);

    expect(invoice.lines[0].unitPriceCents).toBe(volumePrice);
    expect(invoice.lines[0].lineTotalCents).toBe(volumePrice * order.lines[0].qty);
    expect(invoice.totals.subtotalCents).toBe(invoice.lines[0].lineTotalCents);
    expect(order.lines[0].unitPriceCents).toBe(listPrice);
  });
});
