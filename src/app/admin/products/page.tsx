"use client";

import React, { useState } from "react";
import { useStore } from "@/context/StoreContext";
import { Product } from "@/data/mockProducts";
import { LuxuryButton, LuxuryInput, LuxurySelect, LuxuryModal } from "@/components/ui/LuxuryUI";
import { Plus, Trash2, Edit, Check, Sparkles } from "lucide-react";

export default function AdminProductsPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useStore();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form states
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<"men" | "women" | "kids">("men");
  const [subcategoryInput, setSubcategoryInput] = useState("shirts");
  const [collection, setCollection] = useState<Product["collection"]>("new-arrivals");
  const [price, setPrice] = useState("");
  const [wholesalePrice, setWholesalePrice] = useState("");
  const [wholesaleMinQty, setWholesaleMinQty] = useState("50");
  const [discount, setDiscount] = useState("0");
  const [stock, setStock] = useState("100");
  const [imageInput, setImageInput] = useState("");

  const handleOpenAdd = () => {
    setName("");
    setDescription("");
    setCategory("men");
    setSubcategoryInput("shirts");
    setCollection("new-arrivals");
    setPrice("");
    setWholesalePrice("");
    setWholesaleMinQty("50");
    setDiscount("0");
    setStock("100");
    setImageInput("");
    setEditingProduct(null);
    setIsAddModalOpen(true);
  };

  const handleOpenEdit = (p: Product) => {
    setEditingProduct(p);
    setName(p.name);
    setDescription(p.description);
    setCategory(p.category);
    setSubcategoryInput(p.subcategories[0] || "shirts");
    setCollection(p.collection);
    setPrice(p.price.toString());
    setWholesalePrice(p.wholesalePrice.toString());
    setWholesaleMinQty(p.wholesaleMinQty.toString());
    setDiscount(p.discount.toString());
    setStock(p.stock.toString());
    setImageInput(p.images[0] || "");
    setIsAddModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price || !wholesalePrice) return;

    const imgUrl = imageInput.trim() || "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&auto=format&fit=crop";

    if (editingProduct) {
      // Edit
      updateProduct(editingProduct.id, {
        name,
        description,
        category,
        subcategories: [subcategoryInput],
        collection,
        price: Number(price),
        wholesalePrice: Number(wholesalePrice),
        wholesaleMinQty: Number(wholesaleMinQty),
        discount: Number(discount),
        stock: Number(stock),
        images: [imgUrl, ...editingProduct.images.slice(1)]
      });
    } else {
      // Create new
      const newP: Product = {
        id: `prod-${Date.now()}`,
        name,
        description,
        category,
        subcategories: [subcategoryInput],
        collection,
        price: Number(price),
        wholesalePrice: Number(wholesalePrice),
        wholesaleMinQty: Number(wholesaleMinQty),
        discount: Number(discount),
        rating: 5.0,
        reviewCount: 0,
        images: [imgUrl],
        sizes: ["S", "M", "L", "XL"],
        colors: [
          { name: "Luxury Black", hex: "#1C1C1C" },
          { name: "Cream Oatmeal", hex: "#C19A6B" }
        ],
        stock: Number(stock),
        isNew: true,
        isBestSeller: false,
        isTrending: false,
        details: ["Factory customized weave", "Premium double check stitchings"],
        specifications: {
          material: "100% Premium Cotton/Wool Blend",
          fit: "Regular Custom Fit",
          care: "Gentle wash or Dry clean",
          manufacturer: "Ludhiana Wholesale Factory (Staff Add)"
        },
        reviews: []
      };
      addProduct(newP);
    }

    setIsAddModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      deleteProduct(id);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-luxury-gold/15 pb-6">
        <div>
          <span className="text-[9px] uppercase tracking-widest text-luxury-gold font-bold block">
            Inventory Database
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-wide">
            Manage Products
          </h1>
        </div>
        <LuxuryButton onClick={handleOpenAdd} variant="gold" className="flex items-center gap-1.5 font-sans text-xs">
          <Plus className="h-4.5 w-4.5" /> Add Premium Product
        </LuxuryButton>
      </div>

      {/* Catalog Table list */}
      <div className="bg-luxury-charcoal border border-luxury-gold/10 shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead>
              <tr className="border-b border-luxury-gold/10 text-luxury-beige/50 text-[9px] uppercase tracking-widest">
                <th className="p-4">Apparel Details</th>
                <th className="p-4">Category</th>
                <th className="p-4">Retail Price</th>
                <th className="p-4">Wholesale Price (MOQ)</th>
                <th className="p-4">Stock</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-luxury-gold/5">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-luxury-black/25 transition-colors">
                  <td className="p-4 flex items-center gap-3">
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      className="h-10 w-8 object-cover bg-luxury-cream border shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="font-semibold text-luxury-beige truncate block max-w-44">
                        {p.name}
                      </span>
                      <span className="text-[8px] font-mono text-luxury-gold-light uppercase tracking-wider block">
                        {p.id}
                      </span>
                    </div>
                  </td>
                  <td className="p-4 uppercase tracking-wider text-[10px] text-luxury-beige/70">
                    {p.category} &middot; {p.subcategories[0]}
                  </td>
                  <td className="p-4 font-bold text-luxury-beige">
                    ₹{p.price.toLocaleString("en-IN")}
                    {p.discount > 0 && (
                      <span className="text-[9px] text-luxury-gold block font-medium">
                        -{p.discount}% OFF
                      </span>
                    )}
                  </td>
                  <td className="p-4 font-sans">
                    <span className="font-bold text-luxury-gold-light block">
                      ₹{p.wholesalePrice.toLocaleString("en-IN")}
                    </span>
                    <span className="text-[9px] text-luxury-beige/40">Min Qty: {p.wholesaleMinQty}</span>
                  </td>
                  <td className="p-4">
                    <span
                      className={`font-semibold ${
                        p.stock <= 5 ? "text-red-500 font-bold" : "text-luxury-beige"
                      }`}
                    >
                      {p.stock} units
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex gap-3 justify-end">
                      <button
                        onClick={() => handleOpenEdit(p)}
                        className="text-luxury-beige/65 hover:text-luxury-gold transition-colors focus:outline-none"
                        title="Edit product"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="text-luxury-beige/40 hover:text-red-500 transition-colors focus:outline-none"
                        title="Delete product"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal Drawer */}
      <LuxuryModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title={editingProduct ? "Edit Product Details" : "Add New Premium Apparel"}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-6 text-luxury-black font-sans text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <LuxuryInput
              label="Apparel Name"
              placeholder="e.g. Combed Pima Cotton Polo"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <LuxurySelect
              label="Gender Category"
              options={[
                { value: "men", label: "Men" },
                { value: "women", label: "Women" },
                { value: "kids", label: "Kids" }
              ]}
              value={category}
              onChange={(e) => setCategory(e.target.value as any)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <LuxurySelect
              label="Apparel Type (Subcategory)"
              options={[
                { value: "shirts", label: "Shirts" },
                { value: "t-shirts", label: "T-Shirts" },
                { value: "hoodies", label: "Hoodies" },
                { value: "jeans", label: "Jeans" },
                { value: "denim", label: "Denim Jackets" },
                { value: "winter", label: "Winter Overcoats/Knitwear" },
                { value: "ethnic", label: "Ethnic Wear" },
                { value: "tracksuits", label: "Tracksuits" },
                { value: "sports", label: "Sports Wear" }
              ]}
              value={subcategoryInput}
              onChange={(e) => setSubcategoryInput(e.target.value)}
            />
            <LuxurySelect
              label="Homepage Collection Tag"
              options={[
                { value: "new-arrivals", label: "New Arrivals" },
                { value: "best-sellers", label: "Best Sellers" },
                { value: "trending", label: "Trending" },
                { value: "summer-collection", label: "Summer Collection" },
                { value: "winter-collection", label: "Winter Collection" },
                { value: "festival-collection", label: "Festival Collection" }
              ]}
              value={collection}
              onChange={(e) => setCollection(e.target.value as any)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <LuxuryInput
              label="Retail Base Price (INR)"
              placeholder="3999"
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
            <LuxuryInput
              label="Retail Discount (%)"
              placeholder="10"
              type="number"
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
            />
            <LuxuryInput
              label="Inventory Stock Qty"
              placeholder="100"
              type="number"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              required
            />
          </div>

          {/* B2B pricing grids */}
          <div className="bg-luxury-gold/5 border border-luxury-gold/25 p-4 space-y-4">
            <div className="flex items-center gap-2 text-luxury-gold-dark font-bold text-[10px] uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5" /> B2B Factory Pricing Config
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <LuxuryInput
                label="Wholesale Piece Rate (INR)"
                placeholder="1999"
                type="number"
                value={wholesalePrice}
                onChange={(e) => setWholesalePrice(e.target.value)}
                required
              />

              <LuxuryInput
                label="Wholesale MOQ Tier (units)"
                placeholder="50"
                type="number"
                value={wholesaleMinQty}
                onChange={(e) => setWholesaleMinQty(e.target.value)}
                required
              />
            </div>
          </div>

          <LuxuryInput
            label="Cover Image Unsplash URL (Optional)"
            placeholder="https://images.unsplash.com/photo-..."
            value={imageInput}
            onChange={(e) => setImageInput(e.target.value)}
          />

          <div className="space-y-1.5">
            <label className="block text-[10px] uppercase tracking-widest text-luxury-charcoal/70 font-medium">
              Product Description
            </label>
            <textarea
              rows={3}
              placeholder="Describe styling fits, weaves, fabric finishes..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-transparent border border-luxury-charcoal/20 p-2 text-xs text-luxury-black focus:border-luxury-gold focus:outline-none placeholder-luxury-charcoal/30 resize-none font-sans"
            />
          </div>

          <div className="pt-4 flex gap-3 justify-end border-t border-luxury-cream">
            <button
              type="button"
              onClick={() => setIsAddModalOpen(false)}
              className="px-6 py-3 border border-luxury-charcoal/20 text-xs font-semibold uppercase tracking-wider font-sans focus:outline-none"
            >
              Cancel
            </button>
            <LuxuryButton type="submit" variant="primary">
              {editingProduct ? "Save Product Settings" : "Upload Product"}
            </LuxuryButton>
          </div>
        </form>
      </LuxuryModal>
    </div>
  );
}
