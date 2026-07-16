"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/product/ProductCard";
import { useStore } from "@/context/StoreContext";
import { LuxuryButton, LuxuryInput, LuxurySelect, LuxuryDrawer } from "@/components/ui/LuxuryUI";
import { SlidersHorizontal, Grid, List, RotateCcw } from "lucide-react";
import { Product } from "@/data/mockProducts";

function ShopContent() {
  const { products } = useStore();
  const searchParams = useSearchParams();
  const router = useRouter();

  // Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>("all");
  const [selectedCollection, setSelectedCollection] = useState<string>("all");
  const [selectedSize, setSelectedSize] = useState<string>("all");
  const [selectedColor, setSelectedColor] = useState<string>("all");
  const [priceRange, setPriceRange] = useState<number>(20000);
  const [sortBy, setSortBy] = useState<string>("default");

  // Layout states
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Sync state from query parameters on load
  useEffect(() => {
    const categoryQuery = searchParams.get("category");
    const subcategoryQuery = searchParams.get("subcategory");
    const collectionQuery = searchParams.get("collection");
    const searchQueryVal = searchParams.get("search");

    if (categoryQuery) setSelectedCategory(categoryQuery);
    if (subcategoryQuery) setSelectedSubcategory(subcategoryQuery);
    if (collectionQuery) setSelectedCollection(collectionQuery);
    if (searchQueryVal) setSearchQuery(searchQueryVal);
  }, [searchParams]);

  // Extract unique filter options from products list
  const sizes = ["S", "M", "L", "XL", "XXL", "Free Size"];
  const colors = [
    { name: "Ivory / Gold", hex: "#E9DFCE" },
    { name: "Beige / Oatmeal", hex: "#C19A6B" },
    { name: "Midnight Black", hex: "#1C1C1C" },
    { name: "Navy Blue", hex: "#000080" },
    { name: "Wine / Maroon", hex: "#800020" },
    { name: "Teal / Green", hex: "#005F73" }
  ];

  const categories = [
    { value: "all", label: "All Categories" },
    { value: "men", label: "Men" },
    { value: "women", label: "Women" },
    { value: "kids", label: "Kids" }
  ];

  const subcategories = [
    { value: "all", label: "All Subcategories" },
    { value: "ethnic", label: "Ethnic Wear" },
    { value: "winter", label: "Winter Wear" },
    { value: "denim", label: "Denim Jackets" },
    { value: "jeans", label: "Jeans & Trousers" },
    { value: "shirts", label: "Shirts" },
    { value: "t-shirts", label: "T-Shirts" },
    { value: "hoodies", label: "Hoodies" },
    { value: "tracksuits", label: "Tracksuits" },
    { value: "sports", label: "Sports Wear" }
  ];

  const collections = [
    { value: "all", label: "All Collections" },
    { value: "new-arrivals", label: "New Arrivals" },
    { value: "best-sellers", label: "Best Sellers" },
    { value: "trending", label: "Trending" },
    { value: "summer-collection", label: "Summer Line" },
    { value: "winter-collection", label: "Winter Line" },
    { value: "festival-collection", label: "Festival Line" }
  ];

  // Filtering Logic
  const getFilteredProducts = () => {
    let result = [...products];

    // Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.subcategories.some((sub) => sub.toLowerCase().includes(q))
      );
    }

    // Category
    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Subcategory
    if (selectedSubcategory !== "all") {
      result = result.filter((p) => p.subcategories.includes(selectedSubcategory));
    }

    // Collection
    if (selectedCollection !== "all") {
      result = result.filter((p) => p.collection === selectedCollection);
    }

    // Size
    if (selectedSize !== "all") {
      result = result.filter((p) => p.sizes.includes(selectedSize));
    }

    // Color
    if (selectedColor !== "all") {
      result = result.filter((p) => p.colors.some((c) => c.name.toLowerCase().includes(selectedColor.toLowerCase()) || c.hex === selectedColor));
    }

    // Price Range
    result = result.filter((p) => p.price * (1 - p.discount / 100) <= priceRange);

    // Sorting
    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => {
          const pA = a.price * (1 - a.discount / 100);
          const pB = b.price * (1 - b.discount / 100);
          return pA - pB;
        });
        break;
      case "price-desc":
        result.sort((a, b) => {
          const pA = a.price * (1 - a.discount / 100);
          const pB = b.price * (1 - b.discount / 100);
          return pB - pA;
        });
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      default:
        // default sorting
        break;
    }

    return result;
  };

  const filteredProducts = getFilteredProducts();

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedSubcategory("all");
    setSelectedCollection("all");
    setSelectedSize("all");
    setSelectedColor("all");
    setPriceRange(20000);
    setSortBy("default");
    router.push("/shop");
  };

  const sidebarFilters = (
    <div className="space-y-8 pr-4">
      {/* Search filter */}
      <div className="space-y-2">
        <label className="text-[10px] uppercase tracking-widest text-luxury-charcoal font-bold">
          Search Within
        </label>
        <LuxuryInput
          placeholder="Keyword search..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Category filter */}
      <div className="space-y-3">
        <label className="text-[10px] uppercase tracking-widest text-luxury-charcoal font-bold">
          Gender Category
        </label>
        <div className="flex flex-col gap-2">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`text-left text-xs tracking-wide py-1 font-sans ${
                selectedCategory === cat.value
                  ? "text-luxury-gold font-bold"
                  : "text-luxury-charcoal/80 hover:text-luxury-black font-medium"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Subcategory filter */}
      <div className="space-y-3">
        <label className="text-[10px] uppercase tracking-widest text-luxury-charcoal font-bold">
          Apparel Type
        </label>
        <div className="flex flex-col gap-2 max-h-56 overflow-y-auto pr-2 scrollbar-thin">
          {subcategories.map((sub) => (
            <button
              key={sub.value}
              onClick={() => setSelectedSubcategory(sub.value)}
              className={`text-left text-xs tracking-wide py-1 font-sans ${
                selectedSubcategory === sub.value
                  ? "text-luxury-gold font-bold"
                  : "text-luxury-charcoal/80 hover:text-luxury-black font-medium"
              }`}
            >
              {sub.label}
            </button>
          ))}
        </div>
      </div>

      {/* Collections filter */}
      <div className="space-y-3">
        <label className="text-[10px] uppercase tracking-widest text-luxury-charcoal font-bold">
          Seasonal Collections
        </label>
        <div className="flex flex-col gap-2">
          {collections.map((col) => (
            <button
              key={col.value}
              onClick={() => setSelectedCollection(col.value)}
              className={`text-left text-xs tracking-wide py-1 font-sans ${
                selectedCollection === col.value
                  ? "text-luxury-gold font-bold"
                  : "text-luxury-charcoal/80 hover:text-luxury-black font-medium"
              }`}
            >
              {col.label}
            </button>
          ))}
        </div>
      </div>

      {/* Size filter */}
      <div className="space-y-3">
        <label className="text-[10px] uppercase tracking-widest text-luxury-charcoal font-bold">
          Sizes
        </label>
        <div className="flex flex-wrap gap-1.5">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(selectedSize === size ? "all" : size)}
              className={`h-8 px-2.5 text-[10px] font-sans font-semibold border tracking-wider transition-all ${
                selectedSize === size
                  ? "bg-luxury-black text-luxury-beige border-luxury-black"
                  : "border-luxury-charcoal/15 hover:border-luxury-black text-luxury-charcoal/80"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Color Filter */}
      <div className="space-y-3">
        <label className="text-[10px] uppercase tracking-widest text-luxury-charcoal font-bold">
          Color Variant
        </label>
        <div className="grid grid-cols-3 gap-2">
          {colors.map((color) => {
            const isSel = selectedColor === color.hex;
            return (
              <button
                key={color.name}
                onClick={() => setSelectedColor(isSel ? "all" : color.hex)}
                className={`flex flex-col items-center p-1.5 border transition-all text-center gap-1.5 focus:outline-none ${
                  isSel ? "border-luxury-gold" : "border-luxury-charcoal/10 hover:border-luxury-charcoal/20"
                }`}
              >
                <span
                  className="h-4 w-4 rounded-full border border-luxury-charcoal/10 shrink-0"
                  style={{ backgroundColor: color.hex }}
                />
                <span className="text-[8px] font-sans font-semibold leading-tight text-luxury-charcoal/80 uppercase tracking-wider truncate w-full">
                  {color.name.split(" ")[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Slider */}
      <div className="space-y-3">
        <div className="flex justify-between items-baseline">
          <label className="text-[10px] uppercase tracking-widest text-luxury-charcoal font-bold">
            Max Price
          </label>
          <span className="text-xs font-bold text-luxury-black">₹{priceRange.toLocaleString("en-IN")}</span>
        </div>
        <input
          type="range"
          min="500"
          max="20000"
          step="500"
          value={priceRange}
          onChange={(e) => setPriceRange(Number(e.target.value))}
          className="w-full accent-luxury-gold h-1 bg-luxury-cream border-none outline-none cursor-pointer"
        />
        <div className="flex justify-between text-[9px] text-luxury-charcoal/50 font-sans font-bold">
          <span>₹500</span>
          <span>₹20,000</span>
        </div>
      </div>

      {/* Reset triggers */}
      <button
        onClick={handleResetFilters}
        className="w-full py-3.5 border border-luxury-charcoal/20 hover:border-luxury-black text-[10px] uppercase tracking-widest font-bold flex items-center justify-center gap-2 hover:bg-luxury-black hover:text-luxury-beige transition-all font-sans"
      >
        <RotateCcw className="h-3.5 w-3.5" /> Clear All Filters
      </button>
    </div>
  );

  return (
    <>
      <Header />

      <main className="flex-grow py-12 px-4 sm:px-8 bg-luxury-beige">
        <div className="max-w-7xl mx-auto space-y-10">
          {/* Shop Header Banner */}
          <div className="border-b border-luxury-cream pb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2.5">
              <span className="text-[10px] uppercase tracking-[0.25em] text-luxury-gold font-bold block">
                Premium Readymade Garments
              </span>
              <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-wide text-luxury-black">
                Shop Collection
              </h1>
            </div>
            <p className="text-xs text-luxury-charcoal/60 font-sans font-semibold">
              Showing {filteredProducts.length} of {products.length} Premium Garments
            </p>
          </div>

          {/* Filtering Control Bar */}
          <div className="flex justify-between items-center gap-4 bg-luxury-cream/30 border border-luxury-gold/5 p-4">
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 bg-luxury-black text-luxury-beige text-[10px] uppercase tracking-widest font-bold px-4 py-2.5 font-sans"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-luxury-gold" /> Filter & Search
            </button>

            {/* Sort Selection */}
            <div className="flex items-center gap-2.5 ml-auto lg:ml-0 w-full sm:w-auto">
              <span className="text-[10px] uppercase tracking-widest text-luxury-charcoal/60 font-bold hidden sm:inline">
                Sort By
              </span>
              <LuxurySelect
                options={[
                  { value: "default", label: "Featured" },
                  { value: "price-asc", label: "Price: Low to High" },
                  { value: "price-desc", label: "Price: High to Low" },
                  { value: "rating", label: "Top Customer Rated" },
                  { value: "newest", label: "Newest Arrivals" }
                ]}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="mb-0 text-xs w-full sm:w-56"
              />
            </div>
          </div>

          {/* Catalog Layout Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Filter Panel (Desktop) */}
            <div className="hidden lg:block lg:col-span-1 border-r border-luxury-cream pr-4">
              {sidebarFilters}
            </div>

            {/* Product Grid */}
            <div className="lg:col-span-3">
              {filteredProducts.length === 0 ? (
                <div className="text-center py-20 bg-luxury-cream/10 border border-dashed border-luxury-gold/15 space-y-4">
                  <p className="font-serif text-lg text-luxury-charcoal/80 italic">
                    No products matched your exact filter parameters.
                  </p>
                  <LuxuryButton onClick={handleResetFilters} variant="primary">
                    Reset Catalog Filters
                  </LuxuryButton>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Collapsible Mobile Filters Drawer */}
      <LuxuryDrawer
        isOpen={isMobileFilterOpen}
        onClose={() => setIsMobileFilterOpen(false)}
        side="left"
        title="Filter & Search"
      >
        <div className="pb-10">{sidebarFilters}</div>
      </LuxuryDrawer>

      <Footer />
    </>
  );
}

export default function Shop() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-luxury-beige flex items-center justify-center">
          <div className="text-center space-y-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-luxury-gold mx-auto"></div>
            <p className="font-serif text-sm tracking-widest text-luxury-charcoal uppercase animate-pulse">
              Loading Luxury Catalog...
            </p>
          </div>
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
