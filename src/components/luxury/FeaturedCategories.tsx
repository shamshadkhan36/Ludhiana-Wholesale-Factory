"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface CategoryItem {
  name: string;
  count: string;
  image: string;
  href: string;
  gridSpan: string; // for custom layouts
}

export const FeaturedCategories: React.FC = () => {
  const categories: CategoryItem[] = [
    {
      name: "Men",
      count: "18 Styles",
      image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&auto=format&fit=crop&q=80",
      href: "/shop?category=men",
      gridSpan: "col-span-1 md:col-span-2 row-span-1 h-80"
    },
    {
      name: "Women",
      count: "24 Styles",
      image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&auto=format&fit=crop&q=80",
      href: "/shop?category=women",
      gridSpan: "col-span-1 md:col-span-2 row-span-1 h-80"
    },
    {
      name: "Kids Wear",
      count: "12 Styles",
      image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=600&auto=format&fit=crop&q=80",
      href: "/shop?category=kids",
      gridSpan: "col-span-1 md:col-span-1 row-span-1 h-80"
    },
    {
      name: "Ethnic Wear",
      count: "15 Styles",
      image: "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?w=600&auto=format&fit=crop&q=80",
      href: "/shop?subcategory=ethnic",
      gridSpan: "col-span-1 md:col-span-1 row-span-1 h-80"
    },
    {
      name: "Winter Wear",
      count: "22 Styles",
      image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&auto=format&fit=crop&q=80",
      href: "/shop?subcategory=winter",
      gridSpan: "col-span-1 md:col-span-2 row-span-1 h-80"
    },
    {
      name: "Sports Wear",
      count: "10 Styles",
      image: "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=600&auto=format&fit=crop&q=80",
      href: "/shop?subcategory=sports",
      gridSpan: "col-span-1 md:col-span-2 row-span-1 h-80"
    },
    {
      name: "Denim",
      count: "14 Styles",
      image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&auto=format&fit=crop&q=80",
      href: "/shop?subcategory=denim",
      gridSpan: "col-span-1 md:col-span-1 row-span-1 h-64"
    },
    {
      name: "Shirts",
      count: "18 Styles",
      image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&auto=format&fit=crop&q=80",
      href: "/shop?subcategory=shirts",
      gridSpan: "col-span-1 md:col-span-1 row-span-1 h-64"
    },
    {
      name: "T-Shirts",
      count: "25 Styles",
      image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&auto=format&fit=crop&q=80",
      href: "/shop?subcategory=t-shirts",
      gridSpan: "col-span-1 md:col-span-1 row-span-1 h-64"
    },
    {
      name: "Hoodies",
      count: "16 Styles",
      image: "https://images.unsplash.com/photo-1621905252507-b354bc25edac?w=600&auto=format&fit=crop&q=80",
      href: "/shop?subcategory=hoodies",
      gridSpan: "col-span-1 md:col-span-1 row-span-1 h-64"
    },
    {
      name: "Jeans",
      count: "14 Styles",
      image: "https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=600&auto=format&fit=crop&q=80",
      href: "/shop?subcategory=jeans",
      gridSpan: "col-span-1 md:col-span-1 row-span-1 h-64"
    },
    {
      name: "Tracksuits",
      count: "8 Styles",
      image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=600&auto=format&fit=crop&q=80",
      href: "/shop?subcategory=tracksuits",
      gridSpan: "col-span-1 md:col-span-1 row-span-1 h-64"
    }
  ];

  return (
    <section className="py-24 px-4 sm:px-8 bg-luxury-beige">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header Title Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-luxury-cream pb-8">
          <div className="space-y-3">
            <span className="text-[10px] sm:text-[11px] font-sans font-bold uppercase tracking-[0.25em] text-luxury-gold">
              Curated Garment Line
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-wide text-luxury-black">
              Featured Categories
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-luxury-charcoal/70 max-w-md font-sans leading-relaxed">
            From luxury traditional wear to heavy loopback streetwear and raw indigo denim. Browse our core production segments tailored to meet global retail standards.
          </p>
        </div>

        {/* Asymmetric Luxury Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: (idx % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={`${cat.gridSpan} relative overflow-hidden border border-luxury-gold/10 group cursor-pointer bg-luxury-cream`}
            >
              <Link href={cat.href}>
                {/* Background image zoom */}
                <div className="absolute inset-0 w-full h-full overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover object-center scale-[1.03] transition-luxury group-hover:scale-110 duration-700"
                  />
                  {/* Subtle dark shade */}
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/90 via-luxury-black/35 to-transparent transition-opacity group-hover:opacity-95" />
                </div>

                {/* Floating Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 z-20">
                  <div className="space-y-1">
                    <span className="text-[9px] uppercase tracking-widest text-luxury-gold font-bold">
                      {cat.count}
                    </span>
                    <h3 className="font-serif text-xl font-medium text-luxury-beige tracking-wide group-hover:text-luxury-gold-light transition-colors">
                      {cat.name}
                    </h3>
                  </div>

                  {/* Expanding button overlay */}
                  <div className="mt-4 pt-4 border-t border-luxury-beige/10 flex items-center justify-between text-luxury-beige opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-luxury duration-500">
                    <span className="text-[10px] font-sans font-bold uppercase tracking-widest">
                      Explore Catalog
                    </span>
                    <ArrowUpRight className="h-4.5 w-4.5 text-luxury-gold" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
