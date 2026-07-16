"use client";

import React from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LuxuryAccordion, LuxuryButton } from "@/components/ui/LuxuryUI";
import { Landmark, Sparkles, Scale, Heart } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  const faqItems = [
    {
      id: "faq-moq",
      title: "What are your wholesale Minimum Order Quantity (MOQ) thresholds?",
      content: "Our B2B direct-factory wholesale prices unlock at small quantities starting from 15 pieces (for luxury hand-woven Pashmina shawls) up to 100-150 pieces (for raw selvedge denim jeans and Pima cotton basic t-shirts). You can check the threshold printed on each garment details sheet."
    },
    {
      id: "faq-custom",
      title: "Do you offer private labeling, customized tags, and brand embroidery?",
      content: "Yes. For wholesale orders exceeding 150 pieces per style/color variant, our Ludhiana weaving divisions offer custom brand embroidery, woven tags, cardboard hangtags, and bespoke packaging boxes based on your styling files."
    },
    {
      id: "faq-shipping",
      title: "How long does PAN-India freight shipping take from Ludhiana?",
      content: "In-stock wholesale orders are packed and dispatched from Ludhiana within 24-48 working hours. Delivery to metro zones (Delhi, Mumbai, Bengaluru, Chennai) takes 3-5 working days. Remote tier-3 zones take 5-7 working days."
    },
    {
      id: "faq-gst",
      title: "Can we get a GST tax invoice to claim input credits?",
      content: "Absolutely. We are a registered Pvt. Ltd. corporation. Enter your verified corporate GSTIN and company details during checkout or partnership form submissions. COMPLIANT GST invoices (12% tax bracket on garments) will be generated and packed with your crates."
    }
  ];

  return (
    <>
      <Header />

      <main className="flex-grow bg-luxury-beige">
        {/* Banner */}
        <section className="relative py-24 bg-luxury-black text-luxury-beige text-center overflow-hidden border-b border-luxury-gold/15">
          <div className="absolute inset-0 opacity-15 pointer-events-none">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&auto=format&fit=crop&q=80"
              alt="Tailoring Loop"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent z-10" />

          <div className="relative max-w-3xl mx-auto space-y-6 px-4 z-20">
            <span className="text-[10px] font-sans font-bold uppercase tracking-[0.25em] text-luxury-gold">
              Historical Garment Manufacture
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl font-semibold tracking-wide leading-tight text-luxury-beige">
              Weaving Heritage Into <br />
              <span className="text-gold-gradient font-light italic font-serif">Every Thread</span>
            </h1>
            <p className="text-xs sm:text-sm text-luxury-beige/70 leading-relaxed font-sans max-w-xl mx-auto">
              Ludhiana Wholesale Factory represents three decades of hand-spinning details combined with German interlock knitting technology.
            </p>
          </div>
        </section>

        {/* Narrative Split */}
        <section className="py-24 px-4 sm:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <span className="text-[10px] uppercase tracking-[0.3em] text-luxury-gold font-bold block">
              Factory Narrative
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-wide text-luxury-black">
              Three Decades of Premium Stitching Services
            </h2>
            <p className="text-xs sm:text-sm text-luxury-charcoal/80 leading-relaxed font-sans">
              Founded in 1992 as a modest family-run knitting mill in Industrial Area-A, Ludhiana, Punjab, we have grown into one of India&apos;s leading garment suppliers. Today, our four state-of-the-art manufacturing facilities process over 10 million garments annually.
            </p>
            <p className="text-xs sm:text-sm text-luxury-charcoal/80 leading-relaxed font-sans">
              We focus on premium organic raw fibers: Peruvian Pima cotton, Himalayan cashmere from ethical herders, raw Indigo shuttle-woven selvedge denim, and Banarasi silk threads. Every step—from yarn spinning and interlock weaving to zardozi embroidery and button attachment—takes place in-house under strict quality checks.
            </p>
            <div className="pt-4">
              <Link href="/wholesale">
                <LuxuryButton variant="primary">Become B2B Partner</LuxuryButton>
              </Link>
            </div>
          </div>

          <div className="relative aspect-[4/3] bg-luxury-cream border border-luxury-gold/20 overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=800&auto=format&fit=crop&q=80"
              alt="Detailing threads check"
              className="w-full h-full object-cover object-center scale-[1.03]"
            />
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-20 px-4 sm:px-8 border-t border-luxury-cream bg-luxury-cream/15">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-center space-y-3">
              <span className="text-[10px] uppercase tracking-[0.3em] text-luxury-gold font-bold block">
                Partner Services
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl font-semibold tracking-wide text-luxury-black">
                Frequently Answered Questions
              </h2>
              <div className="h-0.5 w-16 bg-luxury-gold mx-auto mt-2" />
            </div>

            <div className="bg-luxury-beige border border-luxury-gold/5 p-6 sm:p-10 shadow-md">
              <LuxuryAccordion items={faqItems} />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
