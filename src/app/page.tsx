"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/luxury/Hero";
import { BrandsScroll } from "@/components/luxury/BrandsScroll";
import { FeaturedCategories } from "@/components/luxury/FeaturedCategories";
import { StatsSection } from "@/components/luxury/StatsSection";
import { Testimonials } from "@/components/luxury/Testimonials";
import { InstagramGallery } from "@/components/luxury/InstagramGallery";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/product/ProductCard";
import { useStore } from "@/context/StoreContext";
import { LuxuryButton } from "@/components/ui/LuxuryUI";
import { ArrowRight, CheckCircle, ShieldCheck, Factory, Award, Truck, Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const { products } = useStore();
  const [activeTab, setActiveTab] = useState<"new" | "best" | "trending">("new");

  // Filter products based on active tab
  const getTabProducts = () => {
    switch (activeTab) {
      case "new":
        return products.filter((p) => p.isNew).slice(0, 4);
      case "best":
        return products.filter((p) => p.isBestSeller).slice(0, 4);
      case "trending":
        return products.filter((p) => p.isTrending).slice(0, 4);
      default:
        return products.slice(0, 4);
    }
  };

  const tabs = [
    { id: "new", name: "New Arrivals" },
    { id: "best", name: "Best Sellers" },
    { id: "trending", name: "Trending" }
  ];

  const whyChooseUs = [
    {
      icon: <Award className="h-6 w-6 text-luxury-gold" />,
      title: "Premium Quality",
      description: "Crafted with premium Cashmere, Banarasi Silks, and organic Pima Cotton yarns. Rigid checking protocols guarantee zero stitch errors."
    },
    {
      icon: <Factory className="h-6 w-6 text-luxury-gold" />,
      title: "Factory Direct Prices",
      description: "Bypass standard distributor markups. Sourced directly from our state-of-the-art weaving looms in Ludhiana at manufacturing costs."
    },
    {
      icon: <Truck className="h-6 w-6 text-luxury-gold" />,
      title: "PAN India Dispatch",
      description: "Supported by logistics integrations. Real-time shipments from Ludhiana directly to your retail warehouse, wholesale store, or boutique."
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-luxury-gold" />,
      title: "Trusted B2B Lead Partner",
      description: "Trusted by over 5,000+ active wholesalers, college streetwear lines, and festive garment shops across India since 1992."
    }
  ];

  return (
    <>
      <Header />

      <main className="flex-grow">
        {/* Parallax Hero Slider */}
        <Hero />

        {/* Brands Infinite Marquee */}
        <BrandsScroll />

        {/* Categories Grid */}
        <FeaturedCategories />

        {/* Tabbed Featured Collections */}
        <section className="py-24 px-4 sm:px-8 bg-luxury-cream/15 border-y border-luxury-gold/5">
          <div className="max-w-7xl mx-auto space-y-12">
            {/* Title Section */}
            <div className="text-center space-y-3">
              <span className="text-[10px] uppercase tracking-[0.3em] text-luxury-gold font-bold block">
                Luxury Curation
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-wide text-luxury-black">
                Featured Collections
              </h2>
              <div className="h-0.5 w-16 bg-luxury-gold mx-auto mt-2" />
            </div>

            {/* Tabs Trigger Navigation */}
            <div className="flex justify-center border-b border-luxury-cream pb-2 max-w-md mx-auto">
              <div className="flex gap-8">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`pb-3 text-xs uppercase tracking-widest font-bold transition-all relative font-sans focus:outline-none ${
                      activeTab === tab.id
                        ? "text-luxury-gold"
                        : "text-luxury-charcoal/50 hover:text-luxury-charcoal"
                    }`}
                  >
                    {tab.name}
                    {activeTab === tab.id && (
                      <motion.div
                        layoutId="activeTabUnderline"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-luxury-gold"
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Panels */}
            <div className="relative min-h-[400px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
                >
                  {getTabProducts().map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* View All Button */}
            <div className="text-center pt-8">
              <Link href="/shop">
                <LuxuryButton variant="outline" size="md">
                  View Full Catalog
                </LuxuryButton>
              </Link>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-24 px-4 sm:px-8 bg-luxury-beige">
          <div className="max-w-7xl mx-auto space-y-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-luxury-cream pb-8">
              <div className="space-y-3">
                <span className="text-[10px] uppercase tracking-[0.3em] text-luxury-gold font-bold block">
                  The LWF Heritage
                </span>
                <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-wide text-luxury-black">
                  Why Partners Choose Us
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-luxury-charcoal/70 max-w-sm font-sans leading-relaxed">
                We combine historical hand-spinning craftsmanship with high-capacity German warp knitting machines to ensure bulk garment perfection.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
              {whyChooseUs.map((w, idx) => (
                <div key={idx} className="space-y-4 p-4 border border-transparent hover:border-luxury-gold/15 hover:bg-luxury-cream/10 transition-all duration-300">
                  <div className="h-12 w-12 rounded-full bg-luxury-cream flex items-center justify-center border border-luxury-gold/10">
                    {w.icon}
                  </div>
                  <h3 className="font-serif text-lg font-medium tracking-wide text-luxury-black">
                    {w.title}
                  </h3>
                  <p className="text-xs text-luxury-charcoal/75 font-sans leading-relaxed">
                    {w.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Showcase */}
        <StatsSection />

        {/* Wholesale Call to Action Banner (B2B Showcase) */}
        <section className="py-24 bg-luxury-black text-luxury-beige px-4 sm:px-8 border-b border-luxury-gold/15 relative overflow-hidden">
          <div className="absolute inset-0 opacity-15 pointer-events-none">
            <img
              src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1600&auto=format&fit=crop&q=80"
              alt="Luxury clothing rack"
              className="w-full h-full object-cover object-center"
            />
          </div>
          {/* Subtle dark shade */}
          <div className="absolute inset-0 bg-gradient-to-r from-luxury-black via-luxury-black/90 to-transparent z-5" />

          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="space-y-6 max-w-xl">
              <span className="text-[10px] uppercase tracking-[0.3em] text-luxury-gold font-bold block">
                B2B Bulk Garment Partnerships
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-wide leading-tight text-luxury-beige">
                Become Our Certified <br />
                <span className="text-gold-gradient font-light italic">Wholesale Partner</span>
              </h2>
              <p className="text-sm text-luxury-beige/70 font-sans leading-relaxed">
                Are you looking to place a bulk custom manufacturing order or stock premium garments in your retail boutiques? Apply for a B2B partner account to unlock wholesale rates up to 50% off retail pricing, custom labeling, and flexible GST invoices.
              </p>
              <div className="space-y-3 pt-2">
                {[
                  "Wholesale Price Scale (minimum order quantity: 15-50 pcs only)",
                  "Custom Tagging, Brand Embroidery & Sizing specifications",
                  "Verified GST input tax credit invoice generation",
                  "Dedicated Relationship Manager & priority dispatch queue"
                ].map((point, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs text-luxury-beige/85 font-sans">
                    <CheckCircle className="h-4.5 w-4.5 text-luxury-gold shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
              <div className="pt-4">
                <Link href="/wholesale">
                  <LuxuryButton variant="gold" size="lg" className="w-full sm:w-auto flex items-center gap-2 group">
                    Apply For Partnership
                    <ArrowRight className="h-4.5 w-4.5 group-hover:translate-x-1.5 transition-transform" />
                  </LuxuryButton>
                </Link>
              </div>
            </div>

            {/* Asymmetric layout feature box */}
            <div className="relative aspect-[4/3] bg-luxury-charcoal border border-luxury-gold/20 overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&auto=format&fit=crop&q=80"
                alt="Runway styling detail"
                className="w-full h-full object-cover object-center scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/60 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 p-4 bg-luxury-black/75 backdrop-blur-md border border-luxury-gold/15">
                <span className="text-[9px] uppercase tracking-widest text-luxury-gold font-bold">
                  Quality Guaranteed
                </span>
                <p className="text-xs text-luxury-beige/80 mt-1 leading-relaxed font-sans">
                  &ldquo;Every single thread goes through 3 levels of quality inspections before dispatch from our Ludhiana units.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <Testimonials />

        {/* Instagram Lookbook Gallery */}
        <InstagramGallery />
      </main>

      <Footer />
    </>
  );
}
