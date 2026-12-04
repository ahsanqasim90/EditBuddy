import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const subscriptions = sqliteTable("subscriptions", {
  userId: text("user_id").primaryKey(),
  email: text("email").notNull(),
  planId: text("plan_id").notNull().default("free"),
  status: text("status").notNull().default("active"),
  creditsRemaining: integer("credits_remaining").notNull().default(15),
  creditsAllowance: integer("credits_allowance").notNull().default(15),
  currentPeriodStart: text("current_period_start").notNull().default(sql`CURRENT_TIMESTAMP`),
  currentPeriodEnd: text("current_period_end"),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const creditLedger = sqliteTable("credit_ledger", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userId: text("user_id").notNull(),
  delta: integer("delta").notNull(),
  reason: text("reason").notNull(),
  reference: text("reference"),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});
