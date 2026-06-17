import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.07, duration: 0.45, ease: "easeOut" } }),
};

interface Testimonial { id: number; name: string; role: string; content: string; rating: number; imageUrl?: string; }

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(i => (
        <Star key={i} size={13} className={i <= Math.round(rating) ? "fill-amber-400 text-amber-400" : "text-muted-foreground"} />
      ))}
    </div>
  );
}

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", role: "", content: "", rating: "5" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    fetch(`${BASE}/api/testimonials`)
      .then(r => r.json())
      .then(data => { setTestimonials(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch(`${BASE}/api/testimonials`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, rating: Number(form.rating) }),
      });
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/8 to-background pt-28 pb-14 text-center">
        <motion.div initial="hidden" animate="show" variants={fadeUp} className="max-w-2xl mx-auto px-4">
          <span className="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5">
            <Star size={12} className="fill-amber-500 text-amber-500" /> Real Reviews
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground mb-4">What Professionals Say</h1>
          <p className="text-muted-foreground text-lg">Hear from the physiotherapists, trainers, and wellness practitioners who call Your Urban Physio their professional home.</p>
        </motion.div>
      </section>

      {/* Stats row */}
      <div className="bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 py-5 grid grid-cols-3 gap-4 text-center">
          {[
            { value: "4.9", label: "Average Rating" },
            { value: "200+", label: "Professionals" },
            { value: "98%", label: "Would Recommend" },
          ].map(({ value, label }) => (
            <div key={label}>
              <div className="text-2xl font-extrabold">{value}</div>
              <div className="text-white/70 text-xs mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials grid */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6">
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-52 rounded-2xl" />)}
          </div>
        ) : testimonials.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <Quote size={40} className="mx-auto mb-4 opacity-30" />
            <p>No testimonials yet. Be the first to share your experience!</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={t.id} custom={i} initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
                className="bg-white rounded-2xl border border-border p-6 flex flex-col"
              >
                <Quote size={20} className="text-primary/30 mb-3" />
                <p className="text-sm text-foreground leading-relaxed flex-1 mb-4">"{t.content}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm shrink-0">
                    {t.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-foreground truncate">{t.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{t.role}</p>
                  </div>
                  <StarRating rating={t.rating} />
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* Submit your review */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          {!showForm ? (
            <div className="text-center">
              <h2 className="text-2xl font-bold text-foreground mb-3">Share Your Experience</h2>
              <p className="text-muted-foreground mb-6">Have you used our facilities? We'd love to hear from you.</p>
              <Button onClick={() => setShowForm(true)}>Write a Review</Button>
            </div>
          ) : submitted ? (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="bg-primary/5 border border-primary/20 rounded-2xl p-10 text-center">
              <div className="text-4xl mb-3">🙏</div>
              <h3 className="text-xl font-bold text-foreground mb-2">Thank you!</h3>
              <p className="text-muted-foreground">Your review will appear after approval. We appreciate your feedback!</p>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border border-border p-8">
              <h2 className="text-xl font-bold text-foreground mb-6">Write a Review</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="t-name">Your Name *</Label>
                    <Input id="t-name" name="name" value={form.name} onChange={handleChange} placeholder="Dr. Anita Sharma" required />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="t-role">Your Role *</Label>
                    <Input id="t-role" name="role" value={form.role} onChange={handleChange} placeholder="Physiotherapist, Trainer…" required />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label>Rating</Label>
                  <div className="flex gap-2">
                    {[1,2,3,4,5].map(v => (
                      <button key={v} type="button" onClick={() => setForm(f => ({ ...f, rating: String(v) }))}
                        className={`w-10 h-10 rounded-lg border text-lg transition-all ${Number(form.rating) >= v ? "bg-amber-50 border-amber-300 text-amber-500" : "border-border text-muted-foreground"}`}
                      >★</button>
                    ))}
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="t-content">Your Review *</Label>
                  <Textarea id="t-content" name="content" value={form.content} onChange={handleChange} rows={4} placeholder="Share your honest experience…" className="resize-none" required />
                </div>
                <div className="flex gap-3">
                  <Button type="submit" disabled={submitting}>{submitting ? "Submitting…" : "Submit Review"}</Button>
                  <Button type="button" variant="ghost" onClick={() => setShowForm(false)}>Cancel</Button>
                </div>
              </form>
            </motion.div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
