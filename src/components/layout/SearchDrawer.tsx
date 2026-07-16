"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { LuxuryDrawer, LuxuryInput } from "../ui/LuxuryUI";
import { Search, ChevronRight } from "lucide-react";
import { Product } from "@/data/mockProducts";

interface SearchDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchDrawer: React.FC<SearchDrawerProps> = ({ isOpen, onClose }) => {
  const { products } = useStore();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const cleanQuery = query.toLowerCase().trim();
    const filtered = products.filter(
      (p) =>
        p.name.toLowerCase().includes(cleanQuery) ||
        p.category.toLowerCase().includes(cleanQuery) ||
        p.subcategories.some((sub) => sub.toLowerCase().includes(cleanQuery)) ||
        p.description.toLowerCase().includes(cleanQuery)
    );

    setResults(filtered.slice(0, 5)); // Limit to top 5 hits
  }, [query, products]);

  // Reset search when drawer closes
  useEffect(() => {
    if (!isOpen) {
      setQuery("");
      setResults([]);
    }
  }, [isOpen]);

  return (
    <LuxuryDrawer isOpen={isOpen} onClose={onClose} side="right" title="Search Collection">
      <div className="flex flex-col h-full space-y-6">
        <div className="relative">
          <LuxuryInput
            placeholder="Type search terms (e.g. linen, silk, velvet)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pr-10"
            autoFocus
          />
          <Search className="absolute right-0 top-3 h-4 w-4 text-luxury-charcoal/40" />
        </div>

        {query && results.length === 0 ? (
          <p className="text-center font-serif text-sm text-luxury-charcoal/60 italic py-8">
            No products found matching &ldquo;{query}&rdquo;
          </p>
        ) : query ? (
          <div className="flex-1 space-y-4">
            <p className="text-[10px] uppercase tracking-widest text-luxury-charcoal/50 font-bold mb-2">
              Top Matches ({results.length})
            </p>
            <div className="divide-y divide-luxury-cream">
              {results.map((product) => (
                <Link
                  key={product.id}
                  href={`/product/${product.id}`}
                  onClick={onClose}
                  className="flex items-center gap-4 py-3 group hover:bg-luxury-cream/30 transition-colors px-2 -mx-2"
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="h-14 w-11 object-cover bg-luxury-cream border border-luxury-gold/5 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-serif text-xs font-medium text-luxury-black truncate group-hover:text-luxury-gold transition-colors">
                      {product.name}
                    </h4>
                    <p className="text-[10px] text-luxury-charcoal/50 uppercase tracking-widest mt-0.5">
                      {product.category} &middot; {product.subcategories[0]}
                    </p>
                    <p className="text-xs font-semibold text-luxury-black mt-1">
                      ₹{product.price.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-luxury-charcoal/30 group-hover:text-luxury-gold transition-colors shrink-0" />
                </Link>
              ))}
            </div>

            <div className="pt-4 text-center">
              <Link href={`/shop?search=${encodeURIComponent(query)}`} onClick={onClose}>
                <span className="text-[10px] uppercase tracking-widest text-luxury-gold hover:text-luxury-gold-dark font-bold underline cursor-pointer">
                  View All Search Results
                </span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-[10px] uppercase tracking-widest text-luxury-charcoal/50 font-bold">
              Suggested Searches
            </p>
            <div className="flex flex-wrap gap-2">
              {["Sherwani", "Silk", "Linen", "Winter Overcoat", "Denim Jeans", "Kids ethnic"].map(
                (term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="px-3 py-1.5 bg-luxury-cream hover:bg-luxury-gold/15 text-[10px] uppercase tracking-widest text-luxury-black font-medium border border-transparent hover:border-luxury-gold/20 transition-all"
                  >
                    {term}
                  </button>
                )
              )}
            </div>
          </div>
        )}
      </div>
    </LuxuryDrawer>
  );
};
