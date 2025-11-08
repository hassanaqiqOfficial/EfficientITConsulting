import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertTrainingRegistrationSchema,
  insertContactSubmissionSchema,
  insertAdvertisementSchema,
  insertUserSchema,
  insertTrainingSchema,
  insertItRoleSchema,
  insertSuccessStorySchema,
  insertBlogSchema,
  type SuccessStory,
  type InsertSuccessStory,
  type Blog,
  type InsertBlog
} from "@shared/schema";
import multer from "multer";
import path from "path";
import { randomUUID } from "crypto";
import fs from "fs";

function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.session.userId) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}

const uploadsDir = path.join(process.cwd(), "uploads", "ads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const multerStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    const uniqueId = randomUUID();
    const ext = path.extname(file.originalname);
    cb(null, `ad-${uniqueId}${ext}`);
  }
});

const upload = multer({
  storage: multerStorage,
  limits: {
    fileSize: 5 * 1024 * 1024
  },
  fileFilter: function (req, file, cb) {
    const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only PNG, JPEG, and WebP images are allowed.'));
    }
  }
});

const successStoriesDir = path.join(process.cwd(), "uploads", "success-stories");
if (!fs.existsSync(successStoriesDir)) {
  fs.mkdirSync(successStoriesDir, { recursive: true });
}

const successStoriesStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, successStoriesDir);
  },
  filename: function (req, file, cb) {
    const uniqueId = randomUUID();
    const ext = path.extname(file.originalname);
    cb(null, `story-${uniqueId}${ext}`);
  }
});

const uploadSuccessStory = multer({
  storage: successStoriesStorage,
  limits: {
    fileSize: 10 * 1024 * 1024
  },
  fileFilter: function (req, file, cb) {
    const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp', 'video/mp4', 'video/webm', 'video/ogg'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only images (PNG, JPEG, WebP) and videos (MP4, WebM, OGG) are allowed.'));
    }
  }
});

const blogsDir = path.join(process.cwd(), "uploads", "blogs");
if (!fs.existsSync(blogsDir)) {
  fs.mkdirSync(blogsDir, { recursive: true });
}

const blogsStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, blogsDir);
  },
  filename: function (req, file, cb) {
    const uniqueId = randomUUID();
    const ext = path.extname(file.originalname);
    cb(null, `blog-${uniqueId}${ext}`);
  }
});

const uploadBlog = multer({
  storage: blogsStorage,
  limits: {
    fileSize: 10 * 1024 * 1024
  },
  fileFilter: function (req, file, cb) {
    const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp', 'video/mp4', 'video/webm', 'video/ogg'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only images (PNG, JPEG, WebP) and videos (MP4, WebM, OGG) are allowed.'));
    }
  }
});

function cleanupUploadedFile(req: Request) {
  if (req.file) {
    try {
      fs.unlinkSync(req.file.path);
    } catch (cleanupError) {
      console.error('Failed to cleanup uploaded file:', cleanupError);
    }
  }
}

