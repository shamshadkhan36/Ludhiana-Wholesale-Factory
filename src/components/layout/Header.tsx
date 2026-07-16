"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { SearchDrawer } from "./SearchDrawer";
import { CartDrawer } from "./CartDrawer";
import { Search, Heart, ShoppingBag, User, Menu, X, Landmark } from "lucide-react";
import { LuxuryButton } from "../ui/LuxuryUI";

export const Header: React.FC = () => {
  const pathname = usePathname();
  const { cart, wishlist } = useCart();
  const { user, isAdmin } = useAuth();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll logic: hide on scroll down, show on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      if (currentScrollY > lastScrollY && currentScrollY > 120) {
        setShowHeader(false); // scrolling down
      } else {
        setShowHeader(true); // scrolling up
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Close mobile menu on path changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    { name: "Collections", href: "/collections" },
    { name: "Wholesale B2B", href: "/wholesale" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" }
  ];

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-transform duration-300 ${
          showHeader ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        {/* Top Announcement Bar */}
        <div className="bg-luxury-black text-luxury-beige text-[9px] font-sans tracking-[0.2em] py-2 px-4 uppercase text-center border-b border-luxury-gold/20 flex justify-between items-center sm:block">
          <div className="mx-auto flex justify-center items-center gap-1.5 flex-wrap">
            <span>Free PAN-India Shipping on orders above ₹2,000</span>
            <span className="hidden sm:inline opacity-40">&bull;</span>
            <span className="hidden sm:inline">Direct Factory Wholesale Rates</span>
          </div>
          {isAdmin && (
            <Link
              href="/admin"
              className="text-[9px] text-luxury-gold font-bold flex items-center gap-1 shrink-0 border border-luxury-gold/40 px-2 py-0.5 rounded hover:bg-luxury-gold hover:text-luxury-black transition-all sm:absolute sm:right-4 sm:top-1.5"
            >
              <Landmark className="h-2.5 w-2.5" /> ADMIN CONSOLE
            </Link>
          )}
        </div>

        {/* Main Navbar */}
        <nav
          className={`px-4 sm:px-8 py-5 flex items-center justify-between transition-all duration-300 border-b ${
            isScrolled
              ? "bg-luxury-beige/95 backdrop-blur-md shadow-sm border-luxury-cream py-3.5"
              : "bg-transparent border-transparent"
          }`}
        >
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-luxury-black hover:text-luxury-gold transition-colors focus:outline-none"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          {/* Logo (Left/Center responsive alignment) */}
          <div className="flex-1 md:flex-initial flex justify-center md:block">
            <Link href="/" className="flex flex-col items-center md:items-start group">
              <span className="font-serif text-base sm:text-lg font-bold tracking-[0.2em] text-luxury-black group-hover:text-luxury-gold transition-colors duration-300">
                LUDHIANA WHOLESALE
              </span>
              <span className="text-[8px] tracking-[0.35em] text-luxury-gold uppercase font-semibold -mt-1">
                Factory Outlet
              </span>
            </Link>
          </div>

          {/* Nav Links (Desktop) */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-[11px] font-sans font-semibold uppercase tracking-[0.18em] transition-colors relative py-1.5 group`}
                >
                  <span className={isActive ? "text-luxury-gold" : "text-luxury-charcoal hover:text-luxury-gold"}>
                    {link.name}
                  </span>
                  <span
                    className={`absolute bottom-0 left-0 w-full h-[1.5px] bg-luxury-gold origin-left transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Action Icons (Right) */}
          <div className="flex items-center gap-4 sm:gap-5.5">
            {/* Search Icon */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="text-luxury-charcoal hover:text-luxury-gold transition-colors focus:outline-none"
            >
              <Search className="h-4.5 w-4.5" />
            </button>

            {/* Profile Link */}
            <Link
              href={user ? "/my-account" : "/login"}
              className="text-luxury-charcoal hover:text-luxury-gold transition-colors"
            >
              <User className="h-4.5 w-4.5" />
            </Link>

            {/* Wishlist Link */}
            <Link
              href="/wishlist"
              className="text-luxury-charcoal hover:text-luxury-gold transition-colors relative"
            >
              <Heart className="h-4.5 w-4.5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-luxury-gold text-luxury-black font-sans font-bold text-[8px] h-3.5 w-3.5 rounded-full flex items-center justify-center border border-luxury-beige">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="text-luxury-charcoal hover:text-luxury-gold transition-colors relative focus:outline-none"
            >
              <ShoppingBag className="h-4.5 w-4.5" />
              {totalCartItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-luxury-black text-luxury-beige font-sans font-bold text-[8px] h-3.5 w-3.5 rounded-full flex items-center justify-center border border-luxury-beige">
                  {totalCartItems}
                </span>
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation Menu Slideout */}
      <div
        className={`fixed inset-0 z-35 md:hidden transition-opacity duration-300 bg-black/50 backdrop-blur-xs ${
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      <div
        className={`fixed top-0 bottom-0 left-0 w-4/5 max-w-sm bg-luxury-beige border-r border-luxury-gold/15 z-45 md:hidden flex flex-col p-6 shadow-2xl transition-transform duration-300 ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between pb-6 border-b border-luxury-cream">
          <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="flex flex-col">
            <span className="font-serif text-sm font-bold tracking-[0.2em] text-luxury-black">
              LUDHIANA WHOLESALE
            </span>
            <span className="text-[7px] tracking-[0.35em] text-luxury-gold uppercase font-semibold">
              Factory Outlet
            </span>
          </Link>
          <button onClick={() => setIsMobileMenuOpen(false)} className="text-luxury-charcoal focus:outline-none">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 py-8 flex flex-col space-y-6">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-sm uppercase tracking-widest font-semibold font-sans ${
                  isActive ? "text-luxury-gold" : "text-luxury-charcoal"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        <div className="border-t border-luxury-cream pt-6 space-y-4">
          {user ? (
            <div className="space-y-2">
              <p className="text-[10px] uppercase tracking-widest text-luxury-charcoal/50">
                Logged in as: {user.name}
              </p>
              <Link href="/my-account" onClick={() => setIsMobileMenuOpen(false)}>
                <LuxuryButton variant="outline" className="w-full">
                  My Account
                </LuxuryButton>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>
                <LuxuryButton variant="outline" className="w-full">
                  Login
                </LuxuryButton>
              </Link>
              <Link href="/register" onClick={() => setIsMobileMenuOpen(false)}>
                <LuxuryButton variant="primary" className="w-full">
                  Register
                </LuxuryButton>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Spacing wrapper to push main page content below fixed navbar */}
      <div className="h-[95px] sm:h-[105px]" />

      {/* Drawers */}
      <SearchDrawer isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};
