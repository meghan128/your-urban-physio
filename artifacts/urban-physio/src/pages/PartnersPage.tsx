import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
const fadeUp = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } } };

const PARTNERS = [
  {
    category: "Physiotherapy Equipment",
    emoji: "🏥",
    color: "bg-teal-50 border-teal-200",
    iconColor: "text-teal-600",
    partners: [
      {
        name: "Niramai Health Analytix",
        role: "Assessment & screening technology",
        desc: "Provides thermal imaging and AI-driven musculoskeletal screening tools used in our consultation rooms.",
        tags: ["Assessment", "AI-Powered"],
      },
      {
        name: "Equinox Medical",
        role: "Electrotherapy & modality units",
        desc: "Supplier of TENS units, ultrasound therapy machines, IFT machines, and shortwave diathermy equipment.",
        tags: ["Electrotherapy", "Ultrasound", "IFT"],
      },
      {
        name: "Medisys Health Products",
        role: "Treatment tables & plinths",
        desc: "All our hydraulic and electric treatment tables are sourced from Medisys — built for high-throughput clinical environments.",
        tags: ["Treatment Tables", "Plinths"],
      },
    ],
  },
  {
    category: "Gym & Fitness Equipment",
    emoji: "🏋️",
    color: "bg-amber-50 border-amber-200",
    iconColor: "text-amber-600",
    partners: [
      {
        name: "Vesta Fitness",
        role: "Strength & functional training equipment",
        desc: "Our gym studio's strength racks, free weights, and functional training rigs are supplied and maintained by Vesta Fitness, Pune.",
        tags: ["Racks", "Free Weights", "Functional"],
      },
      {
        name: "Impulse India",
        role: "Cardio & resistance machines",
        desc: "Cardio machines and resistance cable systems in the gym studio come from Impulse's commercial-grade fitness line.",
        tags: ["Cardio", "Resistance", "Commercial-grade"],
      },
      {
        name: "AtherSport",
        role: "Rehabilitation & Pilates accessories",
        desc: "Resistance bands, balance boards, stability balls, foam rollers and Pilates props are sourced from AtherSport.",
        tags: ["Rehab", "Pilates", "Accessories"],
      },
    ],
  },
  {
    category: "Consumables & Clinical Supplies",
    emoji: "🧴",
    color: "bg-blue-50 border-blue-200",
    iconColor: "text-blue-600",
    partners: [
      {
        name: "Surgitech India",
        role: "Disposables & hygiene products",
        desc: "Single-use couch rolls, gloves, drapes, and PPE are supplied by Surgitech — restocked weekly across all rooms.",
        tags: ["Disposables", "Hygiene", "PPE"],
      },
      {
        name: "PhysioCo Supplies",
        role: "Massage oils, lotions & wax",
        desc: "Neutral massage oil, deep tissue creams, paraffin wax, and speciality sport liniments for our massage rooms.",
        tags: ["Massage Oils", "Creams", "Wax"],
      },
      {
        name: "Dr. Ortho India",
        role: "Taping & strapping supplies",
        desc: "Kinesiotape, rigid strapping tape, cohesive bandages, pre-wrap foam, and cupping sets — all sourced from Dr. Ortho India.",
        tags: ["Kinesiotape", "Strapping", "Cupping"],
      },
    ],
  },
  {
    category: "Orthotics & Bracing",
    emoji: "🦵",
    color: "bg-purple-50 border-purple-200",
    iconColor: "text-purple-600",
    partners: [
      {
        name: "Orthocare India",
        role: "Off-the-shelf orthotic devices",
        desc: "A curated range of prefabricated foot orthotics, knee braces, wrist splints, and lumbar supports available for patient supply.",
        tags: ["Foot Orthotics", "Knee Braces", "Splints"],
      },
      {
        name: "Tynor Orthotics",
        role: "Compression & immobilisation",
        desc: "Tynor's complete compression garments, immobilisation collars, and post-op walking aids are stocked on-site.",
        tags: ["Compression", "Immobilisation", "Post-op"],
      },
      {
        name: "Comfeez Medical",
        role: "Custom insole solutions",
        desc: "Gait analysis and custom foam-moulded insole panels available on-request for professionals treating biomechanical conditions.",
        tags: ["Custom", "Gait Analysis", "Insoles"],
      },
    ],
  },
  {
    category: "Technology & Software",
    emoji: "💻",
    color: "bg-indigo-50 border-indigo-200",
    iconColor: "text-indigo-600",
    partners: [
      {
        name: "Practo Health",
        role: "EMR & patient management",
        desc: "Professionals at YUP can connect their Practo accounts to maintain seamless digital patient records across sessions.",
        tags: ["EMR", "Patient Records", "Integration"],
      },
      {
        name: "Clinicspots",
        role: "Appointment & billing platform",
        desc: "Clinicspots powers appointment-to-invoice workflows for professionals who operate their own patient-facing clinic within YUP.",
        tags: ["Appointments", "Billing", "Digital"],
      },
    ],
  },
];

const CERTIFICATIONS = [
  "ISO 9001:2015 certified supply chain",
  "All equipment BIS / CE certified",
  "Consumables batch-tested before delivery",
  "Monthly maintenance audits",
  "On-site stock managed by trained coordinator",
];

export default function PartnersPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="bg-foreground pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Our Ecosystem</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Trusted Partners</h1>
          <p className="text-white/60 max-w-2xl text-lg leading-relaxed">
            Every piece of equipment in our facility, every consumable on the shelf, and every orthotic on the panel has been deliberately chosen from India's most credible clinical and fitness suppliers.
          </p>
        </div>
      </div>

      {/* Quality Promise */}
      <div className="bg-primary/5 border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {CERTIFICATIONS.map((c) => (
              <div key={c} className="flex items-center gap-2 text-sm text-foreground/80">
                <CheckCircle size={14} className="text-primary shrink-0" />
                {c}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 space-y-16">
        {PARTNERS.map((section, si) => (
          <motion.div
            key={section.category}
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-8">
              <div className={`w-12 h-12 rounded-xl border flex items-center justify-center text-2xl ${section.color}`}>
                {section.emoji}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">{section.category}</h2>
                <p className="text-sm text-muted-foreground">{section.partners.length} partners in this category</p>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {section.partners.map((partner, pi) => (
                <motion.div
                  key={partner.name}
                  custom={pi}
                  variants={fadeUp}
                  className={`rounded-2xl border p-6 ${section.color}`}
                >
                  <div className="mb-4">
                    <h3 className={`font-bold text-base ${section.iconColor}`}>{partner.name}</h3>
                    <p className="text-xs text-muted-foreground font-medium mt-0.5">{partner.role}</p>
                  </div>
                  <p className="text-sm text-foreground/80 leading-relaxed mb-4">{partner.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {partner.tags.map((t) => (
                      <span key={t} className="text-[10px] bg-white/60 text-foreground/70 px-2 py-0.5 rounded-full font-medium">{t}</span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Become a partner CTA */}
      <section className="bg-muted/40 border-t border-border py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-bold text-foreground mb-3">Want to supply Your Urban Physio?</h2>
            <p className="text-muted-foreground mb-6">
              We're always looking for quality suppliers for consumables, equipment, and technology. If your products meet our clinical and quality standards, get in touch.
            </p>
            <Link href="/facilities">
              <Button className="gap-2">Explore the Facility <ArrowRight size={15} /></Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
