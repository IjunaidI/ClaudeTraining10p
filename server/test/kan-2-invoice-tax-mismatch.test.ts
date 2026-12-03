import { describe, expect, it } from 'vitest';
import { priceOrder } from '../src/lib/pricing';

const line = (unitPriceCents: number, qty: number) => ({ productId: 'x', name: 'Item', unitPriceCents, qty });

describe('KAN-2: tax is calculated once per order on subtotal minus discount', () => {
  it('taxes the discounted amount when a code is used', () => {
    // 8.25% of (3499 - 350) = 259.79
    const totals = priceOrder({ lines: [line(3499, 1)], discountCode: 'WELCOME10' });
    expect(totals).toEqual({ subtotalCents: 3499, discountCents: 350, taxCents: 260, shippingCents: 599, totalCents: 4008 });
  });

  it('rounds once for the whole order, not once per line', () => {
    // 8.25% of 882 = 72.765; rounding each line first gives 45 + 27 = 72
    const totals = priceOrder({ lines: [line(549, 1), line(333, 1)], discountCode: null });
    expect(totals).toEqual({ subtotalCents: 882, discountCents: 0, taxCents: 73, shippingCents: 599, totalCents: 1554 });
  });
});
