import { Router } from "express";
import { db } from "@workspace/db";
import { facilitiesTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/facilities", async (_req, res) => {
  const facilities = await db.select().from(facilitiesTable).orderBy(facilitiesTable.id);
  res.json(facilities.map(f => ({
    ...f,
    amenities: f.amenities ?? [],
  })));
});

router.get("/facilities/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: "Invalid id" });
  const [facility] = await db.select().from(facilitiesTable).where(eq(facilitiesTable.id, id));
  if (!facility) return res.status(404).json({ error: "Not found" });
  res.json({ ...facility, amenities: facility.amenities ?? [] });
});

router.get("/availability", async (req, res) => {
  const facilityId = Number(req.query.facilityId);
  const date = req.query.date as string;
  if (isNaN(facilityId) || !date) return res.status(400).json({ error: "facilityId and date required" });

  const [facility] = await db.select().from(facilitiesTable).where(eq(facilitiesTable.id, facilityId));
  if (!facility) return res.status(404).json({ error: "Facility not found" });

  const { bookingsTable } = await import("@workspace/db");
  const { and, gte, lt } = await import("drizzle-orm");

  const dayStart = new Date(`${date}T00:00:00`);
  const dayEnd = new Date(`${date}T23:59:59`);

  const existingBookings = await db.select({
    startTime: bookingsTable.startTime,
    endTime: bookingsTable.endTime,
    id: bookingsTable.id,
    status: bookingsTable.status,
  }).from(bookingsTable).where(
    and(
      eq(bookingsTable.facilityId, facilityId),
      gte(bookingsTable.startTime, dayStart),
      lt(bookingsTable.endTime, dayEnd)
    )
  );

  const slots = [];
  const startHour = 7;
  const endHour = 21;

  for (let h = startHour; h < endHour; h++) {
    const slotStart = new Date(`${date}T${String(h).padStart(2, "0")}:00:00`);
    const slotEnd = new Date(`${date}T${String(h + 1).padStart(2, "0")}:00:00`);

    const conflict = existingBookings.find(b => {
      const bStart = new Date(b.startTime);
      const bEnd = new Date(b.endTime);
      return b.status !== "cancelled" && bStart < slotEnd && bEnd > slotStart;
    });

    slots.push({
      startTime: slotStart.toISOString(),
      endTime: slotEnd.toISOString(),
      isAvailable: !conflict,
      bookingId: conflict ? conflict.id : null,
    });
  }

  res.json(slots);
});

export default router;
