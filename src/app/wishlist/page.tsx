"use client";

import React from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useCart } from "@/context/CartContext";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/product/ProductCard";
import { LuxuryButton } from "@/components/ui/LuxuryUI";

export default function WishlistPage() {
  const { wishlist } = useCart();
  const { products } = useStore();

  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <>
      <Header />

      <main className="flex-grow py-16 px-4 sm:px-8 bg-luxury-beige">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="border-b border-luxury-cream pb-6">
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-wide text-luxury-black">
              My Wishlist
            </h1>
          </div>

          {wishlistProducts.length === 0 ? (
            <div className="text-center py-20 bg-luxury-cream/15 border border-dashed border-luxury-gold/15 space-y-6">
              <p className="font-serif text-lg text-luxury-charcoal/70 italic">Your wishlist is empty.</p>
              <Link href="/shop">
                <LuxuryButton variant="primary">Explore Catalog</LuxuryButton>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {wishlistProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
