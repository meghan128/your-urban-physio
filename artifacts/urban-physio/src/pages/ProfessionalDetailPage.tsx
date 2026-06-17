import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Star, Calendar, Languages, Phone, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useGetProfessional, getGetProfessionalQueryKey } from "@workspace/api-client-react";

export default function ProfessionalDetailPage() {
  const params = useParams<{ id: string }>();
  const id = Number(params.id);

  const { data: pro, isLoading } = useGetProfessional(id, {
    query: { enabled: !!id, queryKey: getGetProfessionalQueryKey(id) },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-28 pb-12 space-y-4">
          <Skeleton className="h-6 w-24" />
          <div className="flex gap-5">
            <Skeleton className="w-20 h-20 rounded-2xl" />
            <div className="space-y-2 flex-1">
              <Skeleton className="h-7 w-48" />
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-4 w-24" />
            </div>
          </div>
          <Skeleton className="h-32 w-full rounded-xl" />
        </div>
      </div>
    );
  }

  if (!pro) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <AlertCircle size={40} className="text-muted-foreground mx-auto mb-3" />
          <p className="text-foreground font-medium">Professional not found</p>
          <Link href="/professionals"><Button variant="outline" className="mt-4">Back to Professionals</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-24 pb-16">
        <Link href="/professionals">
          <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">
            <ArrowLeft size={16} /> All Professionals
          </button>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="bg-white rounded-2xl border border-border p-8"
        >
          {/* Header */}
          <div className="flex items-start gap-5 mb-6">
            <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 text-primary font-bold text-3xl">
              {pro.name.charAt(0)}
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h1 className="text-2xl font-bold text-foreground">{pro.name}</h1>
                  <p className="text-primary font-medium mt-0.5">{pro.specialization}</p>
                </div>
                {pro.isFeatured && (
                  <Badge className="bg-primary/10 text-primary border-0">Featured</Badge>
                )}
              </div>
              <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Star size={13} className="text-amber-400 fill-amber-400" />
                  <span className="font-medium text-foreground">{pro.rating.toFixed(1)}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar size={13} />
                  {pro.totalBookings} sessions completed
                </div>
              </div>
            </div>
          </div>

          {/* Credentials */}
          <div className="bg-muted/50 rounded-xl p-4 mb-6">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">Credentials</p>
            <p className="text-sm text-foreground">{pro.credentials}</p>
          </div>

          {/* Bio */}
          <div className="mb-6">
            <h2 className="text-base font-semibold text-foreground mb-2">About</h2>
            <p className="text-muted-foreground leading-relaxed text-sm">{pro.bio}</p>
          </div>

          {/* Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {pro.languages && pro.languages.length > 0 && (
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Languages size={15} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-medium tracking-wide">Languages</p>
                  <p className="text-sm font-medium text-foreground mt-0.5">{pro.languages.join(", ")}</p>
                </div>
              </div>
            )}
            {pro.phone && (
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Phone size={15} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-medium tracking-wide">Contact</p>
                  <p className="text-sm font-medium text-foreground mt-0.5">{pro.phone}</p>
                </div>
              </div>
            )}
          </div>

          {/* CTA */}
          <div className="border-t border-border pt-6 flex flex-col sm:flex-row gap-3">
            <Link href="/book" className="flex-1">
              <Button className="w-full gap-2">Book a Consultation</Button>
            </Link>
            <Link href="/facilities" className="flex-1">
              <Button variant="outline" className="w-full">Browse Available Spaces</Button>
            </Link>
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}
