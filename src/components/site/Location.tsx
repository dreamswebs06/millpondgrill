import { motion } from "framer-motion";
import { MapPin, Car, Clock } from "lucide-react";
import { Reveal } from "./Reveal";

export function Location() {
  return (
    <section className="relative py-28 lg:py-32 bg-card/30">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-[0.3em] text-primary">Find Us</span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl mt-4 text-balance">
            Find Us in <span className="text-gradient-amber">Dorchester</span>
          </h2>
          <p className="mt-5 text-muted-foreground">
            Easy spot for lunch, dinner, drinks, and group nights.
          </p>
        </Reveal>

        <div className="mt-14 grid lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 overflow-hidden rounded-3xl glass-card shadow-card aspect-[16/10] relative"
          >
            <iframe
              title="Mill Pond Tap & Grill location map"
              src="https://www.google.com/maps?q=2008+Dorchester+Rd,+Dorchester,+ON+N0L+1G2&output=embed"
              className="h-full w-full border-0 grayscale-[20%] contrast-110"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          <div className="grid gap-4">
            {[
              { icon: MapPin, title: "Address", body: "2008 Dorchester Rd, Dorchester, ON N0L 1G2" },
              { icon: Car, title: "Free Parking", body: "Plenty of space — pull right in." },
              { icon: Clock, title: "Drop In", body: "Lunch, dinner, drinks, late nights." },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="glass-card rounded-2xl p-6 flex gap-4"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary/15 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-display text-lg">{item.title}</div>
                    <p className="text-sm text-muted-foreground mt-1">{item.body}</p>
                  </div>
                </motion.div>
              );
            })}
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=2008+Dorchester+Rd,+Dorchester,+ON+N0L+1G2"
              target="_blank" rel="noreferrer"
              className="btn-amber inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full"
            >
              <MapPin className="h-4 w-4" /> Open in Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
