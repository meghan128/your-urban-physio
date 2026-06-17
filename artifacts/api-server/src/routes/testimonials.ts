import { Router } from "express";
import { db, testimonialsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

const router = Router();

router.get("/testimonials", async (_req, res) => {
  const rows = await db.select().from(testimonialsTable)
    .where(eq(testimonialsTable.isApproved, true))
    .orderBy(desc(testimonialsTable.createdAt));
  res.json(rows.map(r => ({ ...r, createdAt: r.createdAt.toISOString() })));
});

router.post("/testimonials", async (req, res) => {
  const { name, role, content, rating, imageUrl } = req.body;
  if (!name || !role || !content) return res.status(400).json({ error: "name, role, content required" });
  const [row] = await db.insert(testimonialsTable).values({
    name, role, content,
    rating: Number(rating) || 5,
    imageUrl: imageUrl || null,
    isApproved: false,
  }).returning();
  res.status(201).json({ ...row, createdAt: row.createdAt.toISOString() });
});

export default router;
