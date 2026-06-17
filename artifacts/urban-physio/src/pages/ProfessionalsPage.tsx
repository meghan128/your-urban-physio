import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Search, Star, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useListProfessionals } from "@workspace/api-client-react";

const SPECIALIZATIONS = ["All", "Sports Physiotherapy", "Orthopaedic Physiotherapy", "Personal Training", "Massage Therapy", "Neurological Physiotherapy", "Women's Health Physiotherapy"];

const BRANDS = [
  {
    name: "Kinetic Physio",
    category: "Sports Physiotherapy Clinic",
    desc: "A sports-focused physio clinic serving Pune's athletes. Their team uses YUP's consultation rooms for overflow patient capacity on match days.",
    tag: "Physiotherapy",
    color: "border-teal-200 bg-teal-50",
    tagColor: "bg-teal-100 text-teal-700",
    initial: "K",
    initBg: "bg-teal-100 text-teal-600",
  },
  {
    name: "Agility Sports Science",
    category: "Athletic Performance Centre",
    desc: "Pune's premier sports science lab — their trainers run athlete conditioning, strength testing, and return-to-sport programs out of our gym studio.",
    tag: "Fitness",
    color: "border-amber-200 bg-amber-50",
    tagColor: "bg-amber-100 text-amber-700",
    initial: "A",
    initBg: "bg-amber-100 text-amber-600",
  },
  {
    name: "Sattva Wellness",
    category: "Holistic Therapy & Massage",
    desc: "A wellness brand specialising in Ayurvedic and therapeutic massage. Uses both of YUP's massage rooms for their weekly Pune client schedule.",
    tag: "Massage & Wellness",
    color: "border-purple-200 bg-purple-50",
    tagColor: "bg-purple-100 text-purple-700",
    initial: "S",
    initBg: "bg-purple-100 text-purple-600",
  },
  {
    name: "RehabFirst India",
    category: "Neurological Rehabilitation",
    desc: "A neurological rehab organisation running stroke recovery, cerebral palsy, and TBI rehabilitation programmes. Regular weekly block-bookings at YUP.",
    tag: "Physiotherapy",
    color: "border-teal-200 bg-teal-50",
    tagColor: "bg-teal-100 text-teal-700",
    initial: "R",
    initBg: "bg-teal-100 text-teal-600",
  },
  {
    name: "FitForce Pune",
    category: "Functional Fitness & HIIT",
    desc: "A functional fitness brand running certified HIIT, kettlebell, and mobility small-group sessions out of YUP's gym studio slots.",
    tag: "Fitness",
    color: "border-amber-200 bg-amber-50",
    tagColor: "bg-amber-100 text-amber-700",
    initial: "F",
    initBg: "bg-amber-100 text-amber-600",
  },
  {
    name: "MomCare Physio",
    category: "Women's Health & Pelvic Floor",
    desc: "Dedicated women's health physiotherapy for prenatal and postnatal care. Runs consultations and group education workshops from YUP's consultation rooms.",
    tag: "Physiotherapy",
    color: "border-rose-200 bg-rose-50",
    tagColor: "bg-rose-100 text-rose-700",
    initial: "M",
    initBg: "bg-rose-100 text-rose-600",
  },
];

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
const fadeUp = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } } };

export default function ProfessionalsPage() {
  const [search, setSearch] = useState("");
  const [spec, setSpec] = useState("All");

  const { data: professionals, isLoading } = useListProfessionals(
    spec !== "All" ? { specialization: spec } : undefined
  );

  const filtered = professionals
    ? professionals.filter((p) =>
        search === "" ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.specialization.toLowerCase().includes(search.toLowerCase())
      )
    : [];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="bg-foreground pt-24 pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">The Community</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Our Professionals</h1>
          <p className="text-white/60 max-w-xl text-lg">
            Independent physiotherapists, trainers, and therapists — and the brands that call Your Urban Physio home.
          </p>
        </div>
      </div>

      {/* Individual Professionals */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
            <Star size={16} className="text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">Independent Professionals</h2>
            <p className="text-sm text-muted-foreground">Verified physiotherapists, trainers, and therapists</p>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or specialization..."
              className="pl-9 h-8 text-sm"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-0.5">
            {SPECIALIZATIONS.map((s) => (
              <button
                key={s}
                onClick={() => setSpec(s)}
                className={`shrink-0 px-3 py-1 rounded-full text-xs font-medium transition-all ${
                  spec === s ? "bg-primary text-white" : "bg-muted text-muted-foreground hover:bg-muted/70"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-2xl p-6 border border-border space-y-3">
                <div className="flex gap-4">
                  <Skeleton className="w-14 h-14 rounded-xl" />
                  <div className="space-y-2 flex-1">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-3 w-24" />
                    <Skeleton className="h-3 w-16" />
                  </div>
                </div>
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-5/6" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground mb-16">No professionals found matching your criteria.</div>
        ) : (
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16"
          >
            {filtered.map((pro) => (
              <motion.div key={pro.id} variants={fadeUp}>
                <Link href={`/professionals/${pro.id}`}>
                  <div className="group bg-white rounded-2xl p-6 border border-border hover:shadow-md transition-all duration-300 cursor-pointer h-full flex flex-col">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 text-primary font-bold text-xl">
                        {pro.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-semibold text-foreground truncate">{pro.name}</h3>
                          {pro.isFeatured && (
                            <Badge className="shrink-0 text-[10px] bg-primary/10 text-primary border-0 px-2 py-0">Featured</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mt-0.5">{pro.specialization}</p>
                        <div className="flex items-center gap-1 mt-1">
                          <Star size={11} className="text-amber-400 fill-amber-400" />
                          <span className="text-xs font-medium text-foreground">{pro.rating.toFixed(1)}</span>
                          <span className="text-xs text-muted-foreground">· {pro.totalBookings} sessions</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground line-clamp-2 flex-1">{pro.bio}</p>

                    {pro.languages && pro.languages.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-3">
                        {pro.languages.map((l) => (
                          <span key={l} className="text-[10px] bg-muted text-muted-foreground px-2 py-0.5 rounded-full">{l}</span>
                        ))}
                      </div>
                    )}

                    <div className="mt-4 pt-4 border-t border-border flex items-center text-sm text-primary font-medium gap-1 group-hover:gap-2 transition-all">
                      View profile <ArrowRight size={14} />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Brands Section */}
      <div className="border-t border-border bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
              <Building2 size={16} className="text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">Clinics & Fitness Brands</h2>
              <p className="text-sm text-muted-foreground">Organisations and practices that operate from Your Urban Physio</p>
            </div>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {BRANDS.map((brand, i) => (
              <motion.div key={brand.name} custom={i} variants={fadeUp}>
                <div className={`rounded-2xl border p-6 h-full flex flex-col ${brand.color}`}>
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 font-bold text-lg ${brand.initBg}`}>
                      {brand.initial}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground">{brand.name}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">{brand.category}</p>
                      <span className={`inline-block mt-1.5 text-[10px] font-semibold px-2.5 py-0.5 rounded-full ${brand.tagColor}`}>
                        {brand.tag}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-foreground/75 leading-relaxed flex-1">{brand.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground mb-3">
              Running a clinic or fitness brand? <strong className="text-foreground">Block-book multiple slots</strong> at a discounted rate.
            </p>
            <Link href="/book">
              <Button className="gap-2">Enquire About Block Bookings <ArrowRight size={15} /></Button>
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
