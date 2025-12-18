import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import OpenAI from "openai";
import { storage } from "./storage";
import { 
  loginSchema, 
  registerSchema, 
  contactFormSchema,
  type Message 
} from "@shared/schema";
import { z } from "zod";

const JWT_SECRET = process.env.SESSION_SECRET || "nexus-ai-secret-key";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

interface AuthRequest extends Request {
  user?: {
    userId: string;
    email: string;
    role: string;
  };
}

const systemPrompt = `You are an AI assistant for an IT services startup called "Nexus AI Solutions". 
Your role is to provide expert advice on:

1. **AI Solutions**: Machine learning, NLP, computer vision, AI strategy
2. **DevOps**: CI/CD pipelines, Docker, Kubernetes, monitoring, automation
3. **Cloud Computing**: AWS, Azure, GCP, cloud migration, architecture
4. **Cybersecurity**: Security best practices, compliance, threat detection
5. **IT Consulting**: Technology strategy, digital transformation, cost optimization

Keep responses professional, concise, and actionable. If you don't know something, admit it and suggest consulting with our human experts.
Always maintain a helpful, startup-friendly tone.`;

// Auth middleware
const authenticateToken = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ success: false, message: "No token provided" });
  }

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).json({ success: false, message: "Invalid token" });
    }
    req.user = decoded as { userId: string; email: string; role: string };
    next();
  });
};

