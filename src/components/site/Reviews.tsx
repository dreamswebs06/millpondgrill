import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Reveal } from "./Reveal";

const reviews = [
  { theme: "Friendly Service", body: "Warm welcome the second you walk in. Staff treats you like family." },
  { theme: "Great Wings", body: "Crispy, saucy, hot — exactly how wings should be." },
  { theme: "Hidden Gem", body: "Tucked-away local spot. Better than half the bars in the city." },
  { theme: "Family Feel", body: "We bring the kids and never feel out of place. Everyone is happy." },
  { theme: "Fish & Chips", body: "Golden, flaky, generous portion. Tartar is the real deal." },
  { theme: "Good Atmosphere", body: "Cozy lighting, good music, ice-cold beer. Just feels right." },
];

export function Reviews() {
  return (
    <section id="reviews" className="relative py-28 lg:py-32 bg-card/30">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-[0.3em] text-primary">Word of Mouth</span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl mt-4 text-balance">
            Loved by <span className="text-gradient-amber">Locals</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <motion.figure
              key={r.theme}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              className="glass-card rounded-3xl p-7 relative"
            >
              <Quote className="absolute top-5 right-5 h-8 w-8 text-primary/15" />
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, s) => (
                  <motion.span
                    key={s}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 + s * 0.07 + 0.2, type: "spring" }}
                  >
                    <Star className="h-4 w-4 fill-primary text-primary" />
                  </motion.span>
                ))}
              </div>
              <blockquote className="text-cream/90 leading-relaxed">"{r.body}"</blockquote>
              <figcaption className="mt-5 pt-5 border-t border-border flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium">Guest Review</div>
                  <div className="text-xs text-muted-foreground">{r.theme}</div>
                </div>
                <div className="h-9 w-9 rounded-full bg-gradient-to-br from-primary to-secondary grid place-items-center text-primary-foreground text-xs font-bold">
                  ★
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
