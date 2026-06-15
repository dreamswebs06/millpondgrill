import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MapPin, UtensilsCrossed } from "lucide-react";
import heroImg from "@/assets/hero-pub.jpg";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.25]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="home" ref={ref} className="relative min-h-screen flex items-center overflow-hidden">
      <motion.div style={{ scale, y }} className="absolute inset-0 z-0">
        <img
          src={heroImg}
          alt="Cozy pub interior at Mill Pond Tap & Grill with warm amber lighting and cold beer on the bar"
          className="h-full w-full object-cover"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/60 to-background" />
        <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 40%, transparent, oklch(0.14 0.02 50 / 0.7))" }} />
      </motion.div>

      <motion.div style={{ opacity: fade }} className="relative z-10 mx-auto max-w-7xl px-5 pt-32 pb-20 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="inline-flex items-center gap-2 rounded-full glass-card px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-primary mb-7"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
          Dorchester · Ontario
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl sm:text-7xl lg:text-8xl leading-[1.02] text-balance max-w-4xl"
        >
          Good Food. <span className="text-gradient-amber">Cold Beer.</span><br />
          Great Times.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-7 max-w-xl text-base sm:text-lg text-cream/80 leading-relaxed"
        >
          Your local Dorchester spot for wings, fish & chips, cold drinks, live music, sports, and family-friendly dining.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <a href="#menu" className="btn-amber px-7 py-3.5 rounded-full inline-flex items-center gap-2 animate-pulse-glow">
            <UtensilsCrossed className="h-4 w-4" /> View Menu
          </a>
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=2008+Dorchester+Rd,+Dorchester,+ON+N0L+1G2"
            target="_blank"
            rel="noreferrer"
            className="btn-ghost-warm px-7 py-3.5 rounded-full inline-flex items-center gap-2"
          >
            <MapPin className="h-4 w-4" /> Get Directions
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="flex flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-cream/60">
          Scroll
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="h-10 w-px bg-gradient-to-b from-primary to-transparent"
          />
        </div>
      </motion.div>
    </section>
  );
}
