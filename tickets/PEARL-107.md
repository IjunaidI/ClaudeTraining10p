# PEARL-107: Export the orders list to CSV

**Type:** Feature · **Priority:** Medium · **Reporter:** Farid (Finance)

Finance needs the orders list in a spreadsheet.

**Acceptance criteria**

- `GET /api/orders/export.csv` returns `text/csv` with a header row and one row per order:
  `id,customer,status,placed_at,items,total`
- `total` is in dollars with two decimals (for example `49.27`). `placed_at` is the stored ISO timestamp.
- It honours the same `q`, `status`, `sort` and `dir` parameters as the list, and is **not** paginated.
- Customer names containing a comma or a quote are escaped correctly.
- The orders page has an "Export CSV" link that exports what the current filters show.
- Covered by tests.