function handleMulterError(err: any, req: Request, res: Response, next: NextFunction) {
  if (err instanceof multer.MulterError) {
    cleanupUploadedFile(req);
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'File size must be less than 5MB' });
    }
    return res.status(400).json({ error: `File upload error: ${err.message}` });
  }
  
  if (err && err.message && err.message.includes('file type')) {
    cleanupUploadedFile(req);
    return res.status(400).json({ error: err.message });
  }
  
  next(err);
}

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/training-registrations", async (req, res) => {
    try {
      const data = insertTrainingRegistrationSchema.parse(req.body);
      const registration = await storage.createTrainingRegistration(data);
      res.json(registration);
    } catch (error) {
      res.status(400).json({ error: "Invalid registration data" });
    }
  });

  app.get("/api/training-registrations", requireAuth, async (req, res) => {
    const registrations = await storage.getTrainingRegistrations();
    res.json(registrations);
  });

  app.get("/api/training-registrations/:id", requireAuth, async (req, res) => {
    const registration = await storage.getTrainingRegistration(req.params.id);
    if (!registration) {
      return res.status(404).json({ error: "Registration not found" });
    }
    res.json(registration);
  });

  app.post("/api/contact-submissions", async (req, res) => {
    try {
      const data = insertContactSubmissionSchema.parse(req.body);
      const submission = await storage.createContactSubmission(data);
      res.json(submission);
    } catch (error) {
      res.status(400).json({ error: "Invalid contact data" });
    }
  });

  app.get("/api/contact-submissions", requireAuth, async (req, res) => {
    const submissions = await storage.getContactSubmissions();
    res.json(submissions);
  });

  app.get("/api/contact-submissions/:id", requireAuth, async (req, res) => {
    const submission = await storage.getContactSubmission(req.params.id);
    if (!submission) {
      return res.status(404).json({ error: "Submission not found" });
    }
    res.json(submission);
  });

  app.patch("/api/contact-submissions/:id/status", requireAuth, async (req, res) => {
    const { status } = req.body;
    if (!status) {
      return res.status(400).json({ error: "Status is required" });
    }
    
    const updated = await storage.updateContactSubmissionStatus(req.params.id, status);
    if (!updated) {
      return res.status(404).json({ error: "Submission not found" });
    }
    res.json(updated);
  });

  app.get("/api/public/advertisements", async (req, res) => {
    const activeAds = await storage.getActiveAdvertisements();
    res.json(activeAds);
  });

  app.post("/api/advertisements", requireAuth, upload.single('image'), handleMulterError, async (req: Request, res: Response) => {
    try {
      const imagePath = req.file ? `/uploads/ads/${req.file.filename}` : null;
      
      const data = insertAdvertisementSchema.parse({
        title: req.body.title,
        position: req.body.position,
        imagePath,
        active: req.body.active === 'true' || req.body.active === true
      });
      
      const ad = await storage.createAdvertisement(data);
      res.json(ad);
    } catch (error) {
      cleanupUploadedFile(req);
      
      if (error instanceof Error && error.message.includes('file type')) {
        return res.status(400).json({ error: error.message });
      }
      
      res.status(400).json({ error: "Invalid advertisement data" });
    }
  });

  app.get("/api/advertisements", requireAuth, async (req, res) => {
    const ads = await storage.getAdvertisements();
    res.json(ads);
  });

  app.get("/api/advertisements/:id", requireAuth, async (req, res) => {
    const ad = await storage.getAdvertisement(req.params.id);
    if (!ad) {
      return res.status(404).json({ error: "Advertisement not found" });
    }
    res.json(ad);
  });

  app.patch("/api/advertisements/:id/status", requireAuth, async (req, res) => {
    const { active } = req.body;
    if (active === undefined) {
      return res.status(400).json({ error: "Active status is required" });
    }
    
    const updated = await storage.updateAdvertisementStatus(req.params.id, active);
    if (!updated) {
      return res.status(404).json({ error: "Advertisement not found" });
    }
    res.json(updated);
  });

  app.delete("/api/advertisements/:id", requireAuth, async (req, res) => {
    const ad = await storage.getAdvertisement(req.params.id);
    if (!ad) {
      return res.status(404).json({ error: "Advertisement not found" });
    }
    
    if (ad.imagePath) {
      try {
        const imagePath = path.join(process.cwd(), ad.imagePath.substring(1));
        if (fs.existsSync(imagePath)) {
          fs.unlinkSync(imagePath);
        }
      } catch (error) {
        console.error('Failed to delete image file:', error);
      }
    }
    
    const deleted = await storage.deleteAdvertisement(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Advertisement not found" });
    }
    res.json({ success: true });
  });

  app.post("/api/trainings", requireAuth, async (req, res) => {
    try {
      const data = insertTrainingSchema.parse(req.body);
      const training = await storage.createTraining(data);
      res.json(training);
    } catch (error) {
      res.status(400).json({ error: "Invalid training data" });
    }
  });

  app.get("/api/trainings", async (req, res) => {
    const trainings = await storage.getActiveTrainings();
    res.json(trainings);
  });

  app.get("/api/admin/trainings", requireAuth, async (req, res) => {
    const trainings = await storage.getTrainings();
    res.json(trainings);
  });

  app.patch("/api/trainings/:id", requireAuth, async (req, res) => {
    try {
      const data = insertTrainingSchema.partial().parse(req.body);
      const updated = await storage.updateTraining(req.params.id, data);
      if (!updated) {
        return res.status(404).json({ error: "Training not found" });
      }
      res.json(updated);
    } catch (error) {
      res.status(400).json({ error: "Invalid training data" });
    }
  });

  app.delete("/api/trainings/:id", requireAuth, async (req, res) => {
    const deleted = await storage.deleteTraining(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Training not found" });
    }
    res.json({ success: true });
  });

  app.post("/api/it-roles", requireAuth, async (req, res) => {
    try {
      const data = insertItRoleSchema.parse(req.body);
      const role = await storage.createItRole(data);
      res.json(role);
    } catch (error) {
      res.status(400).json({ error: "Invalid IT role data" });
    }
  });

  app.get("/api/it-roles", async (req, res) => {
    const roles = await storage.getActiveItRoles();
    res.json(roles);
  });

  app.get("/api/admin/it-roles", requireAuth, async (req, res) => {
    const roles = await storage.getItRoles();
    res.json(roles);
  });

  app.patch("/api/it-roles/:id", requireAuth, async (req, res) => {
    try {
      const data = insertItRoleSchema.partial().parse(req.body);
      const updated = await storage.updateItRole(req.params.id, data);
      if (!updated) {
        return res.status(404).json({ error: "IT role not found" });
      }
      res.json(updated);
    } catch (error) {
      res.status(400).json({ error: "Invalid IT role data" });
    }
  });

  app.delete("/api/it-roles/:id", requireAuth, async (req, res) => {
    const deleted = await storage.deleteItRole(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "IT role not found" });
    }
    res.json({ success: true });
  });

  app.post("/api/success-stories", requireAuth, uploadSuccessStory.single('media'), handleMulterError, async (req: Request, res: Response) => {
    try {
      const mediaPath = req.file ? `/uploads/success-stories/${req.file.filename}` : null;
      const mediaType = req.file ? (req.file.mimetype.startsWith('video/') ? 'video' : 'image') : null;
      
      const data = insertSuccessStorySchema.parse({
        title: req.body.title,
        content: req.body.content,
        author: req.body.author,
        mediaType,
        active: req.body.active === 'true' || req.body.active === true
      });
      
      const story = await storage.createSuccessStory({
        title: data.title,
        content: data.content,
        author: data.author,
        mediaType: data.mediaType,
        mediaPath,
        active: data.active
      });
      res.json(story);
    } catch (error) {
      cleanupUploadedFile(req);
      
      if (error instanceof Error && error.message.includes('file type')) {
        return res.status(400).json({ error: error.message });
      }
      
      res.status(400).json({ error: "Invalid success story data" });
    }
  });

  app.get("/api/success-stories", async (req, res) => {
    const stories = await storage.getActiveSuccessStories();
    res.json(stories);
  });

  app.get("/api/admin/success-stories", requireAuth, async (req, res) => {
    const stories = await storage.getSuccessStories();
    res.json(stories);
  });

  app.patch("/api/success-stories/:id", requireAuth, async (req, res) => {
    try {
      const data = insertSuccessStorySchema.partial().parse(req.body);
      const updated = await storage.updateSuccessStory(req.params.id, data);
      if (!updated) {
        return res.status(404).json({ error: "Success story not found" });
      }
      res.json(updated);
    } catch (error) {
      res.status(400).json({ error: "Invalid success story data" });
    }
  });

  app.delete("/api/success-stories/:id", requireAuth, async (req, res) => {
    const story = await storage.getSuccessStory(req.params.id);
    if (!story) {
      return res.status(404).json({ error: "Success story not found" });
    }
    
    if (story.mediaPath) {
      try {
        const mediaPath = path.join(process.cwd(), story.mediaPath.substring(1));
        if (fs.existsSync(mediaPath)) {
          fs.unlinkSync(mediaPath);
        }
      } catch (error) {
        console.error('Failed to delete media file:', error);
      }
    }
    
    const deleted = await storage.deleteSuccessStory(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Success story not found" });
    }
    res.json({ success: true });
  });

  app.post("/api/blogs", requireAuth, uploadBlog.single('media'), handleMulterError, async (req: Request, res: Response) => {
    try {
      const mediaPath = req.file ? `/uploads/blogs/${req.file.filename}` : null;
      const mediaType = req.file ? (req.file.mimetype.startsWith('video/') ? 'video' : 'image') : null;
      
      const data = insertBlogSchema.parse({
        title: req.body.title,
        content: req.body.content,
        author: req.body.author,
        excerpt: req.body.excerpt,
        mediaType,
        active: req.body.active === 'true' || req.body.active === true
      });
      
      const blog = await storage.createBlog({
        title: data.title,
        content: data.content,
        author: data.author,
        excerpt: data.excerpt,
        mediaType: data.mediaType,
        mediaPath,
        active: data.active
      });
      res.json(blog);
    } catch (error) {
      cleanupUploadedFile(req);
      
      if (error instanceof Error && error.message.includes('file type')) {
        return res.status(400).json({ error: error.message });
      }
      
      res.status(400).json({ error: "Invalid blog data" });
    }
  });

  app.get("/api/blogs", async (req, res) => {
    const blogs = await storage.getActiveBlogs();
    res.json(blogs);
  });

  app.get("/api/admin/blogs", requireAuth, async (req, res) => {
    const blogs = await storage.getBlogs();
    res.json(blogs);
  });

  app.patch("/api/blogs/:id", requireAuth, async (req, res) => {
    try {
      const data = insertBlogSchema.partial().parse(req.body);
      const updated = await storage.updateBlog(req.params.id, data);
      if (!updated) {
        return res.status(404).json({ error: "Blog not found" });
      }
      res.json(updated);
    } catch (error) {
      res.status(400).json({ error: "Invalid blog data" });
    }
  });

  app.delete("/api/blogs/:id", requireAuth, async (req, res) => {
    const blog = await storage.getBlog(req.params.id);
    if (!blog) {
      return res.status(404).json({ error: "Blog not found" });
    }
    
    if (blog.mediaPath) {
      try {
        const mediaPath = path.join(process.cwd(), blog.mediaPath.substring(1));
        if (fs.existsSync(mediaPath)) {
          fs.unlinkSync(mediaPath);
        }
      } catch (error) {
        console.error('Failed to delete media file:', error);
      }
    }
    
    const deleted = await storage.deleteBlog(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Blog not found" });
    }
    res.json({ success: true });
  });

  app.post("/api/auth/login", async (req, res) => {
    const { username, password } = req.body;
    
    if (!username || !password) {
      return res.status(400).json({ error: "Username and password required" });
    }

    const user = await storage.getUserByUsername(username);
    
    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const isValidPassword = await storage.verifyPassword(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    req.session.userId = user.id;
    
    res.json({ 
      success: true, 
      user: { id: user.id, username: user.username } 
    });
  });

  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ error: "Logout failed" });
      }
      res.json({ success: true });
    });
  });

  app.get("/api/admin/stats", requireAuth, async (req, res) => {
    const registrations = await storage.getTrainingRegistrations();
    const contacts = await storage.getContactSubmissions();
    const ads = await storage.getAdvertisements();
    
    res.json({
      registrations: registrations.length,
      contacts: contacts.filter(c => c.status === "new").length,
      activeAds: ads.filter(a => a.active).length
    });
  });

  const httpServer = createServer(app);

  return httpServer;
}
