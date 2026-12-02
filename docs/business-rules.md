# Pearl Market business rules

This document is the source of truth. When the code and this document disagree, the code is wrong.

## Money

- All amounts are integer cents. No floating point dollars anywhere.
- Rounding is half up to the nearest cent.

## Pricing an order

Totals are worked out in this order:

1. **Volume pricing.** A line with a quantity of 10 or more gets 5% off its unit price (unit price rounded to the cent).
   Volume pricing is a view of the price. It never changes the price stored on the order.
2. **Subtotal.** The sum of unit price x quantity over all lines, after volume pricing.
3. **Discount code.** A percentage off the subtotal. `WELCOME10` is 10%, `PEARL20` is 20%. One code per order.
4. **Tax.** 8.25% of (subtotal - discount). Tax is calculated **once per order** on that amount and rounded once.
   It is not calculated per line.
5. **Shipping.** $5.99, free when (subtotal - discount) is $75.00 or more.
6. **Total.** subtotal - discount + tax + shipping.

An order's total never changes unless the order itself changes. Reading an order any number of times returns the same total.

## Stock

- An order can never take more of a product than is in stock, counting every line of the order together.
- Stock never goes below zero.
- Placing an order takes stock. Cancelling an order puts all of its stock back.

## Order status

`pending` -> `paid` -> `shipped`. A `pending` or `paid` order can be `cancelled`. Shipped and cancelled orders are final.

## Lists

- The orders list shows 10 orders per page. Every order is reachable by paging.
- Sorting by date or customer is alphabetical/chronological. Sorting by total is numeric.
- Search matches customer name (any case) or order number.

## Reports

- The store runs on New York time (`America/New_York`). Timestamps are stored in UTC.
- A "day" in any report is a New York calendar day. An order placed at 9:30pm New York time belongs to that day,
  even though it is already the next day in UTC.
- Cancelled orders are left out of sales reports.
