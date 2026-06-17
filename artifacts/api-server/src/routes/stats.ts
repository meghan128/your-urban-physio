import { Router } from "express";
import { db } from "@workspace/db";
import { facilitiesTable, bookingsTable, professionalsTable } from "@workspace/db";
import { eq, and, gte, lt, count } from "drizzle-orm";

const router = Router();

router.get("/stats/overview", async (_req, res) => {
  const [facilityCount] = await db.select({ count: count() }).from(facilitiesTable);
  const [professionalCount] = await db.select({ count: count() }).from(professionalsTable);

  const today = new Date();
  const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const todayEnd = new Date(todayStart.getTime() + 86400000);

  const [todayBookings] = await db.select({ count: count() }).from(bookingsTable).where(
    and(
      gte(bookingsTable.startTime, todayStart),
      lt(bookingsTable.startTime, todayEnd),
      eq(bookingsTable.status, "confirmed")
    )
  );

  const totalFacilities = facilityCount.count;
  const totalDailySlots = 98;
  const utilizationRate = totalFacilities > 0
    ? Math.min(100, Math.round((todayBookings.count / totalDailySlots) * 100 * 10) / 10)
    : 0;

  const thisMonthStart = new Date(today.getFullYear(), today.getMonth(), 1);
  const allBookings = await db.select({ totalAmount: bookingsTable.totalAmount })
    .from(bookingsTable)
    .where(
      and(
        gte(bookingsTable.createdAt, thisMonthStart),
        eq(bookingsTable.status, "confirmed")
      )
    );

  const monthlyRevenue = allBookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);

  const facilities = await db.select({ isAvailable: facilitiesTable.isAvailable }).from(facilitiesTable);
  const availableSlots = facilities.filter(f => f.isAvailable).length;

  res.json({
    totalFacilities: totalFacilities,
    totalProfessionals: professionalCount.count,
    totalBookingsToday: todayBookings.count,
    utilizationRate,
    monthlyRevenue,
    availableSlots,
  });
});

export default router;
