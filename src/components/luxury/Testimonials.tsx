"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  comment: string;
  rating: number;
}

export const Testimonials: React.FC = () => {
  const reviews: Testimonial[] = [
    {
      name: "Sanjay Singhania",
      role: "Procurement Director",
      company: "Trendz Retail Chains",
      comment: "We source our winter overcoats and heavy hoodies exclusively from Ludhiana Wholesale Factory. The cashmere textures are incredibly premium, and their direct-factory wholesale prices allow us to maintain excellent retail margins. Highly recommended!",
      rating: 5
    },
    {
      name: "Ridhi Kapoor",
      role: "Founder & Creative Lead",
      company: "Ananya Boutiques India",
      comment: "The gold embroidery work on the silk sherwani and velvet lehenga sets is stellar. My clients are extremely selective about fabric weights and stitching details, and LWF delivers flawless quality every single season.",
      rating: 5
    },
    {
      name: "Jatin Malhotra",
      role: "Founder",
      company: "Selvedge Streetwear Co.",
      comment: "LWF is an amazing B2B manufacturing partner. We ordered customized branding tags and heavy 450 GSM hoodies. Their support team was highly responsive, helping us coordinate PAN India dispatch on a tight schedule.",
      rating: 5
    }
  ];

  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % reviews.length);
  };

  return (
    <section className="py-24 px-4 sm:px-8 bg-luxury-beige relative overflow-hidden">
      {/* Decorative luxury gradient spot */}
      <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-luxury-gold/5 blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto flex flex-col items-center">
        {/* Top visual quote and subtitle */}
        <Quote className="h-10 w-10 text-luxury-gold/45 mb-6" />
        <span className="text-[10px] uppercase tracking-[0.25em] text-luxury-gold font-bold mb-4">
          Client Endorsements
        </span>

        {/* Carousel Frame */}
        <div className="w-full relative min-h-[220px] text-center px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="space-y-6"
            >
              {/* Ratings */}
              <div className="flex justify-center gap-1">
                {Array(reviews[activeIdx].rating)
                  .fill(null)
                  .map((_, i) => (
                    <Star key={i} className="h-4.5 w-4.5 fill-luxury-gold text-luxury-gold" />
                  ))}
              </div>

              {/* Comment text */}
              <blockquote className="font-serif text-lg sm:text-xl md:text-2xl text-luxury-black font-medium leading-relaxed max-w-3xl mx-auto italic">
                &ldquo;{reviews[activeIdx].comment}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="pt-2">
                <cite className="not-italic block font-sans text-xs font-bold uppercase tracking-widest text-luxury-black">
                  {reviews[activeIdx].name}
                </cite>
                <span className="text-[10px] text-luxury-charcoal/60 uppercase tracking-widest block mt-0.5 font-sans">
                  {reviews[activeIdx].role} &middot;{" "}
                  <span className="text-luxury-gold font-medium">{reviews[activeIdx].company}</span>
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation buttons */}
        <div className="flex items-center gap-6 mt-10">
          <button
            onClick={handlePrev}
            className="h-9 w-9 rounded-full border border-luxury-charcoal/20 flex items-center justify-center hover:border-luxury-gold hover:text-luxury-gold transition-colors focus:outline-none"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex gap-1.5">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIdx(idx)}
                className={`h-1.5 transition-all duration-300 rounded-full ${
                  activeIdx === idx ? "w-5 bg-luxury-gold" : "w-1.5 bg-luxury-charcoal/25"
                }`}
              />
            ))}
          </div>
          <button
            onClick={handleNext}
            className="h-9 w-9 rounded-full border border-luxury-charcoal/20 flex items-center justify-center hover:border-luxury-gold hover:text-luxury-gold transition-colors focus:outline-none"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
