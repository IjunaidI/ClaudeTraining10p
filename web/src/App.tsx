import { useEffect, useState } from 'react';
import { Dashboard } from './pages/Dashboard';
import { NewOrder } from './pages/NewOrder';
import { OrderDetail } from './pages/OrderDetail';
import { OrdersPage } from './pages/OrdersPage';

function useHashRoute(): string {
  const [hash, setHash] = useState(window.location.hash || '#/orders');
  useEffect(() => {
    const onChange = () => setHash(window.location.hash || '#/orders');
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return hash;
}

export function App() {
  const route = useHashRoute();
  const orderMatch = route.match(/^#\/orders\/(\d+)$/);

  let page = <OrdersPage />;
  if (orderMatch) page = <OrderDetail id={Number(orderMatch[1])} />;
  else if (route === '#/new') page = <NewOrder />;
  else if (route === '#/dashboard') page = <Dashboard />;

  return (
    <div className="shell">
      <header>
        <strong>Pearl Market</strong>
        <nav>
          <a href="#/orders">Orders</a>
          <a href="#/new">New order</a>
          <a href="#/dashboard">Dashboard</a>
        </nav>
      </header>
      <main>{page}</main>
    </div>
  );
}
