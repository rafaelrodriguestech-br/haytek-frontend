type Props = {
  box: {
    type: string;
    quantity: number;
    orders: string[];
  };
};

export function BoxCard({ box }: Props) {
  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: 10,
      padding: 10
    }}>
      <strong>Caixa {box.type}</strong>
      <p>Itens: {box.quantity}</p>
      <p>Pedidos: {box.orders.join(', ')}</p>
    </div>
  );
}