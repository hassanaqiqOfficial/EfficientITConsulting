import { 
  type User, 
  type InsertUser,
  type TrainingRegistration,
  type InsertTrainingRegistration,
  type ContactSubmission,
  type InsertContactSubmission,
  type Advertisement,
  type InsertAdvertisement
} from "@shared/schema";
import { randomUUID } from "crypto";
import bcrypt from "bcrypt";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  verifyPassword(plainPassword: string, hashedPassword: string): Promise<boolean>;
  
  createTrainingRegistration(registration: InsertTrainingRegistration): Promise<TrainingRegistration>;
  getTrainingRegistrations(): Promise<TrainingRegistration[]>;
  getTrainingRegistration(id: string): Promise<TrainingRegistration | undefined>;
  
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
  getContactSubmissions(): Promise<ContactSubmission[]>;
  getContactSubmission(id: string): Promise<ContactSubmission | undefined>;
  updateContactSubmissionStatus(id: string, status: string): Promise<ContactSubmission | undefined>;
  
  createAdvertisement(ad: InsertAdvertisement): Promise<Advertisement>;
  getAdvertisements(): Promise<Advertisement[]>;
  getActiveAdvertisements(): Promise<Advertisement[]>;
  getAdvertisement(id: string): Promise<Advertisement | undefined>;
  updateAdvertisementStatus(id: string, active: boolean): Promise<Advertisement | undefined>;
  deleteAdvertisement(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private trainingRegistrations: Map<string, TrainingRegistration>;
  private contactSubmissions: Map<string, ContactSubmission>;
  private advertisements: Map<string, Advertisement>;

  constructor() {
    this.users = new Map();
    this.trainingRegistrations = new Map();
    this.contactSubmissions = new Map();
    this.advertisements = new Map();
    
    this.initializeDefaultAdmin();
  }

  private async initializeDefaultAdmin() {
    const adminId = randomUUID();
    const hashedPassword = await bcrypt.hash("admin123", 10);
    this.users.set(adminId, {
      id: adminId,
      username: "admin",
      password: hashedPassword,
    });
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
    const hashedPassword = await bcrypt.hash(insertUser.password, 10);
    const user: User = { ...insertUser, password: hashedPassword, id };
    this.users.set(id, user);
    return user;
  }

  async verifyPassword(plainPassword: string, hashedPassword: string): Promise<boolean> {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  async createTrainingRegistration(registration: InsertTrainingRegistration): Promise<TrainingRegistration> {
    const id = randomUUID();
    const record: TrainingRegistration = {
      ...registration,
      message: registration.message ?? null,
      id,
      createdAt: new Date(),
    };
    this.trainingRegistrations.set(id, record);
    return record;
  }

  async getTrainingRegistrations(): Promise<TrainingRegistration[]> {
    return Array.from(this.trainingRegistrations.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getTrainingRegistration(id: string): Promise<TrainingRegistration | undefined> {
    return this.trainingRegistrations.get(id);
  }

  async createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission> {
    const id = randomUUID();
    const record: ContactSubmission = {
      ...submission,
      id,
      status: "new",
      createdAt: new Date(),
    };
    this.contactSubmissions.set(id, record);
    return record;
  }

  async getContactSubmissions(): Promise<ContactSubmission[]> {
    return Array.from(this.contactSubmissions.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getContactSubmission(id: string): Promise<ContactSubmission | undefined> {
    return this.contactSubmissions.get(id);
  }

  async updateContactSubmissionStatus(id: string, status: string): Promise<ContactSubmission | undefined> {
    const submission = this.contactSubmissions.get(id);
    if (!submission) return undefined;
    
    const updated = { ...submission, status };
    this.contactSubmissions.set(id, updated);
    return updated;
  }

  async createAdvertisement(ad: InsertAdvertisement): Promise<Advertisement> {
    const id = randomUUID();
    const record: Advertisement = {
      ...ad,
      imagePath: ad.imagePath ?? null,
      active: ad.active ?? true,
      id,
      createdAt: new Date(),
    };
    this.advertisements.set(id, record);
    return record;
  }

  async getAdvertisements(): Promise<Advertisement[]> {
    return Array.from(this.advertisements.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getActiveAdvertisements(): Promise<Advertisement[]> {
    return Array.from(this.advertisements.values())
      .filter(ad => ad.active)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getAdvertisement(id: string): Promise<Advertisement | undefined> {
    return this.advertisements.get(id);
  }

  async updateAdvertisementStatus(id: string, active: boolean): Promise<Advertisement | undefined> {
    const ad = this.advertisements.get(id);
    if (!ad) return undefined;
    
    const updated = { ...ad, active };
    this.advertisements.set(id, updated);
    return updated;
  }

  async deleteAdvertisement(id: string): Promise<boolean> {
    return this.advertisements.delete(id);
  }
}

export const storage = new MemStorage();
