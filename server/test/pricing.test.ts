import { describe, expect, it } from 'vitest';
import { formatCents } from '../src/lib/money';
import { priceOrder } from '../src/lib/pricing';

const line = (unitPriceCents: number, qty: number) => ({ productId: 'x', name: 'Item', unitPriceCents, qty });

describe('priceOrder', () => {
  it('prices a single line with tax and shipping', () => {
    const totals = priceOrder({ lines: [line(1999, 2)], discountCode: null });
    expect(totals).toEqual({ subtotalCents: 3998, discountCents: 0, taxCents: 330, shippingCents: 599, totalCents: 4927 });
  });

  it('takes a percentage off the subtotal for a discount code', () => {
    const totals = priceOrder({ lines: [line(1000, 3)], discountCode: 'WELCOME10' });
    expect(totals.subtotalCents).toBe(3000);
    expect(totals.discountCents).toBe(300);
  });

  it('ships free at or above the threshold', () => {
    expect(priceOrder({ lines: [line(7500, 1)], discountCode: null }).shippingCents).toBe(0);
    expect(priceOrder({ lines: [line(7499, 1)], discountCode: null }).shippingCents).toBe(599);
  });

  it('applies volume pricing to lines of 10 or more', () => {
    expect(priceOrder({ lines: [line(1000, 10)], discountCode: null }).subtotalCents).toBe(9500);
  });
});

describe('formatCents', () => {
  it('formats cents as dollars', () => {
    expect(formatCents(4927)).toBe('$49.27');
    expect(formatCents(5)).toBe('$0.05');
  });
});
