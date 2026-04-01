import { bigint, boolean, json, pgEnum, pgTable, text, timestamp, varchar } from "drizzle-orm/pg-core";

/**
 * Énums pour les types énumérés
 */
// Enum pour les rôles utilisateur
export const roleEnum = pgEnum("role", ["user", "admin"]);

// Enum pour les statuts d'abonnement
export const subscriptionStatusEnum = pgEnum("subscription_status", ["free", "pending", "active", "cancelled"]);

// Enum pour les statuts de paiement
export const paymentStatusEnum = pgEnum("payment_status", ["pending", "confirmed", "failed", "cancelled"]);

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = pgTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: bigint("id", { mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: roleEnum("role").default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Table des profils émotionnels
export const emotionalProfiles = pgTable("emotional_profiles", {
  id: bigint("id", { mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
  userId: bigint("user_id", { mode: "number" }).notNull().references(() => users.id, { onDelete: "cascade" }),
  scoreHarmonie: bigint("score_harmonie", { mode: "number" }).notNull().default(0), // 0-100
  traits: json("traits").notNull().default([]), // Array de traits dominants
  dynamique: text("dynamique"), // Description de la dynamique relationnelle
  auraColor: varchar("aura_color", { length: 7 }).default("#6B7FD7"), // Couleur hex
  auraIntensity: bigint("aura_intensity", { mode: "number" }).default(50), // 0-100
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type EmotionalProfile = typeof emotionalProfiles.$inferSelect;
export type InsertEmotionalProfile = typeof emotionalProfiles.$inferInsert;

// Table des analyses de conversations
export const conversationAnalyses = pgTable("conversation_analyses", {
  id: bigint("id", { mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
  userId: bigint("user_id", { mode: "number" }).notNull().references(() => users.id, { onDelete: "cascade" }),
  screenshotUrl: text("screenshot_url").notNull(),
  analysisResult: json("analysis_result").notNull(), // Résultat JSON de Groq
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type ConversationAnalysis = typeof conversationAnalyses.$inferSelect;
export type InsertConversationAnalysis = typeof conversationAnalyses.$inferInsert;

// Table des abonnements
export const subscriptions = pgTable("subscriptions", {
  id: bigint("id", { mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
  userId: bigint("user_id", { mode: "number" }).notNull().references(() => users.id, { onDelete: "cascade" }),
  plan: varchar("plan", { length: 50 }).notNull().default("free"), // free, monthly, annual
  status: subscriptionStatusEnum("status").default("free").notNull(),
  amount: bigint("amount", { mode: "number" }), // En centimes (ex: 3700 pour 37€)
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type Subscription = typeof subscriptions.$inferSelect;
export type InsertSubscription = typeof subscriptions.$inferInsert;

// Table des paiements
export const payments = pgTable("payments", {
  id: bigint("id", { mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
  userId: bigint("user_id", { mode: "number" }).notNull().references(() => users.id, { onDelete: "cascade" }),
  reference: varchar("reference", { length: 100 }).notNull().unique(), // AURA-email-plan
  amount: bigint("amount", { mode: "number" }).notNull(), // En centimes
  status: paymentStatusEnum("status").default("pending").notNull(),
  confirmedAt: timestamp("confirmed_at"),
  confirmedBy: bigint("confirmed_by", { mode: "number" }).references(() => users.id), // Admin qui a confirmé
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Payment = typeof payments.$inferSelect;
export type InsertPayment = typeof payments.$inferInsert;
