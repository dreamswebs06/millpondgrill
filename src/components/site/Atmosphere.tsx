import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "./Reveal";
import bar from "@/assets/atmos-bar.jpg";
import dining2 from "@/assets/atmos-dining2.jpg";
import patio from "@/assets/atmos-patio.jpg";
import music from "@/assets/atmos-music.jpg";
import sports from "@/assets/atmos-sports.jpg";
import dining from "@/assets/atmos-dining.jpg";

const imgs = [
  { src: bar, alt: "Pub bar with beer taps", span: "row-span-2" },
  { src: patio, alt: "Outdoor patio with string lights", span: "" },
  { src: music, alt: "Live music at the pub", span: "" },
  { src: dining2, alt: "Cozy dining area", span: "" },
  { src: sports, alt: "Sports TV night at the bar", span: "row-span-2" },
  { src: dining, alt: "Friends dining together", span: "" },
];

function ParallaxImg({ src, alt, span }: { src: string; alt: string; span: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [30, -30]);
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`relative overflow-hidden rounded-3xl shadow-card group ${span}`}
    >
      <motion.img
        style={{ y }}
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover scale-110 transition-transform duration-1000 group-hover:scale-125"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  );
}

export function Atmosphere() {
  return (
    <section id="gallery" className="relative py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-[0.3em] text-primary">The Vibe</span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl mt-4 text-balance">
            Come for the Food. <br />
            Stay for the <span className="text-gradient-amber">Vibe.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 auto-rows-[200px] sm:auto-rows-[260px] gap-4 sm:gap-6">
          {imgs.map((im, i) => (
            <ParallaxImg key={i} {...im} />
          ))}
        </div>
      </div>
    </section>
  );
}
