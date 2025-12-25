import { pgTable, text, serial, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users);

// API Schemas
export const translateSchema = z.object({
  text: z.string().min(1),
  targetLanguage: z.string().default("English"),
});

export const enhanceSchema = z.object({
  text: z.string().min(1),
  tone: z.enum(["professional", "friendly", "concise"]).default("professional"),
});

export type TranslateRequest = z.infer<typeof translateSchema>;
export type EnhanceRequest = z.infer<typeof enhanceSchema>;

export * from "./models/chat";
