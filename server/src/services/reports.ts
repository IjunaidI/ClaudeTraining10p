import { config } from '../config';
import { dayKey } from '../lib/dates';
import { priceOrder } from '../lib/pricing';
import { db } from '../store';

export interface DailySales {
  day: string;
  orders: number;
  revenueCents: number;
}

export function dailySales(): DailySales[] {
  const result: DailySales[] = [];
  for (let i = 0; i < db.orders.length; i++) {
    const o = db.orders[i];
    if (o.status !== 'cancelled') {
      const k = dayKey(o.placedAt);
      let found = false;
      for (let j = 0; j < result.length; j++) {
        if (result[j].day === k) {
          result[j].orders = result[j].orders + 1;
          result[j].revenueCents = result[j].revenueCents + priceOrder(o).totalCents;
          found = true;
        }
      }
      if (!found) {
        result.push({ day: k, orders: 1, revenueCents: priceOrder(o).totalCents });
      }
    }
  }
  result.sort((a, b) => (a.day < b.day ? -1 : a.day > b.day ? 1 : 0));
  return result;
}

export interface CategorySales {
  category: string;
  units: number;
  revenueCents: number;
}

export function categorySales(): CategorySales[] {
  const result: CategorySales[] = [];
  for (let i = 0; i < db.orders.length; i++) {
    const o = db.orders[i];
    if (o.status !== 'cancelled') {
      for (let l = 0; l < o.lines.length; l++) {
        const line = o.lines[l];
        let cat = 'Unknown';
        for (let p = 0; p < db.products.length; p++) {
          if (db.products[p].id === line.productId) cat = db.products[p].category;
        }
        let found = false;
        for (let j = 0; j < result.length; j++) {
          if (result[j].category === cat) {
            result[j].units = result[j].units + line.qty;
            result[j].revenueCents = result[j].revenueCents + line.unitPriceCents * line.qty;
            found = true;
          }
        }
        if (!found) {
          result.push({ category: cat, units: line.qty, revenueCents: line.unitPriceCents * line.qty });
        }
      }
    }
  }
  result.sort((a, b) => b.revenueCents - a.revenueCents);
  return result;
}

export interface ProductSales {
  productId: string;
  name: string;
  units: number;
  revenueCents: number;
}

export function topProducts(limit = 5): ProductSales[] {
  const result: ProductSales[] = [];
  for (let i = 0; i < db.orders.length; i++) {
    const o = db.orders[i];
    if (o.status !== 'cancelled') {
      for (let l = 0; l < o.lines.length; l++) {
        const line = o.lines[l];
        let found = false;
        for (let j = 0; j < result.length; j++) {
          if (result[j].productId === line.productId) {
            result[j].units = result[j].units + line.qty;
            result[j].revenueCents = result[j].revenueCents + line.unitPriceCents * line.qty;
            found = true;
          }
        }
        if (!found) {
          result.push({ productId: line.productId, name: line.name, units: line.qty, revenueCents: line.unitPriceCents * line.qty });
        }
      }
    }
  }
  result.sort((a, b) => b.revenueCents - a.revenueCents);
  return result.slice(0, limit);
}

export function lowStock() {
  return db.products.filter((p) => p.stock <= config.lowStockThreshold).sort((a, b) => a.stock - b.stock);
}
