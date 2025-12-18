import { 
  users, chatSessions, contacts,
  type User, type InsertUser, 
  type ChatSession, type InsertChatSession,
  type Contact, type InsertContact,
  type Message
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, sql, and, gte } from "drizzle-orm";
import { randomUUID } from "crypto";
import bcrypt from "bcryptjs";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, data: Partial<User>): Promise<User | undefined>;
  deleteUser(id: string): Promise<boolean>;
  getAllUsers(): Promise<User[]>;
  getUserCount(): Promise<number>;
  getAdminCount(): Promise<number>;
  getTodayUserCount(): Promise<number>;

  // Chat Sessions
  getChatSession(id: string): Promise<ChatSession | undefined>;
  getChatSessionsByUser(userId: string): Promise<ChatSession[]>;
  createChatSession(session: InsertChatSession): Promise<ChatSession>;
  updateChatSession(id: string, data: Partial<ChatSession>): Promise<ChatSession | undefined>;
  deleteChatSession(id: string): Promise<boolean>;
  getTotalChatSessions(): Promise<number>;
  getTotalMessages(): Promise<number>;

  // Contacts
  getContact(id: string): Promise<Contact | undefined>;
  getAllContacts(): Promise<Contact[]>;
  createContact(contact: InsertContact): Promise<Contact>;
  updateContactStatus(id: string, status: string): Promise<Contact | undefined>;
  getContactCount(): Promise<number>;
  getNewContactCount(): Promise<number>;
  getRepliedContactCount(): Promise<number>;
}

export class DatabaseStorage implements IStorage {
  // User methods
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email.toLowerCase()));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const userCount = await this.getUserCount();
    const isFirstUser = userCount === 0;
    const hashedPassword = await bcrypt.hash(insertUser.password, 10);
    
    const [user] = await db.insert(users).values({
      id,
      name: insertUser.name,
      email: insertUser.email.toLowerCase(),
      password: hashedPassword,
      role: isFirstUser ? "admin" : (insertUser.role || "user"),
      company: insertUser.company || null,
      position: insertUser.position || null,
      avatar: insertUser.avatar || null,
    }).returning();
    
    return user;
  }

  async updateUser(id: string, data: Partial<User>): Promise<User | undefined> {
    const [updated] = await db.update(users)
      .set(data)
      .where(eq(users.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteUser(id: string): Promise<boolean> {
    const result = await db.delete(users).where(eq(users.id, id));
    return true;
  }

  async getAllUsers(): Promise<User[]> {
    return db.select().from(users).orderBy(desc(users.createdAt));
  }

  async getUserCount(): Promise<number> {
    const [result] = await db.select({ count: sql<number>`count(*)` }).from(users);
    return Number(result?.count || 0);
  }

  async getAdminCount(): Promise<number> {
    const [result] = await db.select({ count: sql<number>`count(*)` })
      .from(users)
      .where(eq(users.role, "admin"));
    return Number(result?.count || 0);
  }

  async getTodayUserCount(): Promise<number> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const [result] = await db.select({ count: sql<number>`count(*)` })
      .from(users)
      .where(gte(users.createdAt, today));
    return Number(result?.count || 0);
  }

  // Chat Session methods
  async getChatSession(id: string): Promise<ChatSession | undefined> {
    const [session] = await db.select().from(chatSessions).where(eq(chatSessions.id, id));
    return session || undefined;
  }

  async getChatSessionsByUser(userId: string): Promise<ChatSession[]> {
    return db.select()
      .from(chatSessions)
      .where(eq(chatSessions.userId, userId))
      .orderBy(desc(chatSessions.updatedAt));
  }

  async createChatSession(session: InsertChatSession): Promise<ChatSession> {
    const id = randomUUID();
    
    const [chatSession] = await db.insert(chatSessions).values({
      id,
      userId: session.userId,
      title: session.title || "New Chat",
      messages: session.messages || [],
      category: session.category || "general",
    }).returning();
    
    return chatSession;
  }

  async updateChatSession(id: string, data: Partial<ChatSession>): Promise<ChatSession | undefined> {
    const [updated] = await db.update(chatSessions)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(chatSessions.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteChatSession(id: string): Promise<boolean> {
    await db.delete(chatSessions).where(eq(chatSessions.id, id));
    return true;
  }

  async getTotalChatSessions(): Promise<number> {
    const [result] = await db.select({ count: sql<number>`count(*)` }).from(chatSessions);
    return Number(result?.count || 0);
  }

  async getTotalMessages(): Promise<number> {
    const sessions = await db.select({ messages: chatSessions.messages }).from(chatSessions);
    return sessions.reduce((total, s) => total + (s.messages?.length || 0), 0);
  }

  // Contact methods
  async getContact(id: string): Promise<Contact | undefined> {
    const [contact] = await db.select().from(contacts).where(eq(contacts.id, id));
    return contact || undefined;
  }

  async getAllContacts(): Promise<Contact[]> {
    return db.select().from(contacts).orderBy(desc(contacts.createdAt));
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = randomUUID();
    
    const [contact] = await db.insert(contacts).values({
      id,
      name: insertContact.name,
      email: insertContact.email,
      company: insertContact.company || null,
      subject: insertContact.subject,
      message: insertContact.message,
    }).returning();
    
    return contact;
  }

  async updateContactStatus(id: string, status: string): Promise<Contact | undefined> {
    const [updated] = await db.update(contacts)
      .set({ 
        status,
        repliedAt: status === "replied" ? new Date() : undefined,
      })
      .where(eq(contacts.id, id))
      .returning();
    return updated || undefined;
  }

  async getContactCount(): Promise<number> {
    const [result] = await db.select({ count: sql<number>`count(*)` }).from(contacts);
    return Number(result?.count || 0);
  }

  async getNewContactCount(): Promise<number> {
    const [result] = await db.select({ count: sql<number>`count(*)` })
      .from(contacts)
      .where(eq(contacts.status, "new"));
    return Number(result?.count || 0);
  }

  async getRepliedContactCount(): Promise<number> {
    const [result] = await db.select({ count: sql<number>`count(*)` })
      .from(contacts)
      .where(eq(contacts.status, "replied"));
    return Number(result?.count || 0);
  }
}

export const storage = new DatabaseStorage();
