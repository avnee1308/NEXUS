import { Product, InventoryItem, Order, BuyerOrder } from '../types';

export const SEED_PRODUCTS: Product[] = [
  {
    id: 'p1',
    title: 'Aura Smart Watch Pro',
    description: 'Next-gen health tracking with 1.4" AMOLED display and 14-day battery life.',
    image: 'https://images.unsplash.com/photo-1544117518-30df57809ca7?auto=format&fit=crop&q=80&w=800',
    basePrice: 1299,
    category: 'Electronics',
    rating: 4.8,
    reviews: 156,
    supplierId: 's1'
  },
  {
    id: 'p2',
    title: 'Nebula ANC Headphones',
    description: 'Immersive sound quality with active noise cancellation and ergonomic design.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800',
    basePrice: 2499,
    category: 'Audio',
    rating: 4.9,
    reviews: 210,
    supplierId: 's1'
  },
  {
    id: 'p3',
    title: 'Zen Ergonomic Chair',
    description: 'Premium lumbar support and breathable mesh for maximum comfort.',
    image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=800',
    basePrice: 8500,
    category: 'Furniture',
    rating: 4.7,
    reviews: 89,
    supplierId: 's2'
  },
  {
    id: 'p4',
    title: 'Lumina Smart Bulb Kit',
    description: 'Control your lighting with voice commands. Set the mood with millions of colors.',
    image: 'https://images.unsplash.com/photo-1550985543-f47f38aee65e?auto=format&fit=crop&q=80&w=800',
    basePrice: 899,
    category: 'Home Automation',
    rating: 4.5,
    reviews: 320,
    supplierId: 's3'
  },
  {
    id: 'p5',
    title: 'Voyager Anti-Theft Pack',
    description: 'Durable, waterproof, and equipped with a hidden USB charging port.',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800',
    basePrice: 1800,
    category: 'Accessories',
    rating: 4.6,
    reviews: 145,
    supplierId: 's2'
  },
  {
    id: 'p6',
    title: 'Titan Mechanical Keyboard',
    description: 'RGB backlit mechanical keyboard with blue switches for tactile feedback.',
    image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=800',
    basePrice: 3200,
    category: 'Electronics',
    rating: 4.8,
    reviews: 78,
    supplierId: 's1'
  },
  {
    id: 'p7',
    title: 'Eco-Friendly Yoga Mat',
    description: 'Non-toxic, slip-resistant yoga mat made from natural rubber.',
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&q=80&w=800',
    basePrice: 1200,
    category: 'Wellness',
    rating: 4.7,
    reviews: 112,
    supplierId: 's4'
  },
  {
    id: 'p8',
    title: 'Onyx Coffee Grinder',
    description: 'Precision burr grinder with 40 settings for the perfect brew.',
    image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&q=80&w=800',
    basePrice: 3500,
    category: 'Kitchen',
    rating: 4.9,
    reviews: 64,
    supplierId: 's3'
  }
];

export const SEED_INVENTORY: InventoryItem[] = [
  { productId: 'p1', stockQuantity: 45, lowStockThreshold: 10 },
  { productId: 'p2', stockQuantity: 12, lowStockThreshold: 5 },
  { productId: 'p3', stockQuantity: 8, lowStockThreshold: 3 },
  { productId: 'p4', stockQuantity: 150, lowStockThreshold: 20 },
  { productId: 'p5', stockQuantity: 85, lowStockThreshold: 15 },
  { productId: 'p6', stockQuantity: 25, lowStockThreshold: 10 },
  { productId: 'p7', stockQuantity: 60, lowStockThreshold: 10 },
  { productId: 'p8', stockQuantity: 30, lowStockThreshold: 8 },
];

const generateDate = (daysAgo: number) => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date;
};

export const SEED_SELLER_ORDERS: Order[] = [
  {
    id: 'SO-1001',
    productId: 'p1',
    productName: 'Aura Smart Watch Pro',
    customerName: 'Aarav Sharma',
    customerEmail: 'aarav@example.com',
    status: 'delivered',
    createdAt: generateDate(1),
    basePrice: 1299,
    margin: 300,
    finalPrice: 1599,
    isSynced: true
  },
  {
    id: 'SO-1002',
    productId: 'p2',
    productName: 'Nebula ANC Headphones',
    customerName: 'Ishaan Verma',
    customerEmail: 'ishaan@example.com',
    status: 'delivered',
    createdAt: generateDate(2),
    basePrice: 2499,
    margin: 500,
    finalPrice: 2999,
    isSynced: true
  },
  {
    id: 'SO-1003',
    productId: 'p1',
    productName: 'Aura Smart Watch Pro',
    customerName: 'Meera Kapur',
    customerEmail: 'meera@example.com',
    status: 'shipped',
    createdAt: generateDate(0),
    basePrice: 1299,
    margin: 350,
    finalPrice: 1649,
    isSynced: false
  },
  {
    id: 'SO-1004',
    productId: 'p4',
    productName: 'Lumina Smart Bulb Kit',
    customerName: 'Rohan Gupta',
    customerEmail: 'rohan@example.com',
    status: 'delivered',
    createdAt: generateDate(3),
    basePrice: 899,
    margin: 200,
    finalPrice: 1099,
    isSynced: false
  },
  {
    id: 'SO-1005',
    productId: 'p6',
    productName: 'Titan Mechanical Keyboard',
    customerName: 'Aditya Das',
    customerEmail: 'aditya@example.com',
    status: 'pending',
    createdAt: generateDate(0),
    basePrice: 3200,
    margin: 800,
    finalPrice: 4000,
    isSynced: false
  },
  {
    id: 'SO-1006',
    productId: 'p2',
    productName: 'Nebula ANC Headphones',
    customerName: 'Sanya Malhotra',
    customerEmail: 'sanya@example.com',
    status: 'delivered',
    createdAt: generateDate(5),
    basePrice: 2499,
    margin: 450,
    finalPrice: 2949,
    isSynced: true
  },
  {
    id: 'SO-1007',
    productId: 'p3',
    productName: 'Zen Ergonomic Chair',
    customerName: 'Karan Mehra',
    customerEmail: 'karan@example.com',
    status: 'delivered',
    createdAt: generateDate(4),
    basePrice: 8500,
    margin: 1500,
    finalPrice: 10000,
    isSynced: true
  }
];

export const SEED_BUYER_ORDERS: BuyerOrder[] = [
  {
    id: 'BO-5001',
    items: [
      {
        id: 'p1',
        product: SEED_PRODUCTS[0],
        quantity: 1
      }
    ],
    totalAmount: 1599,
    shippingAddress: {
      fullName: 'Avnee Jindal',
      phone: '9876543210',
      address: '123 Tech Park, HSR Layout',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560102'
    },
    paymentMethod: 'UPI',
    status: 'delivered',
    createdAt: generateDate(7)
  }
];
