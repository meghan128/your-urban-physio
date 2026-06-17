import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield, LayoutDashboard, Calendar, Lock, CreditCard, MessageSquare,
  Users, BarChart2, CheckCircle, XCircle, Trash2, Eye, RefreshCw, Plus, TrendingUp
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import Navbar from "@/components/Navbar";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

type Tab = "analytics" | "bookings" | "block-slots" | "payments" | "testimonials" | "professionals" | "contacts";

const STATUS_COLOR: Record<string, string> = {
  confirmed: "bg-green-50 text-green-700 border-green-200",
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  cancelled: "bg-red-50 text-red-700 border-red-200",
  completed: "bg-blue-50 text-blue-700 border-blue-200",
};

function fmt(iso: string) {
  return new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export default function AdminPage() {
  const [pin, setPin] = useState("");
  const [authed, setAuthed] = useState(() => sessionStorage.getItem("admin_authed") === "1");
  const [pinError, setPinError] = useState("");
  const [pinLoading, setPinLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("analytics");

  const [analytics, setAnalytics] = useState<any>(null);
  const [bookings, setBookings] = useState<any[]>([]);
  const [professionals, setProfessionals] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [contacts, setContacts] = useState<any[]>([]);
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const [blockForm, setBlockForm] = useState({ facilityId: "", date: "", startHour: "9", endHour: "10", reason: "" });
  const [blocking, setBlocking] = useState(false);
  const [blockMsg, setBlockMsg] = useState("");

  const checkPin = async () => {
    setPinLoading(true); setPinError("");
    try {
      const res = await fetch(`${BASE}/api/admin/auth`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin }),
      });
      if (!res.ok) { setPinError("Incorrect PIN. Please try again."); return; }
      sessionStorage.setItem("admin_authed", "1");
      setAuthed(true);
    } catch { setPinError("Server error. Please try again."); }
    finally { setPinLoading(false); }
  };

  const fetchData = async (tab: Tab) => {
    setLoading(true);
    try {
      if (tab === "analytics") {
        const r = await fetch(`${BASE}/api/admin/analytics`); setAnalytics(await r.json());
      } else if (tab === "bookings") {
        const r = await fetch(`${BASE}/api/admin/bookings`); setBookings(await r.json());
      } else if (tab === "professionals") {
        const r = await fetch(`${BASE}/api/admin/professionals`); setProfessionals(await r.json());
      } else if (tab === "testimonials") {
        const r = await fetch(`${BASE}/api/admin/testimonials`); setTestimonials(await r.json());
      } else if (tab === "contacts") {
        const r = await fetch(`${BASE}/api/admin/contact-messages`); setContacts(await r.json());
      } else if (tab === "payments") {
        const r = await fetch(`${BASE}/api/admin/payments`); setPayments(await r.json());
      }
    } finally { setLoading(false); }
  };

  useEffect(() => { if (authed) fetchData(activeTab); }, [authed, activeTab]);

  const updateBookingStatus = async (id: number, status: string) => {
    await fetch(`${BASE}/api/admin/bookings/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) });
    setBookings(b => b.map(x => x.id === id ? { ...x, status } : x));
  };

  const toggleTestimonial = async (id: number, isApproved: boolean) => {
    await fetch(`${BASE}/api/admin/testimonials/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ isApproved }) });
    setTestimonials(t => t.map(x => x.id === id ? { ...x, isApproved } : x));
  };

  const deleteTestimonial = async (id: number) => {
    await fetch(`${BASE}/api/admin/testimonials/${id}`, { method: "DELETE" });
    setTestimonials(t => t.filter(x => x.id !== id));
  };

  const markContactRead = async (id: number) => {
    await fetch(`${BASE}/api/admin/contact-messages/${id}/read`, { method: "PATCH" });
    setContacts(c => c.map(x => x.id === id ? { ...x, isRead: true } : x));
  };

  const blockSlot = async () => {
    if (!blockForm.date || !blockForm.startHour || !blockForm.endHour) { setBlockMsg("Please fill in date and times."); return; }
    setBlocking(true); setBlockMsg("");
    try {
      const startTime = new Date(`${blockForm.date}T${String(blockForm.startHour).padStart(2, "0")}:00:00`).toISOString();
      const endTime = new Date(`${blockForm.date}T${String(blockForm.endHour).padStart(2, "0")}:00:00`).toISOString();
      await fetch(`${BASE}/api/admin/blocked-slots`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ facilityId: blockForm.facilityId ? Number(blockForm.facilityId) : null, startTime, endTime, reason: blockForm.reason || null }),
      });
      setBlockMsg("Slot blocked successfully!");
      setBlockForm({ facilityId: "", date: "", startHour: "9", endHour: "10", reason: "" });
    } catch { setBlockMsg("Failed to block slot."); }
    finally { setBlocking(false); }
  };

  // PIN screen
  if (!authed) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center min-h-screen pt-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-sm mx-4">
            <div className="bg-white rounded-2xl border border-border p-8 text-center shadow-sm">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
                <Shield size={28} className="text-primary" />
              </div>
              <h1 className="text-xl font-bold text-foreground mb-1">Admin Access</h1>
              <p className="text-sm text-muted-foreground mb-6">Enter your admin PIN to continue</p>
              <div className="space-y-3">
                <Input
                  type="password"
                  value={pin}
                  onChange={e => setPin(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && checkPin()}
                  placeholder="••••••"
                  className="text-center text-lg tracking-widest"
                />
                {pinError && <p className="text-sm text-destructive">{pinError}</p>}
                <Button onClick={checkPin} disabled={pinLoading || !pin} className="w-full">
                  {pinLoading ? "Checking…" : "Enter Admin Panel"}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-4">Default PIN: admin123</p>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  const TABS: { id: Tab; label: string; icon: typeof LayoutDashboard }[] = [
    { id: "analytics", label: "Analytics", icon: BarChart2 },
    { id: "bookings", label: "Bookings", icon: Calendar },
    { id: "block-slots", label: "Block Slots", icon: Lock },
    { id: "payments", label: "Payments", icon: CreditCard },
    { id: "testimonials", label: "Testimonials", icon: MessageSquare },
    { id: "professionals", label: "Professionals", icon: Users },
    { id: "contacts", label: "Messages", icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-1">Admin Panel</p>
            <h1 className="text-2xl font-bold text-foreground">Your Urban Physio</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" className="gap-1.5" onClick={() => fetchData(activeTab)}>
              <RefreshCw size={13} /> Refresh
            </Button>
            <Button size="sm" variant="ghost" onClick={() => { sessionStorage.removeItem("admin_authed"); setAuthed(false); }}>
              Sign Out
            </Button>
          </div>
        </div>

        {/* Tab bar */}
        <div className="flex gap-1 bg-muted/50 rounded-xl p-1 mb-8 overflow-x-auto">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                activeTab === id ? "bg-white text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon size={14} /> {label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>

            {/* Analytics */}
            {activeTab === "analytics" && (
              <div className="space-y-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {loading ? Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-24 rounded-2xl" />) :
                    analytics && [
                      { label: "Total Facilities", value: analytics.totalFacilities, icon: LayoutDashboard },
                      { label: "Professionals", value: analytics.totalProfessionals, icon: Users },
                      { label: "Total Bookings", value: analytics.totalBookings, icon: Calendar },
                      { label: "Total Revenue", value: `₹${analytics.totalRevenue?.toLocaleString("en-IN")}`, icon: TrendingUp },
                    ].map(({ label, value, icon: Icon }) => (
                      <div key={label} className="bg-white rounded-2xl border border-border p-5">
                        <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-3">
                          <Icon size={16} />
                        </div>
                        <div className="text-2xl font-bold text-foreground">{value}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">{label}</div>
                      </div>
                    ))
                  }
                </div>

                {analytics?.revenueByMonth && (
                  <div className="bg-white rounded-2xl border border-border p-6">
                    <h3 className="font-semibold text-foreground mb-5">Revenue (Last 6 Months)</h3>
                    <div className="flex items-end gap-3 h-40">
                      {analytics.revenueByMonth.map(({ month, revenue }: { month: string; revenue: number }) => {
                        const max = Math.max(...analytics.revenueByMonth.map((r: any) => r.revenue), 1);
                        const pct = Math.round((revenue / max) * 100);
                        return (
                          <div key={month} className="flex-1 flex flex-col items-center gap-2">
                            <div className="text-xs font-medium text-primary">₹{(revenue / 1000).toFixed(1)}k</div>
                            <div className="w-full rounded-t-lg bg-primary/15 relative" style={{ height: "80px" }}>
                              <motion.div
                                initial={{ height: 0 }}
                                animate={{ height: `${pct}%` }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                                className="absolute bottom-0 left-0 right-0 bg-primary rounded-t-lg"
                              />
                            </div>
                            <div className="text-xs text-muted-foreground">{month}</div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Bookings */}
            {activeTab === "bookings" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-semibold text-foreground">{bookings.length} Bookings</h2>
                </div>
                {loading ? Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-20 rounded-xl" />) :
                  bookings.length === 0 ? <p className="text-muted-foreground text-sm">No bookings yet.</p> :
                  <div className="space-y-3">
                    {bookings.map((b) => (
                      <div key={b.id} className="bg-white rounded-xl border border-border p-4">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium text-sm text-foreground">{b.facilityName}</span>
                              <Badge className={`text-xs border ${STATUS_COLOR[b.status] ?? ""}`}>{b.status}</Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">{b.professionalName} · {b.professionalEmail}</p>
                            <p className="text-xs text-muted-foreground mt-0.5">{fmt(b.startTime)} → {fmt(b.endTime)}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-primary">₹{b.totalAmount}</span>
                            <select
                              value={b.status}
                              onChange={e => updateBookingStatus(b.id, e.target.value)}
                              className="text-xs border border-border rounded-lg px-2 py-1.5 bg-white text-foreground"
                            >
                              {["pending","confirmed","cancelled","completed"].map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                }
              </div>
            )}

            {/* Block Slots */}
            {activeTab === "block-slots" && (
              <div className="max-w-lg space-y-6">
                <h2 className="font-semibold text-foreground">Block a Time Slot</h2>
                <div className="bg-white rounded-2xl border border-border p-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label>Facility ID (optional)</Label>
                      <Input placeholder="Leave blank for all" value={blockForm.facilityId} onChange={e => setBlockForm(f => ({ ...f, facilityId: e.target.value }))} />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Date</Label>
                      <Input type="date" value={blockForm.date} onChange={e => setBlockForm(f => ({ ...f, date: e.target.value }))} />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label>Start Hour (0–23)</Label>
                      <Input type="number" min={0} max={23} value={blockForm.startHour} onChange={e => setBlockForm(f => ({ ...f, startHour: e.target.value }))} />
                    </div>
                    <div className="space-y-1.5">
                      <Label>End Hour (0–23)</Label>
                      <Input type="number" min={1} max={24} value={blockForm.endHour} onChange={e => setBlockForm(f => ({ ...f, endHour: e.target.value }))} />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label>Reason (optional)</Label>
                    <Input placeholder="Maintenance, holiday, etc." value={blockForm.reason} onChange={e => setBlockForm(f => ({ ...f, reason: e.target.value }))} />
                  </div>
                  {blockMsg && <p className={`text-sm ${blockMsg.includes("success") ? "text-primary" : "text-destructive"}`}>{blockMsg}</p>}
                  <Button onClick={blockSlot} disabled={blocking} className="gap-2"><Plus size={14} />{blocking ? "Blocking…" : "Block Slot"}</Button>
                </div>
              </div>
            )}

            {/* Payments */}
            {activeTab === "payments" && (
              <div className="space-y-4">
                <h2 className="font-semibold text-foreground">{payments.length} Payment Records</h2>
                {loading ? Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-16 rounded-xl" />) :
                  payments.length === 0 ? <p className="text-muted-foreground text-sm">No payments recorded yet.</p> :
                  <div className="space-y-3">
                    {payments.map((p) => (
                      <div key={p.id} className="bg-white rounded-xl border border-border p-4 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-medium text-foreground">Booking #{p.bookingId} · {p.method || "—"}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{fmtDate(p.createdAt)}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge className={`text-xs border ${p.status === "completed" ? STATUS_COLOR.confirmed : p.status === "pending" ? STATUS_COLOR.pending : STATUS_COLOR.cancelled}`}>{p.status}</Badge>
                          <span className="font-bold text-primary text-sm">₹{p.amount}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                }
              </div>
            )}

            {/* Testimonials */}
            {activeTab === "testimonials" && (
              <div className="space-y-4">
                <h2 className="font-semibold text-foreground">{testimonials.length} Testimonials</h2>
                {loading ? Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-24 rounded-xl" />) :
                  testimonials.length === 0 ? <p className="text-muted-foreground text-sm">No testimonials yet.</p> :
                  <div className="space-y-3">
                    {testimonials.map((t) => (
                      <div key={t.id} className="bg-white rounded-xl border border-border p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium text-sm text-foreground">{t.name}</span>
                              <span className="text-xs text-muted-foreground">· {t.role}</span>
                              <Badge className={`text-xs border ${t.isApproved ? STATUS_COLOR.confirmed : STATUS_COLOR.pending}`}>{t.isApproved ? "Approved" : "Pending"}</Badge>
                            </div>
                            <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">"{t.content}"</p>
                          </div>
                          <div className="flex gap-1.5 shrink-0">
                            <button onClick={() => toggleTestimonial(t.id, !t.isApproved)}
                              className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground" title={t.isApproved ? "Unapprove" : "Approve"}>
                              {t.isApproved ? <XCircle size={15} /> : <CheckCircle size={15} className="text-primary" />}
                            </button>
                            <button onClick={() => deleteTestimonial(t.id)}
                              className="p-1.5 rounded-lg hover:bg-red-50 text-muted-foreground hover:text-red-600" title="Delete">
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                }
              </div>
            )}

            {/* Professionals */}
            {activeTab === "professionals" && (
              <div className="space-y-4">
                <h2 className="font-semibold text-foreground">{professionals.length} Registered Professionals</h2>
                {loading ? Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-16 rounded-xl" />) :
                  professionals.length === 0 ? <p className="text-muted-foreground text-sm">No professionals yet.</p> :
                  <div className="space-y-3">
                    {professionals.map((p) => (
                      <div key={p.id} className="bg-white rounded-xl border border-border p-4 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm shrink-0">
                            {p.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-medium text-sm text-foreground">{p.name}</p>
                            <p className="text-xs text-muted-foreground">{p.specialization} · {p.credentials}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-muted-foreground">⭐ {p.rating}</p>
                          <p className="text-xs text-muted-foreground">{p.totalBookings} bookings</p>
                        </div>
                      </div>
                    ))}
                  </div>
                }
              </div>
            )}

            {/* Contact Messages */}
            {activeTab === "contacts" && (
              <div className="space-y-4">
                <h2 className="font-semibold text-foreground">{contacts.length} Messages ({contacts.filter(c => !c.isRead).length} unread)</h2>
                {loading ? Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-24 rounded-xl" />) :
                  contacts.length === 0 ? <p className="text-muted-foreground text-sm">No messages yet.</p> :
                  <div className="space-y-3">
                    {contacts.map((c) => (
                      <div key={c.id} className={`bg-white rounded-xl border p-4 ${!c.isRead ? "border-primary/30 bg-primary/2" : "border-border"}`}>
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium text-sm text-foreground">{c.name}</span>
                              {!c.isRead && <span className="w-2 h-2 rounded-full bg-primary inline-block" />}
                              <span className="text-xs text-muted-foreground">{fmtDate(c.createdAt)}</span>
                            </div>
                            <p className="text-xs text-muted-foreground">{c.email}{c.phone ? ` · ${c.phone}` : ""}</p>
                            {c.subject && <p className="text-xs font-medium text-foreground mt-1">{c.subject}</p>}
                            <p className="text-xs text-muted-foreground mt-1 leading-relaxed line-clamp-2">{c.message}</p>
                          </div>
                          {!c.isRead && (
                            <button onClick={() => markContactRead(c.id)}
                              className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground shrink-0" title="Mark as read">
                              <Eye size={15} />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                }
              </div>
            )}

          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
