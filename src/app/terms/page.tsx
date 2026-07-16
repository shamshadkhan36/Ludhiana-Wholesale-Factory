"use client";

import React from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function TermsOfService() {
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
              Terms of Service
            </h1>
            <p className="text-[10px] text-luxury-charcoal/50">Last updated: July 16, 2026</p>
          </div>

          <div className="space-y-6">
            <h2 className="font-serif text-lg font-bold text-luxury-black">1. Wholesale Pricing Commitments</h2>
            <p className="text-luxury-charcoal/80">
              By accessing ludhianawholesalefactory.com and ordering in bulk, you agree to our minimum wholesale
              purchase guidelines (MOQ). Bulk pricing scales apply ONLY to orders meeting the specific quantity metrics
              displayed.
            </p>

            <h2 className="font-serif text-lg font-bold text-luxury-black">2. Custom Manufacturing Weaves</h2>
            <p className="text-luxury-charcoal/80">
              Custom labeling, tagging, and embroidery contracts require a verified advance settlement. Once dye slots
              and knitting looms are locked for custom tagging lines, cancellations are not permitted.
            </p>

            <h2 className="font-serif text-lg font-bold text-luxury-black">3. Delivery & Freight Claims</h2>
            <p className="text-luxury-charcoal/80">
              LWF coordinates PAN-India dispatch via certified freight handlers. Transit timelines are estimates; we
              are not liable for logistics delays caused by extreme weather patterns or highway conditions.
            </p>

            <h2 className="font-serif text-lg font-bold text-luxury-black">4. Jurisdiction</h2>
            <p className="text-luxury-charcoal/80">
              Any commercial disputes or legal claims originating from transactions on this storefront fall under
              the exclusive jurisdiction of the courts in Ludhiana, Punjab.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
