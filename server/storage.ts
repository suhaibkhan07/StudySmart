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
    // Seed streetwear sample products
    const sampleProducts: Product[] = [
      {
        id: "1",
        name: "Essential Oversized Hoodie",
        description: "Heavyweight cotton blend hoodie with dropped shoulders and oversized fit. Perfect for layering and street style comfort.",
        price: "95.00",
        category: "Hoodies",
        images: [
          "https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
          "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000"
        ],
        sizes: ["XS", "S", "M", "L", "XL", "XXL"],
        inStock: 45,
        featured: 1,
        createdAt: new Date(),
      },
      {
        id: "2",
        name: "Cargo Pants",
        description: "Military-inspired cargo pants with multiple pockets and tapered fit. Made from durable cotton twill with adjustable cuffs.",
        price: "85.00",
        category: "Bottoms",
        images: [
          "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
          "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000"
        ],
        sizes: ["XS", "S", "M", "L", "XL", "XXL"],
        inStock: 32,
        featured: 1,
        createdAt: new Date(),
      },
      {
        id: "3",
        name: "Vintage Wash Graphic Tee",
        description: "Relaxed fit graphic t-shirt with vintage wash treatment. Features original artwork and premium cotton construction.",
        price: "45.00",
        category: "T-Shirts",
        images: [
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
          "https://images.unsplash.com/photo-1503341504253-dff4815485f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000"
        ],
        sizes: ["XS", "S", "M", "L", "XL", "XXL"],
        inStock: 60,
        featured: 1,
        createdAt: new Date(),
      },
      {
        id: "4",
        name: "Bomber Jacket",
        description: "Classic bomber jacket with modern streetwear twist. Features ribbed cuffs, front zip closure and multiple pockets.",
        price: "140.00",
        category: "Outerwear",
        images: [
          "https://images.unsplash.com/photo-1591085686350-798c0f9faa7f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
          "https://images.unsplash.com/photo-1557418669-db3f781a58c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000"
        ],
        sizes: ["XS", "S", "M", "L", "XL", "XXL"],
        inStock: 25,
        featured: 1,
        createdAt: new Date(),
      },
      {
        id: "5",
        name: "Chunky Sneakers",
        description: "Statement chunky sneakers with retro-inspired design. Features premium leather and mesh construction with chunky sole.",
        price: "120.00",
        category: "Footwear",
        images: [
          "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
          "https://images.unsplash.com/photo-1552346154-21d32810aba3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000"
        ],
        sizes: ["7", "8", "9", "10", "11", "12"],
        inStock: 38,
        featured: 0,
        createdAt: new Date(),
      },
      {
        id: "6",
        name: "Crossbody Bag",
        description: "Technical crossbody bag with multiple compartments and adjustable straps. Perfect for urban adventures and daily essentials.",
        price: "75.00",
        category: "Accessories",
        images: [
          "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
          "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000"
        ],
        sizes: ["One Size"],
        inStock: 28,
        featured: 0,
        createdAt: new Date(),
      },
      {
        id: "7",
        name: "Wide Leg Jeans",
        description: "Relaxed fit wide leg jeans with vintage-inspired wash. Features high waist and classic five-pocket construction.",
        price: "90.00",
        category: "Bottoms",
        images: [
          "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
          "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000"
        ],
        sizes: ["XS", "S", "M", "L", "XL", "XXL"],
        inStock: 42,
        featured: 0,
        createdAt: new Date(),
      },
      {
        id: "8",
        name: "Logo Baseball Cap",
        description: "Classic six-panel baseball cap with embroidered logo. Features adjustable back strap and curved brim.",
        price: "35.00",
        category: "Accessories",
        images: [
          "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
          "https://images.unsplash.com/photo-1521369909029-2afed882baee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000"
        ],
        sizes: ["One Size"],
        inStock: 55,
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
