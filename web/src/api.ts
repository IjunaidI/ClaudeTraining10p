export type OrderStatus = 'pending' | 'paid' | 'shipped' | 'cancelled';

export interface OrderSummary {
  id: number;
  customerName: string;
  status: OrderStatus;
  placedAt: string;
  itemCount: number;
  totalCents: number;
}

export interface OrdersPageData {
  items: OrderSummary[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface OrdersQuery {
  q: string;
  status: OrderStatus | '';
  sort: 'placedAt' | 'customerName' | 'totalCents';
  dir: 'asc' | 'desc';
  page: number;
}

export interface Invoice {
  orderId: number;
  customerName: string;
  placedAt: string;
  status: OrderStatus;
  discountCode: string | null;
  lines: { name: string; qty: number; unitPriceCents: number; lineTotalCents: number }[];
  totals: { subtotalCents: number; discountCents: number; taxCents: number; shippingCents: number; totalCents: number };
}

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
}

export interface Summary {
  dailySales: { day: string; orders: number; revenueCents: number }[];
  categorySales: { category: string; units: number; revenueCents: number }[];
  topProducts: { productId: string; name: string; units: number; revenueCents: number }[];
  lowStock: Product[];
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...init });
  const body = await res.json();
  if (!res.ok) throw new Error(body.error ?? `Request failed (${res.status})`);
  return body as T;
}

export function fetchOrders(query: OrdersQuery): Promise<OrdersPageData> {
  const params = new URLSearchParams({ sort: query.sort, dir: query.dir, page: String(query.page) });
  if (query.q) params.set('q', query.q);
  if (query.status) params.set('status', query.status);
  return request(`/api/orders?${params}`);
}

export const fetchInvoice = (id: number) => request<Invoice>(`/api/orders/${id}/invoice`);
export const fetchProducts = () => request<Product[]>('/api/products');
export const fetchCustomers = () => request<Customer[]>('/api/customers');
export const fetchSummary = () => request<Summary>('/api/reports/summary');

export const setOrderStatus = (id: number, status: OrderStatus) =>
  request<Invoice>(`/api/orders/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) });

export const createOrder = (input: { customerId: string; lines: { productId: string; qty: number }[]; discountCode: string | null }) =>
  request<{ id: number }>('/api/orders', { method: 'POST', body: JSON.stringify(input) });

export function money(cents: number): string {
  return (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}

export function shortDate(iso: string): string {
  return new Date(iso).toLocaleString('en-US', { timeZone: 'America/New_York', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
}
