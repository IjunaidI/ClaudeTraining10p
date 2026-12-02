import { useEffect, useState } from 'react';
import { fetchInvoice, money, setOrderStatus, shortDate, type Invoice, type OrderStatus } from '../api';

const NEXT_ACTIONS: Record<OrderStatus, { label: string; status: OrderStatus }[]> = {
  pending: [
    { label: 'Mark paid', status: 'paid' },
    { label: 'Cancel order', status: 'cancelled' },
  ],
  paid: [
    { label: 'Mark shipped', status: 'shipped' },
    { label: 'Cancel order', status: 'cancelled' },
  ],
  shipped: [],
  cancelled: [],
};

export function OrderDetail({ id }: { id: number }) {
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchInvoice(id)
      .then(setInvoice)
      .catch((err: Error) => setError(err.message));
  }, [id]);

  if (error) return <p className="error">{error}</p>;
  if (!invoice) return <p className="muted">Loading…</p>;

  const change = (status: OrderStatus) =>
    setOrderStatus(id, status)
      .then(setInvoice)
      .catch((err: Error) => setError(err.message));

  return (
    <section>
      <a href="#/orders">← All orders</a>
      <h1>
        Invoice #{invoice.orderId} <span className={`badge ${invoice.status}`}>{invoice.status}</span>
      </h1>
      <p className="muted">
        {invoice.customerName} · placed {shortDate(invoice.placedAt)}
        {invoice.discountCode && ` · code ${invoice.discountCode}`}
      </p>
      <table>
        <thead>
          <tr>
            <th>Item</th>
            <th className="num">Qty</th>
            <th className="num">Unit price</th>
            <th className="num">Line total</th>
          </tr>
        </thead>
        <tbody>
          {invoice.lines.map((line, index) => (
            <tr key={index}>
              <td>{line.name}</td>
              <td className="num">{line.qty}</td>
              <td className="num">{money(line.unitPriceCents)}</td>
              <td className="num">{money(line.lineTotalCents)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <dl className="totals">
        <dt>Subtotal</dt>
        <dd>{money(invoice.totals.subtotalCents)}</dd>
        <dt>Discount</dt>
        <dd>-{money(invoice.totals.discountCents)}</dd>
        <dt>Tax</dt>
        <dd>{money(invoice.totals.taxCents)}</dd>
        <dt>Shipping</dt>
        <dd>{money(invoice.totals.shippingCents)}</dd>
        <dt>Total</dt>
        <dd>
          <strong>{money(invoice.totals.totalCents)}</strong>
        </dd>
      </dl>
      <div className="toolbar">
        {NEXT_ACTIONS[invoice.status].map((action) => (
          <button key={action.status} onClick={() => change(action.status)}>
            {action.label}
          </button>
        ))}
      </div>
    </section>
  );
}
