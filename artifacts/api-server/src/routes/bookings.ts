import { Router } from "express";
import { db } from "@workspace/db";
import { bookingsTable, professionalsTable } from "@workspace/db";
import { eq, and, sql } from "drizzle-orm";
import { sendBookingConfirmation } from "../lib/email.js";

const router = Router();

router.get("/bookings", async (req, res) => {
  const { professionalId, facilityId, status } = req.query;
  let query = db.select().from(bookingsTable).$dynamic();

  const conditions = [];
  if (professionalId) conditions.push(eq(bookingsTable.professionalId, Number(professionalId)));
  if (facilityId) conditions.push(eq(bookingsTable.facilityId, Number(facilityId)));
  if (status) conditions.push(eq(bookingsTable.status, status as "pending" | "confirmed" | "cancelled" | "completed"));

  if (conditions.length > 0) {
    query = query.where(and(...conditions));
  }

  const bookings = await query.orderBy(bookingsTable.startTime);
  res.json(bookings.map(b => ({
    ...b,
    startTime: b.startTime.toISOString(),
    endTime: b.endTime.toISOString(),
    createdAt: b.createdAt.toISOString(),
  })));
});

router.post("/bookings", async (req, res) => {
  const { facilityId, professionalId, professionalName, professionalEmail, startTime, endTime, tenureType, totalAmount, notes } = req.body;

  const { facilitiesTable } = await import("@workspace/db");
  const [facility] = await db.select().from(facilitiesTable).where(eq(facilitiesTable.id, Number(facilityId)));
  if (!facility) return res.status(404).json({ error: "Facility not found" });

  const [booking] = await db.insert(bookingsTable).values({
    facilityId: Number(facilityId),
    facilityName: facility.name,
    professionalId: professionalId ? Number(professionalId) : null,
    professionalName,
    professionalEmail,
    startTime: new Date(startTime),
    endTime: new Date(endTime),
    tenureType,
    totalAmount: Number(totalAmount),
    status: "confirmed",
    notes: notes || null,
  }).returning();

  if (professionalId) {
    await db.update(professionalsTable)
      .set({ totalBookings: sql`${professionalsTable.totalBookings} + 1` })
      .where(eq(professionalsTable.id, Number(professionalId)));
  }

  const response = {
    ...booking,
    startTime: booking.startTime.toISOString(),
    endTime: booking.endTime.toISOString(),
    createdAt: booking.createdAt.toISOString(),
  };

  res.status(201).json(response);

  sendBookingConfirmation({
    professionalName: booking.professionalName,
    professionalEmail: booking.professionalEmail,
    facilityName: booking.facilityName,
    startTime: booking.startTime.toISOString(),
    endTime: booking.endTime.toISOString(),
    totalAmount: booking.totalAmount,
    tenureType: booking.tenureType,
  }).catch(() => {});
});

router.get("/bookings/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: "Invalid id" });
  const [booking] = await db.select().from(bookingsTable).where(eq(bookingsTable.id, id));
  if (!booking) return res.status(404).json({ error: "Not found" });
  res.json({
    ...booking,
    startTime: booking.startTime.toISOString(),
    endTime: booking.endTime.toISOString(),
    createdAt: booking.createdAt.toISOString(),
  });
});

router.patch("/bookings/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: "Invalid id" });
  const { status, notes, startTime, endTime } = req.body;

  const updates: Record<string, unknown> = {};
  if (status) updates.status = status;
  if (notes !== undefined) updates.notes = notes;
  if (startTime) updates.startTime = new Date(startTime);
  if (endTime) updates.endTime = new Date(endTime);

  const [booking] = await db.update(bookingsTable).set(updates).where(eq(bookingsTable.id, id)).returning();
  if (!booking) return res.status(404).json({ error: "Not found" });
  res.json({
    ...booking,
    startTime: booking.startTime.toISOString(),
    endTime: booking.endTime.toISOString(),
    createdAt: booking.createdAt.toISOString(),
  });
});

router.delete("/bookings/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: "Invalid id" });
  await db.update(bookingsTable).set({ status: "cancelled" }).where(eq(bookingsTable.id, id));
  res.status(204).send();
});

export default router;
