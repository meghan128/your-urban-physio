import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, CheckCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const fadeUp = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } } };

const PERSONAS = [
  {
    icon: "🩺",
    title: "Physiotherapists",
    subtitle: "BPT / MPT / DPT",
    color: "border-teal-200 bg-teal-50",
    tagColor: "bg-teal-100 text-teal-700",
    primary: "hsl(186 75% 32%)",
    who: "Whether you've just graduated or run a busy independent practice, YUP gives you a fully-equipped clinical base without the overhead of a long-term lease.",
    useCases: [
      "Post-surgical and sports rehabilitation sessions",
      "Neurological rehab (stroke, cerebral palsy, Parkinson's)",
      "Orthopaedic assessments and manual therapy",
      "Dry needling, cupping, and taping",
      "Musculoskeletal and biomechanical assessments",
      "Occupational rehab and return-to-work programs",
    ],
    spaces: ["Consultation Rooms 1–3"],
    why: "Treatment tables, electrotherapy units (TENS, IFT, ultrasound), cupping supplies, orthotic panels, dry-needling kits — all ready to go.",
  },
  {
    icon: "🏋️",
    title: "Personal Trainers & Fitness Coaches",
    subtitle: "ACE / ACSM / NASM / CFT certified",
    color: "border-amber-200 bg-amber-50",
    tagColor: "bg-amber-100 text-amber-700",
    primary: "hsl(35 85% 50%)",
    who: "A professional fitness coach deserves a professional environment. Stop running sessions in car parks and client living rooms — bring clients to a proper studio.",
    useCases: [
      "One-on-one strength and conditioning sessions",
      "Functional training and mobility coaching",
      "Small-group bootcamp classes (up to 6 clients)",
      "Sports-specific performance programs",
      "Post-injury return-to-activity training",
      "Nutrition and wellness coaching support",
    ],
    spaces: ["Gym Studio — Slot A", "Gym Studio — Slot B"],
    why: "Commercial-grade racks, free weights, cable systems, cardio machines, TRX, kettlebells, and functional rigs — in a ventilated, mirrored studio.",
  },
  {
    icon: "🌿",
    title: "Massage Therapists & Bodywork Professionals",
    subtitle: "CIBTAC / CIDESCO / Ayurvedic / Sports massage",
    color: "border-purple-200 bg-purple-50",
    tagColor: "bg-purple-100 text-purple-700",
    primary: "hsl(270 60% 45%)",
    who: "Run your massage practice out of a serene, professionally equipped room. Our two dedicated massage rooms come with everything you need — just walk in and start.",
    useCases: [
      "Swedish, deep tissue, and sports massage",
      "Ayurvedic Abhyanga and Panchakarma treatments",
      "Lymphatic drainage and post-surgical massage",
      "Prenatal and postnatal massage",
      "Trigger point and myofascial release",
      "Hot stone, aromatherapy, and reflexology",
    ],
    spaces: ["Massage Room 1", "Massage Room 2"],
    why: "Hydraulic massage tables, heated couch rolls, massage oil (neutral & scented), warm towel cubby, privacy curtains, and tranquil ambient lighting.",
  },
];

const NOT_FOR = [
  "General public drop-in use (this is a professional workspace, not a gym membership)",
  "Non-certified fitness enthusiasts running classes without credentials",
  "Practitioners not registered with any governing body",
  "Medical or surgical procedures requiring a clinic licence",
  "Non-healthcare retail or commercial use",
];

const FAQ = [
  {
    q: "Do I need any registration to book?",
    a: "Yes — you'll need to complete a one-time professional verification with your Aadhaar, PAN, and degree/diploma certificate. This keeps the facility professional and credible for everyone.",
  },
  {
    q: "What if I'm newly graduated and don't have a licence yet?",
    a: "Your BPT / MPT degree certificate is sufficient for consultation room access. A state council registration or IPA/IAP membership isn't mandatory but is encouraged.",
  },
  {
    q: "Can I bring my own equipment?",
    a: "Yes — you're welcome to bring specialised tools or devices. We just ask that you remove them at the end of each session and keep the room ready for the next user.",
  },
  {
    q: "Can I run group sessions?",
    a: "In the gym studio, yes — up to 6 clients per slot. Consultation and massage rooms are designed for one-on-one sessions only.",
  },
  {
    q: "I'm an international-trained physio. Can I use the facility?",
    a: "Yes, with recognition from the Rehabilitation Council of India (RCI) or equivalent documentation from your home country. Contact us and we'll verify your credentials.",
  },
];

