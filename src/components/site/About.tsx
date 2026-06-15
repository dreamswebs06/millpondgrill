import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "./Reveal";
import beerImg from "@/assets/food-beer.jpg";
import patioImg from "@/assets/atmos-patio.jpg";
import diningImg from "@/assets/atmos-dining.jpg";
import wingsImg from "@/assets/food-wings.jpg";

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-30, 60]);
  const y3 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y4 = useTransform(scrollYProgress, [0, 1], [-50, 30]);

  const cards = [
    { src: wingsImg, label: "Hot Food", y: y1 },
    { src: beerImg, label: "Cold Beer", y: y2 },
    { src: patioImg, label: "Patio", y: y3 },
    { src: diningImg, label: "Family Feel", y: y4 },
  ];

  return (
    <section id="about" ref={ref} className="relative py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-5 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div>
          <Reveal direction="left">
            <span className="text-xs uppercase tracking-[0.3em] text-primary">Our Story</span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl mt-4 leading-tight text-balance">
              A Local Spot <br />
              With a <span className="text-gradient-amber">Family Feel</span>
            </h2>
          </Reveal>
          <Reveal direction="left" delay={0.15}>
            <p className="mt-7 text-lg text-muted-foreground leading-relaxed">
              Mill Pond Tap & Grill is a cozy, casual bar and grill in Dorchester where locals gather
              for hot food, cold beer, friendly service, sports, live music, and relaxed nights out.
            </p>
          </Reveal>
          <Reveal direction="left" delay={0.3}>
            <div className="mt-8 grid grid-cols-3 gap-4 max-w-md">
              {[
                { n: "10+", l: "Years Local" },
                { n: "100%", l: "Hometown" },
                { n: "7", l: "Days a Week" },
              ].map((s) => (
                <div key={s.l} className="glass-card rounded-2xl p-4 text-center">
                  <div className="font-display text-3xl text-primary">{s.n}</div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="relative grid grid-cols-2 gap-4 sm:gap-6">
          {cards.map((c, i) => (
            <motion.div
              key={c.label}
              style={{ y: c.y }}
              className={`relative overflow-hidden rounded-3xl shadow-card group ${
                i % 2 === 0 ? "mt-12" : ""
              }`}
            >
              <img
                src={c.src}
                alt={c.label}
                loading="lazy"
                className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="font-display text-xl text-cream">{c.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
