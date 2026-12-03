import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../src/app';
import { createOrder, updateStatus } from '../src/services/orders';
import { db, resetStore } from '../src/store';

beforeEach(() => resetStore());

const stockOf = (id: string) => db.products.find((p) => p.id === id)!.stock;

describe('KAN-10: cancelling an order puts its stock back', () => {
  it('restores stock when a pending order is cancelled through the API', async () => {
    const app = createApp();
    const before = stockOf('p1');

    const created = await request(app)
      .post('/api/orders')
      .send({ customerId: 'c1', lines: [{ productId: 'p1', qty: 3 }] });
    expect(created.status).toBe(201);
    expect(stockOf('p1')).toBe(before - 3);

    const cancelled = await request(app).patch(`/api/orders/${created.body.id}/status`).send({ status: 'cancelled' });
    expect(cancelled.status).toBe(200);
    expect(stockOf('p1')).toBe(before);
  });

  it('restores every line of a paid order, including repeated products', () => {
    const before = { p1: stockOf('p1'), p2: stockOf('p2') };
    const order = createOrder({
      customerId: 'c1',
      lines: [
        { productId: 'p1', qty: 2 },
        { productId: 'p2', qty: 1 },
        { productId: 'p1', qty: 1 },
      ],
    });
    updateStatus(order.id, 'paid');
    expect(stockOf('p1')).toBe(before.p1 - 3);

    updateStatus(order.id, 'cancelled');
    expect({ p1: stockOf('p1'), p2: stockOf('p2') }).toEqual(before);
  });

  it('restores stock only once', () => {
    const before = stockOf('p1');
    const order = createOrder({ customerId: 'c1', lines: [{ productId: 'p1', qty: 2 }] });
    updateStatus(order.id, 'cancelled');

    expect(() => updateStatus(order.id, 'cancelled')).toThrow(/Cannot move/);
    expect(stockOf('p1')).toBe(before);
  });

  it('keeps stock taken when an order is paid and shipped', () => {
    const before = stockOf('p1');
    const order = createOrder({ customerId: 'c1', lines: [{ productId: 'p1', qty: 2 }] });
    updateStatus(order.id, 'paid');
    updateStatus(order.id, 'shipped');

    expect(() => updateStatus(order.id, 'cancelled')).toThrow(/Cannot move/);
    expect(stockOf('p1')).toBe(before - 2);
  });
});
