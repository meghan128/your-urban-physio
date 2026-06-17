import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Calendar, Clock, CheckCircle, XCircle, AlertCircle, Plus, LayoutGrid } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  useListBookings,
  useDeleteBooking,
  useGetOverviewStats,
  getListBookingsQueryKey,
  getGetOverviewStatsQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";

const STATUS_COLORS: Record<string, string> = {
  confirmed: "bg-green-50 text-green-700 border-green-200",
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  cancelled: "bg-red-50 text-red-500 border-red-200",
  completed: "bg-muted text-muted-foreground border-border",
};

const STATUS_ICONS: Record<string, React.ElementType> = {
  confirmed: CheckCircle,
  pending: Clock,
  cancelled: XCircle,
  completed: CheckCircle,
};

const STATUS_TABS = ["all", "confirmed", "pending", "cancelled", "completed"];

function formatDateTime(iso: string) {
  return new Date(iso).toLocaleString("en-IN", { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit", hour12: true });
}

export default function DashboardPage() {
  const [statusFilter, setStatusFilter] = useState("all");
  const [emailFilter, setEmailFilter] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: bookings, isLoading } = useListBookings(
    statusFilter !== "all" ? { status: statusFilter } : undefined,
    { query: { queryKey: getListBookingsQueryKey(statusFilter !== "all" ? { status: statusFilter } : undefined) } }
  );

  const { data: stats } = useGetOverviewStats({
    query: { queryKey: getGetOverviewStatsQueryKey() },
  });

  const deleteBooking = useDeleteBooking();

  const handleCancel = async (id: number) => {
    try {
      await deleteBooking.mutateAsync({ id });
      queryClient.invalidateQueries({ queryKey: getListBookingsQueryKey() });
      queryClient.invalidateQueries({ queryKey: getGetOverviewStatsQueryKey() });
      toast({ title: "Booking cancelled", description: "Your booking has been cancelled successfully." });
    } catch {
      toast({ title: "Error", description: "Failed to cancel booking.", variant: "destructive" });
    }
  };

  const filtered = bookings
    ? emailFilter
      ? bookings.filter((b) => b.professionalEmail.toLowerCase().includes(emailFilter.toLowerCase()) || b.professionalName.toLowerCase().includes(emailFilter.toLowerCase()))
      : bookings
    : [];

  const upcoming = filtered.filter((b) => b.status === "confirmed" && new Date(b.startTime) > new Date());
  const other = filtered.filter((b) => !(b.status === "confirmed" && new Date(b.startTime) > new Date()));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-24 pb-16">
        <div className="flex items-start justify-between mb-8 gap-4">
          <div>
            <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-2">Bookings</p>
            <h1 className="text-3xl font-bold text-foreground">My Bookings</h1>
          </div>
          <Link href="/book">
            <Button className="gap-2 shrink-0"><Plus size={16} /> New Booking</Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Spaces Available", value: stats ? String(stats.availableSlots) : "—", icon: LayoutGrid },
            { label: "Bookings Today", value: stats ? String(stats.totalBookingsToday) : "—", icon: Calendar },
            { label: "Utilisation", value: stats ? `${stats.utilizationRate}%` : "—", icon: Clock },
            { label: "Month Revenue", value: stats ? `₹${stats.monthlyRevenue.toLocaleString("en-IN")}` : "—", icon: CheckCircle },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-xl border border-border p-4">
              <div className="flex items-center gap-2 mb-2">
                <s.icon size={14} className="text-primary" />
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </div>
              <p className="text-xl font-bold text-foreground">{s.value}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="flex gap-2 overflow-x-auto pb-0.5">
            {STATUS_TABS.map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-all ${
                  statusFilter === s ? "bg-primary text-white" : "bg-muted text-muted-foreground hover:bg-muted/70"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <Input
            value={emailFilter}
            onChange={(e) => setEmailFilter(e.target.value)}
            placeholder="Filter by name or email..."
            className="h-8 text-sm max-w-xs"
          />
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-24 rounded-xl" />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <AlertCircle size={36} className="text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground font-medium">No bookings found</p>
            <Link href="/book">
              <Button variant="outline" className="mt-4 gap-2"><Plus size={15} /> Make a booking</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {upcoming.length > 0 && (
              <div>
                <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">Upcoming</h2>
                <div className="space-y-3">
                  {upcoming.map((b, i) => (
                    <BookingCard key={b.id} booking={b} i={i} onCancel={handleCancel} isPending={deleteBooking.isPending} />
                  ))}
                </div>
              </div>
            )}
            {other.length > 0 && (
              <div>
                <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
                  {upcoming.length > 0 ? "Past & Other" : "All Bookings"}
                </h2>
                <div className="space-y-3">
                  {other.map((b, i) => (
                    <BookingCard key={b.id} booking={b} i={i} onCancel={handleCancel} isPending={deleteBooking.isPending} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}

function BookingCard({ booking, i, onCancel, isPending }: {
  booking: ReturnType<typeof useListBookings>["data"] extends (infer T)[] | undefined ? T : never;
  i: number;
  onCancel: (id: number) => void;
  isPending: boolean;
}) {
  if (!booking) return null;
  const StatusIcon = STATUS_ICONS[booking.status] ?? Clock;
  const canCancel = booking.status === "confirmed" || booking.status === "pending";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: i * 0.04, duration: 0.35 }}
      className="bg-white rounded-xl border border-border p-4 sm:p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <h3 className="font-semibold text-foreground">{booking.facilityName}</h3>
            <Badge variant="outline" className={`text-[11px] border ${STATUS_COLORS[booking.status]}`}>
              <StatusIcon size={10} className="mr-1 inline" />
              {booking.status}
            </Badge>
            <Badge variant="outline" className="text-[11px] capitalize">{booking.tenureType.replace("_", " ")}</Badge>
          </div>
          <div className="text-sm text-muted-foreground space-y-0.5">
            <p>{booking.professionalName} · {booking.professionalEmail}</p>
            <p className="flex items-center gap-1.5">
              <Calendar size={12} className="shrink-0" />
              {formatDateTime(booking.startTime)} – {new Date(booking.endTime).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true })}
            </p>
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="text-lg font-bold text-primary">₹{booking.totalAmount.toLocaleString("en-IN")}</div>
          {canCancel && (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <button className="text-xs text-red-500 hover:text-red-600 mt-1 transition-colors">Cancel</button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Cancel this booking?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will cancel your booking for <strong>{booking.facilityName}</strong>. This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Keep booking</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() => onCancel(booking.id)}
                    disabled={isPending}
                    className="bg-red-500 hover:bg-red-600"
                  >
                    Cancel booking
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
        </div>
      </div>
      {booking.notes && (
        <p className="mt-3 text-xs text-muted-foreground bg-muted/50 rounded-lg px-3 py-2 italic">"{booking.notes}"</p>
      )}
    </motion.div>
  );
}
