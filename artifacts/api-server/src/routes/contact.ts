import { Router } from "express";
import { db, contactMessagesTable } from "@workspace/db";
import { desc } from "drizzle-orm";
import { sendContactAck } from "../lib/email.js";

const router = Router();

router.post("/contact", async (req, res) => {
  const { name, email, phone, subject, message } = req.body;
  if (!name || !email || !message) return res.status(400).json({ error: "name, email, message required" });
  const [row] = await db.insert(contactMessagesTable).values({ name, email, phone: phone || null, subject: subject || null, message }).returning();
  res.status(201).json({ ...row, createdAt: row.createdAt.toISOString() });

  sendContactAck({ name, email, subject: subject || null, message }).catch(() => {});
});

router.get("/contact/messages", async (_req, res) => {
  const rows = await db.select().from(contactMessagesTable).orderBy(desc(contactMessagesTable.createdAt));
  res.json(rows.map(r => ({ ...r, createdAt: r.createdAt.toISOString() })));
});

export default router;
