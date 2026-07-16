"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { LuxuryButton } from "../ui/LuxuryUI";
import { ArrowRight, Sparkles } from "lucide-react";

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Parallax transform equations
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div
      ref={containerRef}
      className="relative h-[85vh] sm:h-[95vh] w-full overflow-hidden bg-luxury-black flex items-center justify-center"
    >
      {/* Background Image with Parallax Shift */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 w-full h-[115%] origin-top pointer-events-none"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-luxury-black/90 via-luxury-black/60 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent z-10" />
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&auto=format&fit=crop&q=80"
          alt="Ludhiana Wholesale Factory Runway Fashion Models"
          className="w-full h-full object-cover object-center scale-[1.05]"
        />
      </motion.div>

      {/* Floating Particles or Luxury Accent Gradients */}
      <div className="absolute top-[20%] right-[15%] w-96 h-96 rounded-full bg-luxury-gold/5 blur-[120px] pointer-events-none z-10" />

      {/* Content Container */}
      <div className="relative max-w-7xl mx-auto w-full px-4 sm:px-8 z-20 h-full flex flex-col justify-center">
        <motion.div
          style={{ y: textY, opacity }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl space-y-6 sm:space-y-8"
        >
          {/* Subheader tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-luxury-gold/30 bg-luxury-gold/5 backdrop-blur-xs">
            <Sparkles className="h-3.5 w-3.5 text-luxury-gold" />
            <span className="text-[10px] sm:text-[11px] font-sans font-bold uppercase tracking-[0.25em] text-luxury-gold-light">
              Est. 1992 &bull; Direct Factory Supply
            </span>
          </div>

          {/* Heading */}
          <div className="space-y-2">
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold text-luxury-beige tracking-wide leading-tight">
              Premium <br />
              <span className="text-gold-gradient font-light italic">Wholesale</span> Garments
            </h1>
          </div>

          {/* Subheading text */}
          <p className="text-sm sm:text-base text-luxury-beige/75 font-sans leading-relaxed max-w-lg">
            India&apos;s trusted readymade clothing manufacturer & bulk supplier. Elevate your retail shelves with high-end fabrics, custom fits, and luxury finishing.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4 sm:pt-6">
            <Link href="/shop">
              <LuxuryButton variant="gold" size="lg" className="w-full sm:w-auto flex items-center gap-2 group">
                Explore Collection
                <ArrowRight className="h-4.5 w-4.5 group-hover:translate-x-1.5 transition-transform" />
              </LuxuryButton>
            </Link>
            <Link href="/wholesale">
              <LuxuryButton variant="outline" size="lg" className="w-full sm:w-auto text-luxury-beige border-luxury-beige/35 hover:bg-luxury-beige hover:text-luxury-black">
                Become Wholesale Partner
              </LuxuryButton>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Decorative vertical lines */}
      <div className="absolute left-8 bottom-0 top-0 w-px bg-luxury-beige/5 hidden xl:block" />
      <div className="absolute right-8 bottom-0 top-0 w-px bg-luxury-beige/5 hidden xl:block" />

      {/* Bottom sliding text marquee (Scrolling text element) */}
      <div className="absolute bottom-0 left-0 right-0 bg-luxury-gold/10 border-t border-luxury-gold/20 py-3.5 backdrop-blur-xs z-25 overflow-hidden">
        <div className="animate-scroll-text flex gap-8 select-none text-[10px] sm:text-[11px] font-sans font-bold uppercase tracking-[0.3em] text-luxury-gold-light">
          {Array(8)
            .fill(
              "• Premium Knitwear • Heavy Duty Denim • Banarasi Silk Sherwanis • Kashmiri Pashminas • 100% Organic Cotton Tees • Custom Packaging & Tags "
            )
            .map((text, idx) => (
              <span key={idx} className="whitespace-nowrap flex items-center gap-8">
                {text}
              </span>
            ))}
        </div>
      </div>
    </div>
  );
};
