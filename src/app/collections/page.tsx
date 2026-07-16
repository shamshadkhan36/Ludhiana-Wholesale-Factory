"use client";

import React from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ArrowUpRight, Sparkles } from "lucide-react";

interface CollectionItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  href: string;
}

export default function CollectionsPage() {
  const collections: CollectionItem[] = [
    {
      id: "c1",
      name: "New Arrivals",
      tagline: "The Contemporary Line",
      description: "Direct-loom garments fresh from the stitching checks. Features premium cashmere winterwear and linen summer shirts.",
      image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=700&auto=format&fit=crop&q=80",
      href: "/shop?collection=new-arrivals"
    },
    {
      id: "c2",
      name: "Best Sellers",
      tagline: "The Premium Essentials",
      description: "Apparel lines preferred by thousands of retail boutiques across India. Time-tested cuts and double-stitch durability.",
      image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=700&auto=format&fit=crop&q=80",
      href: "/shop?collection=best-sellers"
    },
    {
      id: "c3",
      name: "Trending Streetwear",
      tagline: "Street Comfort Capsule",
      description: "Oversized fit heavyweight loopback French Terry hoodies and 280 GSM combed cotton tees. Designed for college streetwear lines.",
      image: "https://images.unsplash.com/photo-1621905252507-b354bc25edac?w=700&auto=format&fit=crop&q=80",
      href: "/shop?collection=trending"
    },
    {
      id: "c4",
      name: "Festival Collection",
      tagline: "Heritage Ethnic Wear",
      description: "Banarasi silk sherwanis and gota-patti embroidered velvet lehenga sets. Handcrafted patterns weave Indian culture into fabrics.",
      image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=700&auto=format&fit=crop&q=80",
      href: "/shop?collection=festival-collection"
    },
    {
      id: "c5",
      name: "Winter Collection",
      tagline: "ThermalCashmere Blends",
      description: "Double-faced cashmere overcoats and heavy honeycomb cable knit cardigans. Tailored to withstand severe cold in style.",
      image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=700&auto=format&fit=crop&q=80",
      href: "/shop?collection=winter-collection"
    },
    {
      id: "c6",
      name: "Summer Collection",
      tagline: "Flowing Belgian Flax Linens",
      description: "Breathable Peruvian Pima cotton Henleys and relaxed Belgian flax casual shirts. Pre-washed for a soft finish under summer suns.",
      image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=700&auto=format&fit=crop&q=80",
      href: "/shop?collection=summer-collection"
    }
  ];

  return (
    <>
      <Header />

      <main className="flex-grow py-16 px-4 sm:px-8 bg-luxury-beige">
        <div className="max-w-7xl mx-auto space-y-16">
          {/* Header Title */}
          <div className="border-b border-luxury-cream pb-8 text-center space-y-2">
            <span className="text-[10px] uppercase tracking-[0.25em] text-luxury-gold font-bold block">
              Lookbook Portfolios
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-wide text-luxury-black">
              Curated Collections
            </h1>
            <p className="text-xs text-luxury-charcoal/60 font-sans max-w-sm mx-auto">
              Explore custom capsule lines tailored from raw fibers at our Ludhiana garment factories.
            </p>
          </div>

          {/* Grid Layout (3 Column Asymmetric Look on Desktop) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {collections.map((col) => (
              <div
                key={col.id}
                className="group relative flex flex-col justify-between border border-luxury-gold/5 bg-luxury-cream/10 p-3 hover:shadow-lg transition-all duration-500"
              >
                {/* Photo frame */}
                <div className="relative aspect-[4/5] bg-luxury-cream overflow-hidden border border-luxury-gold/10">
                  <img
                    src={col.image}
                    alt={col.name}
                    className="w-full h-full object-cover object-center scale-[1.02] group-hover:scale-107 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/90 via-luxury-black/20 to-transparent" />

                  {/* Tagline */}
                  <div className="absolute top-4 left-4 inline-flex items-center gap-1 bg-luxury-black/60 backdrop-blur-xs border border-luxury-gold/30 px-2 py-0.5">
                    <Sparkles className="h-3 w-3 text-luxury-gold" />
                    <span className="text-[8px] font-sans font-bold uppercase tracking-widest text-luxury-gold-light">
                      {col.tagline}
                    </span>
                  </div>

                  {/* Name details */}
                  <div className="absolute bottom-6 left-6 right-6 text-luxury-beige space-y-1.5">
                    <h2 className="font-serif text-2xl font-bold tracking-wide">
                      {col.name}
                    </h2>
                    <p className="text-[11px] text-luxury-beige/70 leading-relaxed font-sans line-clamp-2">
                      {col.description}
                    </p>
                  </div>
                </div>

                {/* Button Action */}
                <div className="mt-4 pt-3 border-t border-luxury-cream/50">
                  <Link href={col.href}>
                    <button className="w-full py-3 bg-transparent text-luxury-black border border-luxury-black hover:bg-luxury-black hover:text-luxury-beige font-sans text-[10px] uppercase font-bold tracking-widest flex items-center justify-center gap-1.5 transition-all focus:outline-none">
                      Explore Line <ArrowUpRight className="h-4 w-4 text-luxury-gold" />
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
