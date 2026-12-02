import { useEffect, useState } from 'react';
import { fetchSummary, money, type Summary } from '../api';

export function Dashboard() {
  const [summary, setSummary] = useState<Summary | null>(null);

  useEffect(() => {
    fetchSummary().then(setSummary);
  }, []);

  if (!summary) return <p className="muted">Loading…</p>;

  const peak = Math.max(...summary.dailySales.map((day) => day.revenueCents), 1);

  return (
    <section>
      <h1>Dashboard</h1>
      <h2>Sales by day</h2>
      <table>
        <tbody>
          {summary.dailySales.map((day) => (
            <tr key={day.day}>
              <td>{day.day}</td>
              <td className="num">{day.orders} orders</td>
              <td className="bar-cell">
                <div className="bar" style={{ width: `${(day.revenueCents / peak) * 100}%` }} />
              </td>
              <td className="num">{money(day.revenueCents)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="columns">
        <div>
          <h2>Top products</h2>
          <table>
            <tbody>
              {summary.topProducts.map((product) => (
                <tr key={product.productId}>
                  <td>{product.name}</td>
                  <td className="num">{product.units} sold</td>
                  <td className="num">{money(product.revenueCents)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div>
          <h2>Low stock</h2>
          <table>
            <tbody>
              {summary.lowStock.map((product) => (
                <tr key={product.id}>
                  <td>{product.name}</td>
                  <td className="num">{product.stock} left</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
