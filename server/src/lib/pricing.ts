import { config } from '../config';
import type { Order, OrderLine, OrderTotals } from '../types';
import { bpsOf, percentOf } from './money';

/** Discount code -> percent off the subtotal. */
export const DISCOUNT_CODES: Record<string, number> = {
  WELCOME10: 10,
  PEARL20: 20,
};

export function isValidDiscountCode(code: string): boolean {
  return code in DISCOUNT_CODES;
}

export function lineTotalCents(line: OrderLine): number {
  return line.unitPriceCents * line.qty;
}

/**
 * Applies volume pricing: lines at or above the volume quantity get a cheaper unit price.
 * Returns new lines; the price stored on the order is never changed.
 */
export function withVolumePricing(lines: OrderLine[]): OrderLine[] {
  return lines.map((line) => {
    if (line.qty < config.volumeMinQty) return line;
    return { ...line, unitPriceCents: line.unitPriceCents - percentOf(line.unitPriceCents, config.volumeDiscountPercent) };
  });
}

export function priceOrder(order: Pick<Order, 'lines' | 'discountCode'>): OrderTotals {
  const lines = withVolumePricing(order.lines);

  const subtotalCents = lines.reduce((sum, line) => sum + lineTotalCents(line), 0);

  const percent = order.discountCode ? (DISCOUNT_CODES[order.discountCode] ?? 0) : 0;
  const discountCents = percentOf(subtotalCents, percent);

  const taxCents = lines.reduce((sum, line) => sum + bpsOf(lineTotalCents(line), config.taxRateBps), 0);

  const shippingCents = subtotalCents - discountCents >= config.freeShippingThresholdCents ? 0 : config.shippingCents;

  return {
    subtotalCents,
    discountCents,
    taxCents,
    shippingCents,
    totalCents: subtotalCents - discountCents + taxCents + shippingCents,
  };
}
