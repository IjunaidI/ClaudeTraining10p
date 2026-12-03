import { config } from '../config';
import { paginate } from '../lib/pagination';
import { isValidDiscountCode, priceOrder } from '../lib/pricing';
import { db } from '../store';
import { HttpError, type Order, type OrderStatus, type OrderSummary, type Page } from '../types';

export interface ListOrdersQuery {
  q?: string;
  status?: OrderStatus;
  sort?: 'placedAt' | 'customerName' | 'totalCents';
  dir?: 'asc' | 'desc';
  page?: number;
  pageSize?: number;
}

export function toSummary(order: Order): OrderSummary {
  return {
    id: order.id,
    customerName: order.customerName,
    status: order.status,
    placedAt: order.placedAt,
    itemCount: order.lines.reduce((sum, line) => sum + line.qty, 0),
    totalCents: priceOrder(order).totalCents,
  };
}

export function listOrders(query: ListOrdersQuery = {}): Page<OrderSummary> {
  const { q, status, sort = 'placedAt', dir = 'desc', page = 1, pageSize = config.defaultPageSize } = query;

  let summaries = db.orders.map(toSummary);

  if (status) summaries = summaries.filter((o) => o.status === status);

  if (q && q.trim()) {
    const needle = q.trim().toLowerCase();
    summaries = summaries.filter((o) => o.customerName.toLowerCase().includes(needle) || String(o.id).includes(needle));
  }

  summaries.sort((a, b) => String(a[sort]).localeCompare(String(b[sort])));
  if (dir === 'desc') summaries.reverse();

  return paginate(summaries, page, pageSize);
}

export function getOrder(id: number): Order {
  const order = db.orders.find((o) => o.id === id);
  if (!order) throw new HttpError(404, `Order ${id} not found`);
  return order;
}

export interface CreateOrderInput {
  customerId: string;
  lines: { productId: string; qty: number }[];
  discountCode?: string | null;
}

export function createOrder(input: CreateOrderInput, now: Date = new Date()): Order {
  const customer = db.customers.find((c) => c.id === input.customerId);
  if (!customer) throw new HttpError(400, 'Unknown customer');
  if (!Array.isArray(input.lines) || input.lines.length === 0) throw new HttpError(400, 'An order needs at least one line');

  const discountCode = input.discountCode ? input.discountCode.trim().toUpperCase() : null;
  if (discountCode && !isValidDiscountCode(discountCode)) throw new HttpError(400, `Unknown discount code ${discountCode}`);

  const requestedQty = new Map<string, number>();
  for (const line of input.lines) {
    const product = db.products.find((p) => p.id === line.productId);
    if (!product) throw new HttpError(400, `Unknown product ${line.productId}`);
    if (!Number.isInteger(line.qty) || line.qty <= 0) throw new HttpError(400, 'Quantity must be a positive whole number');
    const requested = (requestedQty.get(product.id) ?? 0) + line.qty;
    requestedQty.set(product.id, requested);
    if (product.stock < requested) throw new HttpError(409, `Not enough stock for ${product.name}`);
  }

  const order: Order = {
    id: db.nextOrderId++,
    customerId: customer.id,
    customerName: customer.name,
    discountCode,
    status: 'pending',
    placedAt: now.toISOString(),
    lines: input.lines.map((line) => {
      const product = db.products.find((p) => p.id === line.productId)!;
      product.stock -= line.qty;
      return { productId: product.id, name: product.name, unitPriceCents: product.priceCents, qty: line.qty };
    }),
  };
  db.orders.push(order);
  return order;
}

const ALLOWED_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  pending: ['paid', 'cancelled'],
  paid: ['shipped', 'cancelled'],
  shipped: [],
  cancelled: [],
};

function restock(order: Order): void {
  for (const line of order.lines) {
    const product = db.products.find((p) => p.id === line.productId)!;
    product.stock += line.qty;
  }
}

export function updateStatus(id: number, next: OrderStatus): Order {
  const order = getOrder(id);
  if (!ALLOWED_TRANSITIONS[order.status]?.includes(next)) {
    throw new HttpError(409, `Cannot move an order from ${order.status} to ${next}`);
  }
  if (next === 'cancelled') restock(order);
  order.status = next;
  return order;
}
