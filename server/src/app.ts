import express, { type NextFunction, type Request, type Response } from 'express';
import { buildInvoice } from './services/invoice';
import { createOrder, listOrders, updateStatus, type ListOrdersQuery } from './services/orders';
import { categorySales, dailySales, lowStock, topProducts } from './services/reports';
import { db } from './store';
import { HttpError, type OrderStatus } from './types';

const STATUSES: OrderStatus[] = ['pending', 'paid', 'shipped', 'cancelled'];
const SORTS = ['placedAt', 'customerName', 'totalCents'] as const;

/**
 * Stands in for the production database, where a broad search (short term, many matches)
 * is much slower than a narrow one. Disabled in tests with SIMULATE_LATENCY=0.
 */
function searchLatencyMs(q: string | undefined): number {
  if (process.env.SIMULATE_LATENCY === '0' || !q) return 0;
  return Math.max(0, 900 - q.length * 250);
}

export function createApp() {
  const app = express();
  app.use(express.json());

  app.get('/api/products', (_req, res) => res.json(db.products));
  app.get('/api/customers', (_req, res) => res.json(db.customers));

  app.get('/api/orders', (req, res) => {
    const { q, status, sort, dir, page, pageSize } = req.query as Record<string, string | undefined>;
    const query: ListOrdersQuery = {
      q,
      status: STATUSES.includes(status as OrderStatus) ? (status as OrderStatus) : undefined,
      sort: SORTS.includes(sort as (typeof SORTS)[number]) ? (sort as (typeof SORTS)[number]) : undefined,
      dir: dir === 'asc' ? 'asc' : dir === 'desc' ? 'desc' : undefined,
      page: page ? Number(page) || 1 : undefined,
      pageSize: pageSize ? Math.min(Number(pageSize) || 10, 100) : undefined,
    };
    setTimeout(() => res.json(listOrders(query)), searchLatencyMs(q));
  });

  app.post('/api/orders', (req, res) => {
    res.status(201).json(createOrder(req.body));
  });

  app.get('/api/orders/:id/invoice', (req, res) => {
    res.json(buildInvoice(Number(req.params.id)));
  });

  app.patch('/api/orders/:id/status', (req, res) => {
    const next = req.body?.status as OrderStatus;
    if (!STATUSES.includes(next)) throw new HttpError(400, 'Unknown status');
    updateStatus(Number(req.params.id), next);
    res.json(buildInvoice(Number(req.params.id)));
  });

  app.get('/api/reports/summary', (_req, res) => {
    res.json({
      dailySales: dailySales(),
      categorySales: categorySales(),
      topProducts: topProducts(),
      lowStock: lowStock(),
    });
  });

  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    if (err instanceof HttpError) return res.status(err.status).json({ error: err.message });
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  });

  return app;
}
