"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { LuxuryButton } from "../ui/LuxuryUI";

export const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 5000);
  };

  const footerLinks = {
    shop: [
      { name: "All Products", href: "/shop" },
      { name: "Men's Collection", href: "/shop?category=men" },
      { name: "Women's Collection", href: "/shop?category=women" },
      { name: "Kids Apparel", href: "/shop?category=kids" },
      { name: "New Arrivals", href: "/shop?collection=new-arrivals" }
    ],
    b2b: [
      { name: "Wholesale Inquiry", href: "/wholesale" },
      { name: "Bulk Pricing Tier", href: "/wholesale#pricing" },
      { name: "PAN India Dispatch", href: "/wholesale#shipping" },
      { name: "Custom Manufacturing", href: "/wholesale#factory" }
    ],
    support: [
      { name: "Track Your Order", href: "/track-order" },
      { name: "Contact Support", href: "/contact" },
      { name: "FAQs", href: "/about#faq" },
      { name: "About Factory", href: "/about" }
    ],
    legal: [
      { name: "Privacy Policy", href: "/privacy-policy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Refund & Return Policy", href: "/refund-policy" }
    ]
  };

  return (
    <footer className="bg-luxury-black text-luxury-beige pt-16 pb-8 px-4 sm:px-8 border-t border-luxury-gold/15">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12 pb-12 border-b border-luxury-charcoal">
        {/* Brand Narrative */}
        <div className="lg:col-span-2 space-y-6">
          <Link href="/" className="flex flex-col">
            <span className="font-serif text-xl font-bold tracking-[0.2em] text-luxury-beige">
              LUDHIANA WHOLESALE
            </span>
            <span className="text-[9px] tracking-[0.35em] text-luxury-gold uppercase font-semibold -mt-1">
              Factory Outlet
            </span>
          </Link>
          <p className="text-xs text-luxury-beige/65 leading-relaxed font-sans max-w-sm">
            India&apos;s leading garments manufacturer and wholesale supply chain partner since 1992.
            We weave, stitch, and deliver premium knitwear, denim, shirts, and heritage ethnic wear
            direct from our Ludhiana factories to global retail brands.
          </p>
          <div className="flex gap-4">
            {[
              {
                icon: (
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01"/>
                  </svg>
                ),
                href: "#instagram"
              },
              {
                icon: (
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                  </svg>
                ),
                href: "#facebook"
              },
              {
                icon: (
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
                    <circle cx="4" cy="4" r="2"/>
                  </svg>
                ),
                href: "#linkedin"
              }
            ].map((soc, idx) => (
              <a
                key={idx}
                href={soc.href}
                className="h-8 w-8 rounded-full border border-luxury-beige/20 flex items-center justify-center hover:border-luxury-gold hover:text-luxury-gold transition-colors duration-300"
              >
                {soc.icon}
              </a>
            ))}
          </div>
        </div>


        {/* Categories / Links */}
        <div>
          <h4 className="text-[11px] font-sans font-bold uppercase tracking-widest text-luxury-gold mb-5">
            Garment Catalog
          </h4>
          <ul className="space-y-3.5 text-xs text-luxury-beige/65 font-medium font-sans">
            {footerLinks.shop.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className="hover:text-luxury-gold transition-colors duration-300">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* B2B / Support */}
        <div>
          <h4 className="text-[11px] font-sans font-bold uppercase tracking-widest text-luxury-gold mb-5">
            B2B Services & Help
          </h4>
          <ul className="space-y-3.5 text-xs text-luxury-beige/65 font-medium font-sans">
            {footerLinks.b2b.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className="hover:text-luxury-gold transition-colors duration-300">
                  {link.name}
                </Link>
              </li>
            ))}
            <li className="pt-2 border-t border-luxury-charcoal" />
            {footerLinks.support.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className="hover:text-luxury-gold transition-colors duration-300">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter / Contact */}
        <div className="space-y-6">
          <div>
            <h4 className="text-[11px] font-sans font-bold uppercase tracking-widest text-luxury-gold mb-5">
              Subscribe to Releases
            </h4>
            <p className="text-[11px] text-luxury-beige/60 font-sans mb-3.5 leading-relaxed">
              Sign up to receive catalog update notifications, wholesale rate charts, and seasonal releases.
            </p>
            {subscribed ? (
              <p className="text-[11px] text-luxury-gold font-bold animate-pulse font-sans">
                Thank you for subscribing! Check your email.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="relative flex border-b border-luxury-beige/35 py-1.5">
                <input
                  type="email"
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-transparent text-xs text-luxury-beige w-full focus:outline-none placeholder-luxury-beige/35"
                  required
                />
                <button type="submit" className="text-luxury-beige hover:text-luxury-gold transition-colors">
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>

          <div className="space-y-3 text-xs text-luxury-beige/65 font-sans pt-2">
            <div className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 text-luxury-gold shrink-0 mt-0.5" />
              <span className="leading-snug">
                Unit 2, Industrial Area-A, Ludhiana, Punjab - 141003
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-luxury-gold shrink-0" />
              <span>+91 161 502 9999</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-luxury-gold shrink-0" />
              <span className="truncate">bulk@ludhianawholesalefactory.com</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-[10px] text-luxury-beige/40 font-sans text-center md:text-left">
          &copy; {new Date().getFullYear()} Ludhiana Wholesale Factory. All Rights Reserved. Made in Ludhiana, Punjab.
        </p>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[10px] text-luxury-beige/50 font-semibold font-sans uppercase tracking-widest">
          {footerLinks.legal.map((link) => (
            <Link key={link.name} href={link.href} className="hover:text-luxury-gold transition-colors">
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
};
