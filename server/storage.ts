import { 
  type User, 
  type InsertUser,
  type TrainingRegistration,
  type InsertTrainingRegistration,
  type ContactSubmission,
  type InsertContactSubmission,
  type Advertisement,
  type InsertAdvertisement,
  type Training,
  type InsertTraining,
  type ItRole,
  type InsertItRole,
  type SuccessStory,
  type InsertSuccessStory,
  type Blog,
  type InsertBlog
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
  
  createTraining(training: InsertTraining): Promise<Training>;
  getTrainings(): Promise<Training[]>;
  getActiveTrainings(): Promise<Training[]>;
  getTraining(id: string): Promise<Training | undefined>;
  updateTraining(id: string, training: Partial<InsertTraining>): Promise<Training | undefined>;
  deleteTraining(id: string): Promise<boolean>;
  
  createItRole(role: InsertItRole): Promise<ItRole>;
  getItRoles(): Promise<ItRole[]>;
  getActiveItRoles(): Promise<ItRole[]>;
  getItRole(id: string): Promise<ItRole | undefined>;
  updateItRole(id: string, role: Partial<InsertItRole>): Promise<ItRole | undefined>;
  deleteItRole(id: string): Promise<boolean>;
  
  createSuccessStory(story: InsertSuccessStory): Promise<SuccessStory>;
  getSuccessStories(): Promise<SuccessStory[]>;
  getActiveSuccessStories(): Promise<SuccessStory[]>;
  getSuccessStory(id: string): Promise<SuccessStory | undefined>;
  updateSuccessStory(id: string, story: Partial<InsertSuccessStory>): Promise<SuccessStory | undefined>;
  deleteSuccessStory(id: string): Promise<boolean>;
  
  createBlog(blog: InsertBlog): Promise<Blog>;
  getBlogs(): Promise<Blog[]>;
  getActiveBlogs(): Promise<Blog[]>;
  getBlog(id: string): Promise<Blog | undefined>;
  updateBlog(id: string, blog: Partial<InsertBlog>): Promise<Blog | undefined>;
  deleteBlog(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private trainingRegistrations: Map<string, TrainingRegistration>;
  private contactSubmissions: Map<string, ContactSubmission>;
  private advertisements: Map<string, Advertisement>;
  private trainings: Map<string, Training>;
  private itRoles: Map<string, ItRole>;
  private successStories: Map<string, SuccessStory>;
  private blogs: Map<string, Blog>;

  constructor() {
    this.users = new Map();
    this.trainingRegistrations = new Map();
    this.contactSubmissions = new Map();
    this.advertisements = new Map();
    this.trainings = new Map();
    this.itRoles = new Map();
    this.successStories = new Map();
    this.blogs = new Map();
    
    this.initializeDefaultAdmin();
    this.initializeSeedData();
  }

  private async initializeDefaultAdmin() {
    const adminId = randomUUID();
    const hashedPassword = await bcrypt.hash("EfficientIT@2025!Secure", 10);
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

  async createTraining(training: InsertTraining): Promise<Training> {
    const id = randomUUID();
    const record: Training = {
      ...training,
      active: training.active ?? true,
      id,
      createdAt: new Date(),
    };
    this.trainings.set(id, record);
    return record;
  }

  async getTrainings(): Promise<Training[]> {
    return Array.from(this.trainings.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getActiveTrainings(): Promise<Training[]> {
    return Array.from(this.trainings.values())
      .filter(training => training.active)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getTraining(id: string): Promise<Training | undefined> {
    return this.trainings.get(id);
  }

  async updateTraining(id: string, updates: Partial<InsertTraining>): Promise<Training | undefined> {
    const training = this.trainings.get(id);
    if (!training) return undefined;
    
    const updated = { ...training, ...updates };
    this.trainings.set(id, updated);
    return updated;
  }

  async deleteTraining(id: string): Promise<boolean> {
    return this.trainings.delete(id);
  }

  async createItRole(role: InsertItRole): Promise<ItRole> {
    const id = randomUUID();
    const record: ItRole = {
      ...role,
      active: role.active ?? true,
      id,
      createdAt: new Date(),
    };
    this.itRoles.set(id, record);
    return record;
  }

  async getItRoles(): Promise<ItRole[]> {
    return Array.from(this.itRoles.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getActiveItRoles(): Promise<ItRole[]> {
    return Array.from(this.itRoles.values())
      .filter(role => role.active)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getItRole(id: string): Promise<ItRole | undefined> {
    return this.itRoles.get(id);
  }

  async updateItRole(id: string, updates: Partial<InsertItRole>): Promise<ItRole | undefined> {
    const role = this.itRoles.get(id);
    if (!role) return undefined;
    
    const updated = { ...role, ...updates };
    this.itRoles.set(id, updated);
    return updated;
  }

  async deleteItRole(id: string): Promise<boolean> {
    return this.itRoles.delete(id);
  }

  private async initializeSeedData() {
    const trainingsData: InsertTraining[] = [
      {
        icon: "Shield",
        title: "Cyber Security & Risk Management",
        description: "Learn to protect systems and data from cyber threats",
        duration: "12 weeks",
        level: "Intermediate",
        active: true
      },
      {
        icon: "Brain",
        title: "Artificial Intelligence",
        description: "Master AI/ML concepts and practical applications",
        duration: "16 weeks",
        level: "Advanced",
        active: true
      },
      {
        icon: "Briefcase",
        title: "Project Management",
        description: "Agile, Scrum, and traditional PM methodologies",
        duration: "8 weeks",
        level: "Beginner",
        active: true
      },
      {
        icon: "Cloud",
        title: "E-Commerce & Cloud Computing",
        description: "Build and deploy scalable cloud solutions",
        duration: "12 weeks",
        level: "Intermediate",
        active: true
      },
      {
        icon: "Scale",
        title: "IT Governance & Compliance",
        description: "Ensure regulatory compliance and IT governance",
        duration: "10 weeks",
        level: "Intermediate",
        active: true
      },
      {
        icon: "Database",
        title: "Database Administration",
        description: "Oracle, SQL Server, and modern database management",
        duration: "14 weeks",
        level: "Intermediate",
        active: true
      },
      {
        icon: "Network",
        title: "Network & Systems Administration",
        description: "Manage enterprise networks and systems",
        duration: "12 weeks",
        level: "Intermediate",
        active: true
      },
      {
        icon: "Code",
        title: "Software Development",
        description: "Java, .NET, SQL, and modern development practices",
        duration: "16 weeks",
        level: "All Levels",
        active: true
      }
    ];

    const rolesData: InsertItRole[] = [
      {
        icon: "Shield",
        category: "Security",
        title: "Cyber Security Analyst",
        description: "Protect systems and networks from security breaches",
        skills: ["SIEM", "Penetration Testing", "Risk Assessment"],
        active: true
      },
      {
        icon: "Cloud",
        category: "Cloud",
        title: "Cloud Architect",
        description: "Design and implement cloud infrastructure solutions",
        skills: ["AWS", "Azure", "GCP"],
        active: true
      },
      {
        icon: "Database",
        category: "Database",
        title: "Database Administrator",
        description: "Manage and optimize database systems",
        skills: ["Oracle", "SQL Server", "PostgreSQL"],
        active: true
      },
      {
        icon: "Code",
        category: "Development",
        title: "Full Stack Developer",
        description: "Build end-to-end web applications",
        skills: ["React", "Node.js", "Python"],
        active: true
      },
      {
        icon: "Code",
        category: "Development",
        title: "Java Developer",
        description: "Develop enterprise Java applications",
        skills: ["Java", "Spring", "Microservices"],
        active: true
      },
      {
        icon: "Code",
        category: "Development",
        title: ".NET Developer",
        description: "Create applications using Microsoft .NET",
        skills: ["C#", ".NET Core", "Azure"],
        active: true
      },
      {
        icon: "Network",
        category: "Infrastructure",
        title: "Network Administrator",
        description: "Manage and maintain network infrastructure",
        skills: ["Cisco", "Routing", "Firewalls"],
        active: true
      },
      {
        icon: "Network",
        category: "Infrastructure",
        title: "Systems Administrator",
        description: "Maintain Unix/Linux server environments",
        skills: ["Linux", "Unix", "Shell Scripting"],
        active: true
      },
      {
        icon: "BarChart3",
        category: "Analytics",
        title: "Data Analyst",
        description: "Analyze data to drive business decisions",
        skills: ["SQL", "Python", "Tableau"],
        active: true
      },
      {
        icon: "BarChart3",
        category: "Analytics",
        title: "QA Analyst",
        description: "Ensure software quality through testing",
        skills: ["Test Automation", "Selenium", "JIRA"],
        active: true
      },
      {
        icon: "Cog",
        category: "ERP",
        title: "SAP Consultant",
        description: "Implement and customize SAP solutions",
        skills: ["SAP FICO", "SAP MM", "SAP SD"],
        active: true
      },
      {
        icon: "Cog",
        category: "ERP",
        title: "Oracle EBS Consultant",
        description: "Oracle E-Business Suite implementation",
        skills: ["Oracle EBS", "PL/SQL", "Forms"],
        active: true
      },
      {
        icon: "HeadphonesIcon",
        category: "Support",
        title: "IT Support Specialist",
        description: "Provide technical support to end users",
        skills: ["Troubleshooting", "Windows", "Help Desk"],
        active: true
      },
      {
        icon: "BarChart3",
        category: "Management",
        title: "IT Project Manager",
        description: "Lead and deliver IT projects successfully",
        skills: ["Agile", "Scrum", "PMP"],
        active: true
      },
      {
        icon: "Shield",
        category: "Compliance",
        title: "SOX Compliance Analyst",
        description: "Ensure Sarbanes-Oxley compliance",
        skills: ["SOX", "Audit", "Risk Management"],
        active: true
      }
    ];

    // Seed trainings
    for (const training of trainingsData) {
      await this.createTraining(training);
    }

    // Seed IT roles
    for (const role of rolesData) {
      await this.createItRole(role);
    }
  }

  async createSuccessStory(story: InsertSuccessStory): Promise<SuccessStory> {
    const id = randomUUID();
    const record: SuccessStory = {
      ...story,
      mediaType: story.mediaType ?? null,
      mediaPath: story.mediaPath ?? null,
      active: story.active ?? true,
      id,
      createdAt: new Date(),
    };
    this.successStories.set(id, record);
    return record;
  }

  async getSuccessStories(): Promise<SuccessStory[]> {
    return Array.from(this.successStories.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getActiveSuccessStories(): Promise<SuccessStory[]> {
    return Array.from(this.successStories.values())
      .filter(story => story.active)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getSuccessStory(id: string): Promise<SuccessStory | undefined> {
    return this.successStories.get(id);
  }

  async updateSuccessStory(id: string, story: Partial<InsertSuccessStory>): Promise<SuccessStory | undefined> {
    const existing = this.successStories.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...story };
    this.successStories.set(id, updated);
    return updated;
  }

  async deleteSuccessStory(id: string): Promise<boolean> {
    return this.successStories.delete(id);
  }

  async createBlog(blog: InsertBlog): Promise<Blog> {
    const id = randomUUID();
    const record: Blog = {
      ...blog,
      mediaType: blog.mediaType ?? null,
      mediaPath: blog.mediaPath ?? null,
      active: blog.active ?? true,
      id,
      createdAt: new Date(),
    };
    this.blogs.set(id, record);
    return record;
  }

  async getBlogs(): Promise<Blog[]> {
    return Array.from(this.blogs.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getActiveBlogs(): Promise<Blog[]> {
    return Array.from(this.blogs.values())
      .filter(blog => blog.active)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getBlog(id: string): Promise<Blog | undefined> {
    return this.blogs.get(id);
  }

  async updateBlog(id: string, blog: Partial<InsertBlog>): Promise<Blog | undefined> {
    const existing = this.blogs.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...blog };
    this.blogs.set(id, updated);
    return updated;
  }

  async deleteBlog(id: string): Promise<boolean> {
    return this.blogs.delete(id);
  }
}

export const storage = new MemStorage();
