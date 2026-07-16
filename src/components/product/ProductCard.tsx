"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Product } from "@/data/mockProducts";
import { useCart } from "@/context/CartContext";
import { Heart, Star, ShoppingBag, Eye, X, Check } from "lucide-react";
import { LuxuryButton, LuxuryModal } from "../ui/LuxuryUI";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [hovered, setHovered] = useState(false);

  // Quick view config states
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "M");
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || { name: "", hex: "" });
  const [added, setAdded] = useState(false);

  const discountedPrice = product.price * (1 - product.discount / 100);
  const isWish = isInWishlist(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(
      product.id,
      product.name,
      1,
      selectedSize,
      selectedColor,
      product.images[0]
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleQuickViewSubmit = () => {
    addToCart(
      product.id,
      product.name,
      1,
      selectedSize,
      selectedColor,
      product.images[0]
    );
    setIsQuickViewOpen(false);
    // Alert or trigger visual feedbacks
  };

  return (
    <>
      <div
        className="relative flex flex-col group border border-luxury-gold/5 bg-luxury-beige p-2 hover:shadow-lg transition-all duration-500"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Product Image Frame */}
        <div className="relative aspect-[3/4] bg-luxury-cream overflow-hidden w-full border border-luxury-gold/5">
          {/* Main Photo (Swaps or zooms on hover) */}
          <img
            src={hovered && product.images[1] ? product.images[1] : product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover object-center scale-[1.03] transition-transform duration-700 group-hover:scale-106"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
            {product.isNew && (
              <span className="bg-luxury-black text-luxury-beige font-sans text-[8px] font-bold uppercase tracking-widest px-2 py-0.5 border border-luxury-beige/10">
                New
              </span>
            )}
            {product.discount > 0 && (
              <span className="bg-luxury-gold text-luxury-black font-sans text-[8px] font-bold uppercase tracking-widest px-2 py-0.5">
                -{product.discount}% OFF
              </span>
            )}
            {product.stock <= 5 && product.stock > 0 && (
              <span className="bg-red-600 text-white font-sans text-[8px] font-bold uppercase tracking-widest px-2 py-0.5">
                Last {product.stock} Left
              </span>
            )}
          </div>

          {/* Wishlist Icon */}
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product.id);
            }}
            className="absolute top-3 right-3 h-8 w-8 rounded-full bg-luxury-beige/85 hover:bg-luxury-beige flex items-center justify-center text-luxury-black border border-luxury-cream hover:border-luxury-gold transition-all duration-300 z-10 focus:outline-none"
          >
            <Heart
              className={`h-4.5 w-4.5 transition-colors ${
                isWish ? "fill-red-500 text-red-500" : "text-luxury-charcoal"
              }`}
            />
          </button>

          {/* Action Overlay Panel (Slides up on Hover) */}
          <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-luxury-black/90 via-luxury-black/40 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500 flex justify-between items-center gap-2 z-10">
            <button
              onClick={(e) => {
                e.preventDefault();
                setIsQuickViewOpen(true);
              }}
              className="flex-1 bg-luxury-beige/95 hover:bg-luxury-beige text-luxury-black py-2.5 px-2 text-[9px] uppercase tracking-widest font-bold flex items-center justify-center gap-1.5 border border-luxury-cream hover:border-luxury-gold transition-colors focus:outline-none"
            >
              <Eye className="h-3.5 w-3.5" /> Quick View
            </button>
            <button
              onClick={handleQuickAdd}
              className="h-9 w-9 bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-black flex items-center justify-center transition-colors focus:outline-none shrink-0"
              title="Add 1 item to Cart"
            >
              {added ? <Check className="h-4.5 w-4.5" /> : <ShoppingBag className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>

        {/* Product Details Section */}
        <Link href={`/product/${product.id}`} className="mt-4 flex-1 flex flex-col justify-between">
          <div className="space-y-1">
            {/* Category / Subtitle */}
            <span className="text-[9px] text-luxury-charcoal/50 uppercase tracking-[0.2em] font-semibold">
              {product.category} &middot; {product.subcategories[0]}
            </span>

            {/* Name */}
            <h3 className="font-serif text-sm font-medium tracking-wide text-luxury-black line-clamp-1 group-hover:text-luxury-gold transition-colors duration-300">
              {product.name}
            </h3>

            {/* Rating */}
            <div className="flex items-center gap-1">
              <div className="flex text-luxury-gold">
                {Array(5)
                  .fill(null)
                  .map((_, i) => (
                    <Star
                      key={i}
                      className={`h-2.5 w-2.5 ${
                        i < Math.floor(product.rating) ? "fill-luxury-gold" : "text-luxury-cream"
                      }`}
                    />
                  ))}
              </div>
              <span className="text-[9px] text-luxury-charcoal/50 font-bold font-sans">
                ({product.reviewCount})
              </span>
            </div>
          </div>

          {/* Pricing & Custom Details */}
          <div className="mt-3 pt-3 border-t border-luxury-cream/60 flex items-center justify-between">
            {/* Price */}
            <div className="flex items-baseline gap-2">
              <span className="text-xs font-semibold text-luxury-black">
                ₹{discountedPrice.toLocaleString("en-IN")}
              </span>
              {product.discount > 0 && (
                <span className="text-[10px] text-luxury-charcoal/50 line-through">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>
              )}
            </div>

            {/* Sizes Indicator */}
            <span className="text-[9px] text-luxury-charcoal/60 font-sans tracking-wide uppercase font-semibold">
              Sizes: {product.sizes.slice(0, 3).join(", ")}
              {product.sizes.length > 3 ? "+" : ""}
            </span>
          </div>

          {/* Color Dots */}
          <div className="flex gap-1.5 mt-2">
            {product.colors.map((color, idx) => (
              <span
                key={idx}
                className="h-2 w-2 rounded-full border border-luxury-charcoal/20"
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
          </div>
        </Link>
      </div>

      {/* Quick View Dialog */}
      <LuxuryModal
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
        title="Quick Shopping View"
        size="lg"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Image slide */}
          <div className="aspect-[3/4] bg-luxury-cream overflow-hidden border border-luxury-gold/10">
            <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover object-center" />
          </div>

          {/* Options Details */}
          <div className="flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-[9px] text-luxury-gold uppercase tracking-[0.25em] font-bold block">
                {product.category} &middot; {product.subcategories[0]}
              </span>
              <h2 className="font-serif text-2xl font-semibold tracking-wide text-luxury-black leading-tight">
                {product.name}
              </h2>
              <p className="text-xs text-luxury-charcoal/70 leading-relaxed font-sans">
                {product.description}
              </p>

              {/* Price details */}
              <div className="flex items-baseline gap-3.5 py-1.5 border-y border-luxury-cream">
                <span className="text-lg font-bold text-luxury-black">
                  ₹{discountedPrice.toLocaleString("en-IN")}
                </span>
                {product.discount > 0 && (
                  <span className="text-sm text-luxury-charcoal/50 line-through">
                    ₹{product.price.toLocaleString("en-IN")}
                  </span>
                )}
                <span className="text-[10px] text-luxury-gold-dark font-sans font-bold bg-luxury-gold/10 px-2 py-0.5">
                  Retail Special Rate
                </span>
              </div>

              {/* Wholesale notification (Highlighting the B2B angle) */}
              <div className="bg-luxury-gold/5 border border-luxury-gold/20 p-3">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-luxury-gold-dark mb-1">
                  B2B Wholesale Price
                </h4>
                <p className="text-xs text-luxury-charcoal leading-relaxed font-sans">
                  Buy <span className="font-semibold text-luxury-black">{product.wholesaleMinQty}+ items</span> of
                  this brand to unlock bulk factory prices at only{" "}
                  <span className="font-semibold text-luxury-gold-dark">
                    ₹{product.wholesalePrice.toLocaleString("en-IN")} / piece
                  </span>
                  .
                </p>
              </div>

              {/* Size Selectors */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-luxury-charcoal font-bold block">
                  Select Size
                </label>
                <div className="flex gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`h-9 min-w-9 px-2 text-xs font-semibold flex items-center justify-center border font-sans tracking-wide transition-all ${
                        selectedSize === size
                          ? "bg-luxury-black text-luxury-beige border-luxury-black"
                          : "border-luxury-charcoal/20 hover:border-luxury-black text-luxury-charcoal"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Selectors */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-luxury-charcoal font-bold block">
                  Select Color Variant
                </label>
                <div className="flex gap-2.5">
                  {product.colors.map((color) => {
                    const isSel = selectedColor.name === color.name;
                    return (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color)}
                        className={`h-8 px-2.5 text-[10px] uppercase tracking-widest font-semibold flex items-center gap-1.5 border transition-all ${
                          isSel ? "border-luxury-gold" : "border-luxury-charcoal/15 hover:border-luxury-charcoal/30"
                        }`}
                        title={color.name}
                      >
                        <span
                          className="h-3 w-3 rounded-full border border-luxury-charcoal/20 shrink-0"
                          style={{ backgroundColor: color.hex }}
                        />
                        {color.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-col gap-3">
              <LuxuryButton onClick={handleQuickViewSubmit} variant="primary" className="w-full">
                Add Selected Item To Cart
              </LuxuryButton>
              <Link href={`/product/${product.id}`} className="w-full">
                <LuxuryButton variant="outline" className="w-full">
                  View Full Details & Specs
                </LuxuryButton>
              </Link>
            </div>
          </div>
        </div>
      </LuxuryModal>
    </>
  );
};
