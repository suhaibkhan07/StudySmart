import { type Product, type CartItem, type Contact, type Newsletter, type InsertProduct, type InsertCartItem, type InsertContact, type InsertNewsletter } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Products
  getProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  getFeaturedProducts(): Promise<Product[]>;
  getProductsByCategory(category: string): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;

  // Cart
  getCartItems(sessionId: string): Promise<CartItem[]>;
  addToCart(cartItem: InsertCartItem): Promise<CartItem>;
  updateCartItem(id: string, quantity: number): Promise<CartItem | undefined>;
  removeFromCart(id: string): Promise<boolean>;
  clearCart(sessionId: string): Promise<boolean>;

  // Contact
  createContact(contact: InsertContact): Promise<Contact>;

  // Newsletter
  subscribeNewsletter(newsletter: InsertNewsletter): Promise<Newsletter>;
}

export class MemStorage implements IStorage {
  private products: Map<string, Product>;
  private cartItems: Map<string, CartItem>;
  private contacts: Map<string, Contact>;
  private newsletters: Map<string, Newsletter>;

  constructor() {
    this.products = new Map();
    this.cartItems = new Map();
    this.contacts = new Map();
    this.newsletters = new Map();
    this.seedData();
  }

  private seedData() {
    // Seed some sample products
    const sampleProducts: Product[] = [
      {
        id: "1",
        name: "Classic White Shirt",
        description: "A timeless white shirt crafted from premium cotton with clean lines and impeccable tailoring.",
        price: "120.00",
        category: "Essentials",
        images: [
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
          "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000"
        ],
        sizes: ["XS", "S", "M", "L", "XL"],
        inStock: 25,
        featured: 1,
        createdAt: new Date(),
      },
      {
        id: "2",
        name: "Tailored Trousers",
        description: "Elegant tailored trousers in neutral beige, perfect for professional and casual wear.",
        price: "180.00",
        category: "Bottoms",
        images: [
          "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
          "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000"
        ],
        sizes: ["XS", "S", "M", "L", "XL"],
        inStock: 18,
        featured: 1,
        createdAt: new Date(),
      },
      {
        id: "3",
        name: "Cashmere Sweater",
        description: "Luxuriously soft cashmere sweater in a minimalist design that elevates any outfit.",
        price: "240.00",
        category: "Knitwear",
        images: [
          "https://images.unsplash.com/photo-1571945153237-4929e783af4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
          "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000"
        ],
        sizes: ["XS", "S", "M", "L", "XL"],
        inStock: 12,
        featured: 1,
        createdAt: new Date(),
      },
      {
        id: "4",
        name: "Wool Coat",
        description: "Sophisticated wool coat in timeless silhouette, crafted for enduring style and warmth.",
        price: "380.00",
        category: "Outerwear",
        images: [
          "https://images.unsplash.com/photo-1591085686350-798c0f9faa7f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
          "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000"
        ],
        sizes: ["XS", "S", "M", "L", "XL"],
        inStock: 8,
        featured: 1,
        createdAt: new Date(),
      },
      {
        id: "5",
        name: "Silk Blouse",
        description: "Elegant silk blouse with flowing drape and subtle sheen for effortless sophistication.",
        price: "160.00",
        category: "Essentials",
        images: [
          "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000"
        ],
        sizes: ["XS", "S", "M", "L", "XL"],
        inStock: 20,
        featured: 0,
        createdAt: new Date(),
      },
      {
        id: "6",
        name: "Leather Handbag",
        description: "Minimalist leather handbag crafted from sustainable materials with clean architectural lines.",
        price: "320.00",
        category: "Accessories",
        images: [
          "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000"
        ],
        sizes: ["One Size"],
        inStock: 15,
        featured: 0,
        createdAt: new Date(),
      }
    ];

    sampleProducts.forEach(product => {
      this.products.set(product.id, product);
    });
  }

  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getFeaturedProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).filter(p => p.featured === 1);
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(p => p.category === category);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = {
      ...insertProduct,
      id,
      featured: insertProduct.featured ?? 0,
      inStock: insertProduct.inStock ?? 0,
      createdAt: new Date(),
    };
    this.products.set(id, product);
    return product;
  }

  async getCartItems(sessionId: string): Promise<CartItem[]> {
    return Array.from(this.cartItems.values()).filter(item => item.sessionId === sessionId);
  }

  async addToCart(insertCartItem: InsertCartItem): Promise<CartItem> {
    const id = randomUUID();
    const cartItem: CartItem = {
      ...insertCartItem,
      id,
      quantity: insertCartItem.quantity ?? 1,
      createdAt: new Date(),
    };
    this.cartItems.set(id, cartItem);
    return cartItem;
  }

  async updateCartItem(id: string, quantity: number): Promise<CartItem | undefined> {
    const item = this.cartItems.get(id);
    if (item) {
      item.quantity = quantity;
      this.cartItems.set(id, item);
      return item;
    }
    return undefined;
  }

  async removeFromCart(id: string): Promise<boolean> {
    return this.cartItems.delete(id);
  }

  async clearCart(sessionId: string): Promise<boolean> {
    const itemsToDelete = Array.from(this.cartItems.values())
      .filter(item => item.sessionId === sessionId)
      .map(item => item.id);
    
    itemsToDelete.forEach(id => this.cartItems.delete(id));
    return true;
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = randomUUID();
    const contact: Contact = {
      ...insertContact,
      id,
      createdAt: new Date(),
    };
    this.contacts.set(id, contact);
    return contact;
  }

  async subscribeNewsletter(insertNewsletter: InsertNewsletter): Promise<Newsletter> {
    const id = randomUUID();
    const newsletter: Newsletter = {
      ...insertNewsletter,
      id,
      createdAt: new Date(),
    };
    this.newsletters.set(id, newsletter);
    return newsletter;
  }
}

export const storage = new MemStorage();
