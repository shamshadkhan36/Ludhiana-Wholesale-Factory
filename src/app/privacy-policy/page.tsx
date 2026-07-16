"use client";

import React from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function PrivacyPolicy() {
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
              Privacy Policy
            </h1>
            <p className="text-[10px] text-luxury-charcoal/50">Last updated: July 16, 2026</p>
          </div>

          <div className="space-y-6">
            <h2 className="font-serif text-lg font-bold text-luxury-black">1. Sourcing Data Protection</h2>
            <p className="text-luxury-charcoal/80">
              Ludhiana Wholesale Factory (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) operates
              ludhianawholesalefactory.com. We respect the privacy of our wholesale partners, boutique owners, and
              retail buyers. This statement explains our practices regarding database logs, corporate registries,
              and transaction details.
            </p>

            <h2 className="font-serif text-lg font-bold text-luxury-black">2. Information Collection</h2>
            <p className="text-luxury-charcoal/80">
              When you submit a B2B Partnership inquiry or create a customer profile, we collect name, email,
              active phone lines, company registry titles, and company GSTIN numbers. This details helps verify your B2B
              status to unlock scale pricing.
            </p>

            <h2 className="font-serif text-lg font-bold text-luxury-black">3. Database Security Checks</h2>
            <p className="text-luxury-charcoal/80">
              Your profile passwords, billing addresses, and order histories are secured behind digital encryption
              protocols. We never sell, lease, or distribute private details records to third-party marketing networks.
            </p>

            <h2 className="font-serif text-lg font-bold text-luxury-black">4. Compliance Invoices</h2>
            <p className="text-luxury-charcoal/80">
              In accordance with Indian tax laws, GST invoices containing registered GSTIN details are filed
              monthly with the central database to facilitate input tax credits.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
