import type { Customer, Order, OrderStatus, Product } from '../types';

export const seedProducts: Product[] = [
  { id: 'p1', name: 'Notebook A5', category: 'Stationery', priceCents: 899, stock: 120 },
  { id: 'p2', name: 'Gel Pens (3-pack)', category: 'Stationery', priceCents: 549, stock: 200 },
  { id: 'p3', name: 'Desk Lamp', category: 'Lighting', priceCents: 3499, stock: 15 },
  { id: 'p4', name: 'Monitor Stand', category: 'Furniture', priceCents: 4999, stock: 8 },
  { id: 'p5', name: 'USB-C Hub', category: 'Electronics', priceCents: 2999, stock: 25 },
  { id: 'p6', name: 'Wireless Mouse', category: 'Electronics', priceCents: 1999, stock: 40 },
  { id: 'p7', name: 'Sticky Notes', category: 'Stationery', priceCents: 333, stock: 300 },
  { id: 'p8', name: 'Standing Mat', category: 'Furniture', priceCents: 4250, stock: 5 },
];

export const seedCustomers: Customer[] = [
  { id: 'c1', name: 'Anna Petrova', email: 'anna@example.com' },
  { id: 'c2', name: 'Ben Carter', email: 'ben@example.com' },
  { id: 'c3', name: 'Chidi Okafor', email: 'chidi@example.com' },
  { id: 'c4', name: 'Dana Whitfield', email: 'dana@example.com' },
  { id: 'c5', name: 'Annabel Reyes', email: 'annabel@example.com' },
  { id: 'c6', name: 'Farid Hosseini', email: 'farid@example.com' },
];

type Row = [id: number, customer: string, placedAt: string, status: OrderStatus, code: string | null, lines: [string, number][]];

// placedAt is UTC. The store runs on New York time (UTC-5 in November).
const rows: Row[] = [
  [1001, 'c1', '2026-11-16T15:10:00Z', 'shipped', null, [['p1', 2], ['p2', 1]]],
  [1002, 'c2', '2026-11-16T18:42:00Z', 'shipped', 'WELCOME10', [['p3', 1]]],
  [1003, 'c3', '2026-11-16T21:05:00Z', 'shipped', null, [['p6', 2]]],
  [1004, 'c4', '2026-11-17T14:30:00Z', 'shipped', null, [['p7', 12], ['p2', 2]]],
  [1005, 'c5', '2026-11-17T16:00:00Z', 'cancelled', null, [['p4', 1]]],
  [1006, 'c6', '2026-11-17T19:20:00Z', 'shipped', 'PEARL20', [['p5', 1], ['p6', 1]]],
  [1007, 'c1', '2026-11-18T13:15:00Z', 'shipped', null, [['p8', 1]]],
  [1008, 'c2', '2026-11-18T17:45:00Z', 'paid', null, [['p1', 5]]],
  [1009, 'c3', '2026-11-18T20:10:00Z', 'paid', null, [['p2', 1], ['p7', 1]]],
  [1010, 'c4', '2026-11-19T15:00:00Z', 'paid', 'WELCOME10', [['p3', 2], ['p7', 3]]],
  [1011, 'c5', '2026-11-19T18:30:00Z', 'paid', null, [['p6', 1]]],
  [1012, 'c6', '2026-11-20T02:30:00Z', 'paid', null, [['p4', 2]]],
  [1013, 'c1', '2026-11-20T03:10:00Z', 'paid', null, [['p5', 1]]],
  [1014, 'c2', '2026-11-20T14:20:00Z', 'paid', null, [['p1', 10]]],
  [1015, 'c3', '2026-11-20T16:55:00Z', 'pending', null, [['p2', 4], ['p7', 2]]],
  [1016, 'c4', '2026-11-20T19:40:00Z', 'pending', 'PEARL20', [['p8', 1], ['p3', 1]]],
  [1017, 'c5', '2026-11-21T15:25:00Z', 'pending', null, [['p6', 3]]],
  [1018, 'c6', '2026-11-21T17:05:00Z', 'pending', null, [['p7', 5]]],
  [1019, 'c1', '2026-11-21T22:15:00Z', 'pending', null, [['p5', 2]]],
  [1020, 'c2', '2026-11-22T01:50:00Z', 'pending', null, [['p3', 1], ['p1', 1]]],
  [1021, 'c3', '2026-11-22T14:10:00Z', 'pending', 'WELCOME10', [['p2', 2]]],
  [1022, 'c4', '2026-11-22T16:35:00Z', 'pending', null, [['p4', 1], ['p6', 1]]],
  [1023, 'c5', '2026-11-22T18:00:00Z', 'pending', null, [['p1', 3], ['p7', 4]]],
];

export function buildSeedOrders(): Order[] {
  return rows.map(([id, customerId, placedAt, status, discountCode, lines]) => ({
    id,
    customerId,
    customerName: seedCustomers.find((c) => c.id === customerId)!.name,
    placedAt,
    status,
    discountCode,
    lines: lines.map(([productId, qty]) => {
      const product = seedProducts.find((p) => p.id === productId)!;
      return { productId, name: product.name, unitPriceCents: product.priceCents, qty };
    }),
  }));
}
