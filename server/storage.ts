import { type User, type InsertUser, type Product, type InsertProduct, type Rating, type InsertRating, type Setting, type InsertSetting } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Products
  getAllProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;
  
  // Ratings
  getAllRatings(): Promise<Rating[]>;
  getRatingsByProduct(productId: string): Promise<Rating[]>;
  createRating(rating: InsertRating): Promise<Rating>;
  deleteRating(id: string): Promise<boolean>;
  
  // Settings
  getSetting(key: string): Promise<Setting | undefined>;
  setSetting(key: string, value: string): Promise<Setting>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private products: Map<string, Product>;
  private ratings: Map<string, Rating>;
  private settings: Map<string, Setting>;

  constructor() {
    this.users = new Map();
    this.products = new Map();
    this.ratings = new Map();
    this.settings = new Map();
    
    // Initialize with default WhatsApp number
    this.setSetting('whatsappNumber', '6283861518933');
    
    // Initialize with sample data
    this.initializeSampleData();
  }

  private async initializeSampleData() {
    // Sample products
    const sampleProducts = [
      {
        name: 'Smartphone Samsung Galaxy A54',
        description: 'Smartphone terbaru dengan kamera 50MP dan layar Super AMOLED 6.4 inci',
        originalPrice: 5999000,
        discountPrice: 4999000,
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
        isBestseller: true,
        isFlashSale: true,
        whatsappMessage: 'Halo kak.\nsaya tertarik dengan produk nomor {productId} dan berniat untuk membelinya.'
      },
      {
        name: 'Laptop ASUS VivoBook 14',
        description: 'Laptop ringan dengan processor Intel Core i5 generasi terbaru',
        originalPrice: 8999000,
        discountPrice: 7999000,
        image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
        isBestseller: false,
        isFlashSale: false,
        whatsappMessage: 'Halo kak.\nsaya tertarik dengan produk nomor {productId} dan berniat untuk membelinya.'
      },
      {
        name: 'Headphone Sony WH-1000XM4',
        description: 'Headphone wireless dengan noise cancellation terbaik di kelasnya',
        originalPrice: 4999000,
        discountPrice: null,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
        isBestseller: true,
        isFlashSale: false,
        whatsappMessage: 'Halo kak.\nsaya tertarik dengan produk nomor {productId} dan berniat untuk membelinya.'
      },
      {
        name: 'Smartwatch Apple Watch Series 8',
        description: 'Smartwatch dengan fitur kesehatan lengkap dan desain premium',
        originalPrice: 6999000,
        discountPrice: 5999000,
        image: 'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
        isBestseller: false,
        isFlashSale: true,
        whatsappMessage: 'Halo kak.\nsaya tertarik dengan produk nomor {productId} dan berniat untuk membelinya.'
      },
      {
        name: 'Tablet iPad Air 5th Gen',
        description: 'Tablet premium dengan chip M1 dan Apple Pencil support',
        originalPrice: 9999000,
        discountPrice: 8999000,
        image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
        isBestseller: true,
        isFlashSale: false,
        whatsappMessage: 'Halo kak.\nsaya tertarik dengan produk nomor {productId} dan berniat untuk membelinya.'
      },
      {
        name: 'Kamera Canon EOS M50 Mark II',
        description: 'Kamera mirrorless untuk content creator dengan video 4K',
        originalPrice: 7999000,
        discountPrice: 6999000,
        image: 'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
        isBestseller: false,
        isFlashSale: true,
        whatsappMessage: 'Halo kak.\nsaya tertarik dengan produk nomor {productId} dan berniat untuk membelinya.'
      },
      {
        name: 'Gaming Keyboard Razer BlackWidow',
        description: 'Keyboard gaming mechanical dengan RGB lighting dan switch taktil',
        originalPrice: 1999000,
        discountPrice: 1599000,
        image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
        isBestseller: false,
        isFlashSale: false,
        whatsappMessage: 'Halo kak.\nsaya tertarik dengan produk nomor {productId} dan berniat untuk membelinya.'
      },
      {
        name: 'Mouse Gaming Logitech G Pro X',
        description: 'Mouse gaming wireless dengan sensor HERO 25K dan desain ambidextrous',
        originalPrice: 1499000,
        discountPrice: null,
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600',
        isBestseller: true,
        isFlashSale: false,
        whatsappMessage: 'Halo kak.\nsaya tertarik dengan produk nomor {productId} dan berniat untuk membelinya.'
      }
    ];

    for (const productData of sampleProducts) {
      await this.createProduct(productData);
    }

    // Sample ratings
    const productIds = Array.from(this.products.keys());
    if (productIds.length > 0) {
      await this.createRating({
        productId: productIds[0],
        rating: 5,
        name: 'Budi Santoso',
        message: 'Produk sangat bagus, sesuai deskripsi!'
      });
      
      await this.createRating({
        productId: productIds[0],
        rating: 4,
        name: 'Siti Rahmawati',
        message: 'Kualitas OK, pengiriman cepat'
      });
    }
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).sort((a, b) => {
      // Bestsellers first
      if (a.isBestseller && !b.isBestseller) return -1;
      if (!a.isBestseller && b.isBestseller) return 1;
      return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
    });
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const newProduct: Product = { 
      ...product, 
      id, 
      image: product.image || null,
      description: product.description || null,
      discountPrice: product.discountPrice || null,
      isBestseller: product.isBestseller || false,
      isFlashSale: product.isFlashSale || false,
      whatsappMessage: product.whatsappMessage || null,
      createdAt: new Date()
    };
    this.products.set(id, newProduct);
    return newProduct;
  }

  async updateProduct(id: string, productUpdate: Partial<InsertProduct>): Promise<Product | undefined> {
    const existing = this.products.get(id);
    if (!existing) return undefined;

    const updated: Product = { ...existing, ...productUpdate };
    this.products.set(id, updated);
    return updated;
  }

  async deleteProduct(id: string): Promise<boolean> {
    const deleted = this.products.delete(id);
    // Also delete associated ratings
    const ratingsToDelete = Array.from(this.ratings.entries())
      .filter(([_, rating]) => rating.productId === id)
      .map(([ratingId, _]) => ratingId);
    
    ratingsToDelete.forEach(ratingId => {
      this.ratings.delete(ratingId);
    });
    return deleted;
  }

  async getAllRatings(): Promise<Rating[]> {
    return Array.from(this.ratings.values()).sort((a, b) => 
      new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );
  }

  async getRatingsByProduct(productId: string): Promise<Rating[]> {
    return Array.from(this.ratings.values())
      .filter(rating => rating.productId === productId)
      .sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
  }

  async createRating(rating: InsertRating): Promise<Rating> {
    const id = randomUUID();
    const newRating: Rating = { 
      ...rating, 
      id, 
      createdAt: new Date()
    };
    this.ratings.set(id, newRating);
    return newRating;
  }

  async deleteRating(id: string): Promise<boolean> {
    return this.ratings.delete(id);
  }

  async getSetting(key: string): Promise<Setting | undefined> {
    return Array.from(this.settings.values()).find(setting => setting.key === key);
  }

  async setSetting(key: string, value: string): Promise<Setting> {
    const existing = Array.from(this.settings.values()).find(setting => setting.key === key);
    
    if (existing) {
      existing.value = value;
      this.settings.set(existing.id, existing);
      return existing;
    } else {
      const id = randomUUID();
      const newSetting: Setting = { id, key, value };
      this.settings.set(id, newSetting);
      return newSetting;
    }
  }
}

export const storage = new MemStorage();
