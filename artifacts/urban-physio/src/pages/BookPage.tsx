import { useState, useEffect } from "react";
import { useSearch } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, ChevronRight, ArrowLeft, ShieldCheck, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProfessionalAuthModal from "@/components/ProfessionalAuthModal";
import DragTimeGrid from "@/components/DragTimeGrid";
import { useAuth } from "@/context/AuthContext";
import {
  useListFacilities,
  useCreateBooking,
  useListAvailableSlots,
  getListFacilitiesQueryKey,
} from "@workspace/api-client-react";

type Tenure = "hourly" | "daily" | "long_term";

function todayString() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function calcTotal(pricePerHour: number, tenure: Tenure, startHour: number, endHour: number) {
  if (tenure === "hourly") return pricePerHour * (endHour - startHour);
  if (tenure === "daily") return pricePerHour * 14;
  return pricePerHour * 14 * 26;
}

const STEPS = ["Space", "Schedule", "Details", "Payment"];

const BANKS = ["SBI", "HDFC Bank", "ICICI Bank", "Axis Bank", "Kotak Bank", "Bank of Baroda", "Union Bank", "Punjab National Bank"];

interface PaymentStepProps {
  selectedFacility: { name: string; pricePerHour: number } | undefined;
  date: string;
  tenure: Tenure;
  startHour: number;
  endHour: number;
  total: number;
  profile: { name: string; email: string } | null;
  isPending: boolean;
  onPay: () => void;
}

