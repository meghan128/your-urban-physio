import { Router } from "express";
import { db } from "@workspace/db";
import { professionalsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/professionals", async (req, res) => {
  const { specialization } = req.query;
  let query = db.select().from(professionalsTable).$dynamic();

  if (specialization) {
    query = query.where(eq(professionalsTable.specialization, specialization as string));
  }

  const professionals = await query.orderBy(professionalsTable.name);
  res.json(professionals.map(p => ({
    ...p,
    languages: p.languages ?? [],
    createdAt: p.createdAt.toISOString(),
  })));
});

router.get("/professionals/featured", async (_req, res) => {
  const featured = await db.select().from(professionalsTable)
    .where(eq(professionalsTable.isFeatured, true))
    .orderBy(professionalsTable.rating);
  res.json(featured.map(p => ({
    ...p,
    languages: p.languages ?? [],
    createdAt: p.createdAt.toISOString(),
  })));
});

router.get("/professionals/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: "Invalid id" });
  const [professional] = await db.select().from(professionalsTable).where(eq(professionalsTable.id, id));
  if (!professional) return res.status(404).json({ error: "Not found" });
  res.json({
    ...professional,
    languages: professional.languages ?? [],
    createdAt: professional.createdAt.toISOString(),
  });
});

router.post("/professionals", async (req, res) => {
  const { name, specialization, credentials, bio, phone, languages } = req.body;

  const [professional] = await db.insert(professionalsTable).values({
    name,
    specialization,
    credentials,
    bio,
    phone: phone || null,
    languages: languages || [],
    isFeatured: false,
  }).returning();

  res.status(201).json({
    ...professional,
    languages: professional.languages ?? [],
    createdAt: professional.createdAt.toISOString(),
  });
});

export default router;
