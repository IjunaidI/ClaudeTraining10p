import { useEffect, useState } from 'react';
import { fetchOrders, money, shortDate, type OrdersPageData, type OrdersQuery } from '../api';

const initialQuery: OrdersQuery = { q: '', status: '', sort: 'placedAt', dir: 'desc', page: 1 };

export function OrdersPage() {
  const [query, setQuery] = useState<OrdersQuery>(initialQuery);
  const [data, setData] = useState<OrdersPageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetchOrders(query)
      .then((result) => {
        setData(result);
        setError(null);
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, [query]);

  const update = (patch: Partial<OrdersQuery>) => setQuery((current) => ({ ...current, page: 1, ...patch }));

  return (
    <section>
      <h1>Orders</h1>
      <div className="toolbar">
        <input
          type="search"
          placeholder="Search customer or order #"
          aria-label="Search orders"
          value={query.q}
          onChange={(e) => update({ q: e.target.value })}
        />
        <select aria-label="Status" value={query.status} onChange={(e) => update({ status: e.target.value as OrdersQuery['status'] })}>
          <option value="">All statuses</option>
          <option value="pending">Pending</option>
          <option value="paid">Paid</option>
          <option value="shipped">Shipped</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <select aria-label="Sort by" value={query.sort} onChange={(e) => update({ sort: e.target.value as OrdersQuery['sort'] })}>
          <option value="placedAt">Sort: date</option>
          <option value="customerName">Sort: customer</option>
          <option value="totalCents">Sort: total</option>
        </select>
        <button onClick={() => update({ dir: query.dir === 'asc' ? 'desc' : 'asc' })}>{query.dir === 'asc' ? 'Ascending' : 'Descending'}</button>
        {loading && <span className="muted">Loading…</span>}
      </div>

      {error && <p className="error">{error}</p>}

      {data && (
        <>
          <table>
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Placed</th>
                <th>Status</th>
                <th className="num">Items</th>
                <th className="num">Total</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((order) => (
                <tr key={order.id}>
                  <td>
                    <a href={`#/orders/${order.id}`}>#{order.id}</a>
                  </td>
                  <td>{order.customerName}</td>
                  <td>{shortDate(order.placedAt)}</td>
                  <td>
                    <span className={`badge ${order.status}`}>{order.status}</span>
                  </td>
                  <td className="num">{order.itemCount}</td>
                  <td className="num">{money(order.totalCents)}</td>
                </tr>
              ))}
              {data.items.length === 0 && (
                <tr>
                  <td colSpan={6} className="muted">
                    No orders match.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          <div className="pager">
            <button disabled={data.page <= 1} onClick={() => setQuery({ ...query, page: data.page - 1 })}>
              Previous
            </button>
            <span>
              Page {data.page} of {data.totalPages} · {data.total} orders
            </span>
            <button disabled={data.page >= data.totalPages} onClick={() => setQuery({ ...query, page: data.page + 1 })}>
              Next
            </button>
          </div>
        </>
      )}
    </section>
  );
}
