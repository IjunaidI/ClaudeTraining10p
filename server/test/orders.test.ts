import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../src/app';
import { createOrder, listOrders, updateStatus } from '../src/services/orders';
import { db, resetStore } from '../src/store';

beforeEach(() => resetStore());

describe('orders service', () => {
  it('creates an order and takes stock', () => {
    const order = createOrder({ customerId: 'c1', lines: [{ productId: 'p3', qty: 2 }] });
    expect(order.status).toBe('pending');
    expect(db.products.find((p) => p.id === 'p3')!.stock).toBe(13);
  });

  it('rejects an order for more than is in stock', () => {
    expect(() => createOrder({ customerId: 'c1', lines: [{ productId: 'p8', qty: 6 }] })).toThrow(/Not enough stock/);
  });

  it('normalises discount codes', () => {
    const order = createOrder({ customerId: 'c1', lines: [{ productId: 'p1', qty: 1 }], discountCode: ' welcome10 ' });
    expect(order.discountCode).toBe('WELCOME10');
  });

  it('searches by customer name', () => {
    const page = listOrders({ q: 'chidi', pageSize: 50 });
    expect(page.items.length).toBeGreaterThan(0);
    expect(page.items.every((o) => o.customerName === 'Chidi Okafor')).toBe(true);
  });

  it('sorts by customer name', () => {
    const page = listOrders({ sort: 'customerName', dir: 'asc', pageSize: 50 });
    expect(page.items[0].customerName).toBe('Anna Petrova');
  });

  it('only allows valid status changes', () => {
    expect(updateStatus(1015, 'paid').status).toBe('paid');
    expect(() => updateStatus(1001, 'pending')).toThrow(/Cannot move/);
  });
});

describe('HTTP API', () => {
  const app = createApp();

  it('lists orders newest first', async () => {
    const res = await request(app).get('/api/orders');
    expect(res.status).toBe(200);
    expect(res.body.items).toHaveLength(10);
    expect(res.body.items[0].id).toBe(1023);
    expect(res.body.total).toBe(23);
  });

  it('returns 404 for an unknown invoice', async () => {
    const res = await request(app).get('/api/orders/9999/invoice');
    expect(res.status).toBe(404);
  });

  it('creates an order over HTTP', async () => {
    const res = await request(app).post('/api/orders').send({ customerId: 'c2', lines: [{ productId: 'p6', qty: 1 }] });
    expect(res.status).toBe(201);
    expect(res.body.id).toBe(1024);
  });
});
