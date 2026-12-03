import { formatCents } from '../lib/money';
import { lineTotalCents, priceOrder, withVolumePricing } from '../lib/pricing';
import type { OrderTotals } from '../types';
import { getOrder } from './orders';

export interface Invoice {
  orderId: number;
  customerName: string;
  placedAt: string;
  status: string;
  discountCode: string | null;
  lines: { name: string; qty: number; unitPriceCents: number; lineTotalCents: number }[];
  totals: OrderTotals;
  totalFormatted: string;
}

export function buildInvoice(orderId: number): Invoice {
  const order = getOrder(orderId);
  const totals = priceOrder(order);
  return {
    orderId: order.id,
    customerName: order.customerName,
    placedAt: order.placedAt,
    status: order.status,
    discountCode: order.discountCode,
    lines: withVolumePricing(order.lines).map((line) => ({
      name: line.name,
      qty: line.qty,
      unitPriceCents: line.unitPriceCents,
      lineTotalCents: lineTotalCents(line),
    })),
    totals,
    totalFormatted: formatCents(totals.totalCents),
  };
}
