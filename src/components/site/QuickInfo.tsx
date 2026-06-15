import { motion } from "framer-motion";
import { MapPin, Utensils, Music, Tv, Users, Phone } from "lucide-react";

const items = [
  { icon: MapPin, label: "Dorchester, ON" },
  { icon: Utensils, label: "Dine-In · Takeout" },
  { icon: Music, label: "Live Music" },
  { icon: Tv, label: "Sports Nights" },
  { icon: Users, label: "Family Friendly" },
  { icon: Phone, label: "+1 519-202-0677", href: "tel:+15192020677" },
];

export function QuickInfo() {
  return (
    <section className="relative py-10 border-y border-border bg-card/30 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
        {items.map((it, i) => {
          const Icon = it.icon;
          const inner = (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              className="flex items-center gap-3 group"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary/10 border border-primary/20 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                <Icon className="h-4 w-4" />
              </span>
              <span className="text-sm text-cream/90 min-w-0 truncate">{it.label}</span>
            </motion.div>
          );
          return it.href ? (
            <a key={i} href={it.href}>{inner}</a>
          ) : (
            <div key={i}>{inner}</div>
          );
        })}
      </div>
    </section>
  );
}
