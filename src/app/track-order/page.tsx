"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useStore, Order } from "@/context/StoreContext";
import { LuxuryButton, LuxuryInput } from "@/components/ui/LuxuryUI";
import { Search, MapPin, Calendar, CreditCard, Landmark, Check, Clipboard } from "lucide-react";


function TrackOrderContent() {
  const { orders } = useStore();
  const searchParams = useSearchParams();
  const router = useRouter();

  const [orderIdInput, setOrderIdInput] = useState("");
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  const [searched, setSearched] = useState(false);

  // Sync with searchParams on mount/change
  useEffect(() => {
    const idQuery = searchParams.get("id");
    if (idQuery) {
      setOrderIdInput(idQuery);
      const match = orders.find((o) => o.id.toUpperCase() === idQuery.trim().toUpperCase());
      setActiveOrder(match || null);
      setSearched(true);
    } else {
      setActiveOrder(null);
      setSearched(false);
    }
  }, [searchParams, orders]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderIdInput.trim()) return;

    router.push(`/track-order?id=${orderIdInput.trim().toUpperCase()}`);
  };

  const trackingSteps = [
    { key: "Pending", label: "Order Placed" },
    { key: "Confirmed", label: "Confirmed" },
    { key: "Processing", label: "Manufacturing" },
    { key: "Dispatched", label: "Dispatched" },
    { key: "Delivered", label: "Delivered" }
  ];

  // Calculate matching status index
  const getStepIndex = (status: Order["status"]): number => {
    if (status === "Cancelled") return -1;
    const idx = trackingSteps.findIndex((s) => s.key === status);
    if (idx > -1) return idx;
    // defaults
    if (status === "Confirmed") return 1;
    if (status === "Processing") return 2;
    if (status === "Dispatched") return 3;
    if (status === "Delivered") return 4;
    return 0; // Pending
  };

  const stepIndex = activeOrder ? getStepIndex(activeOrder.status) : 0;

  return (
    <>
      <Header />

      <main className="flex-grow py-16 px-4 sm:px-8 bg-luxury-beige">
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="border-b border-luxury-cream pb-6 text-center space-y-2">
            <span className="text-[10px] uppercase tracking-[0.25em] text-luxury-gold font-bold block">
              Logistics Dispatch Tracker
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-wide text-luxury-black">
              Track Your Order
            </h1>
            <p className="text-xs text-luxury-charcoal/60 font-sans max-w-sm mx-auto">
              Monitor your garments through our weaving factories, stitching checks, and final courier handovers.
            </p>
          </div>

          {/* Search Form */}
          <div className="bg-luxury-cream/20 border border-luxury-gold/10 p-6 sm:p-8 max-w-xl mx-auto shadow-sm">
            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4 items-end">
              <div className="flex-1">
                <LuxuryInput
                  label="Enter Order Reference Number"
                  placeholder="e.g. LWF-10492"
                  value={orderIdInput}
                  onChange={(e) => setOrderIdInput(e.target.value)}
                  required
                />
              </div>
              <LuxuryButton type="submit" variant="primary" className="w-full sm:w-auto h-12 flex items-center justify-center gap-2 font-sans text-xs">
                <Search className="h-4 w-4 text-luxury-gold" /> Search Trackings
              </LuxuryButton>
            </form>
          </div>

          {/* Results Sheet */}
          {searched && (
            <div className="space-y-10">
              {activeOrder ? (
                <div className="bg-luxury-beige border border-luxury-gold/15 p-6 sm:p-10 shadow-xl space-y-10">
                  {/* Title summary */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-luxury-cream pb-6">
                    <div className="space-y-1">
                      <span className="text-[9px] uppercase tracking-widest text-luxury-gold font-bold">
                        Tracking Active
                      </span>
                      <h2 className="font-serif text-xl font-bold text-luxury-black">
                        Shipment {activeOrder.id}
                      </h2>
                    </div>
                    <span className="bg-luxury-black text-luxury-beige text-[9px] font-bold font-sans uppercase tracking-[0.2em] px-3 py-1">
                      Status: {activeOrder.status}
                    </span>
                  </div>

                  {/* Cancelled Alert */}
                  {activeOrder.status === "Cancelled" ? (
                    <div className="bg-red-50 border border-red-200 text-red-800 text-xs p-4 text-center font-sans">
                      This order has been cancelled. Please contact bulk customer support for refund assistance.
                    </div>
                  ) : (
                    /* Milestone Progress Bars Chart */
                    <div className="py-6">
                      <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-8 md:gap-4 max-w-3xl mx-auto">
                        {/* Connecting Line Desktop */}
                        <div className="absolute left-0 right-0 top-4 h-[2px] bg-luxury-cream hidden md:block z-0" />
                        <div
                          className="absolute left-0 top-4 h-[2px] bg-luxury-gold hidden md:block transition-all duration-500 z-0"
                          style={{ width: `${(stepIndex / (trackingSteps.length - 1)) * 100}%` }}
                        />

                        {trackingSteps.map((step, idx) => {
                          const isCompleted = idx <= stepIndex;
                          const isActive = idx === stepIndex;

                          return (
                            <div
                              key={step.key}
                              className="relative flex md:flex-col items-center gap-4 md:gap-2.5 z-10 w-full md:w-auto text-left md:text-center"
                            >
                              {/* Dot circle */}
                              <div
                                className={`h-8 w-8 rounded-full border flex items-center justify-center font-bold text-xs shrink-0 transition-all duration-300 ${
                                  isCompleted
                                    ? "bg-luxury-gold border-luxury-gold text-luxury-black shadow-lg"
                                    : "bg-luxury-beige border-luxury-charcoal/20 text-luxury-charcoal/40"
                                } ${isActive ? "ring-4 ring-luxury-gold/30 animate-pulse" : ""}`}
                              >
                                {isCompleted ? <Check className="h-4.5 w-4.5" /> : idx + 1}
                              </div>

                              {/* labels */}
                              <div className="space-y-0.5">
                                <span
                                  className={`text-[10px] sm:text-xs font-bold uppercase tracking-wider font-sans block ${
                                    isCompleted ? "text-luxury-black" : "text-luxury-charcoal/40"
                                  }`}
                                >
                                  {step.label}
                                </span>
                                {isActive && (
                                  <span className="text-[9px] text-luxury-gold font-bold uppercase tracking-widest block">
                                    Current Phase
                                  </span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Metadata information grids */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-luxury-cream">
                    {/* Shipping Address */}
                    <div className="space-y-3 font-sans text-xs text-luxury-charcoal/80">
                      <h3 className="font-serif text-sm font-bold text-luxury-black uppercase tracking-wider flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-luxury-gold shrink-0" /> Shipping Destination
                      </h3>
                      <p className="leading-relaxed whitespace-pre-wrap">{activeOrder.shippingAddress}</p>
                      {activeOrder.companyName && (
                        <p className="text-[10px] text-luxury-black font-semibold flex items-center gap-1">
                          <Landmark className="h-3 w-3" /> Company: {activeOrder.companyName}
                        </p>
                      )}
                    </div>

                    {/* Meta info */}
                    <div className="space-y-4.5 font-sans text-xs text-luxury-charcoal/80">
                      <h3 className="font-serif text-sm font-bold text-luxury-black uppercase tracking-wider flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-luxury-gold shrink-0" /> Order Details
                      </h3>

                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span>Purchase Date:</span>
                          <span className="font-semibold text-luxury-black">
                            {new Date(activeOrder.date).toLocaleString("en-IN")}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="flex items-center gap-1.5">
                            <CreditCard className="h-3.5 w-3.5 text-luxury-gold shrink-0" /> Payment Type:
                          </span>
                          <span className="font-semibold text-luxury-black uppercase">
                            {activeOrder.paymentMethod}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Ordered Items summary list */}
                  <div className="space-y-4 pt-8 border-t border-luxury-cream">
                    <h3 className="font-serif text-sm font-bold text-luxury-black uppercase tracking-wider flex items-center gap-2">
                      <Clipboard className="h-4 w-4 text-luxury-gold shrink-0" /> Items Dispatched
                    </h3>
                    <div className="divide-y divide-luxury-cream border border-luxury-gold/5 bg-luxury-cream/10 p-4">
                      {activeOrder.items.map((item, index) => (
                        <div key={index} className="py-3.5 flex items-center justify-between gap-4 first:pt-0 last:pb-0">
                          <div className="flex gap-3 items-center">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="h-10 w-8 object-cover bg-luxury-cream border shrink-0"
                            />
                            <div>
                              <h4 className="font-serif text-xs font-semibold text-luxury-black">
                                {item.name}
                              </h4>
                              <span className="text-[9px] text-luxury-charcoal/60 font-sans uppercase">
                                Size: {item.size} &middot; Color: {item.color}
                              </span>
                            </div>
                          </div>

                          <div className="text-right font-sans text-xs">
                            <span className="font-semibold text-luxury-black block">
                              ₹{item.price.toLocaleString("en-IN")} &times; {item.quantity}
                            </span>
                            <span className="font-bold text-luxury-black">
                              ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* GST invoice details breakdown */}
                  <div className="bg-luxury-cream/20 p-5 space-y-3.5 text-xs text-luxury-charcoal/80">
                    <div className="flex justify-between">
                      <span>Products Subtotal</span>
                      <span className="font-semibold text-luxury-black">₹{activeOrder.subtotal.toLocaleString("en-IN")}</span>
                    </div>
                    {activeOrder.discount > 0 && (
                      <div className="flex justify-between text-luxury-gold">
                        <span>Coupon Discount code</span>
                        <span className="font-semibold">-₹{activeOrder.discount.toLocaleString("en-IN")}</span>
                      </div>
                    )}
                    <div className="flex justify-between font-sans">
                      <span>GST Invoiced (12%)</span>
                      <span className="font-semibold text-luxury-black">₹{activeOrder.tax.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="flex justify-between font-sans border-t border-luxury-cream/80 pt-3 text-sm font-bold text-luxury-black uppercase tracking-wider">
                      <span>Total Invoice Settlement</span>
                      <span>₹{activeOrder.total.toLocaleString("en-IN")}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-16 bg-red-50 border border-red-200 text-red-800 space-y-4 max-w-xl mx-auto">
                  <p className="font-serif text-lg italic">
                    No order found matching &ldquo;{orderIdInput}&rdquo;
                  </p>
                  <p className="text-xs font-sans max-w-xs mx-auto leading-relaxed">
                    Please double-check the Order ID printed on your checkout receipt. Standard order codes start with &ldquo;LWF-&rdquo;.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}

export default function TrackOrder() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-luxury-beige flex items-center justify-center">
          <div className="text-center space-y-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-luxury-gold mx-auto"></div>
            <p className="font-serif text-sm tracking-widest text-luxury-charcoal uppercase animate-pulse">
              Loading Tracker System...
            </p>
          </div>
        </div>
      }
    >
      <TrackOrderContent />
    </Suspense>
  );
}
