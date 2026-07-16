"use client";

import React from "react";
import { useStore } from "@/context/StoreContext";
import { Landmark, ShoppingBag, MailQuestion, Tag, TrendingUp, Sparkles } from "lucide-react";
import Link from "next/link";

export default function AdminDashboardOverview() {
  const { orders, leads, coupons } = useStore();

  // Metrics computation
  const totalRevenue = orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((sum, o) => sum + o.total, 0);

  const pendingLeadsCount = leads.filter((l) => l.status === "New").length;
  const completedOrdersCount = orders.filter((o) => o.status === "Delivered").length;
  const activeCouponsCount = coupons.length;

  // Latest logs
  const latestOrders = orders.slice(0, 4);
  const latestLeads = leads.slice(0, 4);

  return (
    <div className="space-y-10">
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-luxury-gold/15 pb-6">
        <div>
          <span className="text-[9px] uppercase tracking-widest text-luxury-gold font-bold block">
            Administrative Suite
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-wide">
            Console Overview
          </h1>
        </div>
        <div className="bg-luxury-gold/10 border border-luxury-gold/25 p-3 flex items-center gap-2.5">
          <Sparkles className="h-4.5 w-4.5 text-luxury-gold" />
          <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-luxury-gold-light">
            Direct Loom Connection: ACTIVE
          </span>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Rev */}
        <div className="bg-luxury-charcoal border border-luxury-gold/10 p-5 space-y-3.5 shadow-md">
          <div className="flex justify-between items-center text-luxury-gold">
            <Landmark className="h-5 w-5" />
            <span className="text-[8px] font-sans font-bold bg-luxury-gold/15 border border-luxury-gold/30 px-2 py-0.5 uppercase tracking-widest text-luxury-gold-light">
              Invoiced
            </span>
          </div>
          <div className="space-y-1">
            <span className="text-[10px] text-luxury-beige/50 font-bold uppercase tracking-wider block">
              Total Revenue
            </span>
            <span className="text-2xl font-bold font-sans">
              ₹{totalRevenue.toLocaleString("en-IN")}
            </span>
          </div>
        </div>

        {/* Leads */}
        <div className="bg-luxury-charcoal border border-luxury-gold/10 p-5 space-y-3.5 shadow-md">
          <div className="flex justify-between items-center text-luxury-gold">
            <MailQuestion className="h-5 w-5" />
            <span className="text-[8px] font-sans font-bold bg-yellow-500/10 border border-yellow-500/30 px-2 py-0.5 uppercase tracking-widest text-yellow-400">
              New Inquiry
            </span>
          </div>
          <div className="space-y-1">
            <span className="text-[10px] text-luxury-beige/50 font-bold uppercase tracking-wider block">
              Pending B2B Leads
            </span>
            <span className="text-2xl font-bold font-sans">{pendingLeadsCount} Leads</span>
          </div>
        </div>

        {/* Orders */}
        <div className="bg-luxury-charcoal border border-luxury-gold/10 p-5 space-y-3.5 shadow-md">
          <div className="flex justify-between items-center text-luxury-gold">
            <ShoppingBag className="h-5 w-5" />
            <span className="text-[8px] font-sans font-bold bg-green-500/10 border border-green-500/30 px-2 py-0.5 uppercase tracking-widest text-green-400">
              Delivered
            </span>
          </div>
          <div className="space-y-1">
            <span className="text-[10px] text-luxury-beige/50 font-bold uppercase tracking-wider block">
              Orders Completed
            </span>
            <span className="text-2xl font-bold font-sans">{completedOrdersCount} Shipments</span>
          </div>
        </div>

        {/* Coupons */}
        <div className="bg-luxury-charcoal border border-luxury-gold/10 p-5 space-y-3.5 shadow-md">
          <div className="flex justify-between items-center text-luxury-gold">
            <Tag className="h-5 w-5" />
            <span className="text-[8px] font-sans font-bold bg-luxury-gold/15 border border-luxury-gold/30 px-2 py-0.5 uppercase tracking-widest text-luxury-gold-light">
              Active codes
            </span>
          </div>
          <div className="space-y-1">
            <span className="text-[10px] text-luxury-beige/50 font-bold uppercase tracking-wider block">
              Promo Coupons
            </span>
            <span className="text-2xl font-bold font-sans">{activeCouponsCount} Promo Codes</span>
          </div>
        </div>
      </div>

      {/* Revenue Charts & Monthly trends */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sales Chart Box Left */}
        <div className="lg:col-span-2 bg-luxury-charcoal border border-luxury-gold/10 p-6 shadow-md space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg font-bold text-luxury-beige flex items-center gap-2">
              <TrendingUp className="h-4.5 w-4.5 text-luxury-gold" /> Revenue Analytics Trend
            </h3>
            <span className="text-[9px] uppercase tracking-widest text-luxury-beige/40">
              Monthly Earnings (Simulated)
            </span>
          </div>

          {/* Premium Custom SVG Chart */}
          <div className="w-full h-64 relative bg-black/25 border border-luxury-gold/5 p-4 flex flex-col justify-between">
            {/* SVG Plot */}
            <svg viewBox="0 0 500 200" className="w-full h-48 overflow-visible z-10">
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#d4af37" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#d4af37" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line x1="0" y1="40" x2="500" y2="40" stroke="#ebd69b" strokeOpacity="0.05" />
              <line x1="0" y1="90" x2="500" y2="90" stroke="#ebd69b" strokeOpacity="0.05" />
              <line x1="0" y1="140" x2="500" y2="140" stroke="#ebd69b" strokeOpacity="0.05" />

              {/* Chart Line Path */}
              <path
                d="M 20 160 L 100 130 L 180 150 L 260 80 L 340 100 L 420 50 L 480 30"
                fill="none"
                stroke="#d4af37"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Gradient Area Below */}
              <path
                d="M 20 160 L 100 130 L 180 150 L 260 80 L 340 100 L 420 50 L 480 30 L 480 180 L 20 180 Z"
                fill="url(#chartGrad)"
              />

              {/* Dots */}
              {[
                { x: 20, y: 160 },
                { x: 100, y: 130 },
                { x: 180, y: 150 },
                { x: 260, y: 80 },
                { x: 340, y: 100 },
                { x: 420, y: 50 },
                { x: 480, y: 30 }
              ].map((dot, i) => (
                <circle
                  key={i}
                  cx={dot.x}
                  cy={dot.y}
                  r="4"
                  fill="#d4af37"
                  stroke="#1c1917"
                  strokeWidth="1.5"
                />
              ))}
            </svg>

            {/* Labels */}
            <div className="flex justify-between text-[9px] text-luxury-beige/40 font-semibold font-sans uppercase tracking-widest pt-2 border-t border-luxury-gold/5">
              <span>Jan</span>
              <span>Feb</span>
              <span>Mar</span>
              <span>Apr</span>
              <span>May</span>
              <span>Jun</span>
              <span>Jul</span>
            </div>
          </div>
        </div>

        {/* Fast Action Details (Right) */}
        <div className="bg-luxury-charcoal border border-luxury-gold/10 p-6 shadow-md space-y-6">
          <h3 className="font-serif text-lg font-bold text-luxury-beige">Console Info</h3>
          <div className="space-y-4 font-sans text-xs text-luxury-beige/70 leading-relaxed">
            <p>
              Welcome to the Ludhiana Wholesale Factory Admin center. This page monitors real-time sales transactions, wholesale inquiries, and promo coupon usages.
            </p>
            <div className="border-t border-luxury-gold/10 pt-4 space-y-2">
              <div className="flex justify-between">
                <span>Database Status:</span>
                <span className="text-green-400 font-bold uppercase tracking-wider text-[10px]">Hydrated</span>
              </div>
              <div className="flex justify-between">
                <span>Total Catalog Items:</span>
                <span className="font-bold text-luxury-beige">16 Products</span>
              </div>
              <div className="flex justify-between">
                <span>Gross Orders Count:</span>
                <span className="font-bold text-luxury-beige">{orders.length} Placed</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Latest Tables Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Latest Orders */}
        <div className="bg-luxury-charcoal border border-luxury-gold/10 p-6 shadow-md space-y-5">
          <div className="flex justify-between items-baseline">
            <h3 className="font-serif text-lg font-bold text-luxury-beige">Latest Store Orders</h3>
            <Link
              href="/admin/orders"
              className="text-[9px] uppercase tracking-widest text-luxury-gold hover:underline font-bold"
            >
              Manage All
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-sans">
              <thead>
                <tr className="border-b border-luxury-gold/10 text-luxury-beige/50 text-[9px] uppercase tracking-widest">
                  <th className="py-2.5">Order ID</th>
                  <th className="py-2.5">Customer</th>
                  <th className="py-2.5">Total</th>
                  <th className="py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-luxury-gold/5">
                {latestOrders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-luxury-black/20">
                    <td className="py-3 font-mono font-bold text-luxury-gold-light">{ord.id}</td>
                    <td className="py-3 truncate max-w-28">{ord.customerName}</td>
                    <td className="py-3 font-bold">₹{ord.total.toLocaleString("en-IN")}</td>
                    <td className="py-3">
                      <span className="bg-luxury-black text-luxury-gold text-[9px] font-bold px-2 py-0.5 rounded uppercase">
                        {ord.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Latest Leads */}
        <div className="bg-luxury-charcoal border border-luxury-gold/10 p-6 shadow-md space-y-5">
          <div className="flex justify-between items-baseline">
            <h3 className="font-serif text-lg font-bold text-luxury-beige">Latest B2B Leads</h3>
            <Link
              href="/admin/leads"
              className="text-[9px] uppercase tracking-widest text-luxury-gold hover:underline font-bold"
            >
              View Log
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-sans">
              <thead>
                <tr className="border-b border-luxury-gold/10 text-luxury-beige/50 text-[9px] uppercase tracking-widest">
                  <th className="py-2.5">Company Name</th>
                  <th className="py-2.5">Contact</th>
                  <th className="py-2.5">Qty</th>
                  <th className="py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-luxury-gold/5">
                {latestLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-luxury-black/20">
                    <td className="py-3 font-semibold truncate max-w-32">{lead.companyName}</td>
                    <td className="py-3 truncate max-w-28">{lead.name}</td>
                    <td className="py-3 font-bold">{lead.quantity} pcs</td>
                    <td className="py-3">
                      <span className="border border-luxury-gold/30 text-luxury-gold-light text-[9px] font-bold px-2 py-0.5 rounded uppercase">
                        {lead.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
