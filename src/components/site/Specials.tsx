import { motion } from "framer-motion";
import { Drumstick, Music, Tv, Sun, Beer } from "lucide-react";
import { Reveal } from "./Reveal";

const specials = [
  { icon: Drumstick, title: "Wing Night", body: "Our signature wings, your favourite sauce. Ask about today's deal." },
  { icon: Music, title: "Live Music", body: "Local artists, acoustic sets, weekend energy. Pull up a chair." },
  { icon: Tv, title: "Sports Nights", body: "All the games, all the screens. Cold beer in hand." },
  { icon: Sun, title: "Patio Season", body: "Sunny afternoons & string-lit evenings on the patio." },
  { icon: Beer, title: "Cold Beer Specials", body: "Rotating taps & domestic bottles. Always pouring." },
];

export function Specials() {
  return (
    <section id="specials" className="relative py-28 lg:py-32 bg-card/30 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-[0.3em] text-primary">Don't Miss</span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl mt-4 text-balance">
            Weekly Specials & <span className="text-gradient-amber">What's Happening</span>
          </h2>
        </Reveal>

        <div className="mt-14 overflow-x-auto -mx-5 px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex gap-5 min-w-max snap-x snap-mandatory">
            {specials.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  whileHover={{ y: -6 }}
                  className="snap-start w-[280px] sm:w-[320px] shrink-0 glass-card rounded-3xl p-7 relative overflow-hidden group"
                >
                  <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-primary/10 blur-3xl group-hover:bg-primary/20 transition-colors" />
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-primary-foreground shadow-glow relative">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-2xl mt-5 relative">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed relative">{s.body}</p>
                  <div className="mt-6 text-xs uppercase tracking-[0.2em] text-primary relative">
                    Call for details →
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
