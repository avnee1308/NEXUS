import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Product, ListedProduct, Order, BuyerOrder, CartItem, InventoryItem, StockLog, DemandInfo } from '../types';
import { SEED_PRODUCTS, SEED_INVENTORY, SEED_SELLER_ORDERS, SEED_BUYER_ORDERS } from '../lib/seedData';
import { forecastDemand } from '../lib/demandEngine';

interface StoreContextType {
  // Data
  products: Product[];
  inventory: InventoryItem[];
  sellerOrders: Order[];
  buyerOrders: BuyerOrder[];
  listedProducts: ListedProduct[];
  stockLogs: StockLog[];
  cart: CartItem[];
  getDemandInfo: (productId: string) => DemandInfo | null;
  
  // Actions
  addListedProduct: (product: Product, margin: number, marginType: 'value' | 'percent', stock: number) => void;
  updateInventory: (productId: string, quantity: number, type?: StockLog['type']) => void;
  placeSellerOrder: (product: ListedProduct, customerName: string, customerEmail: string) => void;
  addToCart: (product: Product | ListedProduct) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  placeBuyerOrder: (orderData: Omit<BuyerOrder, 'id' | 'status' | 'createdAt'>) => Promise<string>;
  
  // Helpers
  getStock: (productId: string) => number;
  isProductAvailable: (productId: string) => boolean;
  totalCartItems: number;
  totalCartPrice: number;
  checkoutProduct: Product | null;
  setCheckoutProduct: (product: Product | null) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isInitialized, setIsInitialized] = useState(false);
  // State initialization with localStorage
  const [products] = useState<Product[]>(SEED_PRODUCTS);
  
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [sellerOrders, setSellerOrders] = useState<Order[]>([]);
  const [buyerOrders, setBuyerOrders] = useState<BuyerOrder[]>([]);
  const [listedProducts, setListedProducts] = useState<ListedProduct[]>([]);
  const [stockLogs, setStockLogs] = useState<StockLog[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [checkoutProduct, setCheckoutProduct] = useState<Product | null>(null);

  // Hydration
  useEffect(() => {
    const hydrate = () => {
      try {
        const savedInventory = localStorage.getItem('nexus_inventory');
        setInventory(savedInventory ? JSON.parse(savedInventory) : SEED_INVENTORY);

        const savedSellerOrders = localStorage.getItem('nexus_seller_orders');
        const parsedSellerOrders = savedSellerOrders ? JSON.parse(savedSellerOrders) : SEED_SELLER_ORDERS;
        setSellerOrders(parsedSellerOrders.map((o: any) => ({ ...o, createdAt: new Date(o.createdAt) })));

        const savedBuyerOrders = localStorage.getItem('nexus_buyer_orders');
        const parsedBuyerOrders = savedBuyerOrders ? JSON.parse(savedBuyerOrders) : SEED_BUYER_ORDERS;
        setBuyerOrders(parsedBuyerOrders.map((o: any) => ({ ...o, createdAt: new Date(o.createdAt) })));

        const savedListedProducts = localStorage.getItem('nexus_listed_products');
        if (savedListedProducts) {
          setListedProducts(JSON.parse(savedListedProducts).map((p: any) => ({ ...p, listedAt: new Date(p.listedAt) })));
        } else {
          setListedProducts(SEED_PRODUCTS.slice(0, 4).map(p => ({
            ...p,
            finalPrice: Math.round(p.basePrice * 1.25),
            margin: Math.round(p.basePrice * 0.25),
            marginType: 'percent',
            listedAt: new Date(),
            stock: SEED_INVENTORY.find(i => i.productId === p.id)?.stockQuantity || 50,
            threshold: 10
          })));
        }

        const savedStockLogs = localStorage.getItem('nexus_stock_logs');
        if (savedStockLogs) {
          setStockLogs(JSON.parse(savedStockLogs).map((l: any) => ({ ...l, createdAt: new Date(l.createdAt) })));
        } else {
          setStockLogs(SEED_PRODUCTS.slice(0, 4).map(p => ({
            id: Math.random().toString(36).substr(2, 9),
            productId: p.id,
            productName: p.title,
            change: SEED_INVENTORY.find(i => i.productId === p.id)?.stockQuantity || 50,
            type: 'restock',
            createdAt: new Date()
          })));
        }

        const savedCart = localStorage.getItem('nexus_cart');
        setCart(savedCart ? JSON.parse(savedCart) : []);
        
        setIsInitialized(true);
      } catch (error) {
        console.error('Failed to hydrate store:', error);
        // Fallback to seeds on error
        setInventory(SEED_INVENTORY);
        setSellerOrders(SEED_SELLER_ORDERS);
        setBuyerOrders(SEED_BUYER_ORDERS);
        setIsInitialized(true);
      }
    };

    hydrate();
  }, []);

  // Persistence
  useEffect(() => {
    if (!isInitialized) return;
    
    // Debug Logs
    console.log('[Nexus Store] Syncing to LocalStorage:', {
      products: products.length,
      inventory: inventory.length,
      sellerOrders: sellerOrders.length,
      buyerOrders: buyerOrders.length,
      listedProducts: listedProducts.length
    });

    localStorage.setItem('nexus_inventory', JSON.stringify(inventory));
    localStorage.setItem('nexus_seller_orders', JSON.stringify(sellerOrders));
    localStorage.setItem('nexus_buyer_orders', JSON.stringify(buyerOrders));
    localStorage.setItem('nexus_listed_products', JSON.stringify(listedProducts));
    localStorage.setItem('nexus_stock_logs', JSON.stringify(stockLogs));
    localStorage.setItem('nexus_cart', JSON.stringify(cart));
  }, [inventory, sellerOrders, buyerOrders, listedProducts, stockLogs, cart, isInitialized, products.length]);

  // Actions
  const updateInventory = useCallback((productId: string, quantity: number, type: StockLog['type'] = 'order') => {
    setInventory(prev => prev.map(item => 
      item.productId === productId 
        ? { ...item, stockQuantity: Math.max(0, item.stockQuantity + quantity) } 
        : item
    ));

    // Also update listed product stock if it exists
    setListedProducts(prev => prev.map(p => 
      p.id === productId ? { ...p, stock: Math.max(0, p.stock + quantity) } : p
    ));

    // Log the change
    const product = products.find(p => p.id === productId);
    if (product) {
      const newLog: StockLog = {
        id: Math.random().toString(36).substr(2, 9),
        productId,
        productName: product.title,
        change: quantity,
        type,
        createdAt: new Date()
      };
      setStockLogs(prev => [newLog, ...prev]);
    }
  }, [products]);

  const getStock = useCallback((productId: string) => {
    return inventory.find(i => i.productId === productId)?.stockQuantity || 0;
  }, [inventory]);

  const isProductAvailable = useCallback((productId: string) => {
    return getStock(productId) > 0;
  }, [getStock]);

  const addListedProduct = (product: Product, margin: number, marginType: 'value' | 'percent', stock: number) => {
    const finalPrice = marginType === 'value' ? product.basePrice + margin : product.basePrice * (1 + margin / 100);
    const newListedProduct: ListedProduct = {
      ...product,
      finalPrice,
      margin,
      marginType,
      listedAt: new Date(),
      stock,
      threshold: 10
    };
    setListedProducts(prev => [newListedProduct, ...prev]);
    
    // Log initial stock as restock
    const newLog: StockLog = {
      id: Math.random().toString(36).substr(2, 9),
      productId: product.id,
      productName: product.title,
      change: stock,
      type: 'restock',
      createdAt: new Date()
    };
    setStockLogs(prev => [newLog, ...prev]);
  };

  const placeSellerOrder = (product: ListedProduct, customerName: string, customerEmail: string) => {
    const newOrder: Order = {
      id: `SO-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      productId: product.id,
      productName: product.title,
      customerName,
      customerEmail,
      status: 'shipped',
      createdAt: new Date(),
      basePrice: product.basePrice,
      margin: product.finalPrice - product.basePrice,
      finalPrice: product.finalPrice
    };
    setSellerOrders(prev => [newOrder, ...prev]);
    updateInventory(product.id, -1, 'order');
  };

  const addToCart = (product: Product | ListedProduct) => {
    setCart(prev => {
      const existing = prev.find(i => (i.product as Product).id === product.id);
      if (existing) {
        return prev.map(i => 
          (i.product as Product).id === product.id 
            ? { ...i, quantity: i.quantity + 1 } 
            : i
        );
      }
      return [...prev, { id: product.id, product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(i => (i.product as Product).id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity < 1) return;
    setCart(prev => prev.map(i => 
      (i.product as Product).id === productId ? { ...i, quantity } : i
    ));
  };

  const clearCart = () => setCart([]);

  const placeBuyerOrder = async (orderData: Omit<BuyerOrder, 'id' | 'status' | 'createdAt'>) => {
    const orderId = `NEX-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    const newOrder: BuyerOrder = {
      ...orderData,
      id: orderId,
      status: 'processing',
      createdAt: new Date()
    };

    // Update Seller logic & Inventory
    newOrder.items.forEach(item => {
      updateInventory(item.product.id, -item.quantity);
      
      const listed = listedProducts.find(lp => lp.id === item.product.id);
      if (listed) {
        for (let i = 0; i < item.quantity; i++) {
          placeSellerOrder(listed, newOrder.shippingAddress.fullName, 'test@customer.com');
        }
      }
    });

    setBuyerOrders(prev => [newOrder, ...prev]);
    return orderId;
  };

  const getDemandInfo = useCallback((productId: string) => {
    const product = products.find(p => p.id === productId);
    const stock = inventory.find(i => i.productId === productId)?.stockQuantity || 0;
    if (!product) return null;
    return forecastDemand(product, sellerOrders, stock);
  }, [products, inventory, sellerOrders]);

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalCartPrice = cart.reduce((acc, item) => {
    const price = 'finalPrice' in item.product ? item.product.finalPrice : item.product.basePrice;
    return acc + price * item.quantity;
  }, 0);

  if (!isInitialized) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-amber-500 font-black text-xs uppercase tracking-[0.3em] animate-pulse">Initializing Nexus AI Core</p>
        </div>
      </div>
    );
  }

  return (
    <StoreContext.Provider value={{
      products, inventory, sellerOrders, buyerOrders, listedProducts, stockLogs, cart,
      addListedProduct, updateInventory, placeSellerOrder,
      addToCart, removeFromCart, updateCartQuantity, clearCart, placeBuyerOrder,
      getStock, isProductAvailable, totalCartItems, totalCartPrice, getDemandInfo,
      checkoutProduct, setCheckoutProduct
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within a StoreProvider');
  return context;
};
