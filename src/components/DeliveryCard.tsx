import React from 'react';
import { MdLocationPin } from 'react-icons/md';
import type { Delivery } from '../services/api';

interface Props {
  delivery: Delivery;
}

export const DeliveryCard: React.FC<Props> = ({ delivery }) => {
  // 🔥 Pega pedidos únicos (já que vêm repetidos nas caixas)
  const orderIds = delivery.boxes?.[0]?.orders || [];

  return (
    <div
      style={{
        border: '1px solid #ddd',
        padding: '16px',
        marginBottom: '16px',
        borderRadius: '8px',
        background: '#fff'
      }}
    >
      {/* HEADER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
        <span>📅 {delivery.shippingDate}</span>
        <span>🚚 {delivery.carrier}</span>
      </div>

      {/* LOCAL */}
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
        <MdLocationPin />
        <span style={{ marginLeft: '4px' }}>{delivery.address.city}</span>
      </div>

      {/* RESUMO */}
      <div style={{ fontWeight: 'bold', marginBottom: '6px' }}>
        Total de itens: {delivery.totalItems ?? '-'} | 
        Caixas: {delivery.totalBoxes ?? '-'} | 
        Pedidos: {orderIds.length}
      </div>

      {/* IDS */}
      <div style={{ fontSize: '12px', color: '#555', marginBottom: '10px' }}>
        IDs: {orderIds.length > 0 ? orderIds.join(', ') : 'Nenhum pedido'}
      </div>

      {/* CAIXAS */}
      <div>
        {delivery.boxes?.map((box, i) => (
          <div key={i} style={{ fontSize: '14px', marginBottom: '4px' }}>
            • Caixa {box.type} → {box.quantity} unidade(s) 
            (Capacidade por Caixa: {box.capacity})
          </div>
        ))}
      </div>
    </div>
  );
};