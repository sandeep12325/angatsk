import { Injectable, signal, computed } from '@angular/core';

export interface Review {
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  rating: number;
  reviewsCount: number;
  category: string;
  image: string;
  description: string;
  features: string[];
  reviews: Review[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CustomerUser {
  name: string;
  email: string;
  password?: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  address: string;
  paymentMethod: string;
}

@Injectable({
  providedIn: 'root'
})
export class EcommerceService {
  private CUSTOMERS_KEY = 'ecom_customers_db';
  private SESSION_KEY = 'ecom_customer_session';
  private ORDERS_KEY = 'ecom_orders_db';

  // Products Database
  private mockProducts: Product[] = [
    {
      id: 1,
      name: 'Vortex Pro Wireless Headphones',
      price: 2499,
      rating: 4.8,
      reviewsCount: 142,
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60',
      description: 'Experience pure sonic isolation with active hybrid noise cancellation, dual premium dynamic drivers, and 48-hour battery longevity.',
      features: ['Hybrid Active Noise Cancelling', 'High-Res Audio Certified', '48h Battery Playtime', 'Ergonomic Memory Foam Earcups'],
      reviews: [
        { author: 'Vikram Singh', rating: 5, comment: 'Astonishing sound quality for this rate. The bass is clean and deep.', date: '2026-05-12' },
        { author: 'Ananya Roy', rating: 4, comment: 'Extremely comfortable during long work sessions. ANC is very solid.', date: '2026-06-02' }
      ]
    },
    {
      id: 2,
      name: 'AeroPulse Smart Watch Series 4',
      price: 4999,
      rating: 4.6,
      reviewsCount: 98,
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60',
      description: 'Stunning 1.95-inch AMOLED curved screen with comprehensive bio-tracking, SpO2 monitoring, stress indexes, and dynamic workout modes.',
      features: ['1.95" AMOLED Display', 'Real-time Heart Rate & SpO2', 'Up to 10 Days Battery Life', 'IP68 Waterproofing'],
      reviews: [
        { author: 'Rohit Sharma', rating: 5, comment: 'AMOLED panel is extremely crisp. Battery lasts 8-9 days easily.', date: '2026-04-18' },
        { author: 'Meera Patel', rating: 4, comment: 'Nice features, sleep tracking seems very accurate.', date: '2026-05-29' }
      ]
    },
    {
      id: 3,
      name: 'Titanium Mechanical Keyboard',
      price: 3799,
      rating: 4.9,
      reviewsCount: 67,
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&auto=format&fit=crop&q=60',
      description: 'Compact 75% mechanical form-factor with premium hot-swappable yellow switches, double-shot PBT keycaps, and customizable South-facing RGB.',
      features: ['Hot-swappable Yellow Switches', '75% Compact Form Factor', 'Sound-dampening Foams', 'Tri-Mode Connectivity (2.4G/BT/Wired)'],
      reviews: [
        { author: 'Aryan Gupta', rating: 5, comment: 'Butter smooth typing experience. The sound is incredibly deep and satisfying.', date: '2026-06-10' }
      ]
    },
    {
      id: 4,
      name: 'Sleek Poly-Carbonate Backpack',
      price: 1899,
      rating: 4.4,
      reviewsCount: 204,
      category: 'Apparel',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop&q=60',
      description: 'Rain-resistant geometric poly-carbonate shell featuring a hidden TSA lock mechanism, 16-inch padded laptop vault, and USB output portal.',
      features: ['Water-Resistant Shell', 'Integrated TSA Security Lock', 'USB Charge Outlet', 'Ergonomic Breathable Mesh Backing'],
      reviews: [
        { author: 'Deepak Rao', rating: 4, comment: 'Very premium looking. Holds my bulky developer laptop easily.', date: '2026-03-24' },
        { author: 'Sneha Jain', rating: 5, comment: 'Perfect backpack for travel and daily commute. Anti-theft design works great.', date: '2026-05-15' }
      ]
    },
    {
      id: 5,
      name: 'Zenith Knit Running Shoes',
      price: 2999,
      rating: 4.5,
      reviewsCount: 112,
      category: 'Apparel',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=60',
      description: 'Ultra-breathable weave upper paired with a dual-density nitrogen infused foam midsole for unparalleled cushion rebound.',
      features: ['Breathable Woven Mesh', 'Nitrogen-Infused Rebound Sole', 'Anti-Slip TPU Outsole Grid', 'Featherweight Design'],
      reviews: [
        { author: 'Rahul Verma', rating: 4, comment: 'Extremely light. Feels like running on clouds.', date: '2026-06-01' }
      ]
    },
    {
      id: 6,
      name: 'Stainless Matte Travel Mug',
      price: 999,
      rating: 4.7,
      reviewsCount: 88,
      category: 'Home & Living',
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&auto=format&fit=crop&q=60',
      description: 'Double-walled copper vacuum insulated flask that sustains thermal hot/cold levels for up to 18 hours. Leakproof click-lock seal lid.',
      features: ['Double-wall Vacuum Thermal Insulation', 'Grade 304 Stainless Interior', '100% Spill-proof Pop Cap', 'Cup-holder Compatible Shape'],
      reviews: [
        { author: 'Pooja Nair', rating: 5, comment: 'Keeps my coffee hot for almost the entire workday! Brilliant leakproof lock.', date: '2026-06-11' }
      ]
    }
  ];

  // Core E-Commerce Signals
  cart = signal<CartItem[]>([]);
  currentUser = signal<CustomerUser | null>(null);

  // Computed Values
  cartCount = computed(() => {
    return this.cart().reduce((sum, item) => sum + item.quantity, 0);
  });

  cartTotal = computed(() => {
    return this.cart().reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  });

  constructor() {
    this.initDatabase();
    this.loadSession();
    this.loadCart();
  }

  private initDatabase(): void {
    if (!localStorage.getItem(this.CUSTOMERS_KEY)) {
      const defaultCustomers: CustomerUser[] = [
        { name: 'Sandeep Kush', email: 'sandeep@example.com', password: 'password123' },
        { name: 'John Doe', email: 'john@example.com', password: 'password123' }
      ];
      localStorage.setItem(this.CUSTOMERS_KEY, JSON.stringify(defaultCustomers));
    }
  }

  private loadSession(): void {
    const session = sessionStorage.getItem(this.SESSION_KEY);
    if (session) {
      this.currentUser.set(JSON.parse(session));
    }
  }

  private loadCart(): void {
    const savedCart = sessionStorage.getItem('ecom_cart');
    if (savedCart) {
      this.cart.set(JSON.parse(savedCart));
    }
  }

  private saveCart(cartList: CartItem[]): void {
    this.cart.set(cartList);
    sessionStorage.setItem('ecom_cart', JSON.stringify(cartList));
  }

  // --- Auth Actions ---
  register(customer: CustomerUser): boolean {
    const customers = this.getCustomers();
    if (customers.some(c => c.email.toLowerCase() === customer.email.toLowerCase())) {
      return false; // Email exists
    }
    customers.push(customer);
    localStorage.setItem(this.CUSTOMERS_KEY, JSON.stringify(customers));
    
    // Log user in automatically
    this.login(customer.email, customer.password || '');
    return true;
  }

  login(email: string, password: string): boolean {
    const customers = this.getCustomers();
    const customer = customers.find(c => c.email.toLowerCase() === email.toLowerCase() && c.password === password);
    if (customer) {
      const activeUser: CustomerUser = { name: customer.name, email: customer.email };
      this.currentUser.set(activeUser);
      sessionStorage.setItem(this.SESSION_KEY, JSON.stringify(activeUser));
      return true;
    }
    return false;
  }

  logout(): void {
    this.currentUser.set(null);
    sessionStorage.removeItem(this.SESSION_KEY);
    this.saveCart([]); // Clear cart on logout
  }

  getCustomers(): CustomerUser[] {
    const data = localStorage.getItem(this.CUSTOMERS_KEY);
    return data ? JSON.parse(data) : [];
  }

  // --- Product Catalog ---
  getProducts(): Product[] {
    return this.mockProducts;
  }

  getProductById(id: number): Product | undefined {
    return this.mockProducts.find(p => p.id === id);
  }

  addProductReview(productId: number, rating: number, comment: string): void {
    const product = this.mockProducts.find(p => p.id === productId);
    if (product && this.currentUser()) {
      const newReview: Review = {
        author: this.currentUser()!.name,
        rating: rating,
        comment: comment,
        date: new Date().toISOString().split('T')[0]
      };
      product.reviews.unshift(newReview);
      
      // Re-calculate average rating
      const totalRating = product.reviews.reduce((sum, r) => sum + r.rating, 0);
      product.rating = parseFloat((totalRating / product.reviews.length).toFixed(1));
      product.reviewsCount = product.reviews.length;
    }
  }

  // --- Cart Management ---
  addToCart(product: Product, quantity: number = 1): void {
    const currentCart = [...this.cart()];
    const existingIndex = currentCart.findIndex(item => item.product.id === product.id);

    if (existingIndex !== -1) {
      currentCart[existingIndex].quantity += quantity;
    } else {
      currentCart.push({ product, quantity });
    }
    this.saveCart(currentCart);
  }

  updateCartQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }
    const currentCart = this.cart().map(item => {
      if (item.product.id === productId) {
        return { ...item, quantity };
      }
      return item;
    });
    this.saveCart(currentCart);
  }

