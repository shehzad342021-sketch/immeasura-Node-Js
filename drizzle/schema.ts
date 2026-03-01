import { int, json, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Dirt Road Map submissions — captures each client's completed road map.
 * Goals stored as JSON: { lifeGoal: string, businessGoal: string }
 */
export const roadmapSubmissions = mysqlTable("roadmap_submissions", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  company: varchar("company", { length: 255 }).notNull(),
  year1Goals: json("year1Goals").notNull(),
  year3Goals: json("year3Goals").notNull(),
  year5Goals: json("year5Goals").notNull(),
  year10Goals: json("year10Goals").notNull(),
  bhagGoals: json("bhagGoals").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type RoadmapSubmission = typeof roadmapSubmissions.$inferSelect;
export type InsertRoadmapSubmission = typeof roadmapSubmissions.$inferInsert;
