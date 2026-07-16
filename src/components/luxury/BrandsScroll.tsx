"use client";

import React from "react";

export const BrandsScroll: React.FC = () => {
  const brands = [
    "REID & TAYLOR",
    "MONTE CARLO SUPPLIES",
    "LIFESTYLE APPARELS",
    "WESTSIDE GARMENTS",
    "BLACKBERRYS CO-STITCH",
    "FABINDIA PARTNERS",
    "PETER ENGLAND WHOLESALE",
    "RAYMOND CLOTHING LINE"
  ];

  return (
    <section className="py-12 bg-luxury-cream/30 border-b border-luxury-gold/10 overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-4 mb-4 text-center">
        <p className="text-[9px] uppercase tracking-[0.3em] text-luxury-charcoal/50 font-bold">
          Trusted Garment Manufacturer for Retail Brands
        </p>
      </div>

      <div className="relative w-full flex items-center overflow-hidden py-3">
        {/* Infinite CSS Ticker */}
        <div className="animate-scroll-text flex gap-12 text-sm sm:text-base font-serif font-semibold tracking-[0.25em] text-luxury-charcoal/70 uppercase">
          {Array(4)
            .fill(brands)
            .flat()
            .map((brand, idx) => (
              <span key={idx} className="whitespace-nowrap flex items-center gap-12">
                {brand} <span className="text-luxury-gold text-xs">&diams;</span>
              </span>
            ))}
        </div>
      </div>
    </section>
  );
};
