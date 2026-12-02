import { useEffect, useState } from 'react';
import { createOrder, fetchCustomers, fetchProducts, money, type Customer, type Product } from '../api';

interface DraftLine {
  productId: string;
  qty: number;
}

export function NewOrder() {
  const [products, setProducts] = useState<Product[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [customerId, setCustomerId] = useState('');
  const [lines, setLines] = useState<DraftLine[]>([{ productId: '', qty: 1 }]);
  const [discountCode, setDiscountCode] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProducts().then(setProducts);
    fetchCustomers().then(setCustomers);
  }, []);

  const setLine = (index: number, patch: Partial<DraftLine>) =>
    setLines((current) => current.map((line, i) => (i === index ? { ...line, ...patch } : line)));

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    try {
      const order = await createOrder({
        customerId,
        lines: lines.filter((line) => line.productId),
        discountCode: discountCode || null,
      });
      window.location.hash = `#/orders/${order.id}`;
    } catch (err) {
      setError((err as Error).message);
    }
  };

  return (
    <section>
      <h1>New order</h1>
      <form onSubmit={submit} className="form">
        <label>
          Customer
          <select required value={customerId} onChange={(e) => setCustomerId(e.target.value)}>
            <option value="">Choose a customer</option>
            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.name}
              </option>
            ))}
          </select>
        </label>

        {lines.map((line, index) => (
          <div className="line" key={index}>
            <select aria-label={`Product ${index + 1}`} value={line.productId} onChange={(e) => setLine(index, { productId: e.target.value })}>
              <option value="">Choose a product</option>
              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name} · {money(product.priceCents)} · {product.stock} in stock
                </option>
              ))}
            </select>
            <input
              aria-label={`Quantity ${index + 1}`}
              type="number"
              min={1}
              value={line.qty}
              onChange={(e) => setLine(index, { qty: Number(e.target.value) })}
            />
          </div>
        ))}
        <button type="button" onClick={() => setLines([...lines, { productId: '', qty: 1 }])}>
          Add another item
        </button>

        <label>
          Discount code
          <input value={discountCode} onChange={(e) => setDiscountCode(e.target.value)} placeholder="Optional" />
        </label>

        {error && <p className="error">{error}</p>}
        <button type="submit" className="primary">
          Place order
        </button>
      </form>
    </section>
  );
}
