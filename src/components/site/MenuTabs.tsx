import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download } from "lucide-react";
import { Reveal } from "./Reveal";

type Item = { name: string; desc: string; price: string };
type Tab = { id: string; label: string; items: Item[] };

const tabs: Tab[] = [
  {
    id: "starters",
    label: "Starters",
    items: [
      { name: "Potato Skins", desc: "Loaded with bacon, cheddar & green onion.", price: "Ask in restaurant" },
      { name: "Nacho Mountain", desc: "House-fried tortillas, melted cheese, salsa.", price: "Ask in restaurant" },
      { name: "Mozzarella Sticks", desc: "Golden crisp, marinara dip.", price: "Ask in restaurant" },
      { name: "Chicken Flatbread", desc: "Herb chicken, mozza, fresh basil.", price: "Ask in restaurant" },
    ],
  },
  {
    id: "wings",
    label: "Wings",
    items: [
      { name: "Classic Wings (1lb)", desc: "Choose your sauce. Crispy every time.", price: "Ask in restaurant" },
      { name: "Boneless Wings", desc: "All flavor. No bones to fight.", price: "Ask in restaurant" },
      { name: "Wing Combo", desc: "Wings + fries + drink.", price: "Ask in restaurant" },
      { name: "Wing Sauces", desc: "Hot · Honey Garlic · BBQ · Mill Pond House.", price: "Included" },
    ],
  },
  {
    id: "classics",
    label: "Pub Classics",
    items: [
      { name: "Fish & Chips", desc: "Battered haddock, fries, slaw, tartar.", price: "Ask in restaurant" },
      { name: "Bacon Cheeseburger", desc: "Smash patty, aged cheddar, smoky bacon.", price: "Ask in restaurant" },
      { name: "Poutine", desc: "Fries, fresh cheese curds, hot gravy.", price: "Ask in restaurant" },
      { name: "Sweet Potato Fries", desc: "Side or share. Chipotle aioli.", price: "Ask in restaurant" },
    ],
  },
  {
    id: "wraps",
    label: "Wraps & Sandwiches",
    items: [
      { name: "Philly Cheesesteak", desc: "Shaved beef, peppers, onions, melted cheese.", price: "Ask in restaurant" },
      { name: "Fajita Wrap", desc: "Grilled chicken, peppers, salsa.", price: "Ask in restaurant" },
      { name: "Crispy Chicken Wrap", desc: "Lettuce, tomato, ranch.", price: "Ask in restaurant" },
      { name: "Club Sandwich", desc: "Triple stack, fries on the side.", price: "Ask in restaurant" },
    ],
  },
  {
    id: "drinks",
    label: "Drinks",
    items: [
      { name: "Cold Draft Beer", desc: "Local & domestic on tap.", price: "Ask in restaurant" },
      { name: "Bottled Beer", desc: "Wide selection, always cold.", price: "Ask in restaurant" },
      { name: "House Cocktails", desc: "Caesars, highballs, classics done right.", price: "Ask in restaurant" },
      { name: "Wine & Coolers", desc: "Reds, whites, seasonal pours.", price: "Ask in restaurant" },
    ],
  },
  {
    id: "kids",
    label: "Kids Menu",
    items: [
      { name: "Mini Burger & Fries", desc: "Little hands, big smiles.", price: "Ask in restaurant" },
      { name: "Chicken Fingers", desc: "Crispy with dip & fries.", price: "Ask in restaurant" },
      { name: "Mac & Cheese", desc: "Creamy and golden.", price: "Ask in restaurant" },
      { name: "Kids Grilled Cheese", desc: "Comfort classic.", price: "Ask in restaurant" },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    items: [
      { name: "Brownie Sundae", desc: "Warm brownie, ice cream, hot fudge.", price: "Ask in restaurant" },
      { name: "Cheesecake", desc: "Rich, smooth, classic.", price: "Ask in restaurant" },
      { name: "Apple Crisp", desc: "Warm with vanilla ice cream.", price: "Ask in restaurant" },
    ],
  },
];

export function MenuTabs() {
  const [active, setActive] = useState(tabs[0].id);
  const current = tabs.find((t) => t.id === active)!;

  return (
    <section id="menu" className="relative py-28 lg:py-32">
      <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-radial-glow)" }} />
      <div className="mx-auto max-w-7xl px-5">
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-[0.3em] text-primary">Browse the Menu</span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl mt-4 text-balance">
            Made for <span className="text-gradient-amber">Sharing</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-wrap justify-center gap-2 sm:gap-3">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setActive(t.id)}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-sm transition-all ${
                  active === t.id
                    ? "btn-amber"
                    : "btn-ghost-warm"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="grid sm:grid-cols-2 gap-4"
            >
              {current.items.map((it, i) => (
                <motion.div
                  key={it.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.45 }}
                  className="glass-card rounded-2xl p-5 hover:border-primary/40 transition-colors"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-xl">{it.name}</h3>
                    <span className="text-xs text-primary whitespace-nowrap">{it.price}</span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{it.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="text-center mt-12">
            <a
              href="tel:+15192020677"
              className="btn-ghost-warm inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm"
            >
              <Download className="h-4 w-4" /> Download Menu PDF (Coming Soon)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
