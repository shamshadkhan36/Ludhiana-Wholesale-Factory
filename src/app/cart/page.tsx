"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useCart } from "@/context/CartContext";
import { useStore } from "@/context/StoreContext";
import { LuxuryButton, LuxuryInput } from "@/components/ui/LuxuryUI";
import { Minus, Plus, Trash2, Tag, ArrowRight, ShieldCheck } from "lucide-react";

export default function CartPage() {
  const { cart, removeFromCart, updateCartQuantity, activeCoupon, couponError, applyCouponCode, removeCouponCode, getCartSummary } = useCart();
  const { products } = useStore();
  const [couponInput, setCouponInput] = useState("");

  const { subtotal, discount, shipping, tax, total, isWholesaleApplicable } = getCartSummary();

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput) return;
    const success = applyCouponCode(couponInput);
    if (success) setCouponInput("");
  };

  const getWholesaleNudge = (productId: string, currentQty: number) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return null;

    const remaining = product.wholesaleMinQty - currentQty;
    if (remaining <= 0) {
      return (
        <span className="text-[10px] text-luxury-gold font-bold uppercase tracking-wider bg-luxury-gold/10 px-2 py-0.5 mt-1 inline-block animate-pulse">
          Wholesale Rate Unlocked
        </span>
      );
    }
    return (
      <p className="text-[11px] text-luxury-charcoal/60 mt-1 font-sans">
        Add <span className="font-semibold text-luxury-black">{remaining}</span> more to unlock direct-factory wholesale rate (₹{product.wholesalePrice}/pc).
      </p>
    );
  };

  return (
    <>
      <Header />

      <main className="flex-grow py-16 px-4 sm:px-8 bg-luxury-beige">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="border-b border-luxury-cream pb-6">
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-wide text-luxury-black">
              Shopping Cart
            </h1>
          </div>

          {cart.length === 0 ? (
            <div className="text-center py-20 bg-luxury-cream/15 border border-dashed border-luxury-gold/15 space-y-6">
              <p className="font-serif text-lg text-luxury-charcoal/70 italic">Your cart is empty.</p>
              <Link href="/shop">
                <LuxuryButton variant="primary">Return to Catalog</LuxuryButton>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
              {/* Items Column */}
              <div className="lg:col-span-2 space-y-6">
                <div className="divide-y divide-luxury-cream bg-luxury-beige border border-luxury-gold/5 p-4 sm:p-6 shadow-sm">
                  {cart.map((item) => (
                    <div key={item.id} className="py-5 flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between first:pt-0 last:pb-0">
                      {/* image and details */}
                      <div className="flex gap-4 items-center">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-20 w-16 object-cover bg-luxury-cream border border-luxury-gold/10 shrink-0"
                        />
                        <div>
                          <h3 className="font-serif text-sm font-semibold text-luxury-black tracking-wide">
                            {item.name}
                          </h3>
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-1 text-[10px] text-luxury-charcoal/50 uppercase tracking-widest font-semibold">
                            <span>Size: {item.size}</span>
                            <span className="opacity-25">&bull;</span>
                            <span className="flex items-center gap-1">
                              Color:{" "}
                              <span
                                className="h-2 w-2 rounded-full border border-luxury-charcoal/20"
                                style={{ backgroundColor: item.color.hex }}
                              />{" "}
                              {item.color.name}
                            </span>
                          </div>
                          {getWholesaleNudge(item.productId, item.quantity)}
                        </div>
                      </div>

                      {/* quantity & prices */}
                      <div className="flex sm:flex-col items-end justify-between w-full sm:w-auto gap-4">
                        {/* quantity adjustments */}
                        <div className="flex items-center border border-luxury-charcoal/25 px-1 py-0.5 bg-transparent">
                          <button
                            onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                            className="p-1 hover:text-luxury-gold transition-colors font-bold focus:outline-none"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="px-3 text-xs text-luxury-black font-semibold min-w-6 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                            className="p-1 hover:text-luxury-gold transition-colors font-bold focus:outline-none"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        {/* price */}
                        <div className="text-right">
                          <span className="text-sm font-bold text-luxury-black block">
                            ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                          </span>
                          <span className="text-[10px] text-luxury-charcoal/50 font-medium">
                            (₹{item.price.toLocaleString("en-IN")} / piece)
                          </span>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-[10px] text-red-500 font-bold uppercase tracking-wider hover:underline mt-1.5 focus:outline-none"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cost Summary Column */}
              <div className="space-y-6 lg:sticky lg:top-28">
                {/* Coupon widget */}
                <div className="bg-luxury-cream/20 border border-luxury-gold/5 p-6 space-y-4">
                  <h3 className="font-serif text-sm font-bold uppercase tracking-widest text-luxury-black">
                    Promo Coupon Code
                  </h3>

                  {activeCoupon ? (
                    <div className="flex items-center justify-between bg-luxury-gold/10 border border-luxury-gold/30 px-3 py-2">
                      <div className="flex items-center gap-2">
                        <Tag className="h-4 w-4 text-luxury-gold-dark" />
                        <span className="text-xs font-mono font-bold text-luxury-gold-dark">
                          {activeCoupon.code}
                        </span>
                      </div>
                      <button
                        onClick={removeCouponCode}
                        className="text-[10px] text-red-500 font-bold hover:underline focus:outline-none"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyCoupon} className="space-y-3">
                      <LuxuryInput
                        placeholder="Enter coupon (e.g. WELCOME10)"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        error={couponError || undefined}
                      />
                      <LuxuryButton type="submit" variant="outline" className="w-full text-[10px] py-3">
                        Apply Promo Code
                      </LuxuryButton>
                    </form>
                  )}
                </div>

                {/* Subtotals Breakdowns */}
                <div className="bg-luxury-beige border border-luxury-gold/15 p-6 shadow-md space-y-5">
                  <h3 className="font-serif text-lg font-semibold tracking-wide text-luxury-black pb-3 border-b border-luxury-cream">
                    Billing Details
                  </h3>

                  <div className="space-y-3.5 text-xs text-luxury-charcoal/80">
                    <div className="flex justify-between">
                      <span>Bag Subtotal</span>
                      <span className="font-semibold text-luxury-black">₹{subtotal.toLocaleString("en-IN")}</span>
                    </div>

                    {discount > 0 && (
                      <div className="flex justify-between text-luxury-gold">
                        <span>Coupon Discount</span>
                        <span className="font-semibold">-₹{discount.toLocaleString("en-IN")}</span>
                      </div>
                    )}

                    <div className="flex justify-between">
                      <span>Delivery Fee</span>
                      {shipping === 0 ? (
                        <span className="text-green-700 font-bold uppercase tracking-wider text-[10px]">
                          Free Shipping
                        </span>
                      ) : (
                        <span className="font-semibold text-luxury-black">₹{shipping.toLocaleString("en-IN")}</span>
                      )}
                    </div>

                    <div className="flex justify-between">
                      <span>GST Estimate (12%)</span>
                      <span className="font-semibold text-luxury-black">₹{tax.toLocaleString("en-IN")}</span>
                    </div>

                    {isWholesaleApplicable && (
                      <div className="bg-luxury-gold/5 border border-luxury-gold/20 p-2.5 text-[10px] leading-relaxed font-sans text-luxury-gold-dark font-medium italic">
                        * Direct B2B factory pricing applied to your order line quantities.
                      </div>
                    )}
                  </div>

                  <div className="border-t border-luxury-cream pt-4 flex justify-between text-sm uppercase tracking-widest text-luxury-black font-bold">
                    <span>Order Total</span>
                    <span>₹{total.toLocaleString("en-IN")}</span>
                  </div>

                  <Link href="/checkout" className="w-full block">
                    <LuxuryButton variant="primary" className="w-full h-12 flex items-center justify-center gap-2 group">
                      Proceed To Checkout
                      <ArrowRight className="h-4 w-4 text-luxury-gold group-hover:translate-x-1 transition-transform" />
                    </LuxuryButton>
                  </Link>

                  <div className="pt-2 border-t border-luxury-cream flex gap-2 items-center text-[10px] text-luxury-charcoal/60 leading-relaxed font-sans">
                    <ShieldCheck className="h-4.5 w-4.5 text-luxury-gold shrink-0" />
                    <span>Secure multi-channel transactions. factory packaging included.</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
