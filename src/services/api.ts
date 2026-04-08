import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000',
});

export interface DeliveryBox {
  type: string;
  quantity: number;
  capacity: number;
  ordersCount: number;
  orderIds: string[];
}

export interface Delivery {
  shippingDate: string;
  carrier: string;
  address: {
    city: string;
    neighborhood?: string;
    street?: string;
    complement?: string;
    zipcode?: string;
  };
  totalItems: number;
  totalBoxes: number;
  boxes: DeliveryBox[];
}

export const getDeliveries = async (): Promise<Delivery[]> => {
  const response = await api.get('/delivery');
  return response.data;
};