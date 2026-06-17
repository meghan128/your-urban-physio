import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";

const NAV_GROUPS = [
  {
    label: "Spaces",
    links: [
      { href: "/facilities", label: "All Facilities" },
      { href: "/partners", label: "Our Partners" },
    ],
  },
  {
    label: "Professionals",
    links: [
      { href: "/professionals", label: "Find Professionals" },
      { href: "/for-you", label: "Is This For You?" },
    ],
  },
  {
    label: "Company",
    links: [
      { href: "/about", label: "About Us" },
      { href: "/testimonials", label: "Testimonials" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    label: "My Bookings",
    href: "/dashboard",
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();
  const { isLoggedIn, profile, logout } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); setDropdownOpen(null); }, [location]);

  const isHome = location === "/";
  const isLight = scrolled || !isHome;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isLight ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-border" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/">
          <span className="flex items-center gap-2 cursor-pointer shrink-0">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
              </svg>
            </div>
            <span className={`font-bold text-base tracking-tight transition-colors ${isLight ? "text-foreground" : "text-white"}`}>
              Your Urban Physio
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-0.5 flex-1 justify-center">
          {NAV_GROUPS.map((group) =>
            "href" in group ? (
              <Link key={group.href} href={group.href!}>
                <span className={`px-4 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                  location === group.href
                    ? "text-primary bg-primary/10"
                    : isLight
                      ? "text-foreground/70 hover:text-foreground hover:bg-muted"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                }`}>
                  {group.label}
                </span>
              </Link>
            ) : (
              <div key={group.label} className="relative">
                <button
                  onMouseEnter={() => setDropdownOpen(group.label)}
                  onMouseLeave={() => setDropdownOpen(null)}
                  onClick={() => setDropdownOpen(dropdownOpen === group.label ? null : group.label)}
                  className={`flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                    group.links?.some((l) => location === l.href)
                      ? "text-primary bg-primary/10"
                      : isLight
                        ? "text-foreground/70 hover:text-foreground hover:bg-muted"
                        : "text-white/80 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {group.label}
                  <ChevronDown size={13} className={`transition-transform ${dropdownOpen === group.label ? "rotate-180" : ""}`} />
                </button>

                <AnimatePresence>
                  {dropdownOpen === group.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      onMouseEnter={() => setDropdownOpen(group.label)}
                      onMouseLeave={() => setDropdownOpen(null)}
                      className="absolute top-full left-0 mt-1 w-48 bg-white rounded-xl border border-border shadow-lg overflow-hidden"
                    >
                      {group.links?.map((l) => (
                        <Link key={l.href} href={l.href}>
                          <span className={`block px-4 py-2.5 text-sm cursor-pointer transition-colors ${
                            location === l.href
                              ? "text-primary bg-primary/5 font-medium"
                              : "text-foreground/70 hover:text-foreground hover:bg-muted"
                          }`}>
                            {l.label}
                          </span>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          )}
        </div>

        {/* Right: Auth + CTA */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          {isLoggedIn && profile ? (
            <div className="flex items-center gap-2">
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm ${isLight ? "border-border text-foreground" : "border-white/30 text-white"}`}>
                <User size={13} />
                <span className="font-medium truncate max-w-[100px]">{profile.name.split(" ")[0]}</span>
              </div>
              <button onClick={logout} className={`p-2 rounded-md transition-colors ${isLight ? "text-muted-foreground hover:text-foreground hover:bg-muted" : "text-white/60 hover:text-white"}`} title="Sign out">
                <LogOut size={15} />
              </button>
            </div>
          ) : null}
          <Link href="/book">
            <Button size="sm" className="gap-1.5">Book a Space</Button>
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className={`md:hidden p-2 rounded-md transition-colors ${isLight ? "text-foreground" : "text-white"}`}
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-border"
          >
            <div className="px-4 py-3 flex flex-col gap-0.5">
              {NAV_GROUPS.map((group) =>
                "href" in group ? (
                  <Link key={group.href} href={group.href!}>
                    <span className={`block px-3 py-2 text-sm font-medium rounded-md cursor-pointer ${location === group.href ? "text-primary bg-primary/10" : "text-foreground/70 hover:text-foreground hover:bg-muted"}`}>{group.label}</span>
                  </Link>
                ) : (
                  <div key={group.label}>
                    <p className="px-3 pt-3 pb-1 text-xs font-semibold text-muted-foreground uppercase tracking-widest">{group.label}</p>
                    {group.links?.map((l) => (
                      <Link key={l.href} href={l.href}>
                        <span className={`block px-3 py-2 text-sm rounded-md cursor-pointer ${location === l.href ? "text-primary bg-primary/10 font-medium" : "text-foreground/70 hover:text-foreground hover:bg-muted"}`}>{l.label}</span>
                      </Link>
                    ))}
                  </div>
                )
              )}
              <div className="pt-3 border-t border-border mt-2 flex flex-col gap-2">
                {isLoggedIn && profile && (
                  <div className="flex items-center justify-between px-3 py-2 bg-muted rounded-md">
                    <span className="text-sm font-medium text-foreground">{profile.name}</span>
                    <button onClick={logout} className="text-muted-foreground hover:text-foreground"><LogOut size={15} /></button>
                  </div>
                )}
                <Link href="/book"><Button size="sm" className="w-full">Book a Space</Button></Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