export default function ForYouPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <div className="bg-foreground pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Is This For You?</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-5 leading-tight">
            Built for healthcare professionals.<br className="hidden sm:block" />
            <span className="text-primary">Not the general public.</span>
          </h1>
          <p className="text-white/60 max-w-2xl text-lg leading-relaxed">
            Your Urban Physio is a shared professional workspace — a marketplace where qualified physiotherapists, fitness trainers, and massage therapists rent clinical and fitness spaces by the hour, day, or month.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link href="/book"><Button className="gap-2">Book a Space <ArrowRight size={15} /></Button></Link>
            <Link href="/facilities"><Button variant="outline" className="gap-2 border-white/30 text-white hover:bg-white/10 bg-transparent">View Facilities</Button></Link>
          </div>
        </div>
      </div>

      {/* Three personas */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Who We Serve</p>
          <h2 className="text-4xl font-bold text-foreground">Three professions. Seven positions.</h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
            Every space at Your Urban Physio is designed around the specific needs of one of these three professional groups.
          </p>
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="space-y-12"
        >
          {PERSONAS.map((persona, i) => (
            <motion.div
              key={persona.title}
              variants={fadeUp}
              className={`rounded-2xl border p-8 ${persona.color}`}
            >
              <div className="flex flex-col lg:flex-row gap-8">
                {/* Left */}
                <div className="lg:w-2/5">
                  <div className="text-5xl mb-4">{persona.icon}</div>
                  <h3 className="text-2xl font-bold text-foreground mb-1">{persona.title}</h3>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${persona.tagColor}`}>{persona.subtitle}</span>
                  <p className="text-sm text-foreground/75 leading-relaxed mt-4">{persona.who}</p>

                  <div className="mt-5 bg-white/60 rounded-xl p-4">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Space(s) for you</p>
                    {persona.spaces.map((s) => (
                      <div key={s} className="flex items-center gap-2 text-sm font-medium text-foreground">
                        <CheckCircle size={13} className="text-primary shrink-0" />
                        {s}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right */}
                <div className="lg:w-3/5">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">Common use cases</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                    {persona.useCases.map((u) => (
                      <div key={u} className="flex items-start gap-2 text-sm text-foreground/80">
                        <CheckCircle size={13} className="text-primary shrink-0 mt-0.5" />
                        {u}
                      </div>
                    ))}
                  </div>

                  <div className="bg-white/60 rounded-xl p-4">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">What's already set up for you</p>
                    <p className="text-sm text-foreground/80 leading-relaxed">{persona.why}</p>
                  </div>

                  <Link href="/book" className="inline-block mt-5">
                    <Button size="sm" className="gap-2">Book as a {persona.title.split(" ")[0]} <ArrowRight size={14} /></Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Who it's NOT for */}
      <section className="bg-muted/40 border-t border-b border-border py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-foreground">Who this is NOT for</h2>
            <p className="text-muted-foreground mt-2 text-sm">Keeping this a professional environment benefits every qualified member of our community.</p>
          </div>
          <div className="space-y-2">
            {NOT_FOR.map((item) => (
              <div key={item} className="flex items-start gap-3 bg-white rounded-xl px-4 py-3 border border-border">
                <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center shrink-0 mt-0.5">
                  <X size={11} className="text-red-500" />
                </div>
                <p className="text-sm text-foreground/80">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-foreground text-center mb-10">Common questions</h2>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="space-y-4"
          >
            {FAQ.map((faq, i) => (
              <motion.div key={i} variants={fadeUp} className="bg-white rounded-xl border border-border p-5">
                <h3 className="font-semibold text-foreground mb-2 text-sm">{faq.q}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold text-white mb-3">You're a professional. You deserve a professional space.</h2>
            <p className="text-white/80 mb-6">Register once, book any time. FC Road, Pune — 7 am to 9 pm, 7 days a week.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/book">
                <Button className="bg-white text-primary hover:bg-white/90 gap-2 shadow-md">Book Your Space <ArrowRight size={15} /></Button>
              </Link>
              <Link href="/facilities">
                <Button variant="outline" className="border-white/40 text-white hover:bg-white/10 bg-transparent">Browse Facilities</Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
