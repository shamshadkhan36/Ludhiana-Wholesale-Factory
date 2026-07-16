"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { LuxuryButton } from "@/components/ui/LuxuryUI";
import {
  LayoutDashboard,
  Shirt,
  ShoppingBag,
  MailQuestion,
  Tag,
  LogOut,
  ChevronLeft,
  Lock,
  Menu,
  X,
  Store
} from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, isAdmin, isLoaded } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile navigation on path updates
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-luxury-black flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-luxury-gold"></div>
      </div>
    );
  }

  // Strict check: access denied screen
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-luxury-black text-luxury-beige flex items-center justify-center p-4">
        <div className="max-w-md w-full border border-luxury-gold/30 bg-luxury-charcoal p-8 text-center space-y-6 shadow-2xl">
          <div className="h-16 w-16 bg-luxury-gold/10 border border-luxury-gold/25 rounded-full flex items-center justify-center mx-auto text-luxury-gold">
            <Lock className="h-7 w-7" />
          </div>
          <div className="space-y-2">
            <h1 className="font-serif text-2xl font-bold tracking-wide">Admin Access Denied</h1>
            <p className="text-xs text-luxury-beige/60 font-sans leading-relaxed">
              This area is restricted to Ludhiana Wholesale Factory staff. Please sign in using credentials possessing administrative privileges.
            </p>
          </div>
          <div className="bg-luxury-black/40 border border-luxury-gold/15 p-4 text-[11px] text-left space-y-1.5 font-sans">
            <span className="font-bold text-luxury-gold uppercase block text-[9px] tracking-wider">
              Staff Testing Credentials
            </span>
            <span>Email: <code className="font-mono text-luxury-gold-light">admin@ludhianawholesale.com</code></span> <br />
            <span>Password: <code className="font-mono text-luxury-gold-light">admin123</code></span>
          </div>
          <div className="pt-2 flex flex-col gap-3">
            <Link href="/login" className="w-full">
              <LuxuryButton variant="gold" className="w-full">
                Login Staff Profile
              </LuxuryButton>
            </Link>
            <Link href="/" className="w-full">
              <LuxuryButton variant="outline" className="w-full text-luxury-beige border-luxury-beige/30">
                Back to Storefront
              </LuxuryButton>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const menuItems = [
    { name: "Overview", href: "/admin", icon: <LayoutDashboard className="h-4.5 w-4.5" /> },
    { name: "Products", href: "/admin/products", icon: <Shirt className="h-4.5 w-4.5" /> },
    { name: "Orders", href: "/admin/orders", icon: <ShoppingBag className="h-4.5 w-4.5" /> },
    { name: "Wholesale Leads", href: "/admin/leads", icon: <MailQuestion className="h-4.5 w-4.5" /> },
    { name: "Promo Coupons", href: "/admin/coupons", icon: <Tag className="h-4.5 w-4.5" /> }
  ];

  return (
    <div className="min-h-screen bg-luxury-black text-luxury-beige flex flex-col">
      {/* Admin Mobile Top Navbar */}
      <div className="bg-luxury-charcoal border-b border-luxury-gold/10 px-4 py-4.5 flex md:hidden items-center justify-between z-40">
        <Link href="/admin" className="flex flex-col">
          <span className="font-serif text-sm font-bold tracking-widest text-luxury-beige">
            LWF ADMIN CONSOLE
          </span>
        </Link>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="text-luxury-beige focus:outline-none"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Main responsive grid layout */}
      <div className="flex-1 flex relative">
        {/* Sidebar Nav (Desktop) */}
        <aside className="w-64 bg-luxury-charcoal border-r border-luxury-gold/10 flex-col justify-between hidden md:flex shrink-0">
          <div className="py-8 px-6 space-y-8">
            <Link href="/admin" className="flex flex-col">
              <span className="font-serif text-lg font-bold tracking-wider text-luxury-beige">
                LWF ADMIN
              </span>
              <span className="text-[8px] tracking-[0.25em] text-luxury-gold uppercase font-semibold">
                Control Console
              </span>
            </Link>

            <nav className="space-y-1.5">
              {menuItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center gap-3 px-4 py-3.5 text-xs font-semibold uppercase tracking-wider font-sans border-l-2 transition-all ${
                      isActive
                        ? "bg-luxury-black text-luxury-gold border-luxury-gold"
                        : "text-luxury-beige/70 hover:bg-luxury-black/30 border-transparent hover:text-luxury-beige"
                    }`}
                  >
                    {item.icon}
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Sidebar Footer */}
          <div className="p-6 border-t border-luxury-gold/10 space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-full bg-luxury-gold/20 flex items-center justify-center">
                <span className="text-[10px] font-bold text-luxury-gold">AD</span>
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider truncate">
                  {user?.name ? user.name.split(" ")[0] : "Administrator"}
                </p>
                <span className="text-[8px] text-luxury-beige/40 uppercase tracking-widest block -mt-0.5">
                  Administrator
                </span>
              </div>
            </div>

            <Link href="/" className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-luxury-gold hover:text-luxury-gold-dark font-bold font-sans">
              <Store className="h-3.5 w-3.5" /> Back to Storefront
            </Link>
          </div>
        </aside>

        {/* Sidebar Nav (Mobile Panel) */}
        <div
          className={`fixed inset-0 bg-black/60 backdrop-blur-xs z-35 md:hidden transition-opacity duration-300 ${
            mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
          onClick={() => setMobileMenuOpen(false)}
        />

        <div
          className={`fixed inset-y-0 left-0 w-64 bg-luxury-charcoal border-r border-luxury-gold/10 z-45 md:hidden flex flex-col p-6 shadow-2xl transition-transform duration-300 ${
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between pb-6 border-b border-luxury-gold/10">
            <span className="font-serif text-sm font-bold tracking-widest text-luxury-beige">
              LWF CONTROL
            </span>
            <button onClick={() => setMobileMenuOpen(false)} className="text-luxury-beige">
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex-1 py-8 space-y-4">
            {menuItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 py-2 text-xs font-semibold uppercase tracking-wider font-sans ${
                    isActive ? "text-luxury-gold" : "text-luxury-beige/70"
                  }`}
                >
                  {item.icon}
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-luxury-gold/10 pt-6 space-y-4">
            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-luxury-gold hover:text-luxury-gold-dark font-bold font-sans">
              <Store className="h-3.5 w-3.5" /> Customer Storefront
            </Link>
          </div>
        </div>

        {/* Content Pane */}
        <main className="flex-1 overflow-y-auto bg-luxury-black/95 p-6 sm:p-10">
          {children}
        </main>
      </div>
    </div>
  );
}