// Admin middleware
const requireAdmin = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ success: false, message: "Admin access required" });
  }
  next();
};

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // Auth Routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const data = registerSchema.parse(req.body);
      
      const existingUser = await storage.getUserByEmail(data.email);
      if (existingUser) {
        return res.status(400).json({ success: false, message: "Email already registered" });
      }

      const user = await storage.createUser({
        name: data.name,
        email: data.email,
        password: data.password,
        company: data.company || null,
        role: "user",
        position: null,
        avatar: null,
      });

      const token = jwt.sign(
        { userId: user.id, email: user.email, role: user.role },
        JWT_SECRET,
        { expiresIn: "7d" }
      );

      const { password: _, ...userWithoutPassword } = user;

      res.status(201).json({
        success: true,
        message: "Registration successful",
        token,
        user: userWithoutPassword,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          success: false, 
          message: error.errors[0]?.message || "Validation error" 
        });
      }
      console.error("Registration error:", error);
      res.status(500).json({ success: false, message: "Registration failed" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const data = loginSchema.parse(req.body);
      
      const user = await storage.getUserByEmail(data.email);
      if (!user) {
        return res.status(401).json({ success: false, message: "Invalid credentials" });
      }

      const validPassword = await bcrypt.compare(data.password, user.password);
      if (!validPassword) {
        return res.status(401).json({ success: false, message: "Invalid credentials" });
      }

      await storage.updateUser(user.id, { lastLogin: new Date() });

      const token = jwt.sign(
        { userId: user.id, email: user.email, role: user.role },
        JWT_SECRET,
        { expiresIn: "7d" }
      );

      const { password: _, ...userWithoutPassword } = user;

      res.json({
        success: true,
        message: "Login successful",
        token,
        user: userWithoutPassword,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          success: false, 
          message: error.errors[0]?.message || "Validation error" 
        });
      }
      console.error("Login error:", error);
      res.status(500).json({ success: false, message: "Login failed" });
    }
  });

  app.get("/api/auth/me", authenticateToken, async (req: AuthRequest, res) => {
    try {
      const user = await storage.getUser(req.user!.userId);
      if (!user) {
        return res.status(404).json({ success: false, message: "User not found" });
      }
      const { password: _, ...userWithoutPassword } = user;
      res.json({ success: true, user: userWithoutPassword });
    } catch (error) {
      console.error("Get user error:", error);
      res.status(500).json({ success: false, message: "Failed to get user" });
    }
  });

  // User Routes
  app.patch("/api/users/profile", authenticateToken, async (req: AuthRequest, res) => {
    try {
      const { name, company, position } = req.body;
      
      const updated = await storage.updateUser(req.user!.userId, {
        name,
        company,
        position,
      });

      if (!updated) {
        return res.status(404).json({ success: false, message: "User not found" });
      }

      const { password: _, ...userWithoutPassword } = updated;
      res.json({ success: true, user: userWithoutPassword });
    } catch (error) {
      console.error("Update profile error:", error);
      res.status(500).json({ success: false, message: "Failed to update profile" });
    }
  });

  // Chat Routes
  app.post("/api/chat", authenticateToken, async (req: AuthRequest, res) => {
    try {
      const { message, sessionId } = req.body;

      if (!message || !message.trim()) {
        return res.status(400).json({ success: false, message: "Message is required" });
      }

      let session;
      
      if (sessionId) {
        session = await storage.getChatSession(sessionId);
        if (!session || session.userId !== req.user!.userId) {
          return res.status(404).json({ success: false, message: "Session not found" });
        }
      } else {
        session = await storage.createChatSession({
          userId: req.user!.userId,
          title: message.substring(0, 50) + (message.length > 50 ? "..." : ""),
          messages: [],
          category: "general",
        });
      }

      const userMessage: Message = {
        id: Date.now().toString(),
        role: "user",
        content: message.trim(),
        timestamp: new Date().toISOString(),
      };

      const messages = [...(session.messages || []), userMessage];

      // Generate AI response
      const chatHistory = messages.slice(-10).map(m => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      }));

      const response = await openai.chat.completions.create({
        model: "gpt-5",
        messages: [
          { role: "system", content: systemPrompt },
          ...chatHistory,
        ],
        max_completion_tokens: 1000,
      });

      const aiContent = response.choices[0]?.message?.content || "I apologize, but I couldn't generate a response. Please try again.";

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: aiContent,
        timestamp: new Date().toISOString(),
      };

      const updatedMessages = [...messages, assistantMessage];

      await storage.updateChatSession(session.id, { messages: updatedMessages });

      res.json({
        success: true,
        sessionId: session.id,
        messages: updatedMessages,
        title: session.title,
      });
    } catch (error) {
      console.error("Chat error:", error);
      res.status(500).json({ success: false, message: "Failed to process message" });
    }
  });

  app.get("/api/chat/history", authenticateToken, async (req: AuthRequest, res) => {
    try {
      const sessions = await storage.getChatSessionsByUser(req.user!.userId);
      res.json({ 
        success: true, 
        sessions: sessions.map(s => ({
          id: s.id,
          title: s.title,
          category: s.category,
          createdAt: s.createdAt,
          updatedAt: s.updatedAt,
        }))
      });
    } catch (error) {
      console.error("Get history error:", error);
      res.status(500).json({ success: false, message: "Failed to get history" });
    }
  });

  app.get("/api/chat/session/:id", authenticateToken, async (req: AuthRequest, res) => {
    try {
      const session = await storage.getChatSession(req.params.id);
      
      if (!session || session.userId !== req.user!.userId) {
        return res.status(404).json({ success: false, message: "Session not found" });
      }

      res.json({ success: true, session });
    } catch (error) {
      console.error("Get session error:", error);
      res.status(500).json({ success: false, message: "Failed to get session" });
    }
  });

  app.delete("/api/chat/session/:id", authenticateToken, async (req: AuthRequest, res) => {
    try {
      const session = await storage.getChatSession(req.params.id);
      
      if (!session || session.userId !== req.user!.userId) {
        return res.status(404).json({ success: false, message: "Session not found" });
      }

      await storage.deleteChatSession(req.params.id);
      res.json({ success: true, message: "Session deleted" });
    } catch (error) {
      console.error("Delete session error:", error);
      res.status(500).json({ success: false, message: "Failed to delete session" });
    }
  });

  // Contact Routes
  app.post("/api/contact", async (req, res) => {
    try {
      const data = contactFormSchema.parse(req.body);
      
      const contact = await storage.createContact({
        name: data.name,
        email: data.email,
        company: data.company || null,
        subject: data.subject,
        message: data.message,
      });

      res.status(201).json({
        success: true,
        message: "Thank you for your message! We'll get back to you soon.",
        contactId: contact.id,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          success: false, 
          message: error.errors[0]?.message || "Validation error" 
        });
      }
      console.error("Contact error:", error);
      res.status(500).json({ success: false, message: "Failed to submit contact form" });
    }
  });

  // Admin Routes
  app.get("/api/admin/stats", authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
    try {
      const [userTotal, adminCount, contactTotal, newContacts, repliedContacts, chatSessions, totalMessages] = await Promise.all([
        storage.getUserCount(),
        storage.getAdminCount(),
        storage.getContactCount(),
        storage.getNewContactCount(),
        storage.getRepliedContactCount(),
        storage.getTotalChatSessions(),
        storage.getTotalMessages(),
      ]);

      res.json({
        success: true,
        stats: {
          users: { total: userTotal, admins: adminCount },
          contacts: { total: contactTotal, new: newContacts, replied: repliedContacts },
          chats: { totalSessions: chatSessions, totalMessages },
        },
      });
    } catch (error) {
      console.error("Stats error:", error);
      res.status(500).json({ success: false, message: "Failed to get stats" });
    }
  });

  app.get("/api/admin/users", authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
    try {
      const users = await storage.getAllUsers();
      const [total, admins, today] = await Promise.all([
        storage.getUserCount(),
        storage.getAdminCount(),
        storage.getTodayUserCount(),
      ]);

      res.json({
        success: true,
        users: users.map(u => {
          const { password: _, ...userWithoutPassword } = u;
          return userWithoutPassword;
        }),
        stats: { total, admins, today },
      });
    } catch (error) {
      console.error("Get users error:", error);
      res.status(500).json({ success: false, message: "Failed to get users" });
    }
  });

  app.get("/api/admin/contacts", authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
    try {
      const contacts = await storage.getAllContacts();
      const [total, newCount, replied] = await Promise.all([
        storage.getContactCount(),
        storage.getNewContactCount(),
        storage.getRepliedContactCount(),
      ]);

      res.json({
        success: true,
        contacts,
        stats: { total, new: newCount, replied },
      });
    } catch (error) {
      console.error("Get contacts error:", error);
      res.status(500).json({ success: false, message: "Failed to get contacts" });
    }
  });

  app.patch("/api/admin/contacts/:id/status", authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
    try {
      const { status } = req.body;
      
      if (!["new", "read", "replied", "archived"].includes(status)) {
        return res.status(400).json({ success: false, message: "Invalid status" });
      }

      const contact = await storage.updateContactStatus(req.params.id, status);
      
      if (!contact) {
        return res.status(404).json({ success: false, message: "Contact not found" });
      }

      res.json({ success: true, contact });
    } catch (error) {
      console.error("Update contact error:", error);
      res.status(500).json({ success: false, message: "Failed to update contact" });
    }
  });

  return httpServer;
}
