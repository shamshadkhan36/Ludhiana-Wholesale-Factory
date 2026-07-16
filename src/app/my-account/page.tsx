"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useAuth } from "@/context/AuthContext";
import { useStore } from "@/context/StoreContext";
import { LuxuryButton, LuxuryInput } from "@/components/ui/LuxuryUI";
import { User, MapPin, ClipboardList, LogOut, Landmark, Search, Clipboard } from "lucide-react";
import Link from "next/link";

export default function MyAccountPage() {
  const { user, logout, updateProfile, isLoaded } = useAuth();
  const { orders } = useStore();
  const router = useRouter();

  // Tab state
  const [activeTab, setActiveTab] = useState<"profile" | "address" | "orders">("profile");

  // Profile forms
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [gstin, setGstin] = useState("");

  // Address form
  const [address, setAddress] = useState("");

  const [saveStatus, setSaveStatus] = useState<string | null>(null);

  // Sync profile details
  useEffect(() => {
    if (isLoaded && !user) {
      router.push("/login");
    }
    if (user) {
      setName(user.name);
      setPhone(user.phone);
      setCompanyName(user.companyName || "");
      setGstin(user.gstin || "");
      setAddress(user.shippingAddress || "");
    }
  }, [user, isLoaded, router]);

  if (!isLoaded || !user) {
    return (
      <div className="min-h-screen bg-luxury-beige flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-luxury-gold"></div>
      </div>
    );
  }

  // Filter orders matching logged-in user email
  const userOrders = orders.filter(
    (o) => o.customerEmail.toLowerCase().trim() === user.email.toLowerCase().trim()
  );

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name,
      phone,
      companyName: companyName || undefined,
      gstin: gstin || undefined
    });
    setSaveStatus("Profile details updated successfully.");
    setTimeout(() => setSaveStatus(null), 4000);
  };

  const handleUpdateAddress = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      shippingAddress: address
    });
    setSaveStatus("Shipping address updated successfully.");
    setTimeout(() => setSaveStatus(null), 4000);
  };

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const tabs = [
    { id: "profile", name: "Profile Data", icon: <User className="h-4 w-4" /> },
    { id: "address", name: "Shipping Address", icon: <MapPin className="h-4 w-4" /> },
    { id: "orders", name: "Order History", icon: <ClipboardList className="h-4 w-4" /> }
  ];

  return (
    <>
      <Header />

      <main className="flex-grow py-16 px-4 sm:px-8 bg-luxury-beige">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="border-b border-luxury-cream pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <span className="text-[9px] uppercase tracking-widest text-luxury-gold font-bold block">
                User Dashboard
              </span>
              <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-wide text-luxury-black">
                My Account
              </h1>
            </div>
            <button
              onClick={handleLogout}
              className="text-xs uppercase tracking-widest text-red-500 font-bold flex items-center gap-1.5 border border-red-200/50 hover:bg-red-50 px-4 py-2 hover:border-red-400 transition-all font-sans focus:outline-none"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign Out Session
            </button>
          </div>

          {saveStatus && (
            <p className="text-xs text-green-700 bg-green-50 border border-green-200 p-3.5 font-sans font-medium">
              {saveStatus}
            </p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
            {/* Sidebar navigation tabs */}
            <div className="md:col-span-1 border border-luxury-gold/10 bg-luxury-cream/10 p-3 space-y-1">
              {tabs.map((tab) => {
                const isSel = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-xs uppercase tracking-wider font-semibold font-sans transition-all text-left ${
                      isSel
                        ? "bg-luxury-black text-luxury-beige border border-luxury-black"
                        : "text-luxury-charcoal hover:bg-luxury-cream/35 border border-transparent"
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab content panel */}
            <div className="md:col-span-3 bg-luxury-beige border border-luxury-gold/10 p-6 sm:p-8 shadow-sm min-h-[400px]">
              {/* Profile Details Tab */}
              {activeTab === "profile" && (
                <form onSubmit={handleUpdateProfile} className="space-y-6">
                  <h2 className="font-serif text-xl font-bold tracking-wide text-luxury-black border-b border-luxury-cream pb-3">
                    Personal & Business Information
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <LuxuryInput
                      label="Customer Full Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                    <div className="flex flex-col mb-4">
                      <label className="block text-[10px] uppercase tracking-widest text-luxury-charcoal/70 mb-1.5 font-medium">
                        Email Address (Read-Only)
                      </label>
                      <span className="text-sm text-luxury-charcoal/50 border-b border-luxury-cream py-2.5 font-sans font-semibold">
                        {user.email}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <LuxuryInput
                      label="Phone Number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                    <div className="mb-4" />
                  </div>

                  {/* B2B Segment */}
                  <div className="bg-luxury-gold/5 border border-luxury-gold/25 p-4 space-y-4">
                    <div className="flex items-center gap-2 text-luxury-gold-dark font-bold text-[10px] uppercase tracking-wider">
                      <Landmark className="h-3.5 w-3.5" /> B2B wholesale configuration
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <LuxuryInput
                        label="Company Name"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                      />
                      <LuxuryInput
                        label="Company GSTIN"
                        value={gstin}
                        onChange={(e) => setGstin(e.target.value)}
                      />
                    </div>
                    {gstin && (
                      <p className="text-[10px] text-luxury-gold-dark font-medium italic">
                        * Registered. GST tax compliant invoice forms will be printed on all shipments.
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <LuxuryButton type="submit" variant="primary">
                      Save Profile Updates
                    </LuxuryButton>
                  </div>
                </form>
              )}

              {/* Shipping Address Tab */}
              {activeTab === "address" && (
                <form onSubmit={handleUpdateAddress} className="space-y-6">
                  <h2 className="font-serif text-xl font-bold tracking-wide text-luxury-black border-b border-luxury-cream pb-3">
                    Default Shipping Destination
                  </h2>
                  <p className="text-xs text-luxury-charcoal/60 font-sans leading-relaxed">
                    This address will auto-fill your shipping lines on the checkout screen to facilitate quick orders.
                  </p>

                  <div className="space-y-1.5">
                    <label className="block text-[10px] uppercase tracking-widest text-luxury-charcoal/70 font-medium">
                      Full Shipping Address
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Enter street name, house number, state, city and pincode..."
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full bg-transparent border-b border-luxury-charcoal/20 p-3 text-xs text-luxury-black focus:border-luxury-gold focus:outline-none placeholder-luxury-charcoal/30 resize-none font-sans"
                      required
                    />
                  </div>

                  <div className="pt-2">
                    <LuxuryButton type="submit" variant="primary">
                      Save Shipping Address
                    </LuxuryButton>
                  </div>
                </form>
              )}

              {/* Order History Tab */}
              {activeTab === "orders" && (
                <div className="space-y-6">
                  <h2 className="font-serif text-xl font-bold tracking-wide text-luxury-black border-b border-luxury-cream pb-3">
                    Past Shipment Invoices ({userOrders.length})
                  </h2>

                  {userOrders.length === 0 ? (
                    <div className="text-center py-12 bg-luxury-cream/10 border border-dashed border-luxury-gold/15 space-y-4">
                      <p className="font-serif text-sm text-luxury-charcoal/60 italic">
                        No orders recorded under this profile yet.
                      </p>
                      <Link href="/shop">
                        <LuxuryButton variant="outline" size="sm">
                          Browse Apparel Catalog
                        </LuxuryButton>
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-6 divide-y divide-luxury-cream">
                      {userOrders.map((order, idx) => (
                        <div key={order.id} className={`space-y-4 ${idx > 0 ? "pt-6" : ""}`}>
                          {/* Order metadata summary */}
                          <div className="flex flex-wrap justify-between items-start gap-4">
                            <div>
                              <Link
                                href={`/track-order?id=${order.id}`}
                                className="font-mono text-xs font-bold text-luxury-gold-dark hover:underline flex items-center gap-1"
                              >
                                <Clipboard className="h-3.5 w-3.5" /> Order: {order.id}
                              </Link>
                              <span className="text-[10px] text-luxury-charcoal/50 font-medium font-sans">
                                Date: {new Date(order.date).toLocaleDateString("en-IN")}
                              </span>
                            </div>

                            <div className="flex items-center gap-3 font-sans text-xs">
                              <span className="font-bold text-luxury-black">
                                Total: ₹{order.total.toLocaleString("en-IN")}
                              </span>
                              <span className="bg-luxury-black text-luxury-beige text-[9px] font-bold uppercase tracking-widest px-2.5 py-0.5">
                                {order.status}
                              </span>
                            </div>
                          </div>

                          {/* Items small previews */}
                          <div className="bg-luxury-cream/15 border border-luxury-gold/5 p-3 flex flex-wrap gap-4">
                            {order.items.map((item, keyIdx) => (
                              <div key={keyIdx} className="flex gap-2 items-center">
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="h-8 w-6 object-cover bg-luxury-cream border shrink-0"
                                />
                                <span className="text-[10px] text-luxury-charcoal font-medium font-sans leading-none">
                                  {item.name.substring(0, 16)}... ({item.quantity}pc)
                                </span>
                              </div>
                            ))}
                          </div>

                          {/* Track button */}
                          <div className="flex justify-end">
                            <Link href={`/track-order?id=${order.id}`}>
                              <button className="text-[10px] text-luxury-gold hover:text-luxury-gold-dark font-bold uppercase tracking-widest flex items-center gap-1 focus:outline-none">
                                Track Order Shipping <Search className="h-3 w-3" />
                              </button>
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
