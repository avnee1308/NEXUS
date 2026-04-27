import { Product, Order } from '../types';

import { MOCK_PRODUCTS } from './data/products';

const API_DELAY = { min: 500, max: 1500 };
const FAILURE_CHANCE = 0.05; // Lowered failure rate for smoother demo

const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const simulateNetwork = async () => {
  const delay = Math.floor(Math.random() * (API_DELAY.max - API_DELAY.min) + API_DELAY.min);
  await wait(delay);
  
  if (Math.random() < FAILURE_CHANCE) {
    throw new Error('Supplier API temporary failure');
  }
};

export const supplierApi = {
  /**
   * Fetch latest products from the global supplier network
   */
  async getProducts(): Promise<Product[]> {
    await simulateNetwork();
    return MOCK_PRODUCTS;
  },

  /**
   * Place an order with the supplier
   */
  async placeOrder(orderData: any): Promise<{ orderId: string; status: string }> {
    await simulateNetwork();
    
    const newOrderId = `SUP-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    const orders = JSON.parse(localStorage.getItem('nexus_supplier_orders') || '[]');
    
    const order = {
      ...orderData,
      id: newOrderId,
      status: 'processing',
      createdAt: new Date().toISOString()
    };
    
    localStorage.setItem('nexus_supplier_orders', JSON.stringify([...orders, order]));
    
    // Launch background status updates
    this.syncOrderStatus(newOrderId);
    
    return { orderId: newOrderId, status: 'processing' };
  },

  /**
   * Get all orders synced with suppliers
   */
  async getOrders(): Promise<any[]> {
    await simulateNetwork();
    const orders = localStorage.getItem('nexus_supplier_orders');
    return orders ? JSON.parse(orders) : [];
  },

  /**
   * Sync and simulate state transitions for an order
   */
  async syncOrderStatus(orderId: string) {
    try {
      // Transition to Shipped after 5-10 seconds
      await wait(Math.random() * 5000 + 5000);
      this._updateLocalStatus(orderId, 'shipped');
      
      // Transition to Delivered after another 10-15 seconds
      await wait(Math.random() * 5000 + 10000);
      this._updateLocalStatus(orderId, 'delivered');
    } catch (e) {
      console.error('Status sync failed for', orderId);
    }
  },

  _updateLocalStatus(orderId: string, status: string) {
    const orders = JSON.parse(localStorage.getItem('nexus_supplier_orders') || '[]');
    const updated = orders.map((o: any) => o.id === orderId ? { ...o, status } : o);
    localStorage.setItem('nexus_supplier_orders', JSON.stringify(updated));
    
    // Also update our main seller orders context if we were using it there
    const sellerOrders = JSON.parse(localStorage.getItem('nexus_seller_orders') || '[]');
    const updatedSeller = sellerOrders.map((o: any) => o.id === orderId ? { ...o, status } : o);
    localStorage.setItem('nexus_seller_orders', JSON.stringify(updatedSeller));
  }
};
