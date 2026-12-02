/** Business configuration. See docs/business-rules.md for what each value means. */
export const config = {
  port: Number(process.env.PORT ?? 3001),
  /** The store's business timezone. Reports and "day" boundaries use this. */
  storeTimeZone: 'America/New_York',
  /** Sales tax in basis points (825 = 8.25%). */
  taxRateBps: 825,
  shippingCents: 599,
  freeShippingThresholdCents: 7500,
  /** Lines with at least this quantity get volume pricing. */
  volumeMinQty: 10,
  volumeDiscountPercent: 5,
  defaultPageSize: 10,
  lowStockThreshold: 10,
};