function PaymentStep({ selectedFacility, date, tenure, startHour, endHour, total, profile, isPending, onPay }: PaymentStepProps) {
  const [method, setMethod] = useState<"upi" | "card" | "netbanking">("upi");
  const [upiId, setUpiId] = useState("");
  const [cardNum, setCardNum] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [bank, setBank] = useState(BANKS[0]);

  const formatCard = (v: string) => v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  const formatExpiry = (v: string) => {
    const d = v.replace(/\D/g, "").slice(0, 4);
    return d.length >= 3 ? d.slice(0, 2) + "/" + d.slice(2) : d;
  };

  const canPay =
    (method === "upi" && upiId.includes("@")) ||
    (method === "card" && cardNum.replace(/\s/g, "").length === 16 && expiry.length === 5 && cvv.length >= 3) ||
    method === "netbanking";

  const timeLabel = tenure === "hourly"
    ? `${startHour < 12 ? startHour + ":00 AM" : startHour === 12 ? "12:00 PM" : (startHour - 12) + ":00 PM"} – ${endHour < 12 ? endHour + ":00 AM" : endHour === 12 ? "12:00 PM" : (endHour - 12) + ":00 PM"}`
    : "Full day (7 AM – 9 PM)";

  return (
    <div className="space-y-5">
      <h2 className="text-lg font-semibold text-foreground">Review & Pay</h2>

      {/* Summary */}
      <div className="bg-muted/40 rounded-xl border border-border p-4 text-sm space-y-2">
        {[
          { label: "Space", value: selectedFacility?.name },
          { label: "Date", value: new Date(date + "T00:00:00").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" }) },
          { label: "Time", value: timeLabel },
          { label: "Booked by", value: profile?.name },
        ].map(({ label, value }) => (
          <div key={label} className="flex justify-between gap-4">
            <span className="text-muted-foreground">{label}</span>
            <span className="font-medium text-foreground text-right">{value}</span>
          </div>
        ))}
        <div className="flex justify-between items-center pt-2 border-t border-border">
          <span className="font-semibold text-foreground">Amount Due</span>
          <span className="text-xl font-bold text-primary">₹{total}</span>
        </div>
      </div>

      {/* Payment method tabs */}
      <div>
        <p className="text-sm font-medium text-foreground mb-3">Select Payment Method</p>
        <div className="grid grid-cols-3 gap-2 mb-5">
          {(["upi", "card", "netbanking"] as const).map((m) => (
            <button key={m} onClick={() => setMethod(m)}
              className={`rounded-xl border py-3 text-xs font-semibold transition-all flex flex-col items-center gap-1.5 ${
                method === m ? "border-primary bg-primary/5 text-primary" : "border-border bg-white text-muted-foreground hover:border-primary/30"
              }`}
            >
              <span className="text-base">{m === "upi" ? "📲" : m === "card" ? "💳" : "🏦"}</span>
              {m === "upi" ? "UPI" : m === "card" ? "Card" : "Net Banking"}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={method} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
            {method === "upi" && (
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <Label>UPI ID</Label>
                  <Input value={upiId} onChange={e => setUpiId(e.target.value)} placeholder="yourname@upi" />
                  <p className="text-xs text-muted-foreground">Supports PhonePe, GPay, Paytm, BHIM and all UPI apps</p>
                </div>
              </div>
            )}
            {method === "card" && (
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <Label>Card Number</Label>
                  <Input value={cardNum} onChange={e => setCardNum(formatCard(e.target.value))} placeholder="1234 5678 9012 3456" maxLength={19} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label>Expiry</Label>
                    <Input value={expiry} onChange={e => setExpiry(formatExpiry(e.target.value))} placeholder="MM/YY" maxLength={5} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>CVV</Label>
                    <Input value={cvv} onChange={e => setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))} placeholder="•••" type="password" maxLength={4} />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">Visa, Mastercard, Rupay accepted</p>
              </div>
            )}
            {method === "netbanking" && (
              <div className="space-y-1.5">
                <Label>Select Bank</Label>
                <div className="grid grid-cols-2 gap-2">
                  {BANKS.map(b => (
                    <button key={b} onClick={() => setBank(b)}
                      className={`rounded-lg border py-2.5 text-xs font-medium transition-all ${
                        bank === b ? "border-primary bg-primary/5 text-primary" : "border-border bg-white text-muted-foreground hover:border-primary/30"
                      }`}
                    >{b}</button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <Button
        onClick={onPay}
        disabled={!canPay || isPending}
        size="lg"
        className="w-full gap-2 text-base"
      >
        {isPending ? "Processing…" : `Pay ₹${total} Securely`}
      </Button>
      <p className="text-xs text-muted-foreground text-center">🔒 256-bit SSL encryption · Free cancellation up to 24 hrs before</p>
    </div>
  );
}

export default function BookPage() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const preselectedFacilityId = params.get("facilityId") ? Number(params.get("facilityId")) : null;
  const preselectedDate = params.get("date") || todayString();
  const preselectedSlotStr = params.get("slot");
  const preselectedHour = preselectedSlotStr ? new Date(preselectedSlotStr).getHours() : null;

  const { isLoggedIn, profile } = useAuth();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authDone, setAuthDone] = useState(false);

  const [step, setStep] = useState(0);
  const [facilityId, setFacilityId] = useState<number | null>(preselectedFacilityId);
  const [date, setDate] = useState(preselectedDate);
  const [tenure, setTenure] = useState<Tenure>("hourly");
  const [startHour, setStartHour] = useState<number>(preselectedHour ?? 9);
  const [endHour, setEndHour] = useState<number>((preselectedHour ?? 9) + 1);
  const [notes, setNotes] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const { toast } = useToast();
  const { data: facilities, isLoading: facilsLoading } = useListFacilities({ query: { queryKey: getListFacilitiesQueryKey() } });
  const createBooking = useCreateBooking();

  const selectedFacility = facilities?.find((f) => f.id === facilityId);

  // Fetch slot availability for the selected facility + date
  const { data: availableSlots } = useListAvailableSlots(
    { facilityId: facilityId ?? 0, date },
    { query: { enabled: !!facilityId && tenure === "hourly" } }
  );

  // Build a set of unavailable hours from the slots API
  const unavailableHours = availableSlots
    ? availableSlots.filter((s) => !s.isAvailable).map((s) => new Date(s.startTime).getHours())
    : [];
  const total = selectedFacility ? calcTotal(selectedFacility.pricePerHour, tenure, startHour, endHour) : 0;

  useEffect(() => {
    if (preselectedFacilityId) { setFacilityId(preselectedFacilityId); if (isLoggedIn) setStep(1); }
  }, [preselectedFacilityId, isLoggedIn]);

  const handleSubmit = async () => {
    if (!facilityId || !selectedFacility || !profile) return;
    const startTime = new Date(`${date}T${String(startHour).padStart(2, "0")}:00:00`);
    const endTime = tenure === "hourly"
      ? new Date(`${date}T${String(endHour).padStart(2, "0")}:00:00`)
      : new Date(`${date}T21:00:00`);

    try {
      await createBooking.mutateAsync({
        data: {
          facilityId,
          professionalName: profile.name,
          professionalEmail: profile.email,
          startTime: startTime.toISOString(),
          endTime: endTime.toISOString(),
          tenureType: tenure,
          totalAmount: total,
          notes: notes || null,
          professionalId: null,
        },
      });
      setConfirmed(true);
    } catch {
      toast({ title: "Booking failed", description: "Please check your details and try again.", variant: "destructive" });
    }
  };

  // Auth gate — show if not logged in
  if (!isLoggedIn && !authDone) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-lg mx-auto px-4 sm:px-6 pt-32 pb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <ShieldCheck size={36} className="text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-3">Professional verification required</h1>
            <p className="text-muted-foreground mb-2 leading-relaxed">
              Your Urban Physio is a professional workspace. To protect the quality and safety of the facility for everyone, bookings require a one-time identity and credential check.
            </p>
            <p className="text-sm text-muted-foreground mb-8">You'll need your Aadhaar number, PAN card, and degree or diploma certificate.</p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8 text-left">
              {[
                { icon: "🪪", title: "Aadhaar & PAN", desc: "Government-issued identity verification" },
                { icon: "🎓", title: "Degree Certificate", desc: "BPT, MPT, DPT, or equivalent" },
                { icon: "📄", title: "Licence (optional)", desc: "IPA, IAP, or state council registration" },
              ].map((item) => (
                <div key={item.title} className="bg-white rounded-xl border border-border p-4">
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <div className="font-medium text-sm text-foreground">{item.title}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{item.desc}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                size="lg"
                className="gap-2"
                onClick={() => setAuthModalOpen(true)}
              >
                <ShieldCheck size={16} /> Register as a Professional
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2"
                onClick={() => setAuthModalOpen(true)}
              >
                <LogIn size={16} /> Already Registered? Sign In
              </Button>
            </div>

            <p className="text-xs text-muted-foreground mt-6">
              Your documents are stored securely and never shared with third parties.
            </p>
          </motion.div>
        </div>
        <ProfessionalAuthModal
          open={authModalOpen}
          onClose={() => setAuthModalOpen(false)}
          onSuccess={() => { setAuthDone(true); setAuthModalOpen(false); }}
        />
        <Footer />
      </div>
    );
  }

  if (confirmed) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center max-w-md"
          >
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={40} className="text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-3">Booking Confirmed</h1>
            <p className="text-muted-foreground mb-2">
              Your space at <strong className="text-foreground">{selectedFacility?.name}</strong> has been reserved.
            </p>
            <p className="text-muted-foreground mb-6">
              A confirmation will be sent to <strong className="text-foreground">{profile?.email}</strong>.
            </p>
            <div className="bg-muted/50 rounded-xl p-5 text-left mb-6 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Booked by</span><span className="font-medium">{profile?.name}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Date</span><span className="font-medium">{new Date(date + "T00:00:00").toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Time</span><span className="font-medium">{startHour}:00 – {tenure === "hourly" ? endHour : 21}:00</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Total</span><span className="font-bold text-primary">₹{total}</span></div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button onClick={() => { setStep(0); setConfirmed(false); setFacilityId(null); setNotes(""); }} variant="outline" className="flex-1">Book Another</Button>
              <Button onClick={() => window.location.href = "/dashboard"} className="flex-1">View My Bookings</Button>
            </div>
          </motion.div>
        </div>
        <Footer />
      </div>
    );
  }

  const stepValid = [
    !!facilityId,
    !!date && startHour < endHour,
    true,
    true,
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-24 pb-16">
        <div className="mb-2">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-2">Booking</p>
          <h1 className="text-3xl font-bold text-foreground">Reserve your space</h1>
        </div>

        {/* Logged-in banner */}
        {profile && (
          <div className="flex items-center gap-2 bg-primary/8 border border-primary/20 rounded-xl px-4 py-2.5 mb-6 text-sm">
            <CheckCircle size={14} className="text-primary shrink-0" />
            <span className="text-foreground/80">Booking as <strong className="text-foreground">{profile.name}</strong> · {profile.email}</span>
          </div>
        )}

        {/* Step indicator */}
        <div className="flex items-center mb-10">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center flex-1 last:flex-none">
              <button
                onClick={() => i < step && setStep(i)}
                className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold transition-all ${
                  i < step ? "bg-primary text-white cursor-pointer" :
                  i === step ? "bg-primary text-white ring-4 ring-primary/20" :
                  "bg-muted text-muted-foreground"
                }`}
              >
                {i < step ? <CheckCircle size={16} /> : i + 1}
              </button>
              <span className={`hidden sm:block ml-2 text-sm font-medium ${i === step ? "text-foreground" : "text-muted-foreground"}`}>{s}</span>
              {i < STEPS.length - 1 && <div className={`flex-1 h-0.5 mx-3 ${i < step ? "bg-primary" : "bg-muted"}`} />}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            {/* Step 0: Choose Facility */}
            {step === 0 && (
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-foreground">Choose a space</h2>
                {facilsLoading ? (
                  Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-16 rounded-xl" />)
                ) : (
                  facilities?.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setFacilityId(f.id)}
                      className={`w-full rounded-xl border p-4 text-left transition-all ${
                        facilityId === f.id ? "border-primary bg-primary/5 ring-1 ring-primary" : "border-border bg-white hover:border-primary/40"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-foreground text-sm">{f.name}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{f.description.slice(0, 65)}…</p>
                        </div>
                        <span className="text-sm font-bold text-primary shrink-0 ml-4">₹{f.pricePerHour}/hr</span>
                      </div>
                    </button>
                  ))
                )}
              </div>
            )}

            {/* Step 1: Date & Time */}
            {step === 1 && (
              <div className="space-y-5">
                <h2 className="text-lg font-semibold text-foreground">When do you need it?</h2>

                {/* Date + Tenure row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Date</Label>
                    <Input
                      type="date"
                      value={date}
                      min={todayString()}
                      onChange={(e) => { setDate(e.target.value); setStartHour(9); setEndHour(10); }}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Tenure type</Label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(["hourly", "daily", "long_term"] as Tenure[]).map((t) => (
                        <button
                          key={t}
                          onClick={() => setTenure(t)}
                          className={`rounded-lg border py-2 text-xs font-medium capitalize transition-all ${
                            tenure === t
                              ? "border-primary bg-primary/5 text-primary"
                              : "border-border bg-white text-muted-foreground hover:border-primary/40"
                          }`}
                        >
                          {t.replace("_", "-")}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Drag-to-select grid (hourly only) */}
                {tenure === "hourly" && selectedFacility && (
                  <div className="space-y-2">
                    <Label>Select your hours</Label>
                    <DragTimeGrid
                      startHour={startHour}
                      endHour={endHour}
                      onChange={(s, e) => { setStartHour(s); setEndHour(e); }}
                      unavailableHours={unavailableHours}
                      pricePerHour={selectedFacility.pricePerHour}
                    />
                  </div>
                )}

                {/* Daily / Long-term summary */}
                {tenure !== "hourly" && selectedFacility && (
                  <div className="bg-primary/5 border border-primary/20 rounded-xl p-5">
                    <p className="text-sm font-semibold text-foreground mb-1">
                      {tenure === "daily" ? "Full day access" : "Long-term tenure"}
                    </p>
                    <p className="text-sm text-muted-foreground mb-3">
                      {tenure === "daily"
                        ? "7:00 AM – 9:00 PM (14 hours) on the selected date."
                        : "26 working days per month. Contact us after booking for exact scheduling."}
                    </p>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Total</span>
                      <span className="font-bold text-primary text-base">₹{total}</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 2: Notes */}
            {step === 2 && (
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-foreground">Any notes?</h2>
                <div className="bg-muted/50 rounded-xl p-4 text-sm space-y-1.5">
                  <div className="flex justify-between"><span className="text-muted-foreground">Booked by</span><span className="font-medium">{profile?.name}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">PAN</span><span className="font-mono text-xs">{profile?.pan}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Aadhaar</span><span className="font-mono text-xs">••••••••{profile?.aadhaar.slice(-4)}</span></div>
                </div>
                <div className="space-y-2">
                  <Label>Special requirements (optional)</Label>
                  <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Equipment setup, accessibility needs, patient count, etc." className="resize-none" rows={4} />
                </div>
              </div>
            )}

            {/* Step 3: Payment */}
            {step === 3 && <PaymentStep
              selectedFacility={selectedFacility}
              date={date}
              tenure={tenure}
              startHour={startHour}
              endHour={endHour}
              total={total}
              profile={profile}
              isPending={createBooking.isPending}
              onPay={handleSubmit}
            />}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex justify-between mt-8 pt-6 border-t border-border">
          {step > 0 ? (
            <Button variant="ghost" onClick={() => setStep((s) => s - 1)} className="gap-2">
              <ArrowLeft size={16} /> Back
            </Button>
          ) : <div />}

          {step < STEPS.length - 1 && (
            <Button onClick={() => setStep((s) => s + 1)} disabled={!stepValid[step]} className="gap-2">
              Continue <ChevronRight size={16} />
            </Button>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
