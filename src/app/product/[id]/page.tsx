"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/product/ProductCard";
import { useStore } from "@/context/StoreContext";
import { useCart } from "@/context/CartContext";
import { LuxuryButton, LuxuryInput, LuxuryAccordion } from "@/components/ui/LuxuryUI";
import { Star, ShieldCheck, Truck, RefreshCw, Send, Sparkles, Heart } from "lucide-react";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ProductDetail({ params }: PageProps) {
  const { id } = React.use(params);
  const { products, updateProduct } = useStore();
  const { addToCart, toggleWishlist, isInWishlist } = useCart();

  const product = products.find((p) => p.id === id);

  // States
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState<{ name: string; hex: string }>({ name: "", hex: "" });
  const [quantity, setQuantity] = useState(1);
  const [recentProducts, setRecentProducts] = useState<string[]>([]);
  const [added, setAdded] = useState(false);

  // Review states
  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewStatus, setReviewStatus] = useState<string | null>(null);

  // Load defaults and handle Recently Viewed
  useEffect(() => {
    if (!product) return;

    setSelectedSize(product.sizes[0] || "M");
    setSelectedColor(product.colors[0] || { name: "", hex: "" });
    setActiveImageIdx(0);
    setQuantity(1);

    // Recently Viewed Logic
    try {
      const storedRecents = localStorage.getItem("lwf_recently_viewed");
      let recentsList: string[] = storedRecents ? JSON.parse(storedRecents) : [];

      // Add current product, remove duplicates, cap at 4 items
      recentsList = [product.id, ...recentsList.filter((item) => item !== product.id)].slice(0, 4);

      localStorage.setItem("lwf_recently_viewed", JSON.stringify(recentsList));
      setRecentProducts(recentsList);
    } catch (e) {
      console.error("Failed to update recently viewed list", e);
    }
  }, [product]);

  if (!product) {
    return (
      <>
        <Header />
        <div className="min-h-[50vh] bg-luxury-beige flex flex-col items-center justify-center text-center py-12">
          <p className="font-serif text-lg text-luxury-charcoal/80 mb-6 italic">Product not found.</p>
          <Link href="/shop">
            <LuxuryButton variant="primary">Back to Catalog</LuxuryButton>
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  const isWish = isInWishlist(product.id);
  const discountedPrice = product.price * (1 - product.discount / 100);

  // Add item to cart
  const handleAddToCart = () => {
    addToCart(
      product.id,
      product.name,
      quantity,
      selectedSize,
      selectedColor,
      product.images[activeImageIdx] || product.images[0]
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  // Submit Review Form
  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName || !reviewComment) return;

    const newReview = {
      id: `rev-${Date.now()}`,
      name: reviewName,
      rating: reviewRating,
      comment: reviewComment,
      date: new Date().toISOString().split("T")[0]
    };

    const updatedReviews = [newReview, ...product.reviews];
    const avgRating =
      updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length;

    // Save to our global store state
    updateProduct(product.id, {
      reviews: updatedReviews,
      rating: Math.round(avgRating * 10) / 10,
      reviewCount: updatedReviews.length
    });

    setReviewName("");
    setReviewComment("");
    setReviewRating(5);
    setReviewStatus("Your review has been successfully posted. Thank you!");
    setTimeout(() => setReviewStatus(null), 5000);
  };

  // Pull related products
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  // Pull recently viewed products (exclude current)
  const recentlyViewedProducts = products.filter(
    (p) => recentProducts.includes(p.id) && p.id !== product.id
  );

  // Accordion details
  const accordionItems = [
    {
      id: "details",
      title: "Garment Details",
      content: (
        <ul className="list-disc pl-4 space-y-1">
          {product.details.map((detail, index) => (
            <li key={index}>{detail}</li>
          ))}
        </ul>
      )
    },
    {
      id: "specifications",
      title: "Specifications",
      content: (
        <div className="grid grid-cols-2 gap-y-2 gap-x-4">
          <span className="font-semibold text-luxury-black">Material:</span>
          <span>{product.specifications.material}</span>
          <span className="font-semibold text-luxury-black">Fit Profile:</span>
          <span>{product.specifications.fit}</span>
          <span className="font-semibold text-luxury-black">Fabric Care:</span>
          <span>{product.specifications.care}</span>
          <span className="font-semibold text-luxury-black">Manufacturer:</span>
          <span>{product.specifications.manufacturer}</span>
        </div>
      )
    },
    {
      id: "b2b-tier",
      title: "B2B Wholesale Invoicing",
      content: (
        <div className="space-y-2">
          <p>
            We generate verified GST tax credit invoices for bulk business purchases. Apply for partnership or submit an inquiry with your GSTIN to avail input credits.
          </p>
          <div className="border border-luxury-gold/25 p-2 bg-luxury-gold/5 text-[10px] uppercase tracking-wider font-bold">
            Wholesale Price: ₹{product.wholesalePrice.toLocaleString("en-IN")} / piece (MOQ:{" "}
            {product.wholesaleMinQty} pcs)
          </div>
        </div>
      )
    }
  ];

  return (
    <>
      <Header />

      <main className="flex-grow py-16 px-4 sm:px-8 bg-luxury-beige">
        <div className="max-w-7xl mx-auto space-y-20">
          {/* Main Details Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Gallery Column */}
            <div className="space-y-4">
              {/* Large Image View */}
              <div className="relative aspect-[3/4] bg-luxury-cream overflow-hidden border border-luxury-gold/15">
                <img
                  src={product.images[activeImageIdx] || product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover object-center scale-[1.02] transition-all"
                />

                {/* Wishlist Button */}
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="absolute top-4 right-4 h-10 w-10 rounded-full bg-luxury-beige/90 hover:bg-luxury-beige flex items-center justify-center border border-luxury-cream hover:border-luxury-gold shadow-md transition-all z-10 focus:outline-none"
                >
                  <Heart
                    className={`h-5 w-5 ${
                      isWish ? "fill-red-500 text-red-500" : "text-luxury-charcoal"
                    }`}
                  />
                </button>
              </div>

              {/* Thumbnails list */}
              <div className="flex gap-3 overflow-x-auto pb-1">
                {product.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImageIdx(index)}
                    className={`relative aspect-[3/4] h-20 bg-luxury-cream shrink-0 overflow-hidden border transition-all ${
                      activeImageIdx === index ? "border-luxury-gold ring-1 ring-luxury-gold" : "border-luxury-cream"
                    }`}
                  >
                    <img src={img} alt="Product view" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Content info column */}
            <div className="flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                {/* breadcrumbs & tags */}
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-sans font-bold uppercase tracking-[0.25em] text-luxury-gold">
                    {product.category}
                  </span>
                  <span className="text-luxury-charcoal/20 text-xs">&bull;</span>
                  <span className="text-[10px] font-sans font-bold uppercase tracking-[0.25em] text-luxury-charcoal/50">
                    {product.subcategories.join(" / ")}
                  </span>
                </div>

                {/* Heading */}
                <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold tracking-wide text-luxury-black leading-tight">
                  {product.name}
                </h1>

                {/* Rating summary */}
                <div className="flex items-center gap-2">
                  <div className="flex text-luxury-gold">
                    {Array(5)
                      .fill(null)
                      .map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3.5 w-3.5 ${
                            i < Math.floor(product.rating) ? "fill-luxury-gold" : "text-luxury-cream"
                          }`}
                        />
                      ))}
                  </div>
                  <span className="text-xs font-bold text-luxury-black">
                    {product.rating} &middot; ({product.reviewCount} reviews)
                  </span>
                </div>

                {/* Pricing panel */}
                <div className="border-y border-luxury-cream py-4 flex flex-wrap items-baseline gap-4">
                  <span className="text-2xl font-bold text-luxury-black">
                    ₹{discountedPrice.toLocaleString("en-IN")}
                  </span>
                  {product.discount > 0 && (
                    <span className="text-sm text-luxury-charcoal/50 line-through">
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>
                  )}
                  <span className="text-[10px] text-luxury-gold-dark font-sans font-bold bg-luxury-gold/10 px-2.5 py-1 uppercase tracking-widest">
                    Factory direct pricing
                  </span>
                </div>

                {/* B2B wholesale pricing scale block */}
                <div className="p-4 bg-luxury-gold/5 border border-luxury-gold/20 flex items-start gap-4">
                  <Sparkles className="h-6 w-6 text-luxury-gold shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h3 className="text-xs uppercase tracking-widest text-luxury-gold-dark font-bold">
                      Wholesale B2B Rate (MOQ Met)
                    </h3>
                    <p className="text-xs text-luxury-charcoal leading-relaxed font-sans">
                      Stock this product in bulk for only{" "}
                      <span className="font-semibold text-luxury-black">
                        ₹{product.wholesalePrice.toLocaleString("en-IN")} / piece
                      </span>
                      . Minimum wholesale threshold:{" "}
                      <span className="font-semibold text-luxury-black">
                        {product.wholesaleMinQty} units
                      </span>
                      . Free shipping applies.
                    </p>
                  </div>
                </div>

                {/* Select size */}
                <div className="space-y-3.5">
                  <div className="flex justify-between items-baseline">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-luxury-charcoal font-bold">
                      Select Apparel Size
                    </label>
                    <span className="text-[10px] underline cursor-pointer text-luxury-gold font-bold">
                      Sizing Chart Guide
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`h-10 min-w-10 px-3 text-xs font-semibold flex items-center justify-center border font-sans tracking-wide transition-all ${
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

                {/* Select color */}
                <div className="space-y-3.5">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-luxury-charcoal font-bold">
                    Select Color Option
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {product.colors.map((color) => {
                      const isSel = selectedColor.name === color.name;
                      return (
                        <button
                          key={color.name}
                          onClick={() => setSelectedColor(color)}
                          className={`h-9 px-3.5 text-xs font-semibold flex items-center gap-2.5 border transition-all ${
                            isSel ? "border-luxury-gold" : "border-luxury-charcoal/20 hover:border-luxury-charcoal/40"
                          }`}
                        >
                          <span
                            className="h-3 w-3 rounded-full border border-luxury-charcoal/20"
                            style={{ backgroundColor: color.hex }}
                          />
                          {color.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quantity & Add to Cart Action */}
                <div className="flex items-center gap-4 pt-4">
                  {/* Quantity Counter */}
                  <div className="flex items-center border border-luxury-charcoal/20 h-12 px-2 bg-transparent">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-1 hover:text-luxury-gold font-bold transition-colors focus:outline-none"
                    >
                      -
                    </button>
                    <span className="px-4 text-xs font-bold text-luxury-black w-8 text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-1 hover:text-luxury-gold font-bold transition-colors focus:outline-none"
                    >
                      +
                    </button>
                  </div>

                  <LuxuryButton onClick={handleAddToCart} variant="primary" className="flex-1 h-12">
                    {added ? "Item Added To Cart!" : "Add Item To Cart"}
                  </LuxuryButton>
                </div>
              </div>

              {/* Accordion Specs */}
              <div className="pt-6 border-t border-luxury-cream">
                <LuxuryAccordion items={accordionItems} />
              </div>
            </div>
          </div>

          {/* Customer Reviews Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-16 border-t border-luxury-cream">
            {/* Reviews list and summaries */}
            <div className="lg:col-span-2 space-y-6">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold tracking-wide text-luxury-black mb-4">
                Customer Feedback
              </h2>

              {product.reviews.length === 0 ? (
                <p className="font-serif text-sm text-luxury-charcoal/60 italic">
                  Be the first to review this premium garment.
                </p>
              ) : (
                <div className="space-y-6 divide-y divide-luxury-cream pr-4">
                  {product.reviews.map((rev) => (
                    <div key={rev.id} className="pt-5 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-xs uppercase tracking-widest text-luxury-black">
                          {rev.name}
                        </span>
                        <span className="text-[10px] text-luxury-charcoal/50 font-medium font-sans">
                          {rev.date}
                        </span>
                      </div>
                      <div className="flex text-luxury-gold">
                        {Array(5)
                          .fill(null)
                          .map((_, idx) => (
                            <Star
                              key={idx}
                              className={`h-3 w-3 ${
                                idx < rev.rating ? "fill-luxury-gold" : "text-luxury-cream"
                              }`}
                            />
                          ))}
                      </div>
                      <p className="text-xs text-luxury-charcoal leading-relaxed font-sans">
                        {rev.comment}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Write a review form */}
            <div className="bg-luxury-cream/20 border border-luxury-gold/5 p-6 space-y-6">
              <h3 className="font-serif text-lg font-medium text-luxury-black tracking-wide">
                Write A Review
              </h3>

              {reviewStatus && (
                <p className="text-xs text-green-700 bg-green-50 p-3 border border-green-200 font-sans font-medium">
                  {reviewStatus}
                </p>
              )}

              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <LuxuryInput
                  label="Your Name"
                  placeholder="Enter name"
                  value={reviewName}
                  onChange={(e) => setReviewName(e.target.value)}
                  required
                />

                <div className="space-y-1.5">
                  <label className="block text-[10px] uppercase tracking-widest text-luxury-charcoal/70 font-medium">
                    Rating
                  </label>
                  <div className="flex gap-1.5 text-luxury-gold cursor-pointer">
                    {Array(5)
                      .fill(null)
                      .map((_, i) => {
                        const starVal = i + 1;
                        return (
                          <button
                            type="button"
                            key={i}
                            onClick={() => setReviewRating(starVal)}
                            className="focus:outline-none"
                          >
                            <Star
                              className={`h-4.5 w-4.5 ${
                                starVal <= reviewRating ? "fill-luxury-gold" : "text-luxury-charcoal/15 hover:text-luxury-gold/55"
                              }`}
                            />
                          </button>
                        );
                      })}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[10px] uppercase tracking-widest text-luxury-charcoal/70 font-medium">
                    Review Content
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Write comment..."
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    className="w-full bg-transparent border border-luxury-charcoal/20 p-3 text-xs text-luxury-black focus:border-luxury-gold focus:outline-none placeholder-luxury-charcoal/30 resize-none font-sans"
                    required
                  />
                </div>

                <LuxuryButton type="submit" variant="primary" className="w-full py-3.5 text-[10px]">
                  Submit Review
                </LuxuryButton>
              </form>
            </div>
          </div>

          {/* Related Products Shelf */}
          {relatedProducts.length > 0 && (
            <div className="space-y-8 pt-16 border-t border-luxury-cream">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold tracking-wide text-luxury-black">
                Related Garments
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {relatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}

          {/* Recently Viewed Shelf */}
          {recentlyViewedProducts.length > 0 && (
            <div className="space-y-8 pt-16 border-t border-luxury-cream">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold tracking-wide text-luxury-black">
                Recently Viewed Items
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {recentlyViewedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
