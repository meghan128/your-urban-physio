import { useState } from "react";
import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useGetFacility, getGetFacilityQueryKey, useListAvailableSlots } from "@workspace/api-client-react";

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

function todayString() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function nextDays(n: number) {
  return Array.from({ length: n }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  });
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-IN", { weekday: "short", month: "short", day: "numeric" });
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true });
}

export default function FacilityDetailPage() {
  const params = useParams<{ id: string }>();
  const id = Number(params.id);
  const [selectedDate, setSelectedDate] = useState(todayString());
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const { data: facility, isLoading: facLoading } = useGetFacility(id, {
    query: { enabled: !!id, queryKey: getGetFacilityQueryKey(id) },
  });

  const { data: slots, isLoading: slotsLoading } = useListAvailableSlots(
    { facilityId: id, date: selectedDate },
    { query: { enabled: !!id } }
  );

  const dates = nextDays(7);

  if (facLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-28 pb-12">
          <Skeleton className="h-8 w-32 mb-6" />
          <Skeleton className="h-12 w-2/3 mb-4" />
          <Skeleton className="h-64 w-full rounded-2xl" />
        </div>
      </div>
    );
  }

  if (!facility) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <AlertCircle size={40} className="text-muted-foreground mx-auto mb-3" />
          <p className="text-foreground font-medium">Facility not found</p>
          <Link href="/facilities"><Button variant="outline" className="mt-4">Back to Facilities</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-24 pb-8">
        <Link href="/facilities">
          <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">
            <ArrowLeft size={16} /> All Facilities
          </button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Info */}
          <div className="lg:col-span-2">
            {/* Hero */}
            <div className="h-64 bg-gradient-to-br from-primary/25 to-primary/8 rounded-2xl flex items-center justify-center relative mb-6 overflow-hidden">
              <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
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

            <div className="flex items-start justify-between mb-3 gap-3">
              <div>
                <Badge variant="outline" className={`text-xs border mb-2 ${facilityTypeColor[facility.type]}`}>
                  {facilityTypeLabel[facility.type]}
                </Badge>
                <h1 className="text-3xl font-bold text-foreground">{facility.name}</h1>
              </div>
              <div className="text-right shrink-0">
                <div className="text-2xl font-bold text-primary">₹{facility.pricePerHour}</div>
                <div className="text-sm text-muted-foreground">per hour</div>
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed mb-6">{facility.description}</p>

            {/* Amenities */}
            <div className="mb-6">
              <h2 className="text-base font-semibold text-foreground mb-3">What's included</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {facility.amenities.map((a) => (
                  <div key={a} className="flex items-center gap-2 text-sm text-foreground/80">
                    <CheckCircle size={14} className="text-primary shrink-0" />
                    {a}
                  </div>
                ))}
              </div>
            </div>

            {/* Pricing */}
            <div className="bg-muted/40 rounded-xl p-5">
              <h2 className="text-base font-semibold text-foreground mb-3">Pricing options</h2>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Hourly", price: `₹${facility.pricePerHour}` },
                  { label: "Daily (14 hrs)", price: `₹${facility.pricePerHour * 14}` },
                  { label: "Monthly", price: "Custom" },
                ].map((p) => (
                  <div key={p.label} className="bg-white rounded-lg p-3 text-center border border-border">
                    <div className="text-base font-bold text-primary">{p.price}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{p.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Booking Panel */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="bg-white rounded-2xl border border-border p-5 sticky top-24"
            >
              <h2 className="text-base font-semibold text-foreground mb-4">Check availability</h2>

              {/* Date picker */}
              <div className="mb-4">
                <p className="text-xs text-muted-foreground uppercase font-medium tracking-wide mb-2">Select date</p>
                <div className="grid grid-cols-4 gap-1.5">
                  {dates.map((d) => (
                    <button
                      key={d}
                      onClick={() => { setSelectedDate(d); setSelectedSlot(null); }}
                      className={`rounded-lg p-2 text-center text-xs transition-all ${
                        selectedDate === d
                          ? "bg-primary text-white"
                          : "bg-muted text-foreground hover:bg-muted/70"
                      }`}
                    >
                      <div className="font-medium">{new Date(d + "T00:00:00").toLocaleDateString("en-IN", { weekday: "short" })}</div>
                      <div className="text-[10px] opacity-80">{new Date(d + "T00:00:00").getDate()}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time slots */}
              <div className="mb-5">
                <p className="text-xs text-muted-foreground uppercase font-medium tracking-wide mb-2">Available slots — {formatDate(selectedDate)}</p>
                {slotsLoading ? (
                  <div className="space-y-1.5">
                    {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-8 w-full rounded-lg" />)}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-1.5 max-h-52 overflow-y-auto pr-1">
                    {slots?.map((slot) => (
                      <button
                        key={slot.startTime}
                        disabled={!slot.isAvailable}
                        onClick={() => setSelectedSlot(slot.startTime)}
                        className={`rounded-lg px-2 py-2 text-xs font-medium transition-all ${
                          !slot.isAvailable
                            ? "bg-muted/50 text-muted-foreground cursor-not-allowed line-through"
                            : selectedSlot === slot.startTime
                              ? "bg-primary text-white"
                              : "bg-muted hover:bg-primary/10 hover:text-primary text-foreground"
                        }`}
                      >
                        <Clock size={10} className="inline mr-1" />
                        {formatTime(slot.startTime)}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <Link href={`/book?facilityId=${facility.id}&date=${selectedDate}${selectedSlot ? `&slot=${encodeURIComponent(selectedSlot)}` : ""}`}>
                <Button className="w-full" disabled={!selectedSlot}>
                  {selectedSlot ? `Book ${formatTime(selectedSlot)}` : "Select a time slot"}
                </Button>
              </Link>

              <p className="text-xs text-muted-foreground text-center mt-3">Free cancellation up to 24hrs in advance</p>
            </motion.div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