  removeFromCart(productId: number): void {
    const currentCart = this.cart().filter(item => item.product.id !== productId);
    this.saveCart(currentCart);
  }

  // --- Order Management ---
  checkout(address: string, paymentMethod: string): Order | null {
    const user = this.currentUser();
    if (!user || this.cart().length === 0) return null;

    const newOrder: Order = {
      id: 'ORD-' + Math.floor(Math.random() * 900000 + 100000),
      date: new Date().toISOString().split('T')[0],
      items: [...this.cart()],
      total: this.cartTotal(),
      status: 'Processing',
      address: address,
      paymentMethod: paymentMethod
    };

    // Store order in localStorage grouped by user email
    const allOrders = this.getAllOrdersMap();
    const userOrders = allOrders[user.email.toLowerCase()] || [];
    userOrders.unshift(newOrder);
    allOrders[user.email.toLowerCase()] = userOrders;
    localStorage.setItem(this.ORDERS_KEY, JSON.stringify(allOrders));

    // Clear cart
    this.saveCart([]);
    return newOrder;
  }

  getCustomerOrders(): Order[] {
    const user = this.currentUser();
    if (!user) return [];

    const allOrders = this.getAllOrdersMap();
    return allOrders[user.email.toLowerCase()] || [];
  }

  private getAllOrdersMap(): Record<string, Order[]> {
    const data = localStorage.getItem(this.ORDERS_KEY);
    return data ? JSON.parse(data) : {};
  }
}
