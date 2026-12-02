import { buildSeedOrders, seedCustomers, seedProducts } from './data/seed';
import type { Customer, Order, Product } from './types';

/** In-memory database. Restarting the API (or calling resetStore) restores the seed data. */
export const db: { products: Product[]; customers: Customer[]; orders: Order[]; nextOrderId: number } = {
  products: [],
  customers: [],
  orders: [],
  nextOrderId: 0,
};

export function resetStore(): void {
  db.products = seedProducts.map((p) => ({ ...p }));
  db.customers = seedCustomers.map((c) => ({ ...c }));
  db.orders = buildSeedOrders();
  db.nextOrderId = Math.max(...db.orders.map((o) => o.id)) + 1;
}

resetStore();
