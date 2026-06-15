import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import wings from "@/assets/food-wings.jpg";
import fish from "@/assets/food-fish.jpg";
import philly from "@/assets/food-philly.jpg";
import poutine from "@/assets/food-poutine.jpg";
import fries from "@/assets/food-fries.jpg";
import skins from "@/assets/food-skins.jpg";
import flat from "@/assets/food-flatbread.jpg";
import beer from "@/assets/food-beer.jpg";

const items = [
  { name: "Wings", desc: "Crispy, saucy, your way.", img: wings },
  { name: "Fish & Chips", desc: "Golden battered classic.", img: fish },
  { name: "Philly Cheesesteak", desc: "Loaded & melty.", img: philly },
  { name: "Fajita Wrap", desc: "Sizzling pepper goodness.", img: philly },
  { name: "Poutine", desc: "Fries, curds, gravy. Done right.", img: poutine },
  { name: "Sweet Potato Fries", desc: "Crispy with creamy dip.", img: fries },
  { name: "Boneless Wings", desc: "All flavor, no fuss.", img: wings },
  { name: "Potato Skins", desc: "Bacon, cheese, sour cream.", img: skins },
  { name: "Chicken Flatbread", desc: "Wood-fired & fresh.", img: flat },
  { name: "Cocktails & Beer", desc: "Always cold, always pouring.", img: beer },
];

export function Favorites() {
  return (
    <section className="relative py-28 lg:py-32 bg-card/30">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-[0.3em] text-primary">Crowd Pleasers</span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl mt-4 text-balance">
            Local <span className="text-gradient-amber">Favorites</span>
          </h2>
          <p className="mt-5 text-muted-foreground">The dishes our regulars order again and again.</p>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {items.map((it, i) => (
            <motion.article
              key={it.name + i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (i % 5) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-2xl glass-card shadow-card cursor-pointer"
            >
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={it.img}
                  alt={it.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-115"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/30 to-transparent" />
                {/* Steam */}
                <div className="absolute top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="block h-12 w-1 rounded-full bg-cream/40 blur-md animate-steam" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="font-display text-lg leading-tight">{it.name}</h3>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{it.desc}</p>
              </div>
              <div className="absolute inset-0 rounded-2xl ring-0 ring-primary/0 group-hover:ring-2 group-hover:ring-primary/40 transition-all pointer-events-none" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
