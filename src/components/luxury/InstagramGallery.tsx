"use client";

import React from "react";
import { Heart, MessageCircle } from "lucide-react";

interface InstaItem {
  id: string;
  image: string;
  likes: string;
  comments: string;
}

export const InstagramGallery: React.FC = () => {
  const posts: InstaItem[] = [
    {
      id: "p1",
      image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=500&auto=format&fit=crop&q=80",
      likes: "1.2K",
      comments: "84"
    },
    {
      id: "p2",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=80",
      likes: "945",
      comments: "42"
    },
    {
      id: "p3",
      image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=500&auto=format&fit=crop&q=80",
      likes: "2.1K",
      comments: "156"
    },
    {
      id: "p4",
      image: "https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?w=500&auto=format&fit=crop&q=80",
      likes: "1.5K",
      comments: "63"
    },
    {
      id: "p5",
      image: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=500&auto=format&fit=crop&q=80",
      likes: "1.8K",
      comments: "98"
    }
  ];

  return (
    <section className="py-20 bg-luxury-cream/15 border-t border-luxury-gold/10">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Title bar */}
        <div className="text-center space-y-2 px-4">
          <svg className="h-6 w-6 text-luxury-gold mx-auto mb-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01"/>
          </svg>
          <span className="text-[9px] uppercase tracking-[0.3em] text-luxury-gold font-bold block">
            Digital Lookbook
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold tracking-wide text-luxury-black">
            Follow Us @LudhianaWholesaleFactory
          </h2>
          <p className="text-[11px] text-luxury-charcoal/60 font-sans max-w-sm mx-auto">
            Stay updated with our latest weaving sessions, factory outputs, runway models, and seasonal catalog releases.
          </p>
        </div>

        {/* 5-Column Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 px-2">
          {posts.map((post) => (
            <div
              key={post.id}
              className="relative aspect-square bg-luxury-cream overflow-hidden border border-luxury-gold/5 group cursor-pointer"
            >
              {/* Photo */}
              <img
                src={post.image}
                alt="Instagram Lookbook post"
                className="h-full w-full object-cover object-center scale-[1.02] transition-transform duration-700 group-hover:scale-108"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3 z-15">
                <svg className="h-5 w-5 text-luxury-gold" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01"/>
                </svg>
                <div className="flex gap-4 text-luxury-beige text-[11px] font-sans font-semibold tracking-wider">
                  <span className="flex items-center gap-1.5">
                    <Heart className="h-3.5 w-3.5 fill-luxury-beige" /> {post.likes}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MessageCircle className="h-3.5 w-3.5 fill-luxury-beige" /> {post.comments}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

  );
};
