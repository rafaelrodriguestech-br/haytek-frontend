// src/App.tsx
import React, { useEffect, useState } from 'react';
import { getDeliveries } from './services/api';
import type { Delivery } from './services/api';
import { DeliveryCard } from './components/DeliveryCard';

function App() {
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);

  useEffect(() => {
    getDeliveries().then(setDeliveries);
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1> Entregas</h1>

      {deliveries.map((delivery, index) => (
        <DeliveryCard key={index} delivery={delivery} />
      ))}
    </div>
  );
}

export default App;