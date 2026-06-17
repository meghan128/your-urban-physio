import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-foreground text-white/70 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-white/10">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
                </svg>
              </div>
              <span className="text-white font-bold text-base">Your Urban Physio</span>
            </div>
            <p className="text-sm leading-relaxed">The Airbnb for physiotherapy. Flexible clinical space in FC Road, Pune.</p>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-3">Spaces</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/facilities"><span className="hover:text-white transition-colors cursor-pointer">Consultation Rooms</span></Link></li>
              <li><Link href="/facilities"><span className="hover:text-white transition-colors cursor-pointer">Gym Studio</span></Link></li>
              <li><Link href="/facilities"><span className="hover:text-white transition-colors cursor-pointer">Massage Rooms</span></Link></li>
              <li><Link href="/book"><span className="hover:text-white transition-colors cursor-pointer">Book a Space</span></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-3">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/professionals"><span className="hover:text-white transition-colors cursor-pointer">Find Professionals</span></Link></li>
              <li><Link href="/dashboard"><span className="hover:text-white transition-colors cursor-pointer">Manage Bookings</span></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-3">Location</h4>
            <address className="not-italic text-sm space-y-1">
              <p>FC Road</p>
              <p>Pune, Maharashtra</p>
              <p>India</p>
              <p className="mt-3">Open 7 am – 9 pm daily</p>
            </address>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs">
          <p>© 2026 Your Urban Physio. All rights reserved.</p>
          <p>Space-as-a-Service for healthcare professionals</p>
        </div>
      </div>
    </footer>
  );
}
