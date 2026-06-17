import { pgTable, serial, text, integer, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { facilitiesTable } from "./facilities";
import { professionalsTable } from "./professionals";

export const tenureTypeEnum = pgEnum("tenure_type", ["hourly", "daily", "long_term"]);
export const bookingStatusEnum = pgEnum("booking_status", ["pending", "confirmed", "cancelled", "completed"]);

export const bookingsTable = pgTable("bookings", {
  id: serial("id").primaryKey(),
  facilityId: integer("facility_id").notNull().references(() => facilitiesTable.id),
  facilityName: text("facility_name").notNull(),
  professionalId: integer("professional_id").references(() => professionalsTable.id),
  professionalName: text("professional_name").notNull(),
  professionalEmail: text("professional_email").notNull(),
  startTime: timestamp("start_time").notNull(),
  endTime: timestamp("end_time").notNull(),
  tenureType: tenureTypeEnum("tenure_type").notNull(),
  totalAmount: integer("total_amount").notNull(),
  status: bookingStatusEnum("status").notNull().default("pending"),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertBookingSchema = createInsertSchema(bookingsTable).omit({ id: true, createdAt: true });
export type InsertBooking = z.infer<typeof insertBookingSchema>;
export type Booking = typeof bookingsTable.$inferSelect;
