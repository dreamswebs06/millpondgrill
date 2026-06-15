import { MapPin, Phone, Clock, Instagram, Facebook } from "lucide-react";
import { Reveal } from "./Reveal";

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-card/40 noise-overlay">
      <div className="mx-auto max-w-7xl px-5 py-16 grid gap-12 md:grid-cols-4">
        <Reveal className="md:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-primary to-secondary text-primary-foreground font-display text-xl font-bold shadow-glow">M</span>
            <div>
              <div className="font-display text-xl">Mill Pond Tap & Grill</div>
              <div className="text-xs uppercase tracking-[0.2em] text-primary">Good Food. Cold Beer. Great Times.</div>
            </div>
          </div>
          <p className="text-muted-foreground max-w-md text-sm leading-relaxed">
            Your local Dorchester spot for wings, fish & chips, cold drinks, live music, sports nights, and family-friendly dining.
          </p>
          <div className="flex gap-3 mt-5">
            <a href="#" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full btn-ghost-warm">
              <Instagram className="h-4 w-4" />
            </a>
            <a href="#" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-full btn-ghost-warm">
              <Facebook className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h4 className="font-display text-lg mb-4">Visit</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-3"><MapPin className="h-4 w-4 shrink-0 text-primary mt-0.5" /><span>2008 Dorchester Rd<br/>Dorchester, ON N0L 1G2</span></li>
            <li className="flex gap-3"><Phone className="h-4 w-4 shrink-0 text-primary mt-0.5" /><a href="tel:+15192020677" className="hover:text-primary">+1 519-202-0677</a></li>
            <li className="flex gap-3"><Clock className="h-4 w-4 shrink-0 text-primary mt-0.5" /><span>Open Daily<br/>Hours vary — call ahead</span></li>
          </ul>
        </Reveal>

        <Reveal delay={0.2}>
          <h4 className="font-display text-lg mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#menu" className="text-muted-foreground hover:text-primary">Menu</a></li>
            <li><a href="#contact" className="text-muted-foreground hover:text-primary">Reservations</a></li>
            <li><a href="https://www.google.com/maps/dir/?api=1&destination=2008+Dorchester+Rd,+Dorchester,+ON+N0L+1G2" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary">Directions</a></li>
            <li><a href="#specials" className="text-muted-foreground hover:text-primary">Specials</a></li>
            <li><a href="tel:+15192020677" className="text-muted-foreground hover:text-primary">Order Takeout</a></li>
          </ul>
          <a
            href="tel:+15192020677"
            className="btn-amber inline-flex items-center gap-2 px-5 py-2.5 rounded-full mt-6 animate-pulse-glow text-sm"
          >
            <Phone className="h-4 w-4" /> Call to Reserve
          </a>
        </Reveal>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-5 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} Mill Pond Tap & Grill. All rights reserved.</span>
          <span>Dorchester, Ontario · Canada</span>
        </div>
      </div>
    </footer>
  );
}
