import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useListFacilities } from "@workspace/api-client-react";

const TYPES = [
  { key: "all", label: "All Spaces" },
  { key: "consultation_room", label: "Consultation Rooms" },
  { key: "gym_studio", label: "Gym Studio" },
  { key: "massage_room", label: "Massage Rooms" },
];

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

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
const fadeUp = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } } };

export default function FacilitiesPage() {
  const [activeType, setActiveType] = useState("all");
  const { data: facilities, isLoading } = useListFacilities();

  const filtered = facilities
    ? activeType === "all" ? facilities : facilities.filter((f) => f.type === activeType)
    : [];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <div className="bg-foreground pt-24 pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">The Spaces</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">All Facilities</h1>
          <p className="text-white/60 max-w-xl text-lg">
            Seven revenue-earning positions under one roof. Rent any space, any combination, for any duration.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="sticky top-16 z-40 bg-white/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-2 overflow-x-auto">
          <Filter size={14} className="text-muted-foreground shrink-0" />
          {TYPES.map((t) => (
            <button
              key={t.key}
              onClick={() => setActiveType(t.key)}
              className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                activeType === t.key
                  ? "bg-primary text-white"
                  : "bg-muted text-muted-foreground hover:bg-muted/70"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-2xl border border-border overflow-hidden">
                <Skeleton className="h-52 rounded-none" />
                <div className="p-5 space-y-3">
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">No facilities found for this filter.</div>
        ) : (
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((facility) => (
              <motion.div key={facility.id} variants={fadeUp}>
                <Link href={`/facilities/${facility.id}`}>
                  <div className="group bg-white rounded-2xl overflow-hidden border border-border hover:shadow-lg transition-all duration-300 cursor-pointer h-full flex flex-col">
                    <div className="h-52 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent group-hover:from-black/30 transition-all" />
                      <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                          {facility.type === "gym_studio" ? (
                            <path d="M6 4v16M18 4v16M2 9h20M2 15h20" />
                          ) : facility.type === "massage_room" ? (
                            <path d="M20 7.5v9M4 7.5v9M2 9.5l2-2 2 2M18 9.5l2-2 2 2M7 12h10" />
                          ) : (
                            <path d="M8 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V4a2 2 0 00-2-2h-2M8 2a2 2 0 012-2h4a2 2 0 012 2M8 2h8" />
                          )}
                        </svg>
                      </div>
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="outline" className={`text-xs border ${facilityTypeColor[facility.type]}`}>
                          {facilityTypeLabel[facility.type]}
                        </Badge>
                        <span className="text-sm font-bold text-primary">₹{facility.pricePerHour}/hr</span>
                      </div>
                      <h3 className="font-semibold text-foreground mb-2">{facility.name}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-3 flex-1">{facility.description}</p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {facility.amenities.slice(0, 3).map((a) => (
                          <span key={a} className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">{a}</span>
                        ))}
                        {facility.amenities.length > 3 && (
                          <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">+{facility.amenities.length - 3} more</span>
                        )}
                      </div>

                      <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                        <div className={`w-2 h-2 rounded-full ${facility.isAvailable ? "bg-green-500" : "bg-red-400"}`} />
                        <span className="text-xs text-muted-foreground">{facility.isAvailable ? "Available now" : "Fully booked"}</span>
                        <div className="flex items-center text-sm text-primary font-medium gap-1 group-hover:gap-2 transition-all ml-auto">
                          View & Book <ArrowRight size={14} />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      <Footer />
    </div>
  );
}
