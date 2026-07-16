"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { useStore } from "@/context/StoreContext";
import { LuxuryDrawer, LuxuryButton } from "../ui/LuxuryUI";
import { Minus, Plus, Trash2, Tag } from "lucide-react";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, updateCartQuantity, getCartSummary } = useCart();
  const { products } = useStore();

  const { subtotal, discount, total, isWholesaleApplicable } = getCartSummary();

  // Helper to check how close a product is to wholesale pricing
  const renderWholesaleNudge = (productId: string, currentQty: number) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return null;

    const remaining = product.wholesaleMinQty - currentQty;
    if (remaining <= 0) {
      return (
        <p className="text-[10px] text-luxury-gold font-medium mt-1 uppercase tracking-wider flex items-center gap-1 animate-pulse">
          <Tag className="h-2.5 w-2.5" /> B2B Wholesale Pricing Unlocked (-50%)
        </p>
      );
    }

    return (
      <p className="text-[10px] text-luxury-charcoal/60 mt-1">
        Add <span className="font-semibold text-luxury-black">{remaining}</span> more for wholesale price (₹{product.wholesalePrice}/pc)
      </p>
    );
  };

  return (
    <LuxuryDrawer isOpen={isOpen} onClose={onClose} side="right" title="Your Shopping Cart">
      {cart.length === 0 ? (
        <div className="h-full flex flex-col items-center justify-center text-center py-12">
          <p className="font-serif text-lg text-luxury-charcoal/80 mb-6 italic">Your cart is empty.</p>
          <Link href="/shop" onClick={onClose}>
            <LuxuryButton variant="primary">Start Shopping</LuxuryButton>
          </Link>
        </div>
      ) : (
        <div className="flex flex-col h-full justify-between">
          {/* Scrollable list */}
          <div className="flex-1 space-y-6 divide-y divide-luxury-cream pr-1">
            {cart.map((item, idx) => (
              <div key={item.id} className={`flex items-start gap-4 ${idx > 0 ? "pt-5" : ""}`}>
                {/* Image */}
                <div className="relative h-20 w-16 bg-luxury-cream overflow-hidden border border-luxury-gold/10 shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover object-center scale-[1.03] transition-transform hover:scale-105"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col">
                  <h4 className="font-serif text-sm font-medium text-luxury-black tracking-wide leading-tight">
                    {item.name}
                  </h4>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 mt-1 text-[11px] text-luxury-charcoal/60 uppercase tracking-widest">
                    <span>Size: {item.size}</span>
                    <span className="h-2.5 w-px bg-luxury-charcoal/20" />
                    <span className="flex items-center gap-1.5">
                      Color:{" "}
                      <span
                        className="h-2 w-2 rounded-full border border-luxury-charcoal/20"
                        style={{ backgroundColor: item.color.hex }}
                      />
                      {item.color.name}
                    </span>
                  </div>

                  {/* Quantity Actions */}
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-luxury-charcoal/20 px-1 py-0.5 bg-transparent">
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        className="p-1 hover:text-luxury-gold transition-colors"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="px-3 text-xs text-luxury-black font-semibold min-w-6 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        className="p-1 hover:text-luxury-gold transition-colors"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-luxury-charcoal/40 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Pricing and Nudge */}
                  <div className="mt-2 text-right">
                    <span className="text-xs font-semibold text-luxury-black">
                      ₹{item.price.toLocaleString("en-IN")} × {item.quantity} = ₹
                      {(item.price * item.quantity).toLocaleString("en-IN")}
                    </span>
                    {renderWholesaleNudge(item.productId, item.quantity)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Cart totals */}
          <div className="border-t border-luxury-cream pt-6 mt-6 bg-luxury-beige space-y-4">
            <div className="space-y-1.5 text-xs text-luxury-charcoal/80">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-luxury-black">₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-luxury-gold">
                  <span>Discount Applied</span>
                  <span className="font-semibold">-₹{discount.toLocaleString("en-IN")}</span>
                </div>
              )}
              {isWholesaleApplicable && (
                <p className="text-[10px] text-right text-luxury-gold font-medium italic">
                  * Bulk B2B factory pricing applied to selected products.
                </p>
              )}
            </div>

            <div className="border-t border-luxury-cream/80 pt-3 flex justify-between text-sm uppercase tracking-widest text-luxury-black font-bold">
              <span>Estimated Total</span>
              <span>₹{total.toLocaleString("en-IN")}</span>
            </div>

            <div className="pt-2 grid grid-cols-1 gap-3">
              <Link href="/checkout" onClick={onClose} className="w-full">
                <LuxuryButton variant="primary" className="w-full">
                  Proceed To Checkout
                </LuxuryButton>
              </Link>
              <Link href="/cart" onClick={onClose} className="w-full">
                <LuxuryButton variant="outline" className="w-full">
                  View Full Cart
                </LuxuryButton>
              </Link>
            </div>
            <p className="text-[9px] text-center text-luxury-charcoal/50 leading-relaxed font-sans mt-3">
              Shipping & 12% GST calculated at checkout. Free delivery over ₹2,000.
            </p>
          </div>
        </div>
      )}
    </LuxuryDrawer>
  );
};
