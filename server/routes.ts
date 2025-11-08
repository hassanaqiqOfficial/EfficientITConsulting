import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertTrainingRegistrationSchema,
  insertContactSubmissionSchema,
  insertAdvertisementSchema,
  insertUserSchema
} from "@shared/schema";

function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.session.userId) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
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

  app.post("/api/advertisements", requireAuth, async (req, res) => {
    try {
      const data = insertAdvertisementSchema.parse(req.body);
      const ad = await storage.createAdvertisement(data);
      res.json(ad);
    } catch (error) {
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
    const deleted = await storage.deleteAdvertisement(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Advertisement not found" });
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
