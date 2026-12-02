export type OrderStatus = 'pending' | 'paid' | 'shipped' | 'cancelled';

export interface Product {
  id: string;
  name: string;
  category: string;
  priceCents: number;
  stock: number;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
}

export interface OrderLine {
  productId: string;
  name: string;
  unitPriceCents: number;
  qty: number;
}

export interface Order {
  id: number;
  customerId: string;
  customerName: string;
  lines: OrderLine[];
  discountCode: string | null;
  status: OrderStatus;
  /** ISO 8601 timestamp, always stored in UTC. */
  placedAt: string;
}

export interface OrderTotals {
  subtotalCents: number;
  discountCents: number;
  taxCents: number;
  shippingCents: number;
  totalCents: number;
}

export interface OrderSummary {
  id: number;
  customerName: string;
  status: OrderStatus;
  placedAt: string;
  itemCount: number;
  totalCents: number;
}

export interface Page<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}
