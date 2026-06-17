import { motion } from "framer-motion";
import { Heart, Target, Users, MapPin, Award, Clock, Building2, Stethoscope } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" } }),
};

const TEAM = [
  { name: "Dr. Priya Kulkarni", role: "Founder & Head Physiotherapist", credentials: "BPT, MPT (Sports)", bio: "15+ years of clinical experience across sports rehab and neurological conditions." },
  { name: "Rahul Deshmukh", role: "Facility Manager", credentials: "MBA (Healthcare Mgmt)", bio: "Oversees day-to-day operations and ensures a seamless experience for all professionals." },
  { name: "Dr. Sneha Joshi", role: "Wellness Consultant", credentials: "BAMS, Certified Yoga Therapist", bio: "Bridges traditional wellness with modern physiotherapy for holistic patient care." },
  { name: "Akash Mehta", role: "Technology & Bookings", credentials: "B.Tech (IT)", bio: "Manages the platform, online bookings, and digital presence for Your Urban Physio." },
];

const MILESTONES = [
  { year: "2019", label: "Founded", desc: "Started as a single consultation room in FC Road" },
  { year: "2021", label: "Expanded", desc: "Added gym studio and massage rooms; welcomed 50+ professionals" },
  { year: "2023", label: "Platform Launch", desc: "Launched online booking for seamless slot management" },
  { year: "2024", label: "Growing", desc: "200+ registered professionals, 2,000+ monthly sessions" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-sand-100 pt-28 pb-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/3 rounded-full blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative">
          <motion.div initial="hidden" animate="show" variants={fadeUp}>
            <span className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
              <Heart size={13} /> Our Story
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground leading-tight mb-5">
              Where Healthcare<br className="hidden sm:block" /> Professionals Thrive
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Your Urban Physio is Pune's premier co-working space designed exclusively for healthcare and wellness professionals — physiotherapists, trainers, and massage therapists who want a professional setup without the overhead of running their own clinic.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              icon: Target,
              label: "Our Vision",
              text: "To create an ecosystem where qualified healthcare professionals can practice independently, grow their brand, and deliver exceptional care — without the burden of infrastructure costs or administrative overhead.",
              bg: "bg-primary/5",
              border: "border-primary/15",
              iconBg: "bg-primary/10 text-primary",
            },
            {
              icon: Heart,
              label: "Our Mission",
              text: "To provide world-class, fully-equipped clinical and wellness spaces on flexible booking terms, fostering a community of trusted professionals who share knowledge, clients, and a commitment to holistic health.",
              bg: "bg-amber-50",
              border: "border-amber-200",
              iconBg: "bg-amber-100 text-amber-700",
            },
          ].map(({ icon: Icon, label, text, bg, border, iconBg }, i) => (
            <motion.div
              key={label}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              className={`rounded-2xl border p-8 ${bg} ${border}`}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${iconBg}`}>
                <Icon size={22} />
              </div>
              <h2 className="text-xl font-bold text-foreground mb-3">{label}</h2>
              <p className="text-muted-foreground leading-relaxed">{text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Facility */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="text-center mb-12">
            <span className="text-xs font-semibold text-primary uppercase tracking-widest">The Space</span>
            <h2 className="text-3xl font-bold text-foreground mt-2">State-of-the-Art Facilities</h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">Located at FC Road, Pune — one of the city's most accessible and vibrant neighbourhoods.</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Stethoscope, title: "Consultation Rooms", desc: "5 private, soundproofed rooms with exam tables, wall-mounted anatomy charts, and patient seating. ₹300/hr.", count: "5 Rooms" },
              { icon: Building2, title: "Gym Studio", desc: "1,200 sq ft open floor with resistance equipment, rehabilitation tools, mirrors, and rubber flooring. ₹250/hr.", count: "1 Studio" },
              { icon: Heart, title: "Massage Rooms", desc: "2 serene rooms with hydraulic tables, dim lighting, aromatherapy, and in-room wash basins. ₹250/hr.", count: "2 Rooms" },
              { icon: Users, title: "Common Lounge", desc: "Wi-Fi, tea/coffee station, printed stationery, and lockers. Complementary with every booking.", count: "Free" },
            ].map(({ icon: Icon, title, desc, count }, i) => (
              <motion.div key={title} custom={i} initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="bg-white rounded-2xl border border-border p-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <Icon size={18} />
                </div>
                <div className="text-xs font-bold text-primary mb-1">{count}</div>
                <h3 className="font-semibold text-foreground mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="text-center mb-12">
          <span className="text-xs font-semibold text-primary uppercase tracking-widest">Journey</span>
          <h2 className="text-3xl font-bold text-foreground mt-2">Our Milestones</h2>
        </motion.div>
        <div className="relative">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-px" />
          <div className="space-y-8">
            {MILESTONES.map(({ year, label, desc }, i) => (
              <motion.div key={year} custom={i} initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
                className={`flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                  <div className="bg-white rounded-xl border border-border p-5">
                    <p className="font-bold text-foreground">{label}</p>
                    <p className="text-sm text-muted-foreground mt-1">{desc}</p>
                  </div>
                </div>
                <div className="hidden md:flex w-12 h-12 rounded-full bg-primary text-white text-sm font-bold items-center justify-center shrink-0 z-10">
                  {year.slice(2)}
                </div>
                <div className="flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-muted/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="text-center mb-12">
            <span className="text-xs font-semibold text-primary uppercase tracking-widest">The People</span>
            <h2 className="text-3xl font-bold text-foreground mt-2">Meet the Team</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map(({ name, role, credentials, bio }, i) => (
              <motion.div key={name} custom={i} initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
                className="bg-white rounded-2xl border border-border p-6 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                </div>
                <h3 className="font-semibold text-foreground text-sm">{name}</h3>
                <p className="text-xs text-primary font-medium mt-0.5">{role}</p>
                <p className="text-xs text-muted-foreground mt-0.5 mb-3">{credentials}</p>
                <p className="text-xs text-muted-foreground leading-relaxed">{bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-20 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
            <span className="text-xs font-semibold text-primary uppercase tracking-widest">Find Us</span>
            <h2 className="text-3xl font-bold text-foreground mt-2 mb-6">Right in the Heart of Pune</h2>
            <div className="space-y-4">
              {[
                { icon: MapPin, label: "Address", value: "FC Road, Shivajinagar, Pune – 411005, Maharashtra" },
                { icon: Clock, label: "Hours", value: "Monday – Saturday: 7:00 AM – 9:00 PM\nSunday: 9:00 AM – 5:00 PM" },
                { icon: Award, label: "Landmark", value: "Near Fergusson College Gate, 5 min from Deccan Gymkhana" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex gap-4">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <Icon size={16} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">{label}</p>
                    <p className="text-sm text-foreground mt-0.5 whitespace-pre-line">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="rounded-2xl overflow-hidden border border-border h-72 md:h-80">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.0!2d73.8412!3d18.5196!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c1b0b8b8b8b8%3A0x8b8b8b8b8b8b8b8b!2sFC%20Road%2C%20Shivajinagar%2C%20Pune!5e0!3m2!1sen!2sin!4v1699999999999"
              width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Your Urban Physio Location"
            />
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
