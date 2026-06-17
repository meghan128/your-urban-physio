import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Calendar, TrendingUp, Star, MapPin, CheckCircle, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  useGetOverviewStats,
  useGetFeaturedProfessionals,
  useListFacilities,
} from "@workspace/api-client-react";
import { useState, useEffect } from "react";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

interface Testimonial { id: number; name: string; role: string; content: string; rating: number; }
function useTestimonials() {
  const [data, setData] = useState<Testimonial[]>([]);
  useEffect(() => {
    fetch(`${BASE}/api/testimonials`).then(r => r.json()).then(setData).catch(() => {});
  }, []);
  return data;
}

const facilityTypeLabel: Record<string, string> = {
  consultation_room: "Consultation Room",
  gym_studio: "Gym Studio",
  massage_room: "Massage Room",
};

const facilityTypeColor: Record<string, string> = {
  consultation_room: "bg-teal-50 text-teal-700 border-teal-200",
  gym_studio: "bg-amber-50 text-amber-700 border-amber-200",
  massage_room: "bg-purple-50 text-purple-700 border-purple-200",
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" } }),
};

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };

export default function HomePage() {
  const { data: stats } = useGetOverviewStats();
  const { data: featured } = useGetFeaturedProfessionals();
  const { data: facilities } = useListFacilities();
  const testimonials = useTestimonials();

  const uniqueFacilities = facilities
    ? [
        facilities.find((f) => f.type === "consultation_room"),
        facilities.find((f) => f.type === "gym_studio"),
        facilities.find((f) => f.type === "massage_room"),
      ].filter(Boolean)
    : [];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-foreground">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-foreground/95 to-foreground" />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, hsl(186 75% 32%) 0%, transparent 50%),
                              radial-gradient(circle at 80% 20%, hsl(40 40% 70%) 0%, transparent 40%)`,
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16">
          <div className="max-w-3xl">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <div className="inline-flex items-center gap-2 bg-white/10 text-white/80 rounded-full px-4 py-1.5 text-sm mb-6 border border-white/20">
                <MapPin size={13} className="text-primary" />
                FC Road, Pune — Now Open
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl sm:text-6xl font-bold text-white leading-tight tracking-tight mb-6"
            >
              Your clinic,
              <br />
              <span className="text-primary">by the hour.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white/70 text-lg leading-relaxed mb-8 max-w-xl"
            >
              A fully-equipped clinical and fitness facility for independent physiotherapists, trainers, and therapists. No lease. No deposit. Just professional space, available when you need it.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <Link href="/book">
                <Button size="lg" className="gap-2 bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/30">
                  Book a Space <ArrowRight size={16} />
                </Button>
              </Link>
              <Link href="/facilities">
                <Button size="lg" variant="outline" className="gap-2 border-white/30 text-white hover:bg-white/10 hover:text-white bg-transparent">
                  View All Facilities
                </Button>
              </Link>
            </motion.div>

            {/* Live Stats */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
              {[
                { label: "Facilities", value: stats ? String(stats.totalFacilities) : "7" },
                { label: "Hours/Day", value: "14+" },
                { label: "Professionals", value: stats ? String(stats.totalProfessionals) : "—" },
                { label: "Open 7 Days", value: "Yes" },
              ].map((s) => (
                <div key={s.label} className="bg-white/8 border border-white/12 rounded-xl p-4">
                  <div className="text-2xl font-bold text-white">{s.value}</div>
                  <div className="text-sm text-white/50 mt-0.5">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-muted/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-14"
          >
            <motion.p variants={fadeUp} className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">How It Works</motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl font-bold text-foreground">Professional space. Zero overhead.</motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground mt-3 max-w-xl mx-auto">
              Turn a fixed clinic cost into a simple, flexible variable expense.
            </motion.p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              {
                icon: Calendar,
                title: "Pick your space & time",
                desc: "Browse consultation rooms, the gym studio, or massage rooms. Choose hourly, daily, or a long-term tenure that works for your practice.",
              },
              {
                icon: CheckCircle,
                title: "Confirm & pay online",
                desc: "Instant booking confirmation. Pay securely by UPI, card, or net banking. GST-compliant invoices generated automatically.",
              },
              {
                icon: Clock,
                title: "Walk in and work",
                desc: "Show up to a fully-equipped, clean space. The facility, tools, and equipment are all set up — just bring your expertise.",
              },
            ].map((step, i) => (
              <motion.div
                key={step.title}
                custom={i}
                variants={fadeUp}
                className="bg-white rounded-2xl p-8 border border-border shadow-sm"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  <step.icon size={20} className="text-primary" />
                </div>
                <div className="text-xs font-bold text-primary/60 uppercase tracking-widest mb-2">Step {i + 1}</div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Facilities Highlight */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-2">The Spaces</p>
              <h2 className="text-4xl font-bold text-foreground">Seven positions under one roof</h2>
            </div>
            <Link href="/facilities">
              <Button variant="outline" className="gap-2 shrink-0">Browse All <ArrowRight size={15} /></Button>
            </Link>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {uniqueFacilities.length > 0
              ? uniqueFacilities.map((facility, i) => (
                  <motion.div key={facility!.id} custom={i} variants={fadeUp}>
                    <Link href={`/facilities/${facility!.id}`}>
                      <div className="group bg-white rounded-2xl overflow-hidden border border-border hover:shadow-lg transition-all duration-300 cursor-pointer">
                        <div className="h-48 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center relative overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent group-hover:from-black/30 transition-all" />
                          <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                              {facility!.type === "gym_studio" ? (
                                <path d="M6 4v16M18 4v16M2 9h20M2 15h20" />
                              ) : facility!.type === "massage_room" ? (
                                <path d="M20 7.5v9M4 7.5v9M2 9.5l2-2 2 2M18 9.5l2-2 2 2M7 12h10" />
                              ) : (
                                <path d="M8 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V4a2 2 0 00-2-2h-2M8 2a2 2 0 012-2h4a2 2 0 012 2M8 2h8" />
                              )}
                            </svg>
                          </div>
                        </div>
                        <div className="p-5">
                          <div className="flex items-center justify-between mb-2">
                            <Badge variant="outline" className={`text-xs border ${facilityTypeColor[facility!.type]}`}>
                              {facilityTypeLabel[facility!.type]}
                            </Badge>
                            <span className="text-sm font-bold text-primary">₹{facility!.pricePerHour}/hr</span>
                          </div>
                          <h3 className="font-semibold text-foreground mb-1">{facility!.name}</h3>
                          <p className="text-sm text-muted-foreground line-clamp-2">{facility!.description}</p>
                          <div className="mt-4 flex items-center text-sm text-primary font-medium gap-1 group-hover:gap-2 transition-all">
                            View & Book <ArrowRight size={14} />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))
              : Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="rounded-2xl overflow-hidden border border-border">
                    <Skeleton className="h-48 w-full rounded-none" />
                    <div className="p-5 space-y-2">
                      <Skeleton className="h-4 w-24" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-3/4" />
                    </div>
                  </div>
                ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="py-24 bg-muted/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Pricing</p>
            <h2 className="text-4xl font-bold text-foreground">Rent exactly as long as you need</h2>
            <p className="text-muted-foreground mt-3 max-w-md mx-auto">No deposit. No long-term commitment unless you want one.</p>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
          >
            {[
              {
                icon: Clock,
                tenure: "Hourly",
                desc: "Book a single slot. Pay only for the time you use.",
                price: "From ₹250/hr",
                highlight: false,
              },
              {
                icon: Calendar,
                tenure: "Daily",
                desc: "Full-day access to a room or studio. Ideal for intensive sessions.",
                price: "From ₹1,750/day",
                highlight: true,
              },
              {
                icon: TrendingUp,
                tenure: "Long-term",
                desc: "Weekly, monthly, or annual tenures for a stable professional base.",
                price: "Custom rates",
                highlight: false,
              },
            ].map((tier, i) => (
              <motion.div
                key={tier.tenure}
                custom={i}
                variants={fadeUp}
                className={`rounded-2xl p-8 border ${
                  tier.highlight
                    ? "bg-primary text-white border-primary shadow-xl shadow-primary/25"
                    : "bg-white border-border"
                }`}
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-5 ${tier.highlight ? "bg-white/20" : "bg-primary/10"}`}>
                  <tier.icon size={20} className={tier.highlight ? "text-white" : "text-primary"} />
                </div>
                <h3 className={`text-xl font-bold mb-2 ${tier.highlight ? "text-white" : "text-foreground"}`}>{tier.tenure}</h3>
                <p className={`text-sm leading-relaxed mb-5 ${tier.highlight ? "text-white/80" : "text-muted-foreground"}`}>{tier.desc}</p>
                <div className={`text-lg font-bold ${tier.highlight ? "text-white" : "text-primary"}`}>{tier.price}</div>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-10">
            <Link href="/book">
              <Button size="lg" className="gap-2">Book Now <ArrowRight size={16} /></Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Professionals */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-2">The Community</p>
              <h2 className="text-4xl font-bold text-foreground">Professionals at Your Urban Physio</h2>
            </div>
            <Link href="/professionals">
              <Button variant="outline" className="gap-2 shrink-0">All Professionals <ArrowRight size={15} /></Button>
            </Link>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {featured && featured.length > 0
              ? featured.slice(0, 3).map((pro, i) => (
                  <motion.div key={pro.id} custom={i} variants={fadeUp}>
                    <Link href={`/professionals/${pro.id}`}>
                      <div className="group bg-white rounded-2xl p-6 border border-border hover:shadow-md transition-all duration-300 cursor-pointer">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 text-primary font-bold text-lg">
                            {pro.name.charAt(0)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-foreground truncate">{pro.name}</h3>
                            <p className="text-sm text-muted-foreground">{pro.specialization}</p>
                            <div className="flex items-center gap-1 mt-1">
                              <Star size={12} className="text-amber-400 fill-amber-400" />
                              <span className="text-xs font-medium text-foreground">{pro.rating}</span>
                              <span className="text-xs text-muted-foreground ml-1">· {pro.totalBookings} sessions</span>
                            </div>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mt-4 line-clamp-2">{pro.bio}</p>
                        <div className="mt-4 flex items-center text-sm text-primary font-medium gap-1 group-hover:gap-2 transition-all">
                          View profile <ArrowRight size={14} />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))
              : Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="rounded-2xl p-6 border border-border space-y-3">
                    <div className="flex gap-4">
                      <Skeleton className="w-12 h-12 rounded-xl" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-3 w-24" />
                      </div>
                    </div>
                    <Skeleton className="h-3 w-full" />
                    <Skeleton className="h-3 w-3/4" />
                  </div>
                ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="py-20 bg-muted/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-12">
              <span className="text-xs font-semibold text-primary uppercase tracking-widest">Real Reviews</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-2">What Professionals Say</h2>
              <div className="flex items-center justify-center gap-1 mt-3">
                {[1,2,3,4,5].map(i => <Star key={i} size={16} className="fill-amber-400 text-amber-400" />)}
                <span className="text-sm text-muted-foreground ml-2">4.9 · 200+ professionals</span>
              </div>
            </motion.div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {testimonials.slice(0, 6).map((t, i) => (
                <motion.div key={t.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07, duration: 0.45 }}
                  className="bg-white rounded-2xl border border-border p-6 flex flex-col"
                >
                  <Quote size={18} className="text-primary/25 mb-3" />
                  <p className="text-sm text-foreground/80 leading-relaxed flex-1 mb-4">"{t.content}"</p>
                  <div className="flex items-center gap-3 pt-3 border-t border-border">
                    <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm shrink-0">{t.name.charAt(0)}</div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-foreground truncate">{t.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{t.role}</p>
                    </div>
                    <div className="flex gap-0.5">{[1,2,3,4,5].map(s => <Star key={s} size={11} className={s <= t.rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground"} />)}</div>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="text-center mt-10">
              <Link href="/testimonials"><Button variant="outline" className="gap-2">See All Reviews <ArrowRight size={14} /></Button></Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl font-bold text-white mb-4">Ready to practise without the overhead?</h2>
            <p className="text-white/80 mb-8 text-lg">Seven positions. 14 hours a day. FC Road, Pune. Your space is waiting.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/book">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90 gap-2 shadow-lg">
                  Book a Space <ArrowRight size={16} />
                </Button>
              </Link>
              <Link href="/facilities">
                <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10 bg-transparent">
                  Explore Facilities
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
