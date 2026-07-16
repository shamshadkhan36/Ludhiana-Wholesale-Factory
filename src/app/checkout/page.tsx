"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useCart } from "@/context/CartContext";
import { useStore, Order } from "@/context/StoreContext";
import { useAuth } from "@/context/AuthContext";
import { LuxuryButton, LuxuryInput, LuxurySelect } from "@/components/ui/LuxuryUI";
import { Landmark, ShieldCheck, Check, Clipboard, AlertCircle } from "lucide-react";

export default function CheckoutPage() {
  const { cart, getCartSummary, clearCart } = useCart();
  const { addOrder } = useStore();
  const { user } = useAuth();

  // Address Form States
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [companyName, setCompanyName] = useState(user?.companyName || "");
  const [gstin, setGstin] = useState(user?.gstin || "");
  const [address, setAddress] = useState(user?.shippingAddress || "");
  const [city, setCity] = useState("");
  const [state, setState] = useState("Punjab");
  const [pincode, setPincode] = useState("");

  // Payment states
  const [paymentMethod, setPaymentMethod] = useState<"COD" | "ONLINE">("ONLINE");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Success states
  const [successOrder, setSuccessOrder] = useState<Order | null>(null);

  const { subtotal, discount, shipping, tax, total } = getCartSummary();

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !address || !city || !pincode) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const orderId = `LWF-${Math.floor(10000 + Math.random() * 90000)}`;
      const newOrder: Order = {
        id: orderId,
        customerName: name,
        customerEmail: email,
        customerPhone: phone,
        companyName: companyName || undefined,
        gstin: gstin || undefined,
        shippingAddress: `${address}, ${city}, ${state} - ${pincode}`,
        items: cart.map((item) => ({
          id: item.productId,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          size: item.size,
          color: item.color.name,
          image: item.image
        })),
        subtotal,
        discount,
        tax,
        total,
        paymentMethod,
        status: "Pending",
        date: new Date().toISOString()
      };

      addOrder(newOrder);
      setSuccessOrder(newOrder);
      clearCart();
      setIsSubmitting(false);
    }, 1500);
  };

  // If order was placed successfully, show confirmation screen
  if (successOrder) {
    return (
      <>
        <Header />
        <main className="flex-grow py-20 px-4 sm:px-8 bg-luxury-beige">
          <div className="max-w-2xl mx-auto bg-luxury-beige border border-luxury-gold/25 p-8 shadow-2xl space-y-8 text-center">
            <div className="h-16 w-16 bg-green-50 border border-green-200 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
              <Check className="h-8 w-8" />
            </div>

            <div className="space-y-2">
              <h1 className="font-serif text-3xl font-bold tracking-wide text-luxury-black">
                Order Placed Successfully!
              </h1>
              <p className="text-xs text-luxury-charcoal/70 font-sans leading-relaxed">
                Thank you for shopping with Ludhiana Wholesale Factory. We have registered your shipment request.
              </p>
            </div>

            {/* Order details box */}
            <div className="bg-luxury-cream/35 border border-luxury-gold/10 p-5 space-y-4 text-left max-w-md mx-auto">
              <div className="flex justify-between items-baseline font-sans text-xs border-b border-luxury-cream pb-2.5">
                <span className="text-luxury-charcoal/60 font-bold">Order ID:</span>
                <span className="font-mono font-bold text-luxury-gold-dark text-sm">{successOrder.id}</span>
              </div>
              <div className="flex justify-between items-baseline font-sans text-xs border-b border-luxury-cream pb-2.5">
                <span className="text-luxury-charcoal/60 font-bold">Status:</span>
                <span className="bg-luxury-gold/20 text-luxury-gold-dark font-bold uppercase text-[9px] px-2 py-0.5">
                  {successOrder.status}
                </span>
              </div>
              <div className="flex justify-between items-baseline font-sans text-xs border-b border-luxury-cream pb-2.5">
                <span className="text-luxury-charcoal/60 font-bold">Payment Method:</span>
                <span className="font-bold text-luxury-black uppercase">{successOrder.paymentMethod}</span>
              </div>
              <div className="flex justify-between items-baseline font-sans text-xs pb-1">
                <span className="text-luxury-charcoal/60 font-bold">Grand Total Paid:</span>
                <span className="font-bold text-luxury-black text-sm">
                  ₹{successOrder.total.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            {/* GST alert */}
            {successOrder.gstin && (
              <div className="bg-blue-50 border border-blue-200 text-blue-800 text-xs p-3.5 max-w-md mx-auto flex items-start gap-2.5 text-left font-sans">
                <AlertCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" />
                <p>
                  <strong>GSTIN Registered:</strong> A tax-compliant input credit invoice matching your company
                  GSTIN will be issued and packed inside your cargo crate.
                </p>
              </div>
            )}

            <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href={`/track-order?id=${successOrder.id}`} className="w-full sm:w-auto">
                <LuxuryButton variant="primary" className="w-full sm:w-auto">
                  Track Order Shipping
                </LuxuryButton>
              </Link>
              <Link href="/shop" className="w-full sm:w-auto">
                <LuxuryButton variant="outline" className="w-full sm:w-auto">
                  Continue Shopping
                </LuxuryButton>
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  // If checkout accessed with empty cart
  if (cart.length === 0) {
    return (
      <>
        <Header />
        <main className="flex-grow py-20 px-4 sm:px-8 bg-luxury-beige">
          <div className="max-w-md mx-auto text-center space-y-6">
            <p className="font-serif text-lg text-luxury-charcoal/80 italic">Your cart is empty. Add items to checkout.</p>
            <Link href="/shop">
              <LuxuryButton variant="primary">Browse Catalog</LuxuryButton>
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />

      <main className="flex-grow py-16 px-4 sm:px-8 bg-luxury-beige">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="border-b border-luxury-cream pb-6">
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-wide text-luxury-black">
              Checkout
            </h1>
          </div>

          <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
            {/* Form Fields Left */}
            <div className="lg:col-span-3 space-y-8 bg-luxury-beige border border-luxury-gold/5 p-6 sm:p-8 shadow-sm">
              <div className="space-y-6">
                <h2 className="font-serif text-xl font-bold tracking-wide text-luxury-black border-b border-luxury-cream pb-3.5">
                  1. Contact & Business Details
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <LuxuryInput
                    label="Customer Full Name"
                    placeholder="Enter name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                  <LuxuryInput
                    label="Notification Email Address"
                    placeholder="name@email.com"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <LuxuryInput
                    label="Active Phone Number"
                    placeholder="e.g. +91 98765-43210"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                  <div className="mb-4" />
                </div>

                {/* B2B Segment */}
                <div className="bg-luxury-cream/15 p-4 border border-luxury-gold/5 space-y-4">
                  <div className="flex items-center gap-2 text-luxury-gold-dark font-bold text-xs uppercase tracking-wider">
                    <Landmark className="h-4 w-4" /> Business wholesale options (Optional)
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <LuxuryInput
                      label="Company Name"
                      placeholder="e.g. Retail Garment Co."
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                    />
                    <LuxuryInput
                      label="Company GSTIN"
                      placeholder="e.g. 07AAAAA1111A1Z1"
                      value={gstin}
                      onChange={(e) => setGstin(e.target.value)}
                    />
                  </div>
                  {gstin && (
                    <p className="text-[10px] text-luxury-gold font-medium italic">
                      * GST number provided. We will issue a tax invoice for input tax offset.
                    </p>
                  )}
                </div>
              </div>

              {/* Shipping Address */}
              <div className="space-y-6 pt-4">
                <h2 className="font-serif text-xl font-bold tracking-wide text-luxury-black border-b border-luxury-cream pb-3.5">
                  2. Shipping Address
                </h2>

                <LuxuryInput
                  label="Street Address / Factory Unit"
                  placeholder="Enter house, flat number, street name"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <LuxuryInput
                    label="City / Town"
                    placeholder="Enter city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                  />
                  <LuxurySelect
                    label="State"
                    options={[
                      { value: "Punjab", label: "Punjab" },
                      { value: "Delhi", label: "Delhi" },
                      { value: "Maharashtra", label: "Maharashtra" },
                      { value: "Karnataka", label: "Karnataka" },
                      { value: "Tamil Nadu", label: "Tamil Nadu" },
                      { value: "Gujarat", label: "Gujarat" },
                      { value: "West Bengal", label: "West Bengal" },
                      { value: "Haryana", label: "Haryana" }
                    ]}
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                  />
                  <LuxuryInput
                    label="Postal Pincode"
                    placeholder="141001"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Payment Selectors */}
              <div className="space-y-6 pt-4">
                <h2 className="font-serif text-xl font-bold tracking-wide text-luxury-black border-b border-luxury-cream pb-3.5">
                  3. Payment Method
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Online */}
                  <label
                    className={`flex items-start gap-3.5 p-4 border cursor-pointer transition-all ${
                      paymentMethod === "ONLINE"
                        ? "border-luxury-gold bg-luxury-gold/5"
                        : "border-luxury-charcoal/15 hover:border-luxury-charcoal/30 bg-transparent"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === "ONLINE"}
                      onChange={() => setPaymentMethod("ONLINE")}
                      className="mt-1 accent-luxury-gold focus:outline-none"
                    />
                    <div className="space-y-1 font-sans text-xs">
                      <span className="font-bold text-luxury-black">Online Payment Port (Cards/UPI)</span>
                      <p className="text-luxury-charcoal/60 leading-relaxed">
                        Instant digital settlement. Simulates successful mock banking transactions.
                      </p>
                    </div>
                  </label>

                  {/* COD */}
                  <label
                    className={`flex items-start gap-3.5 p-4 border cursor-pointer transition-all ${
                      paymentMethod === "COD"
                        ? "border-luxury-gold bg-luxury-gold/5"
                        : "border-luxury-charcoal/15 hover:border-luxury-charcoal/30 bg-transparent"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === "COD"}
                      onChange={() => setPaymentMethod("COD")}
                      className="mt-1 accent-luxury-gold focus:outline-none"
                    />
                    <div className="space-y-1 font-sans text-xs">
                      <span className="font-bold text-luxury-black">Cash on Delivery (COD)</span>
                      <p className="text-luxury-charcoal/60 leading-relaxed">
                        Settle invoice in cash upon receiving package crates from LWF handlers.
                      </p>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Checkout Item Summary Sticky Right */}
            <div className="lg:col-span-2 space-y-6 lg:sticky lg:top-28">
              <div className="bg-luxury-beige border border-luxury-gold/15 p-6 shadow-md space-y-5">
                <h3 className="font-serif text-lg font-semibold tracking-wide text-luxury-black pb-3 border-b border-luxury-cream">
                  Order Summary
                </h3>

                {/* Items preview list */}
                <div className="divide-y divide-luxury-cream max-h-64 overflow-y-auto pr-1">
                  {cart.map((item) => (
                    <div key={item.id} className="py-3 flex gap-3 first:pt-0 last:pb-0 items-center justify-between">
                      <div className="flex gap-2.5 items-center">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-10 w-8 object-cover bg-luxury-cream border shrink-0"
                        />
                        <div className="min-w-0">
                          <h4 className="font-serif text-xs font-semibold text-luxury-black truncate w-32 sm:w-44">
                            {item.name}
                          </h4>
                          <span className="text-[9px] text-luxury-charcoal/50 uppercase tracking-widest block font-sans">
                            {item.size} &middot; {item.quantity} pc
                          </span>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-luxury-black shrink-0">
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Costs details */}
                <div className="space-y-3 text-xs text-luxury-charcoal/85 border-t border-luxury-cream pt-4">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold text-luxury-black">₹{subtotal.toLocaleString("en-IN")}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-luxury-gold">
                      <span>Discount code</span>
                      <span className="font-semibold">-₹{discount.toLocaleString("en-IN")}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Delivery</span>
                    {shipping === 0 ? (
                      <span className="text-green-700 font-bold uppercase tracking-wider text-[10px]">
                        Free
                      </span>
                    ) : (
                      <span className="font-semibold text-luxury-black">₹{shipping.toLocaleString("en-IN")}</span>
                    )}
                  </div>
                  <div className="flex justify-between">
                    <span>GST (12% standard)</span>
                    <span className="font-semibold text-luxury-black">₹{tax.toLocaleString("en-IN")}</span>
                  </div>
                </div>

                <div className="border-t border-luxury-cream pt-4 flex justify-between text-sm uppercase tracking-widest text-luxury-black font-bold">
                  <span>Grand Total</span>
                  <span>₹{total.toLocaleString("en-IN")}</span>
                </div>

                <LuxuryButton
                  type="submit"
                  variant="primary"
                  className="w-full h-12 flex items-center justify-center gap-2 group"
                  isLoading={isSubmitting}
                >
                  Place Final Order
                </LuxuryButton>

                <div className="pt-2 border-t border-luxury-cream flex gap-2 items-center text-[9px] text-luxury-charcoal/50 leading-relaxed font-sans">
                  <ShieldCheck className="h-4.5 w-4.5 text-luxury-gold shrink-0" />
                  <span>Direct weave-to-crate shipping processes. verified GST compliance.</span>
                </div>
              </div>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </>
  );
}
