import { Router } from "express";
import { db } from "@workspace/db";
import {
  bookingsTable, facilitiesTable, professionalsTable,
  paymentsTable, testimonialsTable, contactMessagesTable, blockedSlotsTable,
} from "@workspace/db";
import { eq, desc, and, gte, lt, count, sum } from "drizzle-orm";

const router = Router();

const ADMIN_PIN = process.env.ADMIN_PIN ?? "admin123";

router.post("/admin/auth", (req, res) => {
  const { pin } = req.body;
  if (pin !== ADMIN_PIN) return res.status(401).json({ error: "Invalid PIN" });
  res.json({ ok: true });
});

router.get("/admin/bookings", async (req, res) => {
  const { status, facilityId } = req.query;
  let query = db.select().from(bookingsTable).$dynamic();
  const conditions = [];
  if (status) conditions.push(eq(bookingsTable.status, status as any));
  if (facilityId) conditions.push(eq(bookingsTable.facilityId, Number(facilityId)));
  if (conditions.length) query = query.where(and(...conditions));
  const rows = await query.orderBy(desc(bookingsTable.createdAt));
  res.json(rows.map(r => ({
    ...r,
    startTime: r.startTime.toISOString(),
    endTime: r.endTime.toISOString(),
    createdAt: r.createdAt.toISOString(),
  })));
});

router.patch("/admin/bookings/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { status, notes } = req.body;
  const updates: Record<string, unknown> = {};
  if (status) updates.status = status;
  if (notes !== undefined) updates.notes = notes;
  const [row] = await db.update(bookingsTable).set(updates).where(eq(bookingsTable.id, id)).returning();
  if (!row) return res.status(404).json({ error: "Not found" });
  res.json({ ...row, startTime: row.startTime.toISOString(), endTime: row.endTime.toISOString(), createdAt: row.createdAt.toISOString() });
});

router.get("/admin/payments", async (_req, res) => {
  const rows = await db.select().from(paymentsTable).orderBy(desc(paymentsTable.createdAt));
  res.json(rows.map(r => ({ ...r, createdAt: r.createdAt.toISOString() })));
});

router.get("/admin/professionals", async (_req, res) => {
  const rows = await db.select().from(professionalsTable).orderBy(desc(professionalsTable.createdAt));
  res.json(rows.map(r => ({ ...r, createdAt: r.createdAt.toISOString() })));
});

router.get("/admin/testimonials", async (_req, res) => {
  const rows = await db.select().from(testimonialsTable).orderBy(desc(testimonialsTable.createdAt));
  res.json(rows.map(r => ({ ...r, createdAt: r.createdAt.toISOString() })));
});

router.patch("/admin/testimonials/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { isApproved } = req.body;
  const [row] = await db.update(testimonialsTable).set({ isApproved }).where(eq(testimonialsTable.id, id)).returning();
  if (!row) return res.status(404).json({ error: "Not found" });
  res.json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.delete("/admin/testimonials/:id", async (req, res) => {
  const id = Number(req.params.id);
  await db.delete(testimonialsTable).where(eq(testimonialsTable.id, id));
  res.status(204).send();
});

router.get("/admin/contact-messages", async (_req, res) => {
  const rows = await db.select().from(contactMessagesTable).orderBy(desc(contactMessagesTable.createdAt));
  res.json(rows.map(r => ({ ...r, createdAt: r.createdAt.toISOString() })));
});

router.patch("/admin/contact-messages/:id/read", async (req, res) => {
  const id = Number(req.params.id);
  const [row] = await db.update(contactMessagesTable).set({ isRead: true }).where(eq(contactMessagesTable.id, id)).returning();
  if (!row) return res.status(404).json({ error: "Not found" });
  res.json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.get("/admin/blocked-slots", async (_req, res) => {
  const rows = await db.select().from(blockedSlotsTable).orderBy(desc(blockedSlotsTable.startTime));
  res.json(rows.map(r => ({
    ...r,
    startTime: r.startTime.toISOString(),
    endTime: r.endTime.toISOString(),
    createdAt: r.createdAt.toISOString(),
  })));
});

router.post("/admin/blocked-slots", async (req, res) => {
  const { facilityId, startTime, endTime, reason } = req.body;
  if (!startTime || !endTime) return res.status(400).json({ error: "startTime and endTime required" });
  const [row] = await db.insert(blockedSlotsTable).values({
    facilityId: facilityId ? Number(facilityId) : null,
    startTime: new Date(startTime),
    endTime: new Date(endTime),
    reason: reason || null,
  }).returning();
  res.status(201).json({ ...row, startTime: row.startTime.toISOString(), endTime: row.endTime.toISOString(), createdAt: row.createdAt.toISOString() });
});

router.delete("/admin/blocked-slots/:id", async (req, res) => {
  const id = Number(req.params.id);
  await db.delete(blockedSlotsTable).where(eq(blockedSlotsTable.id, id));
  res.status(204).send();
});

router.get("/admin/analytics", async (_req, res) => {
  const [facilityCount] = await db.select({ count: count() }).from(facilitiesTable);
  const [proCount] = await db.select({ count: count() }).from(professionalsTable);
  const [bookingCount] = await db.select({ count: count() }).from(bookingsTable);
  const [contactCount] = await db.select({ count: count() }).from(contactMessagesTable);

  const confirmedBookings = await db.select({ totalAmount: bookingsTable.totalAmount })
    .from(bookingsTable)
    .where(eq(bookingsTable.status, "confirmed"));
  const totalRevenue = confirmedBookings.reduce((s, b) => s + (b.totalAmount || 0), 0);

  const now = new Date();
  const months = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1);
    return { label: d.toLocaleString("en-IN", { month: "short" }), year: d.getFullYear(), month: d.getMonth() };
  });

  const revenueByMonth = await Promise.all(
    months.map(async ({ label, year, month }) => {
      const start = new Date(year, month, 1);
      const end = new Date(year, month + 1, 1);
      const rows = await db.select({ totalAmount: bookingsTable.totalAmount })
        .from(bookingsTable)
        .where(and(eq(bookingsTable.status, "confirmed"), gte(bookingsTable.createdAt, start), lt(bookingsTable.createdAt, end)));
      return { month: label, revenue: rows.reduce((s, r) => s + (r.totalAmount || 0), 0) };
    })
  );

  res.json({
    totalFacilities: facilityCount.count,
    totalProfessionals: proCount.count,
    totalBookings: bookingCount.count,
    totalContacts: contactCount.count,
    totalRevenue,
    revenueByMonth,
  });
});

export default router;
