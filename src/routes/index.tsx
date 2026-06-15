import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/site/Hero";
import { QuickInfo } from "@/components/site/QuickInfo";
import { About } from "@/components/site/About";
import { Favorites } from "@/components/site/Favorites";
import { MenuTabs } from "@/components/site/MenuTabs";
import { Specials } from "@/components/site/Specials";
import { Atmosphere } from "@/components/site/Atmosphere";
import { Reviews } from "@/components/site/Reviews";
import { Contact } from "@/components/site/Contact";
import { Location } from "@/components/site/Location";

const schema = {
  "@context": "https://schema.org",
  "@type": "BarOrPub",
  name: "Mill Pond Tap & Grill",
  image: "/og-cover.jpg",
  description:
    "Cozy bar and grill in Dorchester, Ontario serving wings, fish & chips, pub classics, cold beer, with live music, sports nights and patio dining.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "2008 Dorchester Rd",
    addressLocality: "Dorchester",
    addressRegion: "ON",
    postalCode: "N0L 1G2",
    addressCountry: "CA",
  },
  telephone: "+1-519-202-0677",
  servesCuisine: ["Pub Food", "Canadian", "American"],
  priceRange: "$$",
  url: "/",
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mill Pond Tap & Grill | Dorchester Bar & Grill" },
      {
        name: "description",
        content:
          "Visit Mill Pond Tap & Grill in Dorchester, Ontario for good food, cold beer, wings, pub classics, live music, sports, and a friendly local dining experience.",
      },
      { property: "og:title", content: "Mill Pond Tap & Grill | Dorchester Bar & Grill" },
      {
        property: "og:description",
        content:
          "Good food, cold beer, great times. A cozy Dorchester bar & grill serving wings, fish & chips, pub classics & more.",
      },
      { property: "og:type", content: "restaurant" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(schema) },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Nav />
      <main>
        <Hero />
        <QuickInfo />
        <About />
        <Favorites />
        <MenuTabs />
        <Specials />
        <Atmosphere />
        <Reviews />
        <Contact />
        <Location />
      </main>
      <Footer />
    </div>
  );
}
