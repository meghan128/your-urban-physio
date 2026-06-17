import { pgTable, serial, text, integer, boolean, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const facilityTypeEnum = pgEnum("facility_type", ["consultation_room", "gym_studio", "massage_room"]);

export const facilitiesTable = pgTable("facilities", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  type: facilityTypeEnum("type").notNull(),
  description: text("description").notNull(),
  pricePerHour: integer("price_per_hour").notNull(),
  capacity: integer("capacity").notNull().default(1),
  amenities: text("amenities").array().notNull().default([]),
  imageUrl: text("image_url").notNull().default(""),
  isAvailable: boolean("is_available").notNull().default(true),
});

export const insertFacilitySchema = createInsertSchema(facilitiesTable).omit({ id: true });
export type InsertFacility = z.infer<typeof insertFacilitySchema>;
export type Facility = typeof facilitiesTable.$inferSelect;
