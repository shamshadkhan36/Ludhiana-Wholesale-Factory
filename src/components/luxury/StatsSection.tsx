"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

interface StatItem {
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export const StatsSection: React.FC = () => {
  const stats: StatItem[] = [
    { value: 1992, suffix: "", label: "Establishment Year", sublabel: "Stitching quality for over three decades" },
    { value: 10, suffix: "M+", label: "Garments Supplied", sublabel: "Distributed across global retail networks" },
    { value: 5000, suffix: "+", label: "Active B2B Partners", sublabel: "Wholesalers, retail lines, and boutiques" },
    { value: 4, suffix: "", label: "Garment Factories", sublabel: "Operated with state-of-the-art knitting looms" }
  ];

  return (
    <section className="py-20 px-4 sm:px-8 bg-luxury-black text-luxury-beige border-y border-luxury-gold/15 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-[20%] w-[1px] h-full bg-luxury-beige/5" />
      <div className="absolute top-0 left-[80%] w-[1px] h-full bg-luxury-beige/5" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 relative z-10 divide-y sm:divide-y-0 lg:divide-x divide-luxury-beige/10">
        {stats.map((stat, idx) => (
          <CounterCard key={idx} stat={stat} index={idx} />
        ))}
      </div>
    </section>
  );
};

const CounterCard: React.FC<{ stat: StatItem; index: number }> = ({ stat, index }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = stat.value;

    // Adjust duration depending on how large the number is
    const duration = stat.value > 1000 ? 2000 : 1500;
    const increment = Math.ceil(end / (duration / 16)); // ~60fps

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, stat.value]);

  return (
    <div
      ref={ref}
      className={`flex flex-col items-center text-center p-6 space-y-3 ${
        index > 0 ? "pt-12 sm:pt-6 lg:pt-6" : ""
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: index * 0.15 }}
      >
        <span className="text-gold-gradient font-serif text-5xl sm:text-6xl font-bold tracking-tight">
          {stat.value === 1992 ? count : count.toLocaleString("en-IN")}
          {stat.suffix}
        </span>
      </motion.div>
      <h3 className="text-xs uppercase tracking-[0.25em] text-luxury-beige/95 font-bold font-sans">
        {stat.label}
      </h3>
      <p className="text-[11px] text-luxury-beige/60 font-sans max-w-[200px] leading-relaxed">
        {stat.sublabel}
      </p>
    </div>
  );
};
