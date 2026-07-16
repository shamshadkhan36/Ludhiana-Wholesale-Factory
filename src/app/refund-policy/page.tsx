"use client";

import React from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function RefundPolicy() {
  return (
    <>
      <Header />

      <main className="flex-grow py-16 px-4 sm:px-8 bg-luxury-beige">
        <div className="max-w-3xl mx-auto space-y-8 text-luxury-black font-sans text-xs sm:text-sm leading-relaxed">
          <div className="border-b border-luxury-cream pb-6 text-center space-y-1">
            <span className="text-[9px] uppercase tracking-widest text-luxury-gold font-bold block">
              Legal Document
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-wide">
              Refund & Return Policy
            </h1>
            <p className="text-[10px] text-luxury-charcoal/50">Last updated: July 16, 2026</p>
          </div>

          <div className="space-y-6">
            <h2 className="font-serif text-lg font-bold text-luxury-black">1. Retail Return Window</h2>
            <p className="text-luxury-charcoal/80">
              For standard retail customer purchases, we offer a 15-day return window. Garments must be unworn,
              unwashed, and retain their original factory tags to qualify for full refunds.
            </p>

            <h2 className="font-serif text-lg font-bold text-luxury-black">2. B2B Wholesale Shipments</h2>
            <p className="text-luxury-charcoal/80">
              We do not accept returns on wholesale bulk orders unless the garments contain manufacturing defects or
              weaving structural damage. Defect claims must be filed with photos within 48 hours of cargo delivery.
            </p>

            <h2 className="font-serif text-lg font-bold text-luxury-black">3. Custom Labeling & Tags Runs</h2>
            <p className="text-luxury-charcoal/80">
              Garments custom embroidery-stitched or labeled to your business metrics are strictly non-refundable and
              non-returnable, except in cases of incorrect sizing weavers.
            </p>

            <h2 className="font-serif text-lg font-bold text-luxury-black">4. Processing Timelines</h2>
            <p className="text-luxury-charcoal/80">
              Approved refunds are credited to the customer&apos;s original banking node within 7-10 working days of
              the returned crate arriving at our central Ludhiana factory checkpost.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
