"use client";

import React, { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LuxuryButton, LuxuryInput } from "@/components/ui/LuxuryUI";
import { Mail, Phone, MapPin, Sparkles, Check } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setSuccess(true);
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    setTimeout(() => setSuccess(false), 5000);
  };

  const factoryUnits = [
    {
      unit: "Factory Unit 1: Cashmere & Cardigans Division",
      address: "Plot 24-B, Focal Point, Phase 5, Ludhiana, Punjab - 141010",
      contact: "+91 161 502 9991"
    },
    {
      unit: "Factory Unit 2: Raw Denim & Streetwear Division",
      address: "Industrial Area-A, Link Road, Opp. Loom Zone, Ludhiana, Punjab - 141003",
      contact: "+91 161 502 9992"
    },
    {
      unit: "Factory Unit 3: Banarasi Silks & Festive Wear Division",
      address: "Heritage Looms Sector, Block G, Ludhiana Industrial Belt, Punjab - 141008",
      contact: "+91 161 502 9993"
    }
  ];

  return (
    <>
      <Header />

      <main className="flex-grow bg-luxury-beige">
        {/* Banner */}
        <section className="relative py-24 bg-luxury-black text-luxury-beige text-center overflow-hidden border-b border-luxury-gold/15">
          <div className="absolute inset-0 opacity-15 pointer-events-none">
            <img
              src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1600&auto=format&fit=crop&q=80"
              alt="Industrial Loom Contact"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent z-10" />

          <div className="relative max-w-3xl mx-auto space-y-6 px-4 z-20">
            <span className="text-[10px] font-sans font-bold uppercase tracking-[0.25em] text-luxury-gold">
              Staff Communications
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl font-semibold tracking-wide text-luxury-beige leading-tight">
              Get In Touch With <br />
              <span className="text-gold-gradient font-light italic font-serif">Our Offices</span>
            </h1>
            <p className="text-xs sm:text-sm text-luxury-beige/70 leading-relaxed font-sans max-w-xl mx-auto">
              Reach out to coordinate cargo bulk shipments, visit factory looms, or schedule textile sampling checks.
            </p>
          </div>
        </section>

        {/* Narrative columns contact and details */}
        <section className="py-24 px-4 sm:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">
          {/* Details column */}
          <div className="lg:col-span-2 space-y-10">
            <div className="space-y-4">
              <span className="text-[10px] uppercase tracking-[0.3em] text-luxury-gold font-bold block">
                Office Coordinates
              </span>
              <h2 className="font-serif text-3xl font-semibold tracking-wide text-luxury-black">
                Central Headquarters
              </h2>
            </div>

            {/* Icons metrics */}
            <div className="space-y-6 font-sans text-xs text-luxury-charcoal/80 leading-relaxed">
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-full bg-luxury-cream border border-luxury-gold/15 flex items-center justify-center shrink-0">
                  <MapPin className="h-4.5 w-4.5 text-luxury-gold" />
                </div>
                <div>
                  <span className="font-bold text-luxury-black block">Central Mailing Destination</span>
                  <span>Ludhiana Wholesale Factory HQ, Industrial Area-A, Ludhiana, Punjab - 141003</span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-full bg-luxury-cream border border-luxury-gold/15 flex items-center justify-center shrink-0">
                  <Phone className="h-4.5 w-4.5 text-luxury-gold" />
                </div>
                <div>
                  <span className="font-bold text-luxury-black block">Support Phone lines</span>
                  <span>+91 161 502 9999 &bull; Free helpline: 1800-300-9999</span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-full bg-luxury-cream border border-luxury-gold/15 flex items-center justify-center shrink-0">
                  <Mail className="h-4.5 w-4.5 text-luxury-gold" />
                </div>
                <div>
                  <span className="font-bold text-luxury-black block">Electronic Inboxes</span>
                  <span>Wholesale: bulk@ludhianawholesalefactory.com <br /> Retail: orders@ludhianawholesalefactory.com</span>
                </div>
              </div>
            </div>

            {/* Factory subdivisions */}
            <div className="pt-8 border-t border-luxury-cream space-y-4">
              <h3 className="font-serif text-sm font-bold text-luxury-black uppercase tracking-wider">
                Garment Factory Units Location
              </h3>
              <div className="space-y-4 font-sans text-xs text-luxury-charcoal/70">
                {factoryUnits.map((u, i) => (
                  <div key={i} className="border-l border-luxury-gold pl-3 space-y-1">
                    <span className="font-bold text-luxury-black block">{u.unit}</span>
                    <p className="leading-relaxed">{u.address}</p>
                    <p className="text-[10px] text-luxury-gold font-bold">Contact: {u.contact}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Form message column */}
          <div className="lg:col-span-3 bg-luxury-beige border border-luxury-gold/15 p-6 sm:p-10 shadow-xl space-y-6">
            <div className="space-y-2">
              <h3 className="font-serif text-2xl font-bold tracking-wide text-luxury-black">
                Send Digital Message
              </h3>
              <p className="text-xs text-luxury-charcoal/60 font-sans">
                Write queries regarding fabric swatches, billing setups, or order anomalies.
              </p>
            </div>

            {success && (
              <p className="text-xs text-green-700 bg-green-50 p-3.5 border border-green-200 font-sans font-medium flex items-center gap-2">
                <Check className="h-4.5 w-4.5 shrink-0" /> Message sent successfully! Our team will contact you shortly.
              </p>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <LuxuryInput
                  label="Name"
                  placeholder="Enter name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <LuxuryInput
                  label="Email"
                  placeholder="Enter email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <LuxuryInput
                label="Message Subject"
                placeholder="e.g. Bulk sample request"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />

              <div className="space-y-1.5">
                <label className="block text-[10px] uppercase tracking-widest text-luxury-charcoal/70 font-medium">
                  Detailed Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Write message content here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-transparent border-b border-luxury-charcoal/20 p-3 text-xs text-luxury-black focus:border-luxury-gold focus:outline-none placeholder-luxury-charcoal/30 resize-none font-sans"
                  required
                />
              </div>

              <div className="pt-2">
                <LuxuryButton type="submit" variant="primary" className="w-full py-4 text-[10px]">
                  Submit Message
                </LuxuryButton>
              </div>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
